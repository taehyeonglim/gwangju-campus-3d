(()=>{var $n={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Kn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ml=0,Ho=1,Sl=2;var Go=1,W1=2,vn=3,Pn=0,De=1,je=2,Dn=0,hi=1,Wo=2,Xo=3,qo=4,bl=5,Wn=100,Tl=101,El=102,wl=103,Al=104,Cl=200,Rl=201,Pl=202,Il=203,d1=204,f1=205,Dl=206,Ll=207,Ul=208,Nl=209,Fl=210,Ol=211,Bl=212,zl=213,kl=214,X1=0,q1=1,Y1=2,ui=3,Z1=4,J1=5,$1=6,K1=7,j1=0,Vl=1,Hl=2,Ln=0,Gl=1,Wl=2,Xl=3,ql=4,Yl=5,Zl=6,Jl=7;var Yo=300,xi=301,yi=302,Q1=303,ta=304,Sr=306,p1=1e3,Gn=1001,m1=1002,Fe=1003,$l=1004;var br=1005;var an=1006,ea=1007;var jn=1008;var cn=1009,Zo=1010,Jo=1011,os=1012,na=1013,Qn=1014,hn=1015,ls=1016,ia=1017,sa=1018,cs=1020,$o=35902,Ko=35899,jo=1021,Qo=1022,Qe=1023,Ji=1026,hs=1027,ra=1028,aa=1029,t0=1030,oa=1031;var la=1033,Tr=33776,Er=33777,wr=33778,Ar=33779,ca=35840,ha=35841,ua=35842,da=35843,fa=36196,pa=37492,ma=37496,ga=37808,_a=37809,xa=37810,ya=37811,va=37812,Ma=37813,Sa=37814,ba=37815,Ta=37816,Ea=37817,wa=37818,Aa=37819,Ca=37820,Ra=37821,Pa=36492,Ia=36494,Da=36495,La=36283,Ua=36284,Na=36285,Fa=36286;var Fs=2300,g1=2301,u1=2302,Po=2400,Io=2401,Do=2402;var Kl=3200,jl=3201;var e0=0,Ql=1,Un="",Pe="srgb",di="srgb-linear",Os="linear",te="srgb";var ci=7680;var Lo=519,tc=512,ec=513,nc=514,n0=515,ic=516,sc=517,rc=518,ac=519,Uo=35044;var i0="300 es",rn=2e3,Bs=2001;var mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],H0=1234567,Ds=Math.PI/180,$i=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Ht(i,t,e){return Math.max(t,Math.min(e,i))}function s0(i,t){return(i%t+t)%t}function xh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yh(i,t,e){return i!==t?(e-i)/(t-i):0}function Ls(i,t,e){return(1-e)*i+e*t}function vh(i,t,e,n){return Ls(i,t,1-Math.exp(-e*n))}function Mh(i,t=1){return t-Math.abs(s0(i,t*2)-t)}function Sh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Th(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Eh(i,t){return i+Math.random()*(t-i)}function wh(i){return i*(.5-Math.random())}function Ah(i){i!==void 0&&(H0=i);let t=H0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ch(i){return i*Ds}function Rh(i){return i*$i}function Ph(i){return(i&i-1)===0&&i!==0}function Ih(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lh(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var r0={DEG2RAD:Ds,RAD2DEG:$i,generateUUID:vi,clamp:Ht,euclideanModulo:s0,mapLinear:xh,inverseLerp:yh,lerp:Ls,damp:vh,pingpong:Mh,smoothstep:Sh,smootherstep:bh,randInt:Th,randFloat:Eh,randFloatSpread:wh,seededRandom:Ah,degToRad:Ch,radToDeg:Rh,isPowerOfTwo:Ph,ceilPowerOfTwo:Ih,floorPowerOfTwo:Dh,setQuaternionFromProperEuler:Lh,normalize:Re,denormalize:Yi},Q=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(u!==y||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*y,T=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let A=Math.sqrt(v),w=Math.atan2(A,f*T);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A}let x=o*T;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+y*x,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(G0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(G0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},io=new D,G0=new Ke,zt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],y=s[0],m=s[3],f=s[6],T=s[1],v=s[4],x=s[7],A=s[2],w=s[5],R=s[8];return r[0]=a*y+o*T+l*A,r[3]=a*m+o*v+l*w,r[6]=a*f+o*x+l*R,r[1]=c*y+h*T+u*A,r[4]=c*m+h*v+u*w,r[7]=c*f+h*x+u*R,r[2]=d*y+p*T+g*A,r[5]=d*m+p*v+g*w,r[8]=d*f+p*x+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(so.makeScale(t,e)),this}rotate(t){return this.premultiply(so.makeRotation(-t)),this}translate(t,e){return this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},so=new zt;function a0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function oc(){let i=zs("canvas");return i.style.display="block",i}var W0={};function Ki(i){i in W0||(W0[i]=!0,console.warn(i))}function lc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var X0=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),q0=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uh(){let i={enabled:!0,workingColorSpace:di,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===te&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ki("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ki("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[di]:{primaries:t,whitePoint:n,transfer:Os,toXYZ:X0,fromXYZ:q0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:te,toXYZ:X0,fromXYZ:q0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var Jt=Uh();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,_1=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ui===void 0&&(Ui=zs("canvas")),Ui.width=t.width,Ui.height=t.height;let s=Ui.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nh=0,ji=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ro(s[a].image)):r.push(ro(s[a]))}else r=ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fh=0,ao=new D,Ie=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=an,a=jn,o=Qe,l=cn,c=i.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=vi(),this.name="",this.source=new ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case p1:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case m1:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case p1:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case m1:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Yo;Ie.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(p+1)/2,A=(f+1)/2,w=(h+d)/4,R=(u+y)/4,I=(g+m)/4;return v>x&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=R/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=I/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-y)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},x1=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ie(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ji(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends x1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ks=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var y1=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),Hr.subVectors(this.max,Ts),Ni.subVectors(t.a,Ts),Fi.subVectors(t.b,Ts),Oi.subVectors(t.c,Ts),Fn.subVectors(Fi,Ni),On.subVectors(Oi,Fi),ri.subVectors(Ni,Oi);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-ri.z,ri.y,Fn.z,0,-Fn.x,On.z,0,-On.x,ri.z,0,-ri.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-ri.y,ri.x,0];return!oo(e,Ni,Fi,Oi,Hr)||(e=[1,0,0,0,1,0,0,0,1],!oo(e,Ni,Fi,Oi,Hr))?!1:(Gr.crossVectors(Fn,On),e=[Gr.x,Gr.y,Gr.z],oo(e,Ni,Fi,Oi,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tn=[new D,new D,new D,new D,new D,new D,new D,new D],en=new D,Vr=new _n,Ni=new D,Fi=new D,Oi=new D,Fn=new D,On=new D,ri=new D,Ts=new D,Hr=new D,Gr=new D,ai=new D;function oo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ai.fromArray(i,r);let o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),l=t.dot(ai),c=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oh=new _n,Es=new D,lo=new D,In=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Oh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);let e=Es.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(lo)),this.expandByPoint(Es.copy(t.center).sub(lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},En=new D,co=new D,Wr=new D,Bn=new D,ho=new D,Xr=new D,uo=new D,Xn=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){co.copy(t).add(e).multiplyScalar(.5),Wr.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(co);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wr),o=Bn.dot(this.direction),l=-Bn.dot(Wr),c=Bn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(co).addScaledVector(Wr,d),p}intersectSphere(t,e){En.subVectors(t.center,this.origin);let n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){ho.subVectors(e,t),Xr.subVectors(n,t),uo.crossVectors(ho,Xr);let a=this.direction.dot(uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bn.subVectors(this.origin,t);let l=o*this.direction.dot(Xr.crossVectors(Bn,Xr));if(l<0)return null;let c=o*this.direction.dot(ho.cross(Bn));if(c<0||l+c>a)return null;let h=-o*Bn.dot(uo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,y,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,y,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,y=c*u;e[0]=d+y*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bh,t,zh)}lookAt(t,e,n){let s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),zn.crossVectors(n,Ge),zn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),zn.crossVectors(n,Ge)),zn.normalize(),qr.crossVectors(Ge,zn),s[0]=zn.x,s[4]=qr.x,s[8]=Ge.x,s[1]=zn.y,s[5]=qr.y,s[9]=Ge.y,s[2]=zn.z,s[6]=qr.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],y=n[6],m=n[10],f=n[14],T=n[3],v=n[7],x=n[11],A=n[15],w=s[0],R=s[4],I=s[8],b=s[12],M=s[1],P=s[5],O=s[9],k=s[13],W=s[2],q=s[6],G=s[10],nt=s[14],H=s[3],ut=s[7],_t=s[11],vt=s[15];return r[0]=a*w+o*M+l*W+c*H,r[4]=a*R+o*P+l*q+c*ut,r[8]=a*I+o*O+l*G+c*_t,r[12]=a*b+o*k+l*nt+c*vt,r[1]=h*w+u*M+d*W+p*H,r[5]=h*R+u*P+d*q+p*ut,r[9]=h*I+u*O+d*G+p*_t,r[13]=h*b+u*k+d*nt+p*vt,r[2]=g*w+y*M+m*W+f*H,r[6]=g*R+y*P+m*q+f*ut,r[10]=g*I+y*O+m*G+f*_t,r[14]=g*b+y*k+m*nt+f*vt,r[3]=T*w+v*M+x*W+A*H,r[7]=T*R+v*P+x*q+A*ut,r[11]=T*I+v*O+x*G+A*_t,r[15]=T*b+v*k+x*nt+A*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+y*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],T=u*m*c-y*d*c+y*l*p-o*m*p-u*l*f+o*d*f,v=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,x=h*y*c-g*u*c+g*o*p-a*y*p-h*o*f+a*u*f,A=g*u*l-h*y*l-g*o*d+a*y*d+h*o*m-a*u*m,w=e*T+n*v+s*x+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=T*R,t[1]=(y*d*r-u*m*r-y*s*p+n*m*p+u*s*f-n*d*f)*R,t[2]=(o*m*r-y*l*r+y*s*c-n*m*c-o*s*f+n*l*f)*R,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*R,t[4]=v*R,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*R,t[8]=x*R,t[9]=(g*u*r-h*y*r-g*n*p+e*y*p+h*n*f-e*u*f)*R,t[10]=(a*y*r-g*o*r+g*n*c-e*y*c-a*n*f+e*o*f)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*R,t[12]=A*R,t[13]=(h*y*s-g*u*s+g*n*d-e*y*d-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*y*s-g*n*l+e*y*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,y=a*h,m=a*u,f=o*u,T=l*c,v=l*h,x=l*u,A=n.x,w=n.y,R=n.z;return s[0]=(1-(y+f))*A,s[1]=(p+x)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(p-x)*w,s[5]=(1-(d+f))*w,s[6]=(m+T)*w,s[7]=0,s[8]=(g+v)*R,s[9]=(m-T)*R,s[10]=(1-(d+y))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bi.set(s[0],s[1],s[2]).length(),a=Bi.set(s[4],s[5],s[6]).length(),o=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);let c=1/r,h=1/a,u=1/o;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,e.setFromRotationMatrix(nn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=rn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===rn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Bs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=rn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===rn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Bs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bi=new D,nn=new se,Bh=new D(0,0,0),zh=new D(1,1,1),zn=new D,qr=new D,Ge=new D,Y0=new se,Z0=new Ke,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Y0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Y0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Z0.setFromEuler(this),this.setFromQuaternion(Z0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Qi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kh=0,J0=new D,zi=new Ke,wn=new se,Yr=new D,ws=new D,Vh=new D,Hh=new Ke,$0=new D(1,0,0),K0=new D(0,1,0),j0=new D(0,0,1),Q0={type:"added"},Gh={type:"removed"},ki={type:"childadded",child:null},fo={type:"childremoved",child:null},_e=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new on,n=new Ke,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new zt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis($0,t)}rotateY(t){return this.rotateOnAxis(K0,t)}rotateZ(t){return this.rotateOnAxis(j0,t)}translateOnAxis(t,e){return J0.copy(t).applyQuaternion(this.quaternion),this.position.add(J0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($0,t)}translateY(t){return this.translateOnAxis(K0,t)}translateZ(t){return this.translateOnAxis(j0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(ws,Yr,this.up):wn.lookAt(Yr,ws,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(wn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Q0),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gh),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Q0),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,Vh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Hh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};_e.DEFAULT_UP=new D(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new D,An=new D,po=new D,Cn=new D,Vi=new D,Hi=new D,tl=new D,mo=new D,go=new D,_o=new D,xo=new de,yo=new de,vo=new de,Hn=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),An.subVectors(n,e),po.subVectors(t,e);let a=sn.dot(sn),o=sn.dot(An),l=sn.dot(po),c=An.dot(An),h=An.dot(po),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xo.setScalar(0),yo.setScalar(0),vo.setScalar(0),xo.fromBufferAttribute(t,e),yo.fromBufferAttribute(t,n),vo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xo,r.x),a.addScaledVector(yo,r.y),a.addScaledVector(vo,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),An.subVectors(t,e),sn.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),sn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vi.subVectors(s,n),Hi.subVectors(r,n),mo.subVectors(t,n);let l=Vi.dot(mo),c=Hi.dot(mo);if(l<=0&&c<=0)return e.copy(n);go.subVectors(t,s);let h=Vi.dot(go),u=Hi.dot(go);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Vi,a);_o.subVectors(t,r);let p=Vi.dot(_o),g=Hi.dot(_o);if(g>=0&&p<=g)return e.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Hi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return tl.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(tl,o);let f=1/(m+y+d);return a=y*f,o=d*f,e.copy(n).addScaledVector(Vi,a).addScaledVector(Hi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Mo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=s0(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mo(a,r,t+1/3),this.g=Mo(a,r,t),this.b=Mo(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=cc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Jt.workingToColorSpace(Ee.copy(this),t),Math.round(Ht(Ee.r*255,0,255))*65536+Math.round(Ht(Ee.g*255,0,255))*256+Math.round(Ht(Ee.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ee.copy(this),e);let n=Ee.r,s=Ee.g,r=Ee.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Pe){Jt.workingToColorSpace(Ee.copy(this),t);let e=Ee.r,n=Ee.g,s=Ee.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Zr);let n=Ls(kn.h,Zr.h,e),s=Ls(kn.s,Zr.s,e),r=Ls(kn.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new kt;kt.NAMES=cc;var Wh=0,xn=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=hi,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=d1,this.blendDst=f1,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==d1&&(n.blendSrc=this.blendSrc),this.blendDst!==f1&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qn=class extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=j1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ge=new D,Jr=new Q,Xh=0,Ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uo,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uo&&(t.usage=this.usage),t}};var Vs=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hs=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},qh=0,Je=new se,So=new _e,Gi=new D,We=new _n,As=new _n,Me=new D,Se=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(a0(t)?Hs:Vs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(We.min,As.min),We.expandByPoint(Me),Me.addVectors(We.max,As.max),We.expandByPoint(Me)):(We.expandByPoint(As.min),We.expandByPoint(As.max))}We.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Me.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(t,c),Me.add(Gi)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let c=new D,h=new D,u=new D,d=new Q,p=new Q,g=new Q,y=new D,m=new D;function f(I,b,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),o[I].add(y),o[b].add(y),o[M].add(y),l[I].add(m),l[b].add(m),l[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,b=T.length;I<b;++I){let M=T[I],P=M.start,O=M.count;for(let k=P,W=P+O;k<W;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new D,x=new D,A=new D,w=new D;function R(I){A.fromBufferAttribute(s,I),w.copy(A);let b=o[I];v.copy(b),v.sub(A.multiplyScalar(A.dot(b))).normalize(),x.crossVectors(w,b);let P=x.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,b=T.length;I<b;++I){let M=T[I],P=M.start,O=M.count;for(let k=P,W=P+O;k<W;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Ne(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},el=new se,oi=new Xn,$r=new In,nl=new D,Kr=new D,jr=new D,Qr=new D,bo=new D,t1=new D,il=new D,e1=new D,we=class extends _e{constructor(t=new Se,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){t1.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(bo.fromBufferAttribute(u,t),a?t1.addScaledVector(bo,h):t1.addScaledVector(bo.sub(e),h))}e.add(t1)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!($r.containsPoint(oi.origin)===!1&&(oi.intersectSphere($r,nl)===null||oi.origin.distanceToSquared(nl)>(t.far-t.near)**2))&&(el.copy(r).invert(),oi.copy(t.ray).applyMatrix4(el),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,A=v;x<A;x+=3){let w=o.getX(x),R=o.getX(x+1),I=o.getX(x+2);s=n1(this,f,t,n,c,h,u,w,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let T=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=n1(this,a,t,n,c,h,u,T,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,A=v;x<A;x+=3){let w=x,R=x+1,I=x+2;s=n1(this,f,t,n,c,h,u,w,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let T=m,v=m+1,x=m+2;s=n1(this,a,t,n,c,h,u,T,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Yh(i,t,e,n,s,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Pn,o),l===null)return null;e1.copy(o),e1.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(e1);return c<e.near||c>e.far?null:{distance:c,point:e1.clone(),object:i}}function n1(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Kr),i.getVertexPosition(l,jr),i.getVertexPosition(c,Qr);let h=Yh(i,t,e,n,Kr,jr,Qr,il);if(h){let u=new D;Hn.getBarycoord(il,Kr,jr,Qr,u),s&&(h.uv=Hn.getInterpolatedAttribute(s,o,l,c,u,new Q)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,o,l,c,u,new Q)),a&&(h.normal=Hn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Hn.getNormal(Kr,jr,Qr,d.normal),h.face=d,h.barycoord=u}return h}var yn=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(y,m,f,T,v,x,A,w,R,I,b){let M=x/R,P=A/I,O=x/2,k=A/2,W=w/2,q=R+1,G=I+1,nt=0,H=0,ut=new D;for(let _t=0;_t<G;_t++){let vt=_t*P-k;for(let Bt=0;Bt<q;Bt++){let Yt=Bt*M-O;ut[y]=Yt*T,ut[m]=vt*v,ut[f]=W,c.push(ut.x,ut.y,ut.z),ut[y]=0,ut[m]=0,ut[f]=w>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Bt/R),u.push(1-_t/I),nt+=1}}for(let _t=0;_t<I;_t++)for(let vt=0;vt<R;vt++){let Bt=d+vt+q*_t,Yt=d+vt+q*(_t+1),Qt=d+(vt+1)+q*(_t+1),Zt=d+(vt+1)+q*_t;l.push(Bt,Yt,Zt),l.push(Yt,Qt,Zt),H+=6}o.addGroup(p,H,b),p+=H,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ae(i){let t={};for(let e=0;e<i.length;e++){let n=Mi(i[e]);for(let s in n)t[s]=n[s]}return t}function Zh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function o0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var hc={clone:Mi,merge:Ae},Jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jh,this.fragmentShader=$h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mi(t.uniforms),this.uniformsGroups=Zh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gs=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vn=new D,sl=new Q,rl=new Q,Ue=class extends Gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$i*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $i*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,sl,rl),e.subVectors(rl,sl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wi=-90,Xi=1,v1=class extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Wi,Xi,t,e);s.layers=this.layers,this.add(s);let r=new Ue(Wi,Xi,t,e);r.layers=this.layers,this.add(r);let a=new Ue(Wi,Xi,t,e);a.layers=this.layers,this.add(a);let o=new Ue(Wi,Xi,t,e);o.layers=this.layers,this.add(o);let l=new Ue(Wi,Xi,t,e);l.layers=this.layers,this.add(l);let c=new Ue(Wi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ws=class extends Ie{constructor(t=[],e=xi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},M1=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ws(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Dn});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===jn&&(e.minFilter=an),new v1(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},fn=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kh={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Xs=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var S1=class extends Ie{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,h=Fe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qi=new se,al=new se,i1=[],ol=new _n,jh=new se,Cs=new we,Rs=new In,Ys=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),ol.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(ol)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Rs.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),t.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),al.multiplyMatrices(n,qi),Cs.matrixWorld=al,Cs.raycast(t,i1);for(let a=0,o=i1.length;a<o;a++){let l=i1[a];l.instanceId=r,l.object=this,e.push(l)}i1.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new S1(new Float32Array(s*this.count),s,this.count,ra,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},To=new D,Qh=new D,tu=new zt,$e=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=To.subVectors(n,e).cross(Qh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(To),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tu.getNormalMatrix(t),s=this.coplanarPoint(To).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},li=new In,eu=new Q(.5,.5),s1=new D,es=class{constructor(t=new $e,e=new $e,n=new $e,s=new $e,r=new $e,a=new $e){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],y=r[9],m=r[10],f=r[11],T=r[12],v=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,p-h,f-g,A-T).normalize(),s[1].setComponents(c+a,p+h,f+g,A+T).normalize(),s[2].setComponents(c+o,p+u,f+y,A+v).normalize(),s[3].setComponents(c-o,p-u,f-y,A-v).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,p-d,f-m,A-x).normalize();else if(s[4].setComponents(c-l,p-d,f-m,A-x).normalize(),e===rn)s[5].setComponents(c+l,p+d,f+m,A+x).normalize();else if(e===Bs)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){li.center.set(0,0,0);let e=eu.distanceTo(t.center);return li.radius=.7071067811865476+e,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(s1.x=s.normal.x>0?t.max.x:t.min.x,s1.y=s.normal.y>0?t.max.y:t.min.y,s1.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(s1)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ns=class extends xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},b1=new D,T1=new D,ll=new se,Ps=new Xn,r1=new In,Eo=new D,cl=new D,E1=class extends _e{constructor(t=new Se,e=new ns){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)b1.fromBufferAttribute(e,s-1),T1.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=b1.distanceTo(T1);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),r1.copy(n.boundingSphere),r1.applyMatrix4(s),r1.radius+=r,t.ray.intersectsSphere(r1)===!1)return;ll.copy(s).invert(),Ps.copy(t.ray).applyMatrix4(ll);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=c){let f=h.getX(y),T=h.getX(y+1),v=a1(this,t,Ps,l,f,T,y);v&&e.push(v)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(p),f=a1(this,t,Ps,l,y,m,g-1);f&&e.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=c){let f=a1(this,t,Ps,l,y,y+1,y);f&&e.push(f)}if(this.isLineLoop){let y=a1(this,t,Ps,l,g-1,p,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function a1(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(b1.fromBufferAttribute(o,s),T1.fromBufferAttribute(o,r),e.distanceSqToSegment(b1,T1,Eo,cl)>n)return;Eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eo);if(!(c<t.near||c>t.far))return{distance:c,point:cl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hl=new D,ul=new D,Zs=class extends E1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)hl.fromBufferAttribute(e,s),ul.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hl.distanceTo(ul);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Js=class extends Ie{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class extends Ie{constructor(t,e,n=Qn,s,r,a,o=Fe,l=Fe,c,h=Ji,u=1){if(h!==Ji&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ks=class extends Ie{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var w1=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,y=[],m=n/2,f=0;T(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function T(){let x=new D,A=new D,w=0,R=(e-t)/n;for(let I=0;I<=r;I++){let b=[],M=I/r,P=M*(e-t)+t;for(let O=0;O<=s;O++){let k=O/s,W=k*l+o,q=Math.sin(W),G=Math.cos(W);A.x=P*q,A.y=-M*n+m,A.z=P*G,u.push(A.x,A.y,A.z),x.set(q,R,G).normalize(),d.push(x.x,x.y,x.z),p.push(k,1-M),b.push(g++)}y.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let M=y[b][I],P=y[b+1][I],O=y[b+1][I+1],k=y[b][I+1];(t>0||b!==0)&&(h.push(M,P,k),w+=3),(e>0||b!==r-1)&&(h.push(P,O,k),w+=3)}c.addGroup(f,w,0),f+=w}function v(x){let A=g,w=new Q,R=new D,I=0,b=x===!0?t:e,M=x===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let P=g;for(let O=0;O<=s;O++){let W=O/s*l+o,q=Math.cos(W),G=Math.sin(W);R.x=b*G,R.y=m*M,R.z=b*q,u.push(R.x,R.y,R.z),d.push(0,M,0),w.x=q*.5+.5,w.y=G*.5*M+.5,p.push(w.x,w.y),g++}for(let O=0;O<s;O++){let k=A+O,W=P+O;x===!0?h.push(W,W+1,k):h.push(W+1,W,k),I+=3}c.addGroup(f,I,x===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},js=class i extends w1{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},A1=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let v=new D,x=new D,A=new D;for(let w=0;w<e.length;w+=3)p(e[w+0],v),p(e[w+1],x),p(e[w+2],A),l(v,x,A,T)}function l(T,v,x,A){let w=A+1,R=[];for(let I=0;I<=w;I++){R[I]=[];let b=T.clone().lerp(x,I/w),M=v.clone().lerp(x,I/w),P=w-I;for(let O=0;O<=P;O++)O===0&&I===w?R[I][O]=b:R[I][O]=b.clone().lerp(M,O/P)}for(let I=0;I<w;I++)for(let b=0;b<2*(w-I)-1;b++){let M=Math.floor(b/2);b%2===0?(d(R[I][M+1]),d(R[I+1][M]),d(R[I][M])):(d(R[I][M+1]),d(R[I+1][M+1]),d(R[I+1][M]))}}function c(T){let v=new D;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(T),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let T=new D;for(let v=0;v<r.length;v+=3){T.x=r[v+0],T.y=r[v+1],T.z=r[v+2];let x=m(T)/2/Math.PI+.5,A=f(T)/Math.PI+.5;a.push(x,1-A)}g(),u()}function u(){for(let T=0;T<a.length;T+=6){let v=a[T+0],x=a[T+2],A=a[T+4],w=Math.max(v,x,A),R=Math.min(v,x,A);w>.9&&R<.1&&(v<.2&&(a[T+0]+=1),x<.2&&(a[T+2]+=1),A<.2&&(a[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function p(T,v){let x=T*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let T=new D,v=new D,x=new D,A=new D,w=new Q,R=new Q,I=new Q;for(let b=0,M=0;b<r.length;b+=9,M+=6){T.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),w.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),A.copy(T).add(v).add(x).divideScalar(3);let P=m(A);y(w,M+0,T,P),y(R,M+2,v,P),y(I,M+4,x,P)}}function y(T,v,x,A){A<0&&T.x===1&&(a[v]=T.x-1),x.x===0&&x.z===0&&(a[v]=A/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function f(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Qs=class i extends A1{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Q:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new se;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ht(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ht(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},is=class extends Xe{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Q){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},C1=class extends is{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function l0(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var o1=new D,wo=new l0,Ao=new l0,Co=new l0,R1=class extends Xe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(o1.subVectors(s[0],s[1]).add(s[0]),c=o1);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(o1.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=o1),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),wo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,m),Ao.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,m),Co.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ao.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Co.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(wo.calc(l),Ao.calc(l),Co.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dl(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function nu(i,t){let e=1-i;return e*e*t}function iu(i,t){return 2*(1-i)*i*t}function su(i,t){return i*i*t}function Us(i,t,e,n){return nu(i,t)+iu(i,e)+su(i,n)}function ru(i,t){let e=1-i;return e*e*e*t}function au(i,t){let e=1-i;return 3*e*e*i*t}function ou(i,t){return 3*(1-i)*i*i*t}function lu(i,t){return i*i*i*t}function Ns(i,t,e,n,s){return ru(i,t)+au(i,e)+ou(i,n)+lu(i,s)}var tr=class extends Xe{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ns(t,s.x,r.x,a.x,o.x),Ns(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},P1=class extends Xe{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ns(t,s.x,r.x,a.x,o.x),Ns(t,s.y,r.y,a.y,o.y),Ns(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},er=class extends Xe{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ss=class extends Xe{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nr=class extends Xe{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Us(t,s.x,r.x,a.x),Us(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ir=class extends Xe{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Us(t,s.x,r.x,a.x),Us(t,s.y,r.y,a.y),Us(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sr=class extends Xe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(dl(o,l.x,c.x,h.x,u.x),dl(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this}},I1=Object.freeze({__proto__:null,ArcCurve:C1,CatmullRomCurve3:R1,CubicBezierCurve:tr,CubicBezierCurve3:P1,EllipseCurve:is,LineCurve:er,LineCurve3:ss,QuadraticBezierCurve:nr,QuadraticBezierCurve3:ir,SplineCurve:sr}),fi=class extends Xe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new I1[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new I1[s.type]().fromJSON(s))}return this}},rr=class extends fi{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new er(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new nr(this.currentPoint.clone(),new Q(t,e),new Q(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new tr(this.currentPoint.clone(),new Q(t,e),new Q(n,s),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new is(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pi=class extends rr{constructor(t){super(t),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new rr().fromJSON(s))}return this}};function cu(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uc(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=pu(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let p=i[d],g=i[d+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ar(r,a,e,o,l,c,0),a}function uc(i,t,e,n,s){let r;if(s===Eu(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=fl(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=fl(a/n|0,i[a],i[a+1],r);return r&&rs(r,r.next)&&(lr(r),r=r.next),r}function mi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rs(e,e.next)||ue(e.prev,e,e.next)===0)){if(lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(i,t,e,n,s,r,a){if(!i)return;!a&&r&&yu(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?uu(i,n,s,r):hu(i)){t.push(l.i,i.i,c.i),lr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=du(mi(i),t),ar(i,t,e,n,s,r,2)):a===2&&fu(i,t,e,n,s,r):ar(mi(i),t,e,n,s,r,1);break}}}function hu(i){let t=i.prev,e=i,n=i.next;if(ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Is(s,o,r,l,a,c,g.x,g.y)&&ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function uu(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(h,u,d),y=Math.max(o,l,c),m=Math.max(h,u,d),f=No(p,g,t,e,n),T=No(y,m,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=f&&x&&x.z<=T;){if(v.x>=p&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Is(o,h,l,u,c,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Is(o,h,l,u,c,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Is(o,h,l,u,c,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=T;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Is(o,h,l,u,c,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function du(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rs(n,s)&&fc(n,e,e.next,s)&&or(n,s)&&or(s,n)&&(t.push(n.i,e.i,s.i),lr(e),lr(e.next),e=i=s),e=e.next}while(e!==i);return mi(e)}function fu(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Su(a,o)){let l=pc(a,o);a=mi(a,a.next),l=mi(l,l.next),ar(a,t,e,n,s,r,0),ar(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function pu(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=uc(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mu(c))}s.sort(mu);for(let r=0;r<s.length;r++)e=gu(s[r],e);return e}function mu(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gu(i,t){let e=_u(i,t);if(!e)return t;let n=pc(e,i);return mi(n,n.next),mi(e,e.next)}function _u(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rs(i,e))return e;do{if(rs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&dc(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);or(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&xu(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function xu(i,t){return ue(i.prev,i,t.prev)<0&&ue(t.next,i,i.next)<0}function yu(i,t,e,n){let s=i;do s.z===0&&(s.z=No(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vu(s)}function vu(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function No(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function dc(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Is(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&dc(i,t,e,n,s,r,a,o)}function Su(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bu(i,t)&&(or(i,t)&&or(t,i)&&Tu(i,t)&&(ue(i.prev,i,t.prev)||ue(i,t.prev,t))||rs(i,t)&&ue(i.prev,i,i.next)>0&&ue(t.prev,t,t.next)>0)}function ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rs(i,t){return i.x===t.x&&i.y===t.y}function fc(i,t,e,n){let s=c1(ue(i,t,e)),r=c1(ue(i,t,n)),a=c1(ue(e,n,i)),o=c1(ue(e,n,t));return!!(s!==r&&a!==o||s===0&&l1(i,e,t)||r===0&&l1(i,n,t)||a===0&&l1(e,i,n)||o===0&&l1(e,t,n))}function l1(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function c1(i){return i>0?1:i<0?-1:0}function bu(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function or(i,t){return ue(i.prev,i,i.next)<0?ue(i,t,i.next)>=0&&ue(i,i.prev,t)>=0:ue(i,t,i.prev)<0||ue(i,i.next,t)<0}function Tu(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pc(i,t){let e=Fo(i.i,i.x,i.y),n=Fo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fl(i,t,e,n){let s=Fo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fo(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eu(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Oo=class{static triangulate(t,e,n=2){return cu(t,e,n)}},pn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];pl(t),ml(n,t);let a=t.length;e.forEach(pl);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ml(n,e[l]);let o=Oo.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function pl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ml(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var cr=class i extends Se{constructor(t=new pi([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:wu,v,x=!1,A,w,R,I;f&&(v=f.getSpacedPoints(h),x=!0,d=!1,A=f.computeFrenetFrames(h,!1),w=new D,R=new D,I=new D),d||(m=0,p=0,g=0,y=0);let b=o.extractPoints(c),M=b.shape,P=b.holes;if(!pn.isClockWise(M)){M=M.reverse();for(let tt=0,$=P.length;tt<$;tt++){let J=P[tt];pn.isClockWise(J)&&(P[tt]=J.reverse())}}function k(tt){let J=10000000000000001e-36,Z=tt[0];for(let ct=1;ct<=tt.length;ct++){let it=ct%tt.length,ht=tt[it],Ft=ht.x-Z.x,Nt=ht.y-Z.y,E=Ft*Ft+Nt*Nt,_=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(Z.x),Math.abs(Z.y)),F=J*_*_;if(E<=F){tt.splice(it,1),ct--;continue}Z=ht}}k(M),P.forEach(k);let W=P.length,q=M;for(let tt=0;tt<W;tt++){let $=P[tt];M=M.concat($)}function G(tt,$,J){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector($,J)}let nt=M.length;function H(tt,$,J){let Z,ct,it,ht=tt.x-$.x,Ft=tt.y-$.y,Nt=J.x-tt.x,E=J.y-tt.y,_=ht*ht+Ft*Ft,F=ht*E-Ft*Nt;if(Math.abs(F)>Number.EPSILON){let V=Math.sqrt(_),j=Math.sqrt(Nt*Nt+E*E),X=$.x-Ft/V,At=$.y+ht/V,lt=J.x-E/j,Tt=J.y+Nt/j,Et=((lt-X)*E-(Tt-At)*Nt)/(ht*E-Ft*Nt);Z=X+ht*Et-tt.x,ct=At+Ft*Et-tt.y;let st=Z*Z+ct*ct;if(st<=2)return new Q(Z,ct);it=Math.sqrt(st/2)}else{let V=!1;ht>Number.EPSILON?Nt>Number.EPSILON&&(V=!0):ht<-Number.EPSILON?Nt<-Number.EPSILON&&(V=!0):Math.sign(Ft)===Math.sign(E)&&(V=!0),V?(Z=-Ft,ct=ht,it=Math.sqrt(_)):(Z=ht,ct=Ft,it=Math.sqrt(_/2))}return new Q(Z/it,ct/it)}let ut=[];for(let tt=0,$=q.length,J=$-1,Z=tt+1;tt<$;tt++,J++,Z++)J===$&&(J=0),Z===$&&(Z=0),ut[tt]=H(q[tt],q[J],q[Z]);let _t=[],vt,Bt=ut.concat();for(let tt=0,$=W;tt<$;tt++){let J=P[tt];vt=[];for(let Z=0,ct=J.length,it=ct-1,ht=Z+1;Z<ct;Z++,it++,ht++)it===ct&&(it=0),ht===ct&&(ht=0),vt[Z]=H(J[Z],J[it],J[ht]);_t.push(vt),Bt=Bt.concat(vt)}let Yt;if(m===0)Yt=pn.triangulateShape(q,P);else{let tt=[],$=[];for(let J=0;J<m;J++){let Z=J/m,ct=p*Math.cos(Z*Math.PI/2),it=g*Math.sin(Z*Math.PI/2)+y;for(let ht=0,Ft=q.length;ht<Ft;ht++){let Nt=G(q[ht],ut[ht],it);Rt(Nt.x,Nt.y,-ct),Z===0&&tt.push(Nt)}for(let ht=0,Ft=W;ht<Ft;ht++){let Nt=P[ht];vt=_t[ht];let E=[];for(let _=0,F=Nt.length;_<F;_++){let V=G(Nt[_],vt[_],it);Rt(V.x,V.y,-ct),Z===0&&E.push(V)}Z===0&&$.push(E)}}Yt=pn.triangulateShape(tt,$)}let Qt=Yt.length,Zt=g+y;for(let tt=0;tt<nt;tt++){let $=d?G(M[tt],Bt[tt],Zt):M[tt];x?(R.copy(A.normals[0]).multiplyScalar($.x),w.copy(A.binormals[0]).multiplyScalar($.y),I.copy(v[0]).add(R).add(w),Rt(I.x,I.y,I.z)):Rt($.x,$.y,0)}for(let tt=1;tt<=h;tt++)for(let $=0;$<nt;$++){let J=d?G(M[$],Bt[$],Zt):M[$];x?(R.copy(A.normals[tt]).multiplyScalar(J.x),w.copy(A.binormals[tt]).multiplyScalar(J.y),I.copy(v[tt]).add(R).add(w),Rt(I.x,I.y,I.z)):Rt(J.x,J.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let $=tt/m,J=p*Math.cos($*Math.PI/2),Z=g*Math.sin($*Math.PI/2)+y;for(let ct=0,it=q.length;ct<it;ct++){let ht=G(q[ct],ut[ct],Z);Rt(ht.x,ht.y,u+J)}for(let ct=0,it=P.length;ct<it;ct++){let ht=P[ct];vt=_t[ct];for(let Ft=0,Nt=ht.length;Ft<Nt;Ft++){let E=G(ht[Ft],vt[Ft],Z);x?Rt(E.x,E.y+v[h-1].y,v[h-1].x+J):Rt(E.x,E.y,u+J)}}}Y(),et();function Y(){let tt=s.length/3;if(d){let $=0,J=nt*$;for(let Z=0;Z<Qt;Z++){let ct=Yt[Z];bt(ct[2]+J,ct[1]+J,ct[0]+J)}$=h+m*2,J=nt*$;for(let Z=0;Z<Qt;Z++){let ct=Yt[Z];bt(ct[0]+J,ct[1]+J,ct[2]+J)}}else{for(let $=0;$<Qt;$++){let J=Yt[$];bt(J[2],J[1],J[0])}for(let $=0;$<Qt;$++){let J=Yt[$];bt(J[0]+nt*h,J[1]+nt*h,J[2]+nt*h)}}n.addGroup(tt,s.length/3-tt,0)}function et(){let tt=s.length/3,$=0;yt(q,$),$+=q.length;for(let J=0,Z=P.length;J<Z;J++){let ct=P[J];yt(ct,$),$+=ct.length}n.addGroup(tt,s.length/3-tt,1)}function yt(tt,$){let J=tt.length;for(;--J>=0;){let Z=J,ct=J-1;ct<0&&(ct=tt.length-1);for(let it=0,ht=h+m*2;it<ht;it++){let Ft=nt*it,Nt=nt*(it+1),E=$+Z+Ft,_=$+ct+Ft,F=$+ct+Nt,V=$+Z+Nt;Xt(E,_,F,V)}}}function Rt(tt,$,J){l.push(tt),l.push($),l.push(J)}function bt(tt,$,J){re(tt),re($),re(J);let Z=s.length/3,ct=T.generateTopUV(n,s,Z-3,Z-2,Z-1);C(ct[0]),C(ct[1]),C(ct[2])}function Xt(tt,$,J,Z){re(tt),re($),re(Z),re($),re(J),re(Z);let ct=s.length/3,it=T.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);C(it[0]),C(it[1]),C(it[3]),C(it[1]),C(it[2]),C(it[3])}function re(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function C(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Au(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new I1[s.type]().fromJSON(s)),new i(n,t.options)}},wu={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Q(r,a),new Q(o,l),new Q(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Q(a,1-l),new Q(c,1-u),new Q(d,1-g),new Q(y,1-f)]:[new Q(o,1-l),new Q(h,1-u),new Q(p,1-g),new Q(m,1-f)]}};function Au(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yn=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],y=[],m=[];for(let f=0;f<h;f++){let T=f*d-a;for(let v=0;v<c;v++){let x=v*u-r;g.push(x,-T,0),y.push(0,0,1),m.push(v/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<o;T++){let v=T+c*f,x=T+c*(f+1),A=T+1+c*(f+1),w=T+1+c*f;p.push(v,x,w),p.push(x,A,w)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var hr=class i extends Se{constructor(t=new pi([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),p=d.shape,g=d.holes;pn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let T=g[m];pn.isClockWise(T)===!0&&(g[m]=T.reverse())}let y=pn.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let T=g[m];p=p.concat(T)}for(let m=0,f=p.length;m<f;m++){let T=p[m];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let m=0,f=y.length;m<f;m++){let T=y[m],v=T[0]+u,x=T[1]+u,A=T[2]+u;n.push(v,x,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Cu(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Cu(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ur=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,p=[],g=[],y=[],m=[];for(let f=0;f<=n;f++){let T=[],v=f/n,x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let w=A/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(w+x,1-v),T.push(c++)}h.push(T)}for(let f=0;f<n;f++)for(let T=0;T<e;T++){let v=h[f][T+1],x=h[f][T],A=h[f+1][T],w=h[f+1][T+1];(f!==0||a>0)&&p.push(v,x,w),(f!==n-1||l<Math.PI)&&p.push(x,A,w)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dr=class i extends Se{constructor(t=new ir(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new Q,h=new D,u=[],d=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function y(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),T(),f()}function m(v){h=t.getPointAt(v/e,h);let x=a.normals[v],A=a.binormals[v];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,I=Math.sin(R),b=-Math.cos(R);l.x=b*x.x+I*A.x,l.y=b*x.y+I*A.y,l.z=b*x.z+I*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let A=(s+1)*(v-1)+(x-1),w=(s+1)*v+(x-1),R=(s+1)*v+x,I=(s+1)*(v-1)+x;g.push(A,w,I),g.push(w,R,I)}}function T(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)c.x=v/e,c.y=x/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new I1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var fr=class extends xn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var pr=class extends xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=e0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=j1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},D1=class extends xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},L1=class extends xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function h1(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ru(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},U1=class extends gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Po,endingEnd:Po}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Io:r=t,o=2*e-n;break;case Do:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Io:a=t,l=2*n-e;break;case Do:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,f=-d*m+2*d*y-d*g,T=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-p)*m+(1.5+p)*y+.5*g,x=p*m-p*y;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+T*a[c+A]+v*a[l+A]+x*a[u+A];return r}},N1=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},F1=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=h1(e,this.TimeBufferType),this.values=h1(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:h1(t.times,Array),values:h1(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new F1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new N1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new U1(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case g1:e=this.InterpolantFactoryMethodLinear;break;case u1:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return g1;case this.InterpolantFactoryMethodSmooth:return u1}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ru(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===u1,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qe.prototype.ValueTypeName="";qe.prototype.TimeBufferType=Float32Array;qe.prototype.ValueBufferType=Float32Array;qe.prototype.DefaultInterpolation=g1;var Zn=class extends qe{constructor(t,e,n){super(t,e,n)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=Fs;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var O1=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};O1.prototype.ValueTypeName="color";var B1=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};B1.prototype.ValueTypeName="number";var z1=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ke.slerpFlat(r,0,a,c-o,a,c,l);return r}},mr=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new z1(this.times,this.values,this.getValueSize(),t)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends qe{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=Fs;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var k1=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};k1.prototype.ValueTypeName="vector";var V1=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mc=new V1,H1=class{constructor(t){this.manager=t!==void 0?t:mc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};H1.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},_r=class extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ro=new se,gl=new D,_l=new D,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;gl.setFromMatrixPosition(t.matrixWorld),e.position.copy(gl),_l.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_l),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _i=class extends Gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zo=class extends Bo{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new zo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var G1=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var c0="\\[\\]\\.:\\/",Pu=new RegExp("["+c0+"]","g"),h0="[^"+c0+"]",Iu="[^"+c0.replace("\\.","")+"]",Du=/((?:WC+[\/:])*)/.source.replace("WC",h0),Lu=/(WCOD+)?/.source.replace("WCOD",Iu),Uu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",h0),Nu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",h0),Fu=new RegExp("^"+Du+Lu+Uu+Nu+"$"),Ou=["material","materials","bones","map"],ko=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pu,"")}static parseTrackName(t){let e=Fu.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ou.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=ko;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F2=new Float32Array(1);var xl=new se,yr=class{constructor(t,e,n=0,s=1/0){this.ray=new Xn(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Qi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xl),this}intersectObject(t,e=!0,n=[]){return Vo(t,this,n,e),n.sort(yl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vo(t[s],this,n,e);return n.sort(yl),n}};function yl(i,t){return i.distance-t.distance}function Vo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Vo(r[a],t,e,!0)}}var as=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ht(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var vl=new Q,vr=class{constructor(t=new Q(1/0,1/0),e=new Q(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vl.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vl).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Mr=class extends mn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function u0(i,t,e,n){let s=Bu(n);switch(e){case jo:return i*t;case ra:return i*t/s.components*s.byteLength;case aa:return i*t/s.components*s.byteLength;case t0:return i*t*2/s.components*s.byteLength;case oa:return i*t*2/s.components*s.byteLength;case Qo:return i*t*3/s.components*s.byteLength;case Qe:return i*t*4/s.components*s.byteLength;case la:return i*t*4/s.components*s.byteLength;case Tr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:case da:return Math.max(i,16)*Math.max(t,8)/4;case ca:case ua:return Math.max(i,8)*Math.max(t,8)/2;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pa:case Ia:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16;case La:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Na:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bu(i){switch(i){case cn:case Zo:return{byteLength:1,components:1};case os:case Jo:case ls:return{byteLength:2,components:1};case ia:case sa:return{byteLength:2,components:4};case Qn:case na:case hn:return{byteLength:4,components:1};case $o:case Ko:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ku(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let y=u[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Vu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hu=`#ifdef USE_ALPHAHASH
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
#endif`,Gu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yu=`#ifdef USE_AOMAP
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
#endif`,Zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ju=`#ifdef USE_BATCHING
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
#endif`,$u=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t8=`#ifdef USE_IRIDESCENCE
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
#endif`,e8=`#ifdef USE_BUMPMAP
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
#endif`,n8=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i8=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s8=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r8=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a8=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o8=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l8=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c8=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h8=`#define PI 3.141592653589793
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
} // validated`,u8=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d8=`vec3 transformedNormal = objectNormal;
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
#endif`,f8=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p8=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m8=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g8=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_8="gl_FragColor = linearToOutputTexel( gl_FragColor );",x8=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y8=`#ifdef USE_ENVMAP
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
#endif`,v8=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M8=`#ifdef USE_ENVMAP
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
#endif`,S8=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b8=`#ifdef USE_ENVMAP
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
#endif`,T8=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E8=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w8=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A8=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C8=`#ifdef USE_GRADIENTMAP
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
}`,R8=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P8=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I8=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D8=`uniform bool receiveShadow;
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
#endif`,L8=`#ifdef USE_ENVMAP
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
#endif`,U8=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N8=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F8=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O8=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B8=`PhysicalMaterial material;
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
#endif`,z8=`struct PhysicalMaterial {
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
}`,k8=`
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
#endif`,V8=`#if defined( RE_IndirectDiffuse )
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
#endif`,H8=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G8=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W8=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X8=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q8=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y8=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z8=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J8=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$8=`#if defined( USE_POINTS_UV )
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
#endif`,K8=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j8=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q8=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t9=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e9=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n9=`#ifdef USE_MORPHTARGETS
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
#endif`,i9=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s9=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r9=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a9=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o9=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l9=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c9=`#ifdef USE_NORMALMAP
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
#endif`,h9=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u9=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d9=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f9=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p9=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m9=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g9=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_9=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x9=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y9=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v9=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M9=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S9=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,b9=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T9=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E9=`float getShadowMask() {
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
}`,w9=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A9=`#ifdef USE_SKINNING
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
#endif`,C9=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R9=`#ifdef USE_SKINNING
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
#endif`,P9=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I9=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D9=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L9=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U9=`#ifdef USE_TRANSMISSION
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
#endif`,N9=`#ifdef USE_TRANSMISSION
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
#endif`,F9=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O9=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B9=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z9=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k9=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V9=`uniform sampler2D t2D;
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
}`,H9=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G9=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W9=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X9=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q9=`#include <common>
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
}`,Y9=`#if DEPTH_PACKING == 3200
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
}`,Z9=`#define DISTANCE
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
}`,J9=`#define DISTANCE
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
}`,$9=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K9=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j9=`uniform float scale;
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
}`,Q9=`uniform vec3 diffuse;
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
}`,td=`#include <common>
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
}`,ed=`uniform vec3 diffuse;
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
}`,nd=`#define LAMBERT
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
}`,id=`#define LAMBERT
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
}`,sd=`#define MATCAP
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
}`,rd=`#define MATCAP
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
}`,ad=`#define NORMAL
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
}`,od=`#define NORMAL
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
}`,ld=`#define PHONG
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
}`,cd=`#define PHONG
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
}`,hd=`#define STANDARD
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
}`,ud=`#define STANDARD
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
}`,dd=`#define TOON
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
}`,fd=`#define TOON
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
}`,pd=`uniform float size;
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
}`,md=`uniform vec3 diffuse;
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
}`,gd=`#include <common>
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
}`,_d=`uniform vec3 color;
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
}`,xd=`uniform float rotation;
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
}`,yd=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Vu,alphahash_pars_fragment:Hu,alphamap_fragment:Gu,alphamap_pars_fragment:Wu,alphatest_fragment:Xu,alphatest_pars_fragment:qu,aomap_fragment:Yu,aomap_pars_fragment:Zu,batching_pars_vertex:Ju,batching_vertex:$u,begin_vertex:Ku,beginnormal_vertex:ju,bsdfs:Qu,iridescence_fragment:t8,bumpmap_pars_fragment:e8,clipping_planes_fragment:n8,clipping_planes_pars_fragment:i8,clipping_planes_pars_vertex:s8,clipping_planes_vertex:r8,color_fragment:a8,color_pars_fragment:o8,color_pars_vertex:l8,color_vertex:c8,common:h8,cube_uv_reflection_fragment:u8,defaultnormal_vertex:d8,displacementmap_pars_vertex:f8,displacementmap_vertex:p8,emissivemap_fragment:m8,emissivemap_pars_fragment:g8,colorspace_fragment:_8,colorspace_pars_fragment:x8,envmap_fragment:y8,envmap_common_pars_fragment:v8,envmap_pars_fragment:M8,envmap_pars_vertex:S8,envmap_physical_pars_fragment:L8,envmap_vertex:b8,fog_vertex:T8,fog_pars_vertex:E8,fog_fragment:w8,fog_pars_fragment:A8,gradientmap_pars_fragment:C8,lightmap_pars_fragment:R8,lights_lambert_fragment:P8,lights_lambert_pars_fragment:I8,lights_pars_begin:D8,lights_toon_fragment:U8,lights_toon_pars_fragment:N8,lights_phong_fragment:F8,lights_phong_pars_fragment:O8,lights_physical_fragment:B8,lights_physical_pars_fragment:z8,lights_fragment_begin:k8,lights_fragment_maps:V8,lights_fragment_end:H8,logdepthbuf_fragment:G8,logdepthbuf_pars_fragment:W8,logdepthbuf_pars_vertex:X8,logdepthbuf_vertex:q8,map_fragment:Y8,map_pars_fragment:Z8,map_particle_fragment:J8,map_particle_pars_fragment:$8,metalnessmap_fragment:K8,metalnessmap_pars_fragment:j8,morphinstance_vertex:Q8,morphcolor_vertex:t9,morphnormal_vertex:e9,morphtarget_pars_vertex:n9,morphtarget_vertex:i9,normal_fragment_begin:s9,normal_fragment_maps:r9,normal_pars_fragment:a9,normal_pars_vertex:o9,normal_vertex:l9,normalmap_pars_fragment:c9,clearcoat_normal_fragment_begin:h9,clearcoat_normal_fragment_maps:u9,clearcoat_pars_fragment:d9,iridescence_pars_fragment:f9,opaque_fragment:p9,packing:m9,premultiplied_alpha_fragment:g9,project_vertex:_9,dithering_fragment:x9,dithering_pars_fragment:y9,roughnessmap_fragment:v9,roughnessmap_pars_fragment:M9,shadowmap_pars_fragment:S9,shadowmap_pars_vertex:b9,shadowmap_vertex:T9,shadowmask_pars_fragment:E9,skinbase_vertex:w9,skinning_pars_vertex:A9,skinning_vertex:C9,skinnormal_vertex:R9,specularmap_fragment:P9,specularmap_pars_fragment:I9,tonemapping_fragment:D9,tonemapping_pars_fragment:L9,transmission_fragment:U9,transmission_pars_fragment:N9,uv_pars_fragment:F9,uv_pars_vertex:O9,uv_vertex:B9,worldpos_vertex:z9,background_vert:k9,background_frag:V9,backgroundCube_vert:H9,backgroundCube_frag:G9,cube_vert:W9,cube_frag:X9,depth_vert:q9,depth_frag:Y9,distanceRGBA_vert:Z9,distanceRGBA_frag:J9,equirect_vert:$9,equirect_frag:K9,linedashed_vert:j9,linedashed_frag:Q9,meshbasic_vert:td,meshbasic_frag:ed,meshlambert_vert:nd,meshlambert_frag:id,meshmatcap_vert:sd,meshmatcap_frag:rd,meshnormal_vert:ad,meshnormal_frag:od,meshphong_vert:ld,meshphong_frag:cd,meshphysical_vert:hd,meshphysical_frag:ud,meshtoon_vert:dd,meshtoon_frag:fd,points_vert:pd,points_frag:md,shadow_vert:gd,shadow_frag:_d,sprite_vert:xd,sprite_frag:yd},ft={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Mn={basic:{uniforms:Ae([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ae([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ae([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ae([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ae([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ae([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ae([ft.points,ft.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ae([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ae([ft.common,ft.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ae([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ae([ft.sprite,ft.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ae([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ae([ft.lights,ft.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Mn.physical={uniforms:Ae([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Oa={r:0,b:0,g:0},Si=new on,vd=new se;function Md(i,t,e,n,s,r,a){let o=new kt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function y(v){let x=!1,A=g(v);A===null?f(o,l):A&&A.isColor&&(f(A,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Sr)?(h===void 0&&(h=new we(new yn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Mi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Si.copy(x.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vd.makeRotationFromEuler(Si)),h.material.toneMapped=Jt.getTransfer(A.colorSpace)!==te,(u!==A||d!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new we(new Yn(2,2),new ln({name:"BackgroundMaterial",uniforms:Mi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(A.colorSpace)!==te,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,x){v.getRGB(Oa,o0(i)),n.buffers.color.setClear(Oa.r,Oa.g,Oa.b,x,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(o,l)},render:y,addToRenderList:m,dispose:T}}function Sd(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,P,O,k,W){let q=!1,G=u(k,O,P);r!==G&&(r=G,c(r.object)),q=p(M,k,O,W),q&&g(M,k,O,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(M,P,O,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,O){let k=O.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let q=W[P.id];q===void 0&&(q={},W[P.id]=q);let G=q[k];return G===void 0&&(G=d(l()),q[k]=G),G}function d(M){let P=[],O=[],k=[];for(let W=0;W<e;W++)P[W]=0,O[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:k,object:M,attributes:{},index:null}}function p(M,P,O,k){let W=r.attributes,q=P.attributes,G=0,nt=O.getAttributes();for(let H in nt)if(nt[H].location>=0){let _t=W[H],vt=q[H];if(vt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor)),_t===void 0||_t.attribute!==vt||vt&&_t.data!==vt.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function g(M,P,O,k){let W={},q=P.attributes,G=0,nt=O.getAttributes();for(let H in nt)if(nt[H].location>=0){let _t=q[H];_t===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));let vt={};vt.attribute=_t,_t&&_t.data&&(vt.data=_t.data),W[H]=vt,G++}r.attributes=W,r.attributesNum=G,r.index=k}function y(){let M=r.newAttributes;for(let P=0,O=M.length;P<O;P++)M[P]=0}function m(M){f(M,0)}function f(M,P){let O=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;O[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),W[M]!==P&&(i.vertexAttribDivisor(M,P),W[M]=P)}function T(){let M=r.newAttributes,P=r.enabledAttributes;for(let O=0,k=P.length;O<k;O++)P[O]!==M[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function v(M,P,O,k,W,q,G){G===!0?i.vertexAttribIPointer(M,P,O,W,q):i.vertexAttribPointer(M,P,O,k,W,q)}function x(M,P,O,k){y();let W=k.attributes,q=O.getAttributes(),G=P.defaultAttributeValues;for(let nt in q){let H=q[nt];if(H.location>=0){let ut=W[nt];if(ut===void 0&&(nt==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),nt==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ut!==void 0){let _t=ut.normalized,vt=ut.itemSize,Bt=t.get(ut);if(Bt===void 0)continue;let Yt=Bt.buffer,Qt=Bt.type,Zt=Bt.bytesPerElement,Y=Qt===i.INT||Qt===i.UNSIGNED_INT||ut.gpuType===na;if(ut.isInterleavedBufferAttribute){let et=ut.data,yt=et.stride,Rt=ut.offset;if(et.isInstancedInterleavedBuffer){for(let bt=0;bt<H.locationSize;bt++)f(H.location+bt,et.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let bt=0;bt<H.locationSize;bt++)m(H.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let bt=0;bt<H.locationSize;bt++)v(H.location+bt,vt/H.locationSize,Qt,_t,yt*Zt,(Rt+vt/H.locationSize*bt)*Zt,Y)}else{if(ut.isInstancedBufferAttribute){for(let et=0;et<H.locationSize;et++)f(H.location+et,ut.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let et=0;et<H.locationSize;et++)m(H.location+et);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let et=0;et<H.locationSize;et++)v(H.location+et,vt/H.locationSize,Qt,_t,vt*Zt,vt/H.locationSize*et*Zt,Y)}}else if(G!==void 0){let _t=G[nt];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(H.location,_t);break;case 3:i.vertexAttrib3fv(H.location,_t);break;case 4:i.vertexAttrib4fv(H.location,_t);break;default:i.vertexAttrib1fv(H.location,_t)}}}}T()}function A(){I();for(let M in n){let P=n[M];for(let O in P){let k=P[O];for(let W in k)h(k[W].object),delete k[W];delete P[O]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let O in P){let k=P[O];for(let W in k)h(k[W].object),delete k[W];delete P[O]}delete n[M.id]}function R(M){for(let P in n){let O=n[P];if(O[M.id]===void 0)continue;let k=O[M.id];for(let W in k)h(k[W].object),delete k[W];delete O[M.id]}}function I(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function bd(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*d[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Td(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Qe&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==hn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function Ed(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $e,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,v=T*4,x=f.clippingState||null;l.value=x,x=h(g,d,v,p);for(let A=0;A!==v;++A)x[A]=e[A];f.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let f=p+y*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,x=p;v!==y;++v,x+=4)a.copy(u[v]).applyMatrix4(T,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function wd(i){let t=new WeakMap;function e(a,o){return o===Q1?a.mapping=xi:o===ta&&(a.mapping=yi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Q1||o===ta)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new M1(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ds=4,gc=[.125,.215,.35,.446,.526,.582],Ei=20,d0=new _i,_c=new kt,f0=null,p0=0,m0=0,g0=!1,Ti=(1+Math.sqrt(5))/2,us=1/Ti,xc=[new D(-Ti,us,0),new D(Ti,us,0),new D(-us,0,Ti),new D(us,0,Ti),new D(0,Ti,-us),new D(0,Ti,us),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ad=new D,ka=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ad}=r;f0=this._renderer.getRenderTarget(),p0=this._renderer.getActiveCubeFace(),m0=this._renderer.getActiveMipmapLevel(),g0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(f0,p0,m0),this._renderer.xr.enabled=g0,t.scissorTest=!1,Ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xi||t.mapping===yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),f0=this._renderer.getRenderTarget(),p0=this._renderer.getActiveCubeFace(),m0=this._renderer.getActiveMipmapLevel(),g0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:ls,format:Qe,colorSpace:di,depthBuffer:!1},s=yc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cd(r)),this._blurMaterial=Rd(r,t,e)}return s}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,d0)}_sceneToCubeUV(t,e,n,s,r){let l=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(_c),u.toneMapping=Ln,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new qn({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),m=new we(new yn,y),f=!1,T=t.background;T?T.isColor&&(y.color.copy(T),t.background=null,f=!0):(y.color.copy(_c),f=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let A=this._cubeSize;Ba(s,x*A,v>2?A:0,A,A),u.setRenderTarget(s),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=T}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xi||t.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ba(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,d0)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xc[(s-r-1)%xc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new we(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);let f=[],T=0;for(let R=0;R<Ei;++R){let I=R/y,b=Math.exp(-I*I/2);f.push(b),R===0?T+=b:R<m&&(T+=2*b)}for(let R=0;R<f.length;R++)f[R]=f[R]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let x=this._sizeLods[s],A=3*x*(s>v-ds?s-v+ds:0),w=4*(this._cubeSize-x);Ba(e,A,w,3*x,2*x),l.setRenderTarget(e),l.render(u,d0)}};function Cd(i){let t=[],e=[],n=[],s=i,r=i-ds+1+gc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ds?l=gc[a-i+ds-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,m=2,f=1,T=new Float32Array(y*g*p),v=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let w=0;w<p;w++){let R=w%3*2/3-1,I=w>2?0:-1,b=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];T.set(b,y*g*w),v.set(d,m*g*w);let M=[w,w,w,w,w,w];x.set(M,f*g*w)}let A=new Se;A.setAttribute("position",new Ne(T,y)),A.setAttribute("uv",new Ne(v,m)),A.setAttribute("faceIndex",new Ne(x,f)),t.push(A),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yc(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=Sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rd(i,t,e){let n=new Float32Array(Ei),s=new D(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:w0(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function vc(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:w0(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Mc(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:w0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function w0(){return`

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
	`}function Pd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Q1||l===ta,h=l===xi||l===yi;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ka(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ka(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Id(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ki("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Dd(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let T=p.array;y=p.version;for(let v=0,x=T.length;v<x;v+=3){let A=T[v+0],w=T[v+1],R=T[v+2];d.push(A,w,w,R,R,A)}}else if(g!==void 0){let T=g.array;y=g.version;for(let v=0,x=T.length/3-1;v<x;v+=3){let A=v+0,w=v+1,R=v+2;d.push(A,w,w,R,R,A)}}else return;let m=new(a0(d)?Hs:Vs)(d,1);m.version=y;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ld(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*y[T];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ud(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Nd(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=o.attributes.position.count*v,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*A*4*u),R=new ks(w,x,A,u);R.type=hn,R.needsUpdate=!0;let I=v*4;for(let M=0;M<u;M++){let P=m[M],O=f[M],k=T[M],W=x*A*4*M;for(let q=0;q<P.count;q++){let G=q*I;p===!0&&(s.fromBufferAttribute(P,q),w[W+G+0]=s.x,w[W+G+1]=s.y,w[W+G+2]=s.z,w[W+G+3]=0),g===!0&&(s.fromBufferAttribute(O,q),w[W+G+4]=s.x,w[W+G+5]=s.y,w[W+G+6]=s.z,w[W+G+7]=0),y===!0&&(s.fromBufferAttribute(k,q),w[W+G+8]=s.x,w[W+G+9]=s.y,w[W+G+10]=s.z,w[W+G+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Q(x,A)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Fd(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var kc=new Ie,Sc=new $s(1,1),Vc=new ks,Hc=new y1,Gc=new Ws,bc=[],Tc=[],Ec=new Float32Array(16),wc=new Float32Array(9),Ac=new Float32Array(4);function ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bc[s];if(r===void 0&&(r=new Float32Array(s),bc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ha(i,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Od(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function zd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function kd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Vd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;Ac.set(n),i.uniformMatrix2fv(this.addr,!1,Ac),ye(e,n)}}function Hd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;wc.set(n),i.uniformMatrix3fv(this.addr,!1,wc),ye(e,n)}}function Gd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(xe(e,n))return;Ec.set(n),i.uniformMatrix4fv(this.addr,!1,Ec),ye(e,n)}}function Wd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function qd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Yd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function Zd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function $d(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function Kd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function jd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sc.compareFunction=n0,r=Sc):r=kc,e.setTexture2D(t||r,s)}function Qd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hc,s)}function t7(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gc,s)}function e7(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vc,s)}function n7(i){switch(i){case 5126:return Od;case 35664:return Bd;case 35665:return zd;case 35666:return kd;case 35674:return Vd;case 35675:return Hd;case 35676:return Gd;case 5124:case 35670:return Wd;case 35667:case 35671:return Xd;case 35668:case 35672:return qd;case 35669:case 35673:return Yd;case 5125:return Zd;case 36294:return Jd;case 36295:return $d;case 36296:return Kd;case 35678:case 36198:case 36298:case 36306:case 35682:return jd;case 35679:case 36299:case 36307:return Qd;case 35680:case 36300:case 36308:case 36293:return t7;case 36289:case 36303:case 36311:case 36292:return e7}}function i7(i,t){i.uniform1fv(this.addr,t)}function s7(i,t){let e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function r7(i,t){let e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function a7(i,t){let e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function o7(i,t){let e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l7(i,t){let e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c7(i,t){let e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h7(i,t){i.uniform1iv(this.addr,t)}function u7(i,t){i.uniform2iv(this.addr,t)}function d7(i,t){i.uniform3iv(this.addr,t)}function f7(i,t){i.uniform4iv(this.addr,t)}function p7(i,t){i.uniform1uiv(this.addr,t)}function m7(i,t){i.uniform2uiv(this.addr,t)}function g7(i,t){i.uniform3uiv(this.addr,t)}function _7(i,t){i.uniform4uiv(this.addr,t)}function x7(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||kc,r[a])}function y7(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hc,r[a])}function v7(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Gc,r[a])}function M7(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vc,r[a])}function S7(i){switch(i){case 5126:return i7;case 35664:return s7;case 35665:return r7;case 35666:return a7;case 35674:return o7;case 35675:return l7;case 35676:return c7;case 5124:case 35670:return h7;case 35667:case 35671:return u7;case 35668:case 35672:return d7;case 35669:case 35673:return f7;case 5125:return p7;case 36294:return m7;case 36295:return g7;case 36296:return _7;case 35678:case 36198:case 36298:case 36306:case 35682:return x7;case 35679:case 36299:case 36307:return y7;case 35680:case 36300:case 36308:case 36293:return v7;case 36289:case 36303:case 36311:case 36292:return M7}}var x0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n7(e.type)}},y0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S7(e.type)}},v0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_0=/(\w+)(\])?(\[|\.)?/g;function Cc(i,t){i.seq.push(t),i.map[t.id]=t}function b7(i,t,e){let n=i.name,s=n.length;for(_0.lastIndex=0;;){let r=_0.exec(n),a=_0.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cc(e,c===void 0?new x0(o,i,t):new y0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new v0(o),Cc(e,u)),e=u}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);b7(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Rc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var T7=37297,E7=0;function w7(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pc=new zt;function A7(i){Jt._getMatrix(Pc,Jt.workingColorSpace,i);let t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Os:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ic(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+w7(i.getShaderSource(t),o)}else return r}function C7(i,t){let e=A7(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function R7(i,t){let e;switch(t){case Gl:e="Linear";break;case Wl:e="Reinhard";break;case Xl:e="Cineon";break;case ql:e="ACESFilmic";break;case Zl:e="AgX";break;case Jl:e="Neutral";break;case Yl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var za=new D;function P7(){Jt.getLuminanceCoefficients(za);let i=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I7(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function D7(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L7(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Cr(i){return i!==""}function Dc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U7=/^[ \t]*#include +<([\w\d./]+)>/gm;function M0(i){return i.replace(U7,F7)}var N7=new Map;function F7(i,t){let e=Gt[t];if(e===void 0){let n=N7.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return M0(e)}var O7=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(i){return i.replace(O7,B7)}function B7(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function z7(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Go?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===W1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function k7(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xi:case yi:t="ENVMAP_TYPE_CUBE";break;case Sr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V7(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===yi&&(t="ENVMAP_MODE_REFRACTION"),t}function H7(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case j1:t="ENVMAP_BLENDING_MULTIPLY";break;case Vl:t="ENVMAP_BLENDING_MIX";break;case Hl:t="ENVMAP_BLENDING_ADD";break}return t}function G7(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function W7(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=z7(e),c=k7(e),h=V7(e),u=H7(e),d=G7(e),p=I7(e),g=D7(r),y=s.createProgram(),m,f,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),f.length>0&&(f+=`
`)):(m=[Nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),f=[Nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?R7("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,C7("linearToOutputTexel",e.outputColorSpace),P7(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),a=M0(a),a=Dc(a,e),a=Lc(a,e),o=M0(o),o=Dc(o,e),o=Lc(o,e),a=Uc(a),o=Uc(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===i0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===i0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=T+m+a,x=T+f+o,A=Rc(s,s.VERTEX_SHADER,v),w=Rc(s,s.FRAGMENT_SHADER,x);s.attachShader(y,A),s.attachShader(y,w),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",k=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(w)||"",q=O.trim(),G=k.trim(),nt=W.trim(),H=!0,ut=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,w);else{let _t=Ic(s,A,"vertex"),vt=Ic(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+_t+`
`+vt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||nt==="")&&(ut=!1);ut&&(P.diagnostics={runnable:H,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:nt,prefix:f}})}s.deleteShader(A),s.deleteShader(w),I=new fs(s,y),b=L7(s,y)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,T7)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E7++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=w,this}var X7=0,S0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new b0(t),e.set(t,n)),n}},b0=class{constructor(t){this.id=X7++,this.code=t,this.usedTimes=0}};function q7(i,t,e,n,s,r,a){let o=new Qi,l=new S0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,O,k){let W=O.fog,q=k.geometry,G=b.isMeshStandardMaterial?O.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),H=nt&&nt.mapping===Sr?nt.image.height:null,ut=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let _t=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vt=_t!==void 0?_t.length:0,Bt=0;q.morphAttributes.position!==void 0&&(Bt=1),q.morphAttributes.normal!==void 0&&(Bt=2),q.morphAttributes.color!==void 0&&(Bt=3);let Yt,Qt,Zt,Y;if(ut){let jt=Mn[ut];Yt=jt.vertexShader,Qt=jt.fragmentShader}else Yt=b.vertexShader,Qt=b.fragmentShader,l.update(b),Zt=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);let et=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Rt=k.isInstancedMesh===!0,bt=k.isBatchedMesh===!0,Xt=!!b.map,re=!!b.matcap,C=!!nt,tt=!!b.aoMap,$=!!b.lightMap,J=!!b.bumpMap,Z=!!b.normalMap,ct=!!b.displacementMap,it=!!b.emissiveMap,ht=!!b.metalnessMap,Ft=!!b.roughnessMap,Nt=b.anisotropy>0,E=b.clearcoat>0,_=b.dispersion>0,F=b.iridescence>0,V=b.sheen>0,j=b.transmission>0,X=Nt&&!!b.anisotropyMap,At=E&&!!b.clearcoatMap,lt=E&&!!b.clearcoatNormalMap,Tt=E&&!!b.clearcoatRoughnessMap,Et=F&&!!b.iridescenceMap,st=F&&!!b.iridescenceThicknessMap,gt=V&&!!b.sheenColorMap,Lt=V&&!!b.sheenRoughnessMap,Ct=!!b.specularMap,pt=!!b.specularColorMap,Vt=!!b.specularIntensityMap,L=j&&!!b.transmissionMap,ot=j&&!!b.thicknessMap,dt=!!b.gradientMap,Mt=!!b.alphaMap,rt=b.alphaTest>0,K=!!b.alphaHash,wt=!!b.extensions,Ot=Ln;b.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let ae={shaderID:ut,shaderType:b.type,shaderName:b.name,vertexShader:Yt,fragmentShader:Qt,defines:b.defines,customVertexShaderID:Zt,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:bt,batchingColor:bt&&k._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&k.instanceColor!==null,instancingMorph:Rt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:di,alphaToCoverage:!!b.alphaToCoverage,map:Xt,matcap:re,envMap:C,envMapMode:C&&nt.mapping,envMapCubeUVHeight:H,aoMap:tt,lightMap:$,bumpMap:J,normalMap:Z,displacementMap:d&&ct,emissiveMap:it,normalMapObjectSpace:Z&&b.normalMapType===Ql,normalMapTangentSpace:Z&&b.normalMapType===e0,metalnessMap:ht,roughnessMap:Ft,anisotropy:Nt,anisotropyMap:X,clearcoat:E,clearcoatMap:At,clearcoatNormalMap:lt,clearcoatRoughnessMap:Tt,dispersion:_,iridescence:F,iridescenceMap:Et,iridescenceThicknessMap:st,sheen:V,sheenColorMap:gt,sheenRoughnessMap:Lt,specularMap:Ct,specularColorMap:pt,specularIntensityMap:Vt,transmission:j,transmissionMap:L,thicknessMap:ot,gradientMap:dt,opaque:b.transparent===!1&&b.blending===hi&&b.alphaToCoverage===!1,alphaMap:Mt,alphaTest:rt,alphaHash:K,combine:b.combine,mapUv:Xt&&y(b.map.channel),aoMapUv:tt&&y(b.aoMap.channel),lightMapUv:$&&y(b.lightMap.channel),bumpMapUv:J&&y(b.bumpMap.channel),normalMapUv:Z&&y(b.normalMap.channel),displacementMapUv:ct&&y(b.displacementMap.channel),emissiveMapUv:it&&y(b.emissiveMap.channel),metalnessMapUv:ht&&y(b.metalnessMap.channel),roughnessMapUv:Ft&&y(b.roughnessMap.channel),anisotropyMapUv:X&&y(b.anisotropyMap.channel),clearcoatMapUv:At&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:lt&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&y(b.sheenRoughnessMap.channel),specularMapUv:Ct&&y(b.specularMap.channel),specularColorMapUv:pt&&y(b.specularColorMap.channel),specularIntensityMapUv:Vt&&y(b.specularIntensityMap.channel),transmissionMapUv:L&&y(b.transmissionMap.channel),thicknessMapUv:ot&&y(b.thicknessMap.channel),alphaMapUv:Mt&&y(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Z||Nt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Xt||Mt),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Xt&&b.map.isVideoTexture===!0&&Jt.getTransfer(b.map.colorSpace)===te,decodeVideoTextureEmissive:it&&b.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(b.emissiveMap.colorSpace)===te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===je,flipSided:b.side===De,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:wt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&b.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(T(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function T(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){let M=g[b.type],P;if(M){let O=Mn[M];P=hc.clone(O.uniforms)}else P=b.uniforms;return P}function A(b,M){let P;for(let O=0,k=h.length;O<k;O++){let W=h[O];if(W.cacheKey===M){P=W,++P.usedTimes;break}}return P===void 0&&(P=new W7(i,M,b,r),h.push(P)),P}function w(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:I}}function Y7(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Z7(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Oc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,y,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=y,f.group=m),t++,f}function o(u,d,p,g,y,m){let f=a(u,d,p,g,y,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,y,m){let f=a(u,d,p,g,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Z7),n.length>1&&n.sort(d||Fc),s.length>1&&s.sort(d||Fc)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function J7(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Oc,i.set(n,[a])):s>=r.length?(a=new Oc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $7(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new kt};break;case"SpotLight":e={position:new D,direction:new D,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function K7(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var j7=0;function Q7(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t2(i){let t=new $7,e=K7(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new se,a=new se;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,T=0,v=0,x=0,A=0,w=0,R=0;c.sort(Q7);for(let b=0,M=c.length;b<M;b++){let P=c[b],O=P.color,k=P.intensity,W=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*k,u+=O.g*k,d+=O.b*k;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],k);R++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,H=e.get(P);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=P.shadow.matrix,T++}n.directional[p]=G,p++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(O).multiplyScalar(k),G.distance=W,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[y]=G;let nt=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,nt.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[y]=nt.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=q,x++}y++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(O).multiplyScalar(k),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let nt=P.shadow,H=e.get(P);H.shadowIntensity=nt.intensity,H.shadowBias=nt.bias,H.shadowNormalBias=nt.normalBias,H.shadowRadius=nt.radius,H.shadowMapSize=nt.mapSize,H.shadowCameraNear=nt.camera.near,H.shadowCameraFar=nt.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(k),G.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==T||I.numPointShadows!==v||I.numSpotShadows!==x||I.numSpotMaps!==A||I.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=y,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=T,I.numPointShadows=v,I.numSpotShadows=x,I.numSpotMaps=A,I.numLightProbes=R,n.version=j7++)}function l(c,h){let u=0,d=0,p=0,g=0,y=0,m=h.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){let v=c[f];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function Bc(i){let t=new t2(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function e2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bc(i),t.set(s,[o])):r>=a.length?(o=new Bc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var n2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i2=`uniform sampler2D shadow_pass;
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
}`;function s2(i,t,e){let n=new es,s=new Q,r=new Q,a=new de,o=new D1({depthPacking:jl}),l=new L1,c={},h=e.maxTextureSize,u={[Pn]:De,[De]:Pn,[je]:je},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:n2,fragmentShader:i2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new we(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Go;let f=this.type;this.render=function(w,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Dn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=f!==vn&&this.type===vn,W=f===vn&&this.type!==vn;for(let q=0,G=w.length;q<G;q++){let nt=w[q],H=nt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ut=H.getFrameExtents();if(s.multiply(ut),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,H.mapSize.y=r.y)),H.map===null||k===!0||W===!0){let vt=this.type!==vn?{minFilter:Fe,magFilter:Fe}:{};H.map!==null&&H.map.dispose(),H.map=new gn(s.x,s.y,vt),H.map.texture.name=nt.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let _t=H.getViewportCount();for(let vt=0;vt<_t;vt++){let Bt=H.getViewport(vt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),O.viewport(a),H.updateMatrices(nt,vt),n=H.getFrustum(),x(R,I,H.camera,nt,this.type)}H.isPointLightShadow!==!0&&this.type===vn&&T(H,I),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,P)};function T(w,R){let I=t.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,I,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,I,p,y,null)}function v(w,R,I,b){let M=null,P=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let O=M.uuid,k=R.uuid,W=c[O];W===void 0&&(W={},c[O]=W);let q=W[k];q===void 0&&(q=M.clone(),W[k]=q,R.addEventListener("dispose",A)),M=q}if(M.visible=R.visible,M.wireframe=R.wireframe,b===vn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=I}return M}function x(w,R,I,b,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===vn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let k=t.update(w),W=w.material;if(Array.isArray(W)){let q=k.groups;for(let G=0,nt=q.length;G<nt;G++){let H=q[G],ut=W[H.materialIndex];if(ut&&ut.visible){let _t=v(w,ut,b,M);w.onBeforeShadow(i,w,R,I,k,_t,H),i.renderBufferDirect(I,null,k,_t,w,H),w.onAfterShadow(i,w,R,I,k,_t,H)}}}else if(W.visible){let q=v(w,W,b,M);w.onBeforeShadow(i,w,R,I,k,q,null),i.renderBufferDirect(I,null,k,q,w,null),w.onAfterShadow(i,w,R,I,k,q,null)}}let O=w.children;for(let k=0,W=O.length;k<W;k++)x(O[k],R,I,b,M)}function A(w){w.target.removeEventListener("dispose",A);for(let I in c){let b=c[I],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var r2={[X1]:q1,[Y1]:$1,[Z1]:K1,[ui]:J1,[q1]:X1,[$1]:Y1,[K1]:Z1,[J1]:ui};function a2(i,t){function e(){let L=!1,ot=new de,dt=null,Mt=new de(0,0,0,0);return{setMask:function(rt){dt!==rt&&!L&&(i.colorMask(rt,rt,rt,rt),dt=rt)},setLocked:function(rt){L=rt},setClear:function(rt,K,wt,Ot,ae){ae===!0&&(rt*=Ot,K*=Ot,wt*=Ot),ot.set(rt,K,wt,Ot),Mt.equals(ot)===!1&&(i.clearColor(rt,K,wt,Ot),Mt.copy(ot))},reset:function(){L=!1,dt=null,Mt.set(-1,0,0,0)}}}function n(){let L=!1,ot=!1,dt=null,Mt=null,rt=null;return{setReversed:function(K){if(ot!==K){let wt=t.get("EXT_clip_control");K?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),ot=K;let Ot=rt;rt=null,this.setClear(Ot)}},getReversed:function(){return ot},setTest:function(K){K?et(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(K){dt!==K&&!L&&(i.depthMask(K),dt=K)},setFunc:function(K){if(ot&&(K=r2[K]),Mt!==K){switch(K){case X1:i.depthFunc(i.NEVER);break;case q1:i.depthFunc(i.ALWAYS);break;case Y1:i.depthFunc(i.LESS);break;case ui:i.depthFunc(i.LEQUAL);break;case Z1:i.depthFunc(i.EQUAL);break;case J1:i.depthFunc(i.GEQUAL);break;case $1:i.depthFunc(i.GREATER);break;case K1:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=K}},setLocked:function(K){L=K},setClear:function(K){rt!==K&&(ot&&(K=1-K),i.clearDepth(K),rt=K)},reset:function(){L=!1,dt=null,Mt=null,rt=null,ot=!1}}}function s(){let L=!1,ot=null,dt=null,Mt=null,rt=null,K=null,wt=null,Ot=null,ae=null;return{setTest:function(jt){L||(jt?et(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(jt){ot!==jt&&!L&&(i.stencilMask(jt),ot=jt)},setFunc:function(jt,bn,dn){(dt!==jt||Mt!==bn||rt!==dn)&&(i.stencilFunc(jt,bn,dn),dt=jt,Mt=bn,rt=dn)},setOp:function(jt,bn,dn){(K!==jt||wt!==bn||Ot!==dn)&&(i.stencilOp(jt,bn,dn),K=jt,wt=bn,Ot=dn)},setLocked:function(jt){L=jt},setClear:function(jt){ae!==jt&&(i.clearStencil(jt),ae=jt)},reset:function(){L=!1,ot=null,dt=null,Mt=null,rt=null,K=null,wt=null,Ot=null,ae=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,T=null,v=null,x=null,A=null,w=null,R=new kt(0,0,0),I=0,b=!1,M=null,P=null,O=null,k=null,W=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,nt=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=nt>=1):H.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=nt>=2);let ut=null,_t={},vt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Yt=new de().fromArray(vt),Qt=new de().fromArray(Bt);function Zt(L,ot,dt,Mt){let rt=new Uint8Array(4),K=i.createTexture();i.bindTexture(L,K),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<dt;wt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(ot+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return K}let Y={};Y[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(ui),J(!1),Z(Ho),et(i.CULL_FACE),tt(Dn);function et(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function yt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Rt(L,ot){return u[L]!==ot?(i.bindFramebuffer(L,ot),u[L]=ot,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function bt(L,ot){let dt=p,Mt=!1;if(L){dt=d.get(ot),dt===void 0&&(dt=[],d.set(ot,dt));let rt=L.textures;if(dt.length!==rt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let K=0,wt=rt.length;K<wt;K++)dt[K]=i.COLOR_ATTACHMENT0+K;dt.length=rt.length,Mt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(dt)}function Xt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let re={[Wn]:i.FUNC_ADD,[Tl]:i.FUNC_SUBTRACT,[El]:i.FUNC_REVERSE_SUBTRACT};re[wl]=i.MIN,re[Al]=i.MAX;let C={[Cl]:i.ZERO,[Rl]:i.ONE,[Pl]:i.SRC_COLOR,[d1]:i.SRC_ALPHA,[Fl]:i.SRC_ALPHA_SATURATE,[Ul]:i.DST_COLOR,[Dl]:i.DST_ALPHA,[Il]:i.ONE_MINUS_SRC_COLOR,[f1]:i.ONE_MINUS_SRC_ALPHA,[Nl]:i.ONE_MINUS_DST_COLOR,[Ll]:i.ONE_MINUS_DST_ALPHA,[Ol]:i.CONSTANT_COLOR,[Bl]:i.ONE_MINUS_CONSTANT_COLOR,[zl]:i.CONSTANT_ALPHA,[kl]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(L,ot,dt,Mt,rt,K,wt,Ot,ae,jt){if(L===Dn){y===!0&&(yt(i.BLEND),y=!1);return}if(y===!1&&(et(i.BLEND),y=!0),L!==bl){if(L!==m||jt!==b){if((f!==Wn||x!==Wn)&&(i.blendEquation(i.FUNC_ADD),f=Wn,x=Wn),jt)switch(L){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wo:i.blendFunc(i.ONE,i.ONE);break;case Xo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,v=null,A=null,w=null,R.set(0,0,0),I=0,m=L,b=jt}return}rt=rt||ot,K=K||dt,wt=wt||Mt,(ot!==f||rt!==x)&&(i.blendEquationSeparate(re[ot],re[rt]),f=ot,x=rt),(dt!==T||Mt!==v||K!==A||wt!==w)&&(i.blendFuncSeparate(C[dt],C[Mt],C[K],C[wt]),T=dt,v=Mt,A=K,w=wt),(Ot.equals(R)===!1||ae!==I)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ae),R.copy(Ot),I=ae),m=L,b=!1}function $(L,ot){L.side===je?yt(i.CULL_FACE):et(i.CULL_FACE);let dt=L.side===De;ot&&(dt=!dt),J(dt),L.blending===hi&&L.transparent===!1?tt(Dn):tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Mt=L.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),it(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function Z(L){L!==Ml?(et(i.CULL_FACE),L!==P&&(L===Ho?i.cullFace(i.BACK):L===Sl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),P=L}function ct(L){L!==O&&(G&&i.lineWidth(L),O=L)}function it(L,ot,dt){L?(et(i.POLYGON_OFFSET_FILL),(k!==ot||W!==dt)&&(i.polygonOffset(ot,dt),k=ot,W=dt)):yt(i.POLYGON_OFFSET_FILL)}function ht(L){L?et(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function Ft(L){L===void 0&&(L=i.TEXTURE0+q-1),ut!==L&&(i.activeTexture(L),ut=L)}function Nt(L,ot,dt){dt===void 0&&(ut===null?dt=i.TEXTURE0+q-1:dt=ut);let Mt=_t[dt];Mt===void 0&&(Mt={type:void 0,texture:void 0},_t[dt]=Mt),(Mt.type!==L||Mt.texture!==ot)&&(ut!==dt&&(i.activeTexture(dt),ut=dt),i.bindTexture(L,ot||Y[L]),Mt.type=L,Mt.texture=ot)}function E(){let L=_t[ut];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Et(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(L){Yt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Yt.copy(L))}function Lt(L){Qt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Qt.copy(L))}function Ct(L,ot){let dt=c.get(ot);dt===void 0&&(dt=new WeakMap,c.set(ot,dt));let Mt=dt.get(L);Mt===void 0&&(Mt=i.getUniformBlockIndex(ot,L.name),dt.set(L,Mt))}function pt(L,ot){let Mt=c.get(ot).get(L);l.get(ot)!==Mt&&(i.uniformBlockBinding(ot,Mt,L.__bindingPointIndex),l.set(ot,Mt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,_t={},u={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,T=null,v=null,x=null,A=null,w=null,R=new kt(0,0,0),I=0,b=!1,M=null,P=null,O=null,k=null,W=null,Yt.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:yt,bindFramebuffer:Rt,drawBuffers:bt,useProgram:Xt,setBlending:tt,setMaterial:$,setFlipSided:J,setCullFace:Z,setLineWidth:ct,setPolygonOffset:it,setScissorTest:ht,activeTexture:Ft,bindTexture:Nt,unbindTexture:E,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:Et,texImage3D:st,updateUBOMapping:Ct,uniformBlockBinding:pt,texStorage2D:lt,texStorage3D:Tt,texSubImage2D:V,texSubImage3D:j,compressedTexSubImage2D:X,compressedTexSubImage3D:At,scissor:gt,viewport:Lt,reset:Vt}}function o2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return p?new OffscreenCanvas(E,_):zs("canvas")}function y(E,_,F){let V=1,j=Nt(E);if((j.width>F||j.height>F)&&(V=F/Math.max(j.width,j.height)),V<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let X=Math.floor(V*j.width),At=Math.floor(V*j.height);u===void 0&&(u=g(X,At));let lt=_?g(X,At):u;return lt.width=X,lt.height=At,lt.getContext("2d").drawImage(E,0,0,X,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+At+")."),lt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,_,F,V,j=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=_;if(_===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),_===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){let At=j?Os:Jt.getTransfer(V);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=At===te?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(E,_){let F;return E?_===null||_===Qn||_===cs?F=i.DEPTH24_STENCIL8:_===hn?F=i.DEPTH32F_STENCIL8:_===os&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Qn||_===cs?F=i.DEPTH_COMPONENT24:_===hn?F=i.DEPTH_COMPONENT32F:_===os&&(F=i.DEPTH_COMPONENT16),F}function A(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Fe&&E.minFilter!==an?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function w(E){let _=E.target;_.removeEventListener("dispose",w),I(_),_.isVideoTexture&&h.delete(_)}function R(E){let _=E.target;_.removeEventListener("dispose",R),M(_)}function I(E){let _=n.get(E);if(_.__webglInit===void 0)return;let F=E.source,V=d.get(F);if(V){let j=V[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(E),Object.keys(V).length===0&&d.delete(F)}n.remove(E)}function b(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let F=E.source,V=d.get(F);delete V[_.__cacheKey],a.memory.textures--}function M(E){let _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(_.__webglFramebuffer[V]))for(let j=0;j<_.__webglFramebuffer[V].length;j++)i.deleteFramebuffer(_.__webglFramebuffer[V][j]);else i.deleteFramebuffer(_.__webglFramebuffer[V]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[V])}else{if(Array.isArray(_.__webglFramebuffer))for(let V=0;V<_.__webglFramebuffer.length;V++)i.deleteFramebuffer(_.__webglFramebuffer[V]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let V=0;V<_.__webglColorRenderbuffer.length;V++)_.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[V]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=E.textures;for(let V=0,j=F.length;V<j;V++){let X=n.get(F[V]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(F[V])}n.remove(E)}let P=0;function O(){P=0}function k(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function W(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function q(E,_){let F=n.get(E);if(E.isVideoTexture&&ht(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let V=E.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,E,_);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function G(E,_){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Y(F,E,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function nt(E,_){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Y(F,E,_);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function H(E,_){let F=n.get(E);if(E.version>0&&F.__version!==E.version){et(F,E,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let ut={[p1]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[m1]:i.MIRRORED_REPEAT},_t={[Fe]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},vt={[tc]:i.NEVER,[ac]:i.ALWAYS,[ec]:i.LESS,[n0]:i.LEQUAL,[nc]:i.EQUAL,[rc]:i.GEQUAL,[ic]:i.GREATER,[sc]:i.NOTEQUAL};function Bt(E,_){if(_.type===hn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===an||_.magFilter===ea||_.magFilter===br||_.magFilter===jn||_.minFilter===an||_.minFilter===ea||_.minFilter===br||_.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ut[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ut[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ut[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_t[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_t[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,vt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Fe||_.minFilter!==br&&_.minFilter!==jn||_.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Yt(E,_){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",w));let V=_.source,j=d.get(V);j===void 0&&(j={},d.set(V,j));let X=W(_);if(X!==E.__cacheKey){j[X]===void 0&&(j[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[X].usedTimes++;let At=j[E.__cacheKey];At!==void 0&&(j[E.__cacheKey].usedTimes--,At.usedTimes===0&&b(_)),E.__cacheKey=X,E.__webglTexture=j[X].texture}return F}function Qt(E,_,F){return Math.floor(Math.floor(E/F)/_)}function Zt(E,_,F,V){let X=E.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,V,_.data);else{X.sort((st,gt)=>st.start-gt.start);let At=0;for(let st=1;st<X.length;st++){let gt=X[At],Lt=X[st],Ct=gt.start+gt.count,pt=Qt(Lt.start,_.width,4),Vt=Qt(gt.start,_.width,4);Lt.start<=Ct+1&&pt===Vt&&Qt(Lt.start+Lt.count-1,_.width,4)===pt?gt.count=Math.max(gt.count,Lt.start+Lt.count-gt.start):(++At,X[At]=Lt)}X.length=At+1;let lt=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let st=0,gt=X.length;st<gt;st++){let Lt=X[st],Ct=Math.floor(Lt.start/4),pt=Math.ceil(Lt.count/4),Vt=Ct%_.width,L=Math.floor(Ct/_.width),ot=pt,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,Vt,L,ot,dt,F,V,_.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function Y(E,_,F){let V=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=i.TEXTURE_3D);let j=Yt(E,_),X=_.source;e.bindTexture(V,E.__webglTexture,i.TEXTURE0+F);let At=n.get(X);if(X.version!==At.__version||j===!0){e.activeTexture(i.TEXTURE0+F);let lt=Jt.getPrimaries(Jt.workingColorSpace),Tt=_.colorSpace===Un?null:Jt.getPrimaries(_.colorSpace),Et=_.colorSpace===Un||lt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let st=y(_.image,!1,s.maxTextureSize);st=Ft(_,st);let gt=r.convert(_.format,_.colorSpace),Lt=r.convert(_.type),Ct=v(_.internalFormat,gt,Lt,_.colorSpace,_.isVideoTexture);Bt(V,_);let pt,Vt=_.mipmaps,L=_.isVideoTexture!==!0,ot=At.__version===void 0||j===!0,dt=X.dataReady,Mt=A(_,st);if(_.isDepthTexture)Ct=x(_.format===hs,_.type),ot&&(L?e.texStorage2D(i.TEXTURE_2D,1,Ct,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ct,st.width,st.height,0,gt,Lt,null));else if(_.isDataTexture)if(Vt.length>0){L&&ot&&e.texStorage2D(i.TEXTURE_2D,Mt,Ct,Vt[0].width,Vt[0].height);for(let rt=0,K=Vt.length;rt<K;rt++)pt=Vt[rt],L?dt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,gt,Lt,pt.data):e.texImage2D(i.TEXTURE_2D,rt,Ct,pt.width,pt.height,0,gt,Lt,pt.data);_.generateMipmaps=!1}else L?(ot&&e.texStorage2D(i.TEXTURE_2D,Mt,Ct,st.width,st.height),dt&&Zt(_,st,gt,Lt)):e.texImage2D(i.TEXTURE_2D,0,Ct,st.width,st.height,0,gt,Lt,st.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Ct,Vt[0].width,Vt[0].height,st.depth);for(let rt=0,K=Vt.length;rt<K;rt++)if(pt=Vt[rt],_.format!==Qe)if(gt!==null)if(L){if(dt)if(_.layerUpdates.size>0){let wt=u0(pt.width,pt.height,_.format,_.type);for(let Ot of _.layerUpdates){let ae=pt.data.subarray(Ot*wt/pt.data.BYTES_PER_ELEMENT,(Ot+1)*wt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Ot,pt.width,pt.height,1,gt,ae)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,pt.width,pt.height,st.depth,gt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Ct,pt.width,pt.height,st.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,pt.width,pt.height,st.depth,gt,Lt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Ct,pt.width,pt.height,st.depth,0,gt,Lt,pt.data)}else{L&&ot&&e.texStorage2D(i.TEXTURE_2D,Mt,Ct,Vt[0].width,Vt[0].height);for(let rt=0,K=Vt.length;rt<K;rt++)pt=Vt[rt],_.format!==Qe?gt!==null?L?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?dt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt.width,pt.height,gt,Lt,pt.data):e.texImage2D(i.TEXTURE_2D,rt,Ct,pt.width,pt.height,0,gt,Lt,pt.data)}else if(_.isDataArrayTexture)if(L){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Ct,st.width,st.height,st.depth),dt)if(_.layerUpdates.size>0){let rt=u0(st.width,st.height,_.format,_.type);for(let K of _.layerUpdates){let wt=st.data.subarray(K*rt/st.data.BYTES_PER_ELEMENT,(K+1)*rt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,st.width,st.height,1,gt,Lt,wt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,gt,Lt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,st.width,st.height,st.depth,0,gt,Lt,st.data);else if(_.isData3DTexture)L?(ot&&e.texStorage3D(i.TEXTURE_3D,Mt,Ct,st.width,st.height,st.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,gt,Lt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,st.width,st.height,st.depth,0,gt,Lt,st.data);else if(_.isFramebufferTexture){if(ot)if(L)e.texStorage2D(i.TEXTURE_2D,Mt,Ct,st.width,st.height);else{let rt=st.width,K=st.height;for(let wt=0;wt<Mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Ct,rt,K,0,gt,Lt,null),rt>>=1,K>>=1}}else if(Vt.length>0){if(L&&ot){let rt=Nt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Ct,rt.width,rt.height)}for(let rt=0,K=Vt.length;rt<K;rt++)pt=Vt[rt],L?dt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,gt,Lt,pt):e.texImage2D(i.TEXTURE_2D,rt,Ct,gt,Lt,pt);_.generateMipmaps=!1}else if(L){if(ot){let rt=Nt(st);e.texStorage2D(i.TEXTURE_2D,Mt,Ct,rt.width,rt.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Lt,st)}else e.texImage2D(i.TEXTURE_2D,0,Ct,gt,Lt,st);m(_)&&f(V),At.__version=X.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function et(E,_,F){if(_.image.length!==6)return;let V=Yt(E,_),j=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let X=n.get(j);if(j.version!==X.__version||V===!0){e.activeTexture(i.TEXTURE0+F);let At=Jt.getPrimaries(Jt.workingColorSpace),lt=_.colorSpace===Un?null:Jt.getPrimaries(_.colorSpace),Tt=_.colorSpace===Un||At===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Et=_.isCompressedTexture||_.image[0].isCompressedTexture,st=_.image[0]&&_.image[0].isDataTexture,gt=[];for(let K=0;K<6;K++)!Et&&!st?gt[K]=y(_.image[K],!0,s.maxCubemapSize):gt[K]=st?_.image[K].image:_.image[K],gt[K]=Ft(_,gt[K]);let Lt=gt[0],Ct=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),Vt=v(_.internalFormat,Ct,pt,_.colorSpace),L=_.isVideoTexture!==!0,ot=X.__version===void 0||V===!0,dt=j.dataReady,Mt=A(_,Lt);Bt(i.TEXTURE_CUBE_MAP,_);let rt;if(Et){L&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Vt,Lt.width,Lt.height);for(let K=0;K<6;K++){rt=gt[K].mipmaps;for(let wt=0;wt<rt.length;wt++){let Ot=rt[wt];_.format!==Qe?Ct!==null?L?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,0,0,Ot.width,Ot.height,Ct,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,Vt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,0,0,Ot.width,Ot.height,Ct,pt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt,Vt,Ot.width,Ot.height,0,Ct,pt,Ot.data)}}}else{if(rt=_.mipmaps,L&&ot){rt.length>0&&Mt++;let K=Nt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Vt,K.width,K.height)}for(let K=0;K<6;K++)if(st){L?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt[K].width,gt[K].height,Ct,pt,gt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,gt[K].width,gt[K].height,0,Ct,pt,gt[K].data);for(let wt=0;wt<rt.length;wt++){let ae=rt[wt].image[K].image;L?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,0,0,ae.width,ae.height,Ct,pt,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,Vt,ae.width,ae.height,0,Ct,pt,ae.data)}}else{L?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct,pt,gt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,Ct,pt,gt[K]);for(let wt=0;wt<rt.length;wt++){let Ot=rt[wt];L?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,0,0,Ct,pt,Ot.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,wt+1,Vt,Ct,pt,Ot.image[K])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),X.__version=j.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function yt(E,_,F,V,j,X){let At=r.convert(F.format,F.colorSpace),lt=r.convert(F.type),Tt=v(F.internalFormat,At,lt,F.colorSpace),Et=n.get(_),st=n.get(F);if(st.__renderTarget=_,!Et.__hasExternalTextures){let gt=Math.max(1,_.width>>X),Lt=Math.max(1,_.height>>X);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,X,Tt,gt,Lt,_.depth,0,At,lt,null):e.texImage2D(j,X,Tt,gt,Lt,0,At,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),it(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,j,st.__webglTexture,0,ct(_)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,j,st.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(E,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let V=_.depthTexture,j=V&&V.isDepthTexture?V.type:null,X=x(_.stencilBuffer,j),At=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=ct(_);it(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,X,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,E)}else{let V=_.textures;for(let j=0;j<V.length;j++){let X=V[j],At=r.convert(X.format,X.colorSpace),lt=r.convert(X.type),Tt=v(X.internalFormat,At,lt,X.colorSpace),Et=ct(_);F&&it(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,Tt,_.width,_.height):it(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,Tt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(_.depthTexture);V.__renderTarget=_,(!V.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),q(_.depthTexture,0);let j=V.__webglTexture,X=ct(_);if(_.depthTexture.format===Ji)it(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(_.depthTexture.format===hs)it(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Xt(E){let _=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let V=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",j)};V.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=V}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let V=E.texture.mipmaps;V&&V.length>0?bt(_.__webglFramebuffer[0],E):bt(_.__webglFramebuffer,E)}else if(F){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=i.createRenderbuffer(),Rt(_.__webglDepthbuffer[V],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}else{let V=E.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Rt(_.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(E,_,F){let V=n.get(E);_!==void 0&&yt(V.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Xt(E)}function C(E){let _=E.texture,F=n.get(E),V=n.get(_);E.addEventListener("dispose",R);let j=E.textures,X=E.isWebGLCubeRenderTarget===!0,At=j.length>1;if(At||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=_.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[lt]=[];for(let Tt=0;Tt<_.mipmaps.length;Tt++)F.__webglFramebuffer[lt][Tt]=i.createFramebuffer()}else F.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let lt=0;lt<_.mipmaps.length;lt++)F.__webglFramebuffer[lt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(At)for(let lt=0,Tt=j.length;lt<Tt;lt++){let Et=n.get(j[lt]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&it(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let lt=0;lt<j.length;lt++){let Tt=j[lt];F.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[lt]);let Et=r.convert(Tt.format,Tt.colorSpace),st=r.convert(Tt.type),gt=v(Tt.internalFormat,Et,st,Tt.colorSpace,E.isXRRenderTarget===!0),Lt=ct(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,gt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,F.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,_);for(let lt=0;lt<6;lt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Tt=0;Tt<_.mipmaps.length;Tt++)yt(F.__webglFramebuffer[lt][Tt],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt);else yt(F.__webglFramebuffer[lt],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(_)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let lt=0,Tt=j.length;lt<Tt;lt++){let Et=j[lt],st=n.get(Et),gt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(gt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,st.__webglTexture),Bt(gt,Et),yt(F.__webglFramebuffer,E,Et,i.COLOR_ATTACHMENT0+lt,gt,0),m(Et)&&f(gt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(lt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,V.__webglTexture),Bt(lt,_),_.mipmaps&&_.mipmaps.length>0)for(let Tt=0;Tt<_.mipmaps.length;Tt++)yt(F.__webglFramebuffer[Tt],E,_,i.COLOR_ATTACHMENT0,lt,Tt);else yt(F.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,lt,0);m(_)&&f(lt),e.unbindTexture()}E.depthBuffer&&Xt(E)}function tt(E){let _=E.textures;for(let F=0,V=_.length;F<V;F++){let j=_[F];if(m(j)){let X=T(E),At=n.get(j).__webglTexture;e.bindTexture(X,At),f(X),e.unbindTexture()}}}let $=[],J=[];function Z(E){if(E.samples>0){if(it(E)===!1){let _=E.textures,F=E.width,V=E.height,j=i.COLOR_BUFFER_BIT,X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(E),lt=_.length>1;if(lt)for(let Et=0;Et<_.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let Tt=E.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<_.length;Et++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let st=n.get(_[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,F,V,0,0,F,V,j,i.NEAREST),l===!0&&($.length=0,J.length=0,$.push(i.COLOR_ATTACHMENT0+Et),E.depthBuffer&&E.resolveDepthBuffer===!1&&($.push(X),J.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Et=0;Et<_.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let st=n.get(_[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ct(E){return Math.min(s.maxSamples,E.samples)}function it(E){let _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ht(E){let _=a.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function Ft(E,_){let F=E.colorSpace,V=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==di&&F!==Un&&(Jt.getTransfer(F)===te?(V!==Qe||j!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function Nt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=nt,this.setTextureCube=H,this.rebindTextures=re,this.setupRenderTarget=C,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=it}function l2(i,t){function e(n,s=Un){let r,a=Jt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$o)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ko)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zo)return i.BYTE;if(n===Jo)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===na)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===jo)return i.ALPHA;if(n===Qo)return i.RGB;if(n===Qe)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===ra)return i.RED;if(n===aa)return i.RED_INTEGER;if(n===t0)return i.RG;if(n===oa)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===Tr||n===Er||n===wr||n===Ar)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===ha||n===ua||n===da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fa||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fa||n===pa)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===_a||n===xa||n===ya||n===va||n===Ma||n===Sa||n===ba||n===Ta||n===Ea||n===wa||n===Aa||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_a)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ya)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ta)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===Ia||n===Da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pa)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===La||n===Ua||n===Na||n===Fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===La)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var c2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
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

}`,T0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:c2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},E0=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new T0,f={},T=e.getContextAttributes(),v=null,x=null,A=[],w=[],R=new Q,I=null,b=new Ue;b.viewport=new de;let M=new Ue;M.viewport=new de;let P=[b,M],O=new G1,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=A[Y];return et===void 0&&(et=new ts,A[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=A[Y];return et===void 0&&(et=new ts,A[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=A[Y];return et===void 0&&(et=new ts,A[Y]=et),et.getHandSpace()};function q(Y){let et=w.indexOf(Y.inputSource);if(et===-1)return;let yt=A[et];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||a),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",nt);for(let Y=0;Y<A.length;Y++){let et=w[Y];et!==null&&(w[Y]=null,A[Y].disconnect(et))}k=null,W=null,m.reset();for(let Y in f)delete f[Y];t.setRenderTarget(v),p=null,d=null,u=null,s=null,x=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",nt),T.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Rt=null,bt=null;T.depth&&(bt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=T.stencil?hs:Ji,Rt=T.stencil?cs:Qn);let Xt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new gn(d.textureWidth,d.textureHeight,{format:Qe,type:cn,depthTexture:new $s(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new gn(p.framebufferWidth,p.framebufferHeight,{format:Qe,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(Y){for(let et=0;et<Y.removed.length;et++){let yt=Y.removed[et],Rt=w.indexOf(yt);Rt>=0&&(w[Rt]=null,A[Rt].disconnect(yt))}for(let et=0;et<Y.added.length;et++){let yt=Y.added[et],Rt=w.indexOf(yt);if(Rt===-1){for(let Xt=0;Xt<A.length;Xt++)if(Xt>=w.length){w.push(yt),Rt=Xt;break}else if(w[Xt]===null){w[Xt]=yt,Rt=Xt;break}if(Rt===-1)break}let bt=A[Rt];bt&&bt.connect(yt)}}let H=new D,ut=new D;function _t(Y,et,yt){H.setFromMatrixPosition(et.matrixWorld),ut.setFromMatrixPosition(yt.matrixWorld);let Rt=H.distanceTo(ut),bt=et.projectionMatrix.elements,Xt=yt.projectionMatrix.elements,re=bt[14]/(bt[10]-1),C=bt[14]/(bt[10]+1),tt=(bt[9]+1)/bt[5],$=(bt[9]-1)/bt[5],J=(bt[8]-1)/bt[0],Z=(Xt[8]+1)/Xt[0],ct=re*J,it=re*Z,ht=Rt/(-J+Z),Ft=ht*-J;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ft),Y.translateZ(ht),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Nt=re+ht,E=C+ht,_=ct-Ft,F=it+(Rt-Ft),V=tt*C/E*Nt,j=$*C/E*Nt;Y.projectionMatrix.makePerspective(_,F,V,j,Nt,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function vt(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let et=Y.near,yt=Y.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),O.near=M.near=b.near=et,O.far=M.far=b.far=yt,(k!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,W=O.far),O.layers.mask=Y.layers.mask|6,b.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let Rt=Y.parent,bt=O.cameras;vt(O,Rt);for(let Xt=0;Xt<bt.length;Xt++)vt(bt[Xt],Rt);bt.length===2?_t(O,b,M):O.projectionMatrix.copy(b.projectionMatrix),Bt(Y,O,Rt)};function Bt(Y,et,yt){yt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=$i*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Y){return f[Y]};let Yt=null;function Qt(Y,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Rt=!1;yt.length!==O.cameras.length&&(O.cameras.length=0,Rt=!0);for(let C=0;C<yt.length;C++){let tt=yt[C],$=null;if(p!==null)$=p.getViewport(tt);else{let Z=u.getViewSubImage(d,tt);$=Z.viewport,C===0&&(t.setRenderTargetTextures(x,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(x))}let J=P[C];J===void 0&&(J=new Ue,J.layers.enable(C),J.viewport=new de,P[C]=J),J.matrix.fromArray(tt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(tt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set($.x,$.y,$.width,$.height),C===0&&(O.matrix.copy(J.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Rt===!0&&O.cameras.push(J)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let C=u.getDepthInformation(yt[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(bt&&bt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let C=0;C<yt.length;C++){let tt=yt[C].camera;if(tt){let $=f[tt];$||($=new Ks,f[tt]=$);let J=u.getCameraImage(tt);$.sourceTexture=J}}}}for(let yt=0;yt<A.length;yt++){let Rt=w[yt],bt=A[yt];Rt!==null&&bt!==void 0&&bt.update(Rt,et,c||a)}Yt&&Yt(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let Zt=new zc;Zt.setAnimationLoop(Qt),this.setAnimationLoop=function(Y){Yt=Y},this.dispose=function(){}}},bi=new on,u2=new se;function d2(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,o0(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,T,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===De&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===De&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=t.get(f),v=T.envMap,x=T.envMapRotation;v&&(m.envMap.value=v,bi.copy(x),bi.x*=-1,bi.y*=-1,bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),m.envMapRotation.value.setFromMatrix4(u2.makeRotationFromEuler(bi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===De&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f2(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,v){let x=v.program;n.uniformBlockBinding(T,x)}function c(T,v){let x=s[T.id];x===void 0&&(g(T),x=h(T),s[T.id]=x,T.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(T,A);let w=t.render.frame;r[T.id]!==w&&(d(T),r[T.id]=w)}function h(T){let v=u();T.__bindingPointIndex=v;let x=i.createBuffer(),A=T.__size,w=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let v=s[T.id],x=T.uniforms,A=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,R=x.length;w<R;w++){let I=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,M=I.length;b<M;b++){let P=I[b];if(p(P,w,b,A)===!0){let O=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],W=0;for(let q=0;q<k.length;q++){let G=k[q],nt=y(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,O+W,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,W),W+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,v,x,A){let w=T.value,R=v+"_"+x;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{let I=A[R];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return A[R]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(T){let v=T.uniforms,x=0,A=16;for(let R=0,I=v.length;R<I;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,P=b.length;M<P;M++){let O=b[M],k=Array.isArray(O.value)?O.value:[O.value];for(let W=0,q=k.length;W<q;W++){let G=k[W],nt=y(G),H=x%A,ut=H%nt.boundary,_t=H+ut;x+=ut,_t!==0&&A-_t<nt.storage&&(x+=A-_t),O.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=nt.storage}}}let w=x%A;return w>0&&(x+=A-w),T.__size=x,T.__cache={},this}function y(T){let v={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(v.boundary=4,v.storage=4):T.isVector2?(v.boundary=8,v.storage=8):T.isVector3||T.isColor?(v.boundary=16,v.storage=12):T.isVector4?(v.boundary=16,v.storage=16):T.isMatrix3?(v.boundary=48,v.storage=48):T.isMatrix4?(v.boundary=64,v.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),v}function m(T){let v=T.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Va=class{constructor(t={}){let{canvas:e=oc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,T=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=Pe;let w=0,R=0,I=null,b=-1,M=null,P=new de,O=new de,k=null,W=new kt(0),q=0,G=e.width,nt=e.height,H=1,ut=null,_t=null,vt=new de(0,0,G,nt),Bt=new de(0,0,G,nt),Yt=!1,Qt=new es,Zt=!1,Y=!1,et=new se,yt=new D,Rt=new de,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function re(){return I===null?H:1}let C=n;function tt(S,U){return e.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),C===null){let U="webgl2";if(C=tt(U,S),C===null)throw tt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let $,J,Z,ct,it,ht,Ft,Nt,E,_,F,V,j,X,At,lt,Tt,Et,st,gt,Lt,Ct,pt,Vt;function L(){$=new Id(C),$.init(),Ct=new l2(C,$),J=new Td(C,$,t,Ct),Z=new a2(C,$),J.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),ct=new Ud(C),it=new Y7,ht=new o2(C,$,Z,it,J,Ct,ct),Ft=new wd(x),Nt=new Pd(x),E=new ku(C),pt=new Sd(C,E),_=new Dd(C,E,ct,pt),F=new Fd(C,_,E,ct),st=new Nd(C,J,ht),lt=new Ed(it),V=new q7(x,Ft,Nt,$,J,pt,lt),j=new d2(x,it),X=new J7,At=new e2($),Et=new Md(x,Ft,Nt,Z,F,p,l),Tt=new s2(x,F,J),Vt=new f2(C,ct,J,Z),gt=new bd(C,$,ct),Lt=new Ld(C,$,ct),ct.programs=V.programs,x.capabilities=J,x.extensions=$,x.properties=it,x.renderLists=X,x.shadowMap=Tt,x.state=Z,x.info=ct}L();let ot=new E0(x,C);this.xr=ot,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=$.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=$.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(G,nt,!1))},this.getSize=function(S){return S.set(G,nt)},this.setSize=function(S,U,B=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,nt=U,e.width=Math.floor(S*H),e.height=Math.floor(U*H),B===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(G*H,nt*H).floor()},this.setDrawingBufferSize=function(S,U,B){G=S,nt=U,H=B,e.width=Math.floor(S*B),e.height=Math.floor(U*B),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(vt)},this.setViewport=function(S,U,B,z){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,U,B,z),Z.viewport(P.copy(vt).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(Bt)},this.setScissor=function(S,U,B,z){S.isVector4?Bt.set(S.x,S.y,S.z,S.w):Bt.set(S,U,B,z),Z.scissor(O.copy(Bt).multiplyScalar(H).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(S){Z.setScissorTest(Yt=S)},this.setOpaqueSort=function(S){ut=S},this.setTransparentSort=function(S){_t=S},this.getClearColor=function(S){return S.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,B=!0){let z=0;if(S){let N=!1;if(I!==null){let at=I.texture.format;N=at===la||at===oa||at===aa}if(N){let at=I.texture.type,mt=at===cn||at===Qn||at===os||at===cs||at===ia||at===sa,St=Et.getClearColor(),xt=Et.getClearAlpha(),Dt=St.r,Ut=St.g,Pt=St.b;mt?(g[0]=Dt,g[1]=Ut,g[2]=Pt,g[3]=xt,C.clearBufferuiv(C.COLOR,0,g)):(y[0]=Dt,y[1]=Ut,y[2]=Pt,y[3]=xt,C.clearBufferiv(C.COLOR,0,y))}else z|=C.COLOR_BUFFER_BIT}U&&(z|=C.DEPTH_BUFFER_BIT),B&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Et.dispose(),X.dispose(),At.dispose(),it.dispose(),Ft.dispose(),Nt.dispose(),F.dispose(),pt.dispose(),Vt.dispose(),V.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",dn),ot.removeEventListener("sessionend",F0),ii.stop()};function dt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=ct.autoReset,U=Tt.enabled,B=Tt.autoUpdate,z=Tt.needsUpdate,N=Tt.type;L(),ct.autoReset=S,Tt.enabled=U,Tt.autoUpdate=B,Tt.needsUpdate=z,Tt.type=N}function rt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function K(S){let U=S.target;U.removeEventListener("dispose",K),wt(U)}function wt(S){Ot(S),it.remove(S)}function Ot(S){let U=it.get(S).programs;U!==void 0&&(U.forEach(function(B){V.releaseProgram(B)}),S.isShaderMaterial&&V.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,B,z,N,at){U===null&&(U=bt);let mt=N.isMesh&&N.matrixWorld.determinant()<0,St=dh(S,U,B,z,N);Z.setMaterial(z,mt);let xt=B.index,Dt=1;if(z.wireframe===!0){if(xt=_.getWireframeAttribute(B),xt===void 0)return;Dt=2}let Ut=B.drawRange,Pt=B.attributes.position,qt=Ut.start*Dt,ee=(Ut.start+Ut.count)*Dt;at!==null&&(qt=Math.max(qt,at.start*Dt),ee=Math.min(ee,(at.start+at.count)*Dt)),xt!==null?(qt=Math.max(qt,0),ee=Math.min(ee,xt.count)):Pt!=null&&(qt=Math.max(qt,0),ee=Math.min(ee,Pt.count));let fe=ee-qt;if(fe<0||fe===1/0)return;pt.setup(N,z,St,B,xt);let oe,ie=gt;if(xt!==null&&(oe=E.get(xt),ie=Lt,ie.setIndex(oe)),N.isMesh)z.wireframe===!0?(Z.setLineWidth(z.wireframeLinewidth*re()),ie.setMode(C.LINES)):ie.setMode(C.TRIANGLES);else if(N.isLine){let It=z.linewidth;It===void 0&&(It=1),Z.setLineWidth(It*re()),N.isLineSegments?ie.setMode(C.LINES):N.isLineLoop?ie.setMode(C.LINE_LOOP):ie.setMode(C.LINE_STRIP)}else N.isPoints?ie.setMode(C.POINTS):N.isSprite&&ie.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($.get("WEBGL_multi_draw"))ie.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let It=N._multiDrawStarts,ce=N._multiDrawCounts,Kt=N._multiDrawCount,Ve=xt?E.get(xt).bytesPerElement:1,Li=it.get(z).currentProgram.getUniforms();for(let He=0;He<Kt;He++)Li.setValue(C,"_gl_DrawID",He),ie.render(It[He]/Ve,ce[He])}else if(N.isInstancedMesh)ie.renderInstances(qt,fe,N.count);else if(B.isInstancedBufferGeometry){let It=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ce=Math.min(B.instanceCount,It);ie.renderInstances(qt,fe,ce)}else ie.render(qt,fe)};function ae(S,U,B){S.transparent===!0&&S.side===je&&S.forceSinglePass===!1?(S.side=De,S.needsUpdate=!0,kr(S,U,B),S.side=Pn,S.needsUpdate=!0,kr(S,U,B),S.side=je):kr(S,U,B)}this.compile=function(S,U,B=null){B===null&&(B=S),f=At.get(B),f.init(U),v.push(f),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),S!==B&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let z=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let at=N.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){let St=at[mt];ae(St,B,N),z.add(St)}else ae(at,B,N),z.add(at)}),f=v.pop(),z},this.compileAsync=function(S,U,B=null){let z=this.compile(S,U,B);return new Promise(N=>{function at(){if(z.forEach(function(mt){it.get(mt).currentProgram.isReady()&&z.delete(mt)}),z.size===0){N(S);return}setTimeout(at,10)}$.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let jt=null;function bn(S){jt&&jt(S)}function dn(){ii.stop()}function F0(){ii.start()}let ii=new zc;ii.setAnimationLoop(bn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(S){jt=S,ot.setAnimationLoop(S),S===null?ii.stop():ii.start()},ot.addEventListener("sessionstart",dn),ot.addEventListener("sessionend",F0),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,U,I),f=At.get(S,v.length),f.init(U),v.push(f),et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Qt.setFromProjectionMatrix(et,rn,U.reversedDepth),Y=this.localClippingEnabled,Zt=lt.init(this.clippingPlanes,Y),m=X.get(S,T.length),m.init(),T.push(m),ot.enabled===!0&&ot.isPresenting===!0){let at=x.xr.getDepthSensingMesh();at!==null&&eo(at,U,-1/0,x.sortObjects)}eo(S,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ut,_t),Xt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Xt&&Et.addToRenderList(m,S),this.info.render.frame++,Zt===!0&&lt.beginShadows();let B=f.state.shadowsArray;Tt.render(B,S,U),Zt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(f.setupLights(),U.isArrayCamera){let at=U.cameras;if(N.length>0)for(let mt=0,St=at.length;mt<St;mt++){let xt=at[mt];B0(z,N,S,xt)}Xt&&Et.render(S);for(let mt=0,St=at.length;mt<St;mt++){let xt=at[mt];O0(m,S,xt,xt.viewport)}}else N.length>0&&B0(z,N,S,U),Xt&&Et.render(S),O0(m,S,U);I!==null&&R===0&&(ht.updateMultisampleRenderTarget(I),ht.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(x,S,U),pt.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],Zt===!0&&lt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function eo(S,U,B,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Qt.intersectsSprite(S)){z&&Rt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(et);let mt=F.update(S),St=S.material;St.visible&&m.push(S,mt,St,B,Rt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Qt.intersectsObject(S))){let mt=F.update(S),St=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Rt.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Rt.copy(mt.boundingSphere.center)),Rt.applyMatrix4(S.matrixWorld).applyMatrix4(et)),Array.isArray(St)){let xt=mt.groups;for(let Dt=0,Ut=xt.length;Dt<Ut;Dt++){let Pt=xt[Dt],qt=St[Pt.materialIndex];qt&&qt.visible&&m.push(S,mt,qt,B,Rt.z,Pt)}}else St.visible&&m.push(S,mt,St,B,Rt.z,null)}}let at=S.children;for(let mt=0,St=at.length;mt<St;mt++)eo(at[mt],U,B,z)}function O0(S,U,B,z){let N=S.opaque,at=S.transmissive,mt=S.transparent;f.setupLightsView(B),Zt===!0&&lt.setGlobalState(x.clippingPlanes,B),z&&Z.viewport(P.copy(z)),N.length>0&&zr(N,U,B),at.length>0&&zr(at,U,B),mt.length>0&&zr(mt,U,B),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function B0(S,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new gn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?ls:cn,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let at=f.state.transmissionRenderTarget[z.id],mt=z.viewport||P;at.setSize(mt.z*x.transmissionResolutionScale,mt.w*x.transmissionResolutionScale);let St=x.getRenderTarget(),xt=x.getActiveCubeFace(),Dt=x.getActiveMipmapLevel();x.setRenderTarget(at),x.getClearColor(W),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Xt&&Et.render(B);let Ut=x.toneMapping;x.toneMapping=Ln;let Pt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),Zt===!0&&lt.setGlobalState(x.clippingPlanes,z),zr(S,B,z),ht.updateMultisampleRenderTarget(at),ht.updateRenderTargetMipmap(at),$.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ee=0,fe=U.length;ee<fe;ee++){let oe=U[ee],ie=oe.object,It=oe.geometry,ce=oe.material,Kt=oe.group;if(ce.side===je&&ie.layers.test(z.layers)){let Ve=ce.side;ce.side=De,ce.needsUpdate=!0,z0(ie,B,z,It,ce,Kt),ce.side=Ve,ce.needsUpdate=!0,qt=!0}}qt===!0&&(ht.updateMultisampleRenderTarget(at),ht.updateRenderTargetMipmap(at))}x.setRenderTarget(St,xt,Dt),x.setClearColor(W,q),Pt!==void 0&&(z.viewport=Pt),x.toneMapping=Ut}function zr(S,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,at=S.length;N<at;N++){let mt=S[N],St=mt.object,xt=mt.geometry,Dt=mt.group,Ut=mt.material;Ut.allowOverride===!0&&z!==null&&(Ut=z),St.layers.test(B.layers)&&z0(St,U,B,xt,Ut,Dt)}}function z0(S,U,B,z,N,at){S.onBeforeRender(x,U,B,z,N,at),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(x,U,B,z,S,at),N.transparent===!0&&N.side===je&&N.forceSinglePass===!1?(N.side=De,N.needsUpdate=!0,x.renderBufferDirect(B,U,z,N,S,at),N.side=Pn,N.needsUpdate=!0,x.renderBufferDirect(B,U,z,N,S,at),N.side=je):x.renderBufferDirect(B,U,z,N,S,at),S.onAfterRender(x,U,B,z,N,at)}function kr(S,U,B){U.isScene!==!0&&(U=bt);let z=it.get(S),N=f.state.lights,at=f.state.shadowsArray,mt=N.state.version,St=V.getParameters(S,N.state,at,U,B),xt=V.getProgramCacheKey(St),Dt=z.programs;z.environment=S.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(S.isMeshStandardMaterial?Nt:Ft).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Dt===void 0&&(S.addEventListener("dispose",K),Dt=new Map,z.programs=Dt);let Ut=Dt.get(xt);if(Ut!==void 0){if(z.currentProgram===Ut&&z.lightsStateVersion===mt)return V0(S,St),Ut}else St.uniforms=V.getUniforms(S),S.onBeforeCompile(St,x),Ut=V.acquireProgram(St,xt),Dt.set(xt,Ut),z.uniforms=St.uniforms;let Pt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=lt.uniform),V0(S,St),z.needsLights=ph(S),z.lightsStateVersion=mt,z.needsLights&&(Pt.ambientLightColor.value=N.state.ambient,Pt.lightProbe.value=N.state.probe,Pt.directionalLights.value=N.state.directional,Pt.directionalLightShadows.value=N.state.directionalShadow,Pt.spotLights.value=N.state.spot,Pt.spotLightShadows.value=N.state.spotShadow,Pt.rectAreaLights.value=N.state.rectArea,Pt.ltc_1.value=N.state.rectAreaLTC1,Pt.ltc_2.value=N.state.rectAreaLTC2,Pt.pointLights.value=N.state.point,Pt.pointLightShadows.value=N.state.pointShadow,Pt.hemisphereLights.value=N.state.hemi,Pt.directionalShadowMap.value=N.state.directionalShadowMap,Pt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Pt.spotShadowMap.value=N.state.spotShadowMap,Pt.spotLightMatrix.value=N.state.spotLightMatrix,Pt.spotLightMap.value=N.state.spotLightMap,Pt.pointShadowMap.value=N.state.pointShadowMap,Pt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Ut,z.uniformsList=null,Ut}function k0(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=fs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function V0(S,U){let B=it.get(S);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function dh(S,U,B,z,N){U.isScene!==!0&&(U=bt),ht.resetTextureUnits();let at=U.fog,mt=z.isMeshStandardMaterial?U.environment:null,St=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:di,xt=(z.isMeshStandardMaterial?Nt:Ft).get(z.envMap||mt),Dt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ut=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pt=!!B.morphAttributes.position,qt=!!B.morphAttributes.normal,ee=!!B.morphAttributes.color,fe=Ln;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(fe=x.toneMapping);let oe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=oe!==void 0?oe.length:0,It=it.get(z),ce=f.state.lights;if(Zt===!0&&(Y===!0||S!==M)){let Ce=S===M&&z.id===b;lt.setState(z,S,Ce)}let Kt=!1;z.version===It.__version?(It.needsLights&&It.lightsStateVersion!==ce.state.version||It.outputColorSpace!==St||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==xt||z.fog===!0&&It.fog!==at||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==lt.numPlanes||It.numIntersection!==lt.numIntersection)||It.vertexAlphas!==Dt||It.vertexTangents!==Ut||It.morphTargets!==Pt||It.morphNormals!==qt||It.morphColors!==ee||It.toneMapping!==fe||It.morphTargetsCount!==ie)&&(Kt=!0):(Kt=!0,It.__version=z.version);let Ve=It.currentProgram;Kt===!0&&(Ve=kr(z,U,N));let Li=!1,He=!1,bs=!1,he=Ve.getUniforms(),Ye=It.uniforms;if(Z.useProgram(Ve.program)&&(Li=!0,He=!0,bs=!0),z.id!==b&&(b=z.id,He=!0),Li||M!==S){Z.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),he.setValue(C,"projectionMatrix",S.projectionMatrix),he.setValue(C,"viewMatrix",S.matrixWorldInverse);let Le=he.map.cameraPosition;Le!==void 0&&Le.setValue(C,yt.setFromMatrixPosition(S.matrixWorld)),J.logarithmicDepthBuffer&&he.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&he.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,He=!0,bs=!0)}if(N.isSkinnedMesh){he.setOptional(C,N,"bindMatrix"),he.setOptional(C,N,"bindMatrixInverse");let Ce=N.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),he.setValue(C,"boneTexture",Ce.boneTexture,ht))}N.isBatchedMesh&&(he.setOptional(C,N,"batchingTexture"),he.setValue(C,"batchingTexture",N._matricesTexture,ht),he.setOptional(C,N,"batchingIdTexture"),he.setValue(C,"batchingIdTexture",N._indirectTexture,ht),he.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&he.setValue(C,"batchingColorTexture",N._colorsTexture,ht));let Ze=B.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&st.update(N,B,Ve),(He||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,he.setValue(C,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Ye.envMap.value=xt,Ye.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Ye.envMapIntensity.value=U.environmentIntensity),He&&(he.setValue(C,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&fh(Ye,bs),at&&z.fog===!0&&j.refreshFogUniforms(Ye,at),j.refreshMaterialUniforms(Ye,z,H,nt,f.state.transmissionRenderTarget[S.id]),fs.upload(C,k0(It),Ye,ht)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(fs.upload(C,k0(It),Ye,ht),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&he.setValue(C,"center",N.center),he.setValue(C,"modelViewMatrix",N.modelViewMatrix),he.setValue(C,"normalMatrix",N.normalMatrix),he.setValue(C,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ce=z.uniformsGroups;for(let Le=0,no=Ce.length;Le<no;Le++){let si=Ce[Le];Vt.update(si,Ve),Vt.bind(si,Ve)}}return Ve}function fh(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function ph(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,U,B){let z=it.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),it.get(S.texture).__webglTexture=U,it.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let B=it.get(S);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};let mh=C.createFramebuffer();this.setRenderTarget=function(S,U=0,B=0){I=S,w=U,R=B;let z=!0,N=null,at=!1,mt=!1;if(S){let xt=it.get(S);if(xt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(C.FRAMEBUFFER,null),z=!1;else if(xt.__webglFramebuffer===void 0)ht.setupRenderTarget(S);else if(xt.__hasExternalTextures)ht.rebindTextures(S,it.get(S.texture).__webglTexture,it.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Pt=S.depthTexture;if(xt.__boundDepthTexture!==Pt){if(Pt!==null&&it.has(Pt)&&(S.width!==Pt.image.width||S.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(S)}}let Dt=S.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(mt=!0);let Ut=it.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?N=Ut[U][B]:N=Ut[U],at=!0):S.samples>0&&ht.useMultisampledRTT(S)===!1?N=it.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[B]:N=Ut,P.copy(S.viewport),O.copy(S.scissor),k=S.scissorTest}else P.copy(vt).multiplyScalar(H).floor(),O.copy(Bt).multiplyScalar(H).floor(),k=Yt;if(B!==0&&(N=mh),Z.bindFramebuffer(C.FRAMEBUFFER,N)&&z&&Z.drawBuffers(S,N),Z.viewport(P),Z.scissor(O),Z.setScissorTest(k),at){let xt=it.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,B)}else if(mt){let xt=U;for(let Dt=0;Dt<S.textures.length;Dt++){let Ut=it.get(S.textures[Dt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Dt,Ut.__webglTexture,B,xt)}}else if(S!==null&&B!==0){let xt=it.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,xt.__webglTexture,B)}b=-1},this.readRenderTargetPixels=function(S,U,B,z,N,at,mt,St=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=it.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt){Z.bindFramebuffer(C.FRAMEBUFFER,xt);try{let Dt=S.textures[St],Ut=Dt.format,Pt=Dt.type;if(!J.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&B>=0&&B<=S.height-N&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+St),C.readPixels(U,B,z,N,Ct.convert(Ut),Ct.convert(Pt),at))}finally{let Dt=I!==null?it.get(I).__webglFramebuffer:null;Z.bindFramebuffer(C.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(S,U,B,z,N,at,mt,St=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=it.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt)if(U>=0&&U<=S.width-z&&B>=0&&B<=S.height-N){Z.bindFramebuffer(C.FRAMEBUFFER,xt);let Dt=S.textures[St],Ut=Dt.format,Pt=Dt.type;if(!J.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,qt),C.bufferData(C.PIXEL_PACK_BUFFER,at.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+St),C.readPixels(U,B,z,N,Ct.convert(Ut),Ct.convert(Pt),0);let ee=I!==null?it.get(I).__webglFramebuffer:null;Z.bindFramebuffer(C.FRAMEBUFFER,ee);let fe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await lc(C,fe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,qt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,at),C.deleteBuffer(qt),C.deleteSync(fe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,B=0){let z=Math.pow(2,-B),N=Math.floor(S.image.width*z),at=Math.floor(S.image.height*z),mt=U!==null?U.x:0,St=U!==null?U.y:0;ht.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,B,0,0,mt,St,N,at),Z.unbindTexture()};let gh=C.createFramebuffer(),_h=C.createFramebuffer();this.copyTextureToTexture=function(S,U,B=null,z=null,N=0,at=null){at===null&&(N!==0?(Ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=N,N=0):at=0);let mt,St,xt,Dt,Ut,Pt,qt,ee,fe,oe=S.isCompressedTexture?S.mipmaps[at]:S.image;if(B!==null)mt=B.max.x-B.min.x,St=B.max.y-B.min.y,xt=B.isBox3?B.max.z-B.min.z:1,Dt=B.min.x,Ut=B.min.y,Pt=B.isBox3?B.min.z:0;else{let Ze=Math.pow(2,-N);mt=Math.floor(oe.width*Ze),St=Math.floor(oe.height*Ze),S.isDataArrayTexture?xt=oe.depth:S.isData3DTexture?xt=Math.floor(oe.depth*Ze):xt=1,Dt=0,Ut=0,Pt=0}z!==null?(qt=z.x,ee=z.y,fe=z.z):(qt=0,ee=0,fe=0);let ie=Ct.convert(U.format),It=Ct.convert(U.type),ce;U.isData3DTexture?(ht.setTexture3D(U,0),ce=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ht.setTexture2DArray(U,0),ce=C.TEXTURE_2D_ARRAY):(ht.setTexture2D(U,0),ce=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let Kt=C.getParameter(C.UNPACK_ROW_LENGTH),Ve=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Li=C.getParameter(C.UNPACK_SKIP_PIXELS),He=C.getParameter(C.UNPACK_SKIP_ROWS),bs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,oe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,oe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Dt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ut),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Pt);let he=S.isDataArrayTexture||S.isData3DTexture,Ye=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let Ze=it.get(S),Ce=it.get(U),Le=it.get(Ze.__renderTarget),no=it.get(Ce.__renderTarget);Z.bindFramebuffer(C.READ_FRAMEBUFFER,Le.__webglFramebuffer),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,no.__webglFramebuffer);for(let si=0;si<xt;si++)he&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,it.get(S).__webglTexture,N,Pt+si),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,it.get(U).__webglTexture,at,fe+si)),C.blitFramebuffer(Dt,Ut,mt,St,qt,ee,mt,St,C.DEPTH_BUFFER_BIT,C.NEAREST);Z.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||it.has(S)){let Ze=it.get(S),Ce=it.get(U);Z.bindFramebuffer(C.READ_FRAMEBUFFER,gh),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,_h);for(let Le=0;Le<xt;Le++)he?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ze.__webglTexture,N,Pt+Le):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ze.__webglTexture,N),Ye?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ce.__webglTexture,at,fe+Le):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ce.__webglTexture,at),N!==0?C.blitFramebuffer(Dt,Ut,mt,St,qt,ee,mt,St,C.COLOR_BUFFER_BIT,C.NEAREST):Ye?C.copyTexSubImage3D(ce,at,qt,ee,fe+Le,Dt,Ut,mt,St):C.copyTexSubImage2D(ce,at,qt,ee,Dt,Ut,mt,St);Z.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ye?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(ce,at,qt,ee,fe,mt,St,xt,ie,It,oe.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(ce,at,qt,ee,fe,mt,St,xt,ie,oe.data):C.texSubImage3D(ce,at,qt,ee,fe,mt,St,xt,ie,It,oe):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,at,qt,ee,mt,St,ie,It,oe.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,at,qt,ee,oe.width,oe.height,ie,oe.data):C.texSubImage2D(C.TEXTURE_2D,at,qt,ee,mt,St,ie,It,oe);C.pixelStorei(C.UNPACK_ROW_LENGTH,Kt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ve),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Li),C.pixelStorei(C.UNPACK_SKIP_ROWS,He),C.pixelStorei(C.UNPACK_SKIP_IMAGES,bs),at===0&&U.generateMipmaps&&C.generateMipmap(ce),Z.unbindTexture()},this.initRenderTarget=function(S){it.get(S).__webglFramebuffer===void 0&&ht.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ht.setTextureCube(S,0):S.isData3DTexture?ht.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ht.setTexture2DArray(S,0):ht.setTexture2D(S,0),Z.unbindTexture()},this.resetState=function(){w=0,R=0,I=null,Z.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var Wc={type:"change"},C0={type:"start"},qc={type:"end"},Ga=new Xn,Xc=new $e,m2=Math.cos(70*r0.DEG2RAD),ve=new D,Oe=2*Math.PI,ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},A0=1e-6,Wa=class extends Mr{constructor(t,e=null){super(t,e),this.state=ne.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.PAN},this.touches={ONE:Kn.ROTATE,TWO:Kn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Ke,this._lastTargetPosition=new D,this._quat=new Ke().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new as,this._sphericalDelta=new as,this._scale=1,this._panOffset=new D,this._rotateStart=new Q,this._rotateEnd=new Q,this._rotateDelta=new Q,this._panStart=new Q,this._panEnd=new Q,this._panDelta=new Q,this._dollyStart=new Q,this._dollyEnd=new Q,this._dollyDelta=new Q,this._dollyDirection=new D,this._mouse=new Q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_2.bind(this),this._onPointerDown=g2.bind(this),this._onPointerUp=x2.bind(this),this._onContextMenu=E2.bind(this),this._onMouseWheel=M2.bind(this),this._onKeyDown=S2.bind(this),this._onTouchStart=b2.bind(this),this._onTouchMove=T2.bind(this),this._onMouseDown=y2.bind(this),this._onMouseMove=v2.bind(this),this._interceptControlDown=w2.bind(this),this._interceptControlUp=A2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wc),this.update(),this.state=ne.NONE}update(t=null){let e=this.object.position;ve.copy(e).sub(this.target),ve.applyQuaternion(this._quat),this._spherical.setFromVector3(ve),this.autoRotate&&this.state===ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Oe:n>Math.PI&&(n-=Oe),s<-Math.PI?s+=Oe:s>Math.PI&&(s-=Oe),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(ve.setFromSpherical(this._spherical),ve.applyQuaternion(this._quatInverse),e.copy(this.target).add(ve),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ve.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ve.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ga.origin.copy(this.object.position),Ga.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ga.direction))<m2?this.object.lookAt(this.target):(Xc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ga.intersectPlane(Xc,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>A0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>A0||this._lastTargetPosition.distanceToSquared(this.target)>A0?(this.dispatchEvent(Wc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Oe/60*this.autoRotateSpeed*t:Oe/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ve.setFromMatrixColumn(e,0),ve.multiplyScalar(-t),this._panOffset.add(ve)}_panUp(t,e){this.screenSpacePanning===!0?ve.setFromMatrixColumn(e,1):(ve.setFromMatrixColumn(e,0),ve.crossVectors(this.object.up,ve)),ve.multiplyScalar(t),this._panOffset.add(ve)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ve.copy(s).sub(this.target);let r=ve.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Oe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Oe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Oe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Oe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Oe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Oe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Oe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Oe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Q,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function g2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function _2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function x2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qc),this.state=ne.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function y2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $n.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ne.DOLLY;break;case $n.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}break;case $n.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(C0)}function v2(i){switch(this.state){case ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function M2(i){this.enabled===!1||this.enableZoom===!1||this.state!==ne.NONE||(i.preventDefault(),this.dispatchEvent(C0),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qc))}function S2(i){this.enabled!==!1&&this._handleKeyDown(i)}function b2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Kn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ne.TOUCH_ROTATE;break;case Kn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ne.TOUCH_PAN;break;default:this.state=ne.NONE}break;case 2:switch(this.touches.TWO){case Kn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ne.TOUCH_DOLLY_PAN;break;case Kn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ne.TOUCH_DOLLY_ROTATE;break;default:this.state=ne.NONE}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(C0)}function T2(i){switch(this._trackPointer(i),this.state){case ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ne.NONE}}function E2(i){this.enabled!==!1&&i.preventDefault()}function w2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function A2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var be={h:[894,886,877,869,860,852,843,835,826,818,809,808,808,807,807,806,805,808,814,819,824,829,834,836,834,832,830,827,825,823,815,806,798,790,782,773,773,776,779,783,786,789,792,793,794,794,795,796,797,789,782,774,766,759,751,752,757,761,766,771,776,780,782,784,786,789,791,793,794,795,795,796,797,798,800,803,806,809,811,814,813,804,795,786,777,768,760,761,763,764,765,767,768,770,772,773,775,777,778,779,778,777,776,775,774,773,767,761,755,750,744,738,736,736,736,736,735,735,735,735,736,736,736,736,737,742,897,889,881,872,864,855,846,837,828,818,809,809,808,808,808,807,807,810,815,820,824,829,834,837,834,832,830,828,825,823,816,808,800,792,785,777,776,779,781,784,786,789,791,791,792,793,793,794,794,787,780,773,765,758,751,751,756,761,766,771,776,780,782,785,787,789,792,794,794,794,794,794,794,794,796,799,802,805,808,811,810,802,793,785,776,768,760,761,763,764,766,767,769,771,773,776,779,781,784,785,784,782,781,779,778,776,771,765,759,753,748,742,739,738,738,737,736,735,734,735,735,735,736,736,736,740,900,892,884,876,867,858,848,839,829,819,810,809,809,809,809,809,809,811,816,821,825,830,834,837,835,832,830,828,826,824,817,809,802,795,788,781,779,781,783,785,787,788,790,790,790,791,791,792,792,785,778,771,764,757,750,751,756,761,766,771,776,780,782,785,788,790,793,796,795,794,793,792,791,790,792,795,798,801,804,807,807,799,791,783,775,768,760,761,763,764,766,767,769,772,775,779,782,786,789,791,789,787,786,784,782,780,774,768,763,757,751,745,742,741,739,738,736,735,734,734,734,735,735,736,736,739,903,895,887,880,871,861,851,840,830,820,810,810,810,810,810,810,810,813,817,822,826,830,835,837,835,833,831,828,826,824,818,811,804,798,791,784,783,784,785,786,787,788,789,789,789,789,789,789,789,783,776,770,763,757,750,751,756,761,766,770,775,779,782,785,788,791,794,797,795,793,792,790,788,786,788,791,794,797,801,804,804,796,789,782,775,767,760,762,763,765,766,768,769,773,777,782,786,790,795,797,795,793,790,788,786,784,778,772,766,760,755,749,746,743,741,739,737,734,733,734,734,734,735,735,735,738,906,898,891,883,875,864,853,842,832,821,810,810,811,811,811,811,812,814,819,823,827,831,835,837,835,833,831,829,827,825,819,813,806,800,794,788,786,786,787,787,787,787,787,787,787,787,787,787,787,781,774,768,762,756,750,751,756,760,765,770,775,779,782,786,789,792,795,798,796,793,790,788,785,782,784,787,790,794,797,800,800,794,787,780,774,767,760,762,763,765,766,768,769,774,779,784,790,795,800,803,800,798,795,793,790,787,781,776,770,764,758,753,749,746,743,740,737,734,733,733,733,734,734,735,735,737,909,902,894,887,878,867,856,844,833,822,810,811,811,812,812,813,813,816,820,824,827,831,835,837,835,833,831,829,827,825,820,814,809,803,797,792,790,789,788,788,787,787,786,786,786,785,785,785,784,778,773,767,761,755,749,750,755,760,765,770,775,779,783,786,789,793,796,800,796,793,789,786,782,779,780,783,787,790,793,797,797,791,785,779,773,767,760,762,764,765,767,768,770,774,781,787,793,800,806,809,806,803,800,797,794,791,785,779,773,768,762,756,752,748,745,741,738,734,732,732,733,733,734,734,735,736,912,905,898,890,882,870,858,846,834,823,811,811,812,813,813,814,815,817,821,825,828,832,835,837,835,833,832,830,828,826,821,816,811,806,801,796,793,792,790,789,788,786,785,785,784,784,783,782,782,776,771,765,760,754,749,750,755,760,765,770,774,779,783,786,790,794,797,801,797,792,788,784,779,775,776,779,783,786,790,793,794,788,783,777,772,766,761,762,764,765,767,768,770,775,783,790,797,804,811,815,812,808,805,801,798,794,789,783,777,771,765,760,755,751,747,742,738,734,731,732,732,733,733,734,734,735,918,912,905,899,891,879,867,855,843,830,818,819,819,819,820,820,821,822,825,828,830,833,836,837,835,834,832,831,829,827,822,818,813,808,803,798,795,793,792,790,788,786,785,784,783,783,782,782,781,776,771,767,762,757,752,753,758,762,767,771,775,779,783,787,791,794,798,802,798,794,790,786,782,778,779,783,787,790,794,798,799,794,789,785,780,775,771,773,775,776,778,780,782,787,794,800,807,813,820,823,818,814,809,805,800,796,791,786,781,776,771,766,761,756,752,747,742,737,734,734,734,734,735,735,735,735,926,920,914,909,901,889,876,864,852,840,828,827,827,827,827,827,827,828,830,832,833,835,836,837,836,834,833,832,830,829,824,819,815,810,805,800,797,795,793,790,788,786,784,784,783,782,782,781,781,777,773,769,765,760,756,758,761,765,769,773,776,780,784,788,791,795,799,802,799,796,793,789,786,783,785,788,792,796,800,804,805,801,798,794,790,786,783,785,788,790,792,795,797,802,807,812,818,823,829,830,825,819,814,808,803,797,793,789,785,781,777,773,768,763,757,752,746,741,737,737,737,736,736,736,736,736,933,928,923,918,911,898,886,874,862,849,837,836,836,835,835,834,834,834,835,835,836,836,837,837,836,835,834,833,831,830,826,821,817,812,807,803,799,797,794,791,788,786,784,783,783,782,781,781,780,777,774,770,767,764,761,762,765,768,771,774,777,781,784,788,792,795,799,803,800,798,795,793,790,788,790,794,798,802,806,810,812,809,806,803,800,798,795,798,801,803,806,809,812,816,820,824,829,833,838,838,831,825,818,812,805,798,795,792,789,786,783,780,775,769,763,757,751,744,740,740,739,739,738,737,737,737,941,936,932,928,921,908,896,883,871,859,846,845,844,843,842,841,841,840,839,839,838,838,838,837,836,835,834,834,833,832,827,823,818,814,810,805,801,798,795,792,789,786,783,783,782,782,781,780,780,777,775,772,770,767,765,766,768,771,773,776,779,781,785,789,792,796,800,803,802,800,798,796,795,793,795,799,803,808,812,816,818,816,814,813,811,809,807,810,814,817,820,823,827,830,833,837,840,843,846,846,838,830,823,815,807,800,798,796,794,791,789,787,782,775,768,762,755,748,743,742,742,741,740,739,738,738,948,944,941,937,931,918,906,893,881,868,855,854,853,851,850,849,847,846,844,843,841,840,838,837,836,836,835,835,834,833,829,825,820,816,812,807,804,800,796,793,789,785,783,782,782,781,781,780,779,778,776,774,773,771,769,770,772,774,776,778,780,782,786,789,793,797,800,804,803,802,801,800,799,798,800,805,809,813,818,822,825,824,823,822,821,820,819,823,827,830,834,838,842,844,846,849,851,853,855,854,845,836,827,818,810,801,800,799,798,797,795,794,789,782,774,767,759,752,747,745,744,743,741,740,739,739,955,952,950,947,941,928,915,903,890,877,865,863,861,859,857,856,854,852,849,846,844,841,839,837,836,836,836,836,835,835,831,827,822,818,814,810,806,802,797,793,789,785,782,782,781,781,780,780,779,778,777,776,775,774,773,774,775,777,778,779,781,783,786,790,794,797,801,804,804,804,804,803,803,803,806,810,815,819,824,828,831,831,831,831,831,831,831,835,840,844,848,852,856,859,860,861,862,864,865,863,854,846,836,822,812,802,802,802,802,802,802,801,796,788,780,772,764,756,750,748,746,745,743,742,740,739,963,961,958,956,951,938,925,912,900,887,874,872,869,867,865,863,860,857,854,850,846,843,839,837,837,837,837,837,836,836,832,828,824,820,816,812,808,803,799,794,790,785,782,781,781,780,780,779,779,779,778,778,778,778,778,778,779,780,780,781,782,784,787,791,794,798,801,805,805,806,806,807,807,808,811,816,820,825,830,834,838,838,839,840,841,842,843,848,856,863,868,872,876,878,878,878,878,878,878,876,870,865,855,836,815,803,804,805,806,807,808,808,803,794,785,777,768,759,753,751,749,747,745,743,741,740,970,968,967,965,960,948,935,922,909,897,884,881,878,876,873,870,868,864,859,855,850,846,841,838,838,838,838,839,839,839,835,831,827,823,819,815,810,805,800,795,790,785,781,781,781,780,780,779,779,779,780,780,781,781,782,782,782,782,783,783,783,784,788,792,795,799,803,806,807,809,810,811,813,814,817,822,827,832,837,842,845,847,849,850,852,854,856,868,878,883,885,887,889,889,889,889,888,888,887,886,883,881,873,852,824,805,806,808,810,811,813,815,809,800,790,781,772,763,756,753,751,749,746,744,742,741,974,974,973,972,968,956,945,933,921,909,898,894,891,888,885,882,879,875,871,867,863,859,854,851,850,849,849,848,847,846,841,837,832,828,824,819,814,808,802,797,791,785,781,782,782,782,782,782,783,783,784,785,786,786,787,787,787,786,786,785,785,786,790,795,799,804,809,813,815,818,820,822,825,827,831,837,842,848,853,859,863,864,865,866,867,868,872,882,888,889,890,890,890,890,890,890,890,890,890,890,890,890,883,862,831,807,809,810,812,813,814,816,810,800,791,782,772,763,756,754,751,749,747,744,742,741,979,979,979,979,976,965,954,943,933,922,911,908,904,901,897,894,890,887,883,879,875,871,867,864,862,860,859,857,855,853,848,843,838,833,828,823,818,811,805,798,792,785,781,782,783,784,785,786,786,787,788,789,790,791,792,792,791,790,789,787,786,787,793,798,804,809,815,820,823,827,830,833,837,840,845,851,857,863,870,876,880,880,881,886,892,893,890,889,890,890,890,890,890,890,890,890,890,890,890,890,890,890,885,865,836,810,811,812,813,814,816,817,811,801,792,782,773,763,756,754,751,749,747,744,742,742,983,984,985,986,983,974,964,954,944,935,925,921,917,913,909,905,902,898,894,891,887,884,880,877,874,871,869,866,863,860,855,849,844,839,833,828,821,814,807,800,793,786,781,783,784,786,787,789,790,791,793,794,795,796,798,797,795,793,792,790,788,789,795,802,808,814,821,827,831,836,840,844,849,853,859,866,872,879,886,893,897,899,904,909,915,915,908,896,890,890,890,890,890,890,890,890,890,890,890,890,890,890,886,869,840,813,813,814,815,816,817,818,811,802,792,783,773,764,757,754,752,749,747,744,742,742,988,990,991,993,991,982,974,965,956,947,939,934,930,926,921,917,913,909,906,903,900,897,894,890,886,882,879,875,871,867,861,856,850,844,838,832,825,817,810,802,794,786,781,783,786,788,790,792,794,795,797,798,800,801,803,802,799,797,794,792,790,790,798,805,812,819,827,834,839,845,850,855,861,866,873,880,888,895,902,911,917,919,921,924,927,928,920,903,892,890,890,890,890,890,890,890,890,890,890,890,890,890,887,872,845,817,816,816,817,817,818,818,812,802,793,783,774,764,757,754,752,749,747,744,742,742,993,995,997,999,999,991,983,976,968,960,952,948,943,938,934,929,924,921,918,915,912,909,907,903,898,894,889,884,879,874,868,862,856,849,843,837,829,820,812,803,795,786,781,784,787,789,792,795,798,799,801,803,805,807,808,807,804,801,797,794,791,792,800,808,816,824,833,841,847,854,860,866,873,879,887,895,903,911,920,928,931,930,930,930,930,930,926,909,894,890,890,890,890,890,890,890,890,890,890,890,890,890,888,875,849,820,818,818,819,819,819,819,813,803,793,784,774,764,757,755,752,749,747,744,742,743,997,1e3,1003,1006,1006,1e3,993,986,980,973,966,961,956,951,946,941,935,932,930,927,925,922,920,916,910,905,899,893,887,881,875,868,861,855,848,841,833,824,814,805,796,786,781,785,788,791,795,798,801,803,805,807,810,812,814,812,808,804,800,797,793,793,802,811,820,829,839,848,855,862,870,877,885,892,901,909,919,927,933,936,934,931,930,930,930,930,928,914,896,890,890,890,890,890,890,890,890,890,890,890,890,890,889,878,853,824,820,820,820,820,820,820,814,804,794,784,774,765,757,755,752,750,747,744,742,743,1002,1005,1009,1013,1014,1008,1003,997,991,986,980,974,969,963,958,952,947,943,941,939,937,935,933,929,922,916,909,902,895,889,881,874,867,860,853,846,837,827,817,807,797,787,781,785,789,793,797,801,805,807,810,812,814,817,819,817,812,808,803,799,794,795,805,815,825,835,845,854,863,871,880,888,897,905,915,925,932,936,936,934,931,930,930,930,930,930,928,917,899,891,890,890,890,890,890,890,890,890,890,890,890,890,889,880,857,828,823,823,822,822,822,821,814,805,795,785,775,765,758,755,752,750,747,744,742,743,1007,1011,1015,1019,1020,1015,1010,1005,1e3,995,990,984,978,972,966,960,954,950,948,945,943,940,938,934,927,920,913,906,899,892,885,878,871,864,857,850,841,831,820,810,800,789,784,788,792,796,800,805,809,811,814,816,818,821,823,821,817,813,808,804,800,800,811,821,832,842,852,863,871,880,889,897,907,917,926,932,934,934,931,930,930,930,930,930,930,930,929,921,908,897,895,892,890,890,890,890,890,890,890,890,890,890,890,881,859,829,823,822,822,821,821,820,814,804,794,785,775,766,758,756,753,751,748,745,743,744,1014,1017,1021,1025,1026,1020,1015,1010,1004,999,994,987,981,974,968,961,955,950,946,943,939,935,931,927,921,915,909,904,898,892,886,880,874,868,861,855,846,836,826,816,805,795,789,793,797,801,804,808,812,814,817,819,822,824,826,825,822,819,816,813,810,812,822,832,842,852,863,873,881,888,897,907,916,924,929,931,931,930,930,930,930,930,930,930,930,930,930,927,920,912,906,895,890,890,890,890,890,890,890,890,890,890,890,881,859,828,819,818,818,818,817,817,810,802,793,784,775,766,760,757,755,752,750,748,745,747,1020,1023,1027,1030,1031,1025,1020,1014,1009,1003,998,991,984,977,970,963,956,950,945,940,935,930,925,920,915,911,906,901,896,891,886,881,876,871,865,860,852,842,831,821,811,801,795,798,802,805,809,812,815,818,820,822,825,827,830,829,827,826,824,822,821,823,833,843,853,863,873,883,890,899,909,918,924,929,930,930,930,930,930,930,930,930,930,930,930,930,930,930,929,924,914,900,893,892,893,891,890,890,890,890,890,890,890,882,858,827,815,815,814,814,813,813,807,799,791,783,775,767,761,759,757,754,752,750,748,749,1027,1030,1033,1035,1036,1030,1025,1019,1013,1008,1002,995,987,979,972,964,957,950,944,938,931,925,919,913,910,906,902,898,895,891,887,882,878,874,870,865,857,847,837,827,817,807,801,804,807,810,813,816,818,821,823,826,828,830,833,833,833,832,832,832,831,834,844,854,864,874,883,895,904,913,921,926,929,930,930,930,930,930,930,930,930,930,930,930,930,930,930,930,928,924,914,901,895,893,892,890,890,890,890,890,890,890,890,882,857,825,812,811,811,810,810,809,804,797,790,782,775,768,762,760,758,756,754,752,750,752,1033,1036,1038,1041,1041,1035,1029,1024,1018,1012,1006,998,990,982,974,966,958,950,942,935,928,920,913,907,904,901,898,896,893,890,887,884,880,877,874,870,863,853,843,833,823,813,807,809,812,814,817,819,822,824,826,829,831,833,836,837,838,839,840,841,842,845,855,865,874,885,898,911,918,924,928,930,930,930,930,930,930,930,930,930,930,930,930,930,930,930,930,928,923,916,907,898,892,889,889,889,890,889,889,888,886,883,879,870,847,817,808,807,807,807,806,806,801,795,788,781,775,768,763,762,760,758,756,755,753,754,1040,1042,1044,1046,1046,1040,1034,1028,1022,1016,1011,1002,993,985,976,967,959,950,941,932,924,915,906,900,898,897,895,893,891,890,887,885,883,880,878,875,868,858,848,838,828,818,812,814,817,819,821,823,825,827,830,832,834,837,839,841,843,846,848,850,852,857,866,876,889,902,914,923,927,929,930,930,930,930,930,930,930,930,930,930,930,930,930,930,931,930,927,922,915,906,899,893,886,883,884,885,885,883,881,878,872,866,858,847,827,806,804,804,803,803,803,802,798,792,786,781,775,769,765,763,762,760,758,757,755,757,1046,1048,1050,1052,1051,1045,1039,1033,1027,1021,1015,1006,996,987,978,969,960,950,940,930,920,910,900,893,892,892,891,890,890,889,888,886,885,883,882,880,873,864,854,844,834,824,818,820,821,823,825,827,828,831,833,835,837,840,842,845,849,852,856,859,862,868,880,894,907,918,926,929,930,930,930,930,930,930,930,930,930,930,930,930,930,930,931,932,930,927,921,913,906,899,893,886,880,876,875,875,873,870,867,862,853,844,834,824,811,801,800,800,800,799,799,799,795,790,785,780,775,770,766,764,763,762,761,759,758,759,1053,1054,1056,1057,1056,1050,1044,1038,1031,1025,1019,1009,1e3,990,980,970,961,950,939,927,916,905,894,886,887,887,887,888,888,889,888,888,887,886,886,885,879,869,859,849,840,830,824,825,826,828,829,830,832,834,836,838,841,843,845,849,854,859,863,868,873,885,900,913,922,927,930,930,930,930,930,930,930,930,930,930,930,930,930,930,931,933,933,931,927,921,913,906,900,893,887,880,874,869,866,863,859,855,851,846,837,829,821,813,805,797,797,796,796,796,795,795,792,788,783,779,775,770,767,766,765,764,763,761,760,762,1060,1061,1063,1065,1064,1057,1051,1044,1038,1031,1025,1014,1004,993,983,972,962,951,940,929,918,906,895,888,889,890,891,892,893,894,895,895,895,895,895,895,889,878,868,858,848,838,831,832,833,834,834,835,836,839,842,845,848,851,853,858,862,867,872,877,884,900,916,924,929,930,930,930,930,930,930,930,930,930,930,930,930,930,931,933,934,934,930,925,918,910,903,897,891,884,878,872,865,861,857,854,850,846,843,838,831,824,817,810,803,796,796,795,795,795,794,794,791,787,783,779,775,772,769,768,767,767,766,765,765,766,1067,1069,1071,1074,1073,1066,1059,1052,1045,1038,1031,1020,1008,997,985,974,963,952,941,931,921,910,900,894,895,897,898,900,901,903,903,904,905,906,906,907,900,890,879,868,858,847,840,840,840,840,840,840,840,844,848,852,856,860,864,868,872,876,880,885,893,909,924,930,930,930,930,930,930,930,930,930,930,930,930,930,930,931,932,933,933,928,921,914,907,900,893,887,880,874,868,862,855,851,848,845,842,839,836,832,826,820,814,808,802,796,795,795,795,794,794,794,791,788,784,780,777,773,771,770,770,770,770,769,769,771,1074,1077,1080,1082,1082,1074,1067,1060,1052,1045,1038,1025,1013,1001,988,976,964,953,943,934,924,914,905,899,901,903,905,907,909,911,912,914,915,916,917,919,912,901,889,878,867,856,848,848,847,847,846,846,845,850,855,860,864,869,874,878,882,885,889,896,904,915,924,929,930,930,930,930,930,930,930,930,930,930,930,930,931,931,930,928,925,917,910,903,896,889,882,876,870,864,858,852,846,842,839,836,834,831,828,825,820,815,810,805,801,796,795,795,795,794,794,794,791,788,785,781,778,775,773,773,773,773,774,774,774,777,1082,1085,1088,1091,1091,1083,1075,1067,1060,1052,1044,1031,1018,1004,991,978,965,954,945,936,927,918,909,904,907,909,912,914,917,919,921,923,925,927,929,930,923,912,900,888,877,865,857,856,854,853,852,851,850,855,861,867,873,878,884,888,891,895,906,920,929,931,931,930,930,930,930,930,930,930,930,930,930,930,931,930,929,926,923,919,914,907,900,893,886,878,871,865,859,854,848,842,836,832,830,828,826,823,821,818,815,811,807,803,799,796,795,795,795,794,794,794,791,788,785,782,779,776,775,775,776,777,777,778,779,782,1089,1093,1096,1100,1100,1091,1083,1075,1067,1059,1050,1036,1022,1008,994,980,966,955,947,939,931,922,914,909,912,915,918,922,925,928,930,932,935,937,940,942,935,923,911,898,886,874,865,863,862,860,858,856,854,861,868,874,881,888,895,898,901,908,926,945,954,951,945,939,934,930,930,930,930,930,930,930,931,931,929,927,923,918,913,909,904,897,889,882,875,868,861,855,849,843,838,832,826,823,821,819,817,816,814,812,809,806,804,801,798,795,795,795,794,794,794,793,792,789,786,783,781,778,777,778,779,780,781,782,783,787,1097,1100,1104,1108,1108,1100,1091,1083,1074,1065,1057,1042,1027,1012,997,982,967,957,949,941,934,926,919,915,918,922,925,929,932,936,939,942,945,948,951,954,947,934,921,908,896,883,874,871,869,866,864,861,859,867,874,882,890,897,905,909,912,925,943,959,969,966,959,953,945,937,932,930,930,930,931,931,931,929,926,920,915,909,905,900,894,886,879,872,865,857,850,844,839,833,827,822,816,813,812,811,809,808,807,805,804,802,800,799,797,795,795,795,794,794,794,793,792,789,787,784,782,780,779,780,782,783,785,787,788,792,1104,1108,1113,1117,1117,1108,1099,1090,1081,1072,1063,1047,1032,1016,1e3,984,968,958,951,944,937,930,923,920,924,928,932,936,940,944,948,951,955,958,962,966,958,945,932,918,905,892,882,879,876,873,870,867,864,872,881,889,898,906,915,919,927,941,956,967,970,970,969,964,958,949,940,933,931,933,933,933,930,926,920,914,908,902,896,890,884,876,869,861,854,847,839,834,828,823,817,812,806,804,803,802,801,800,799,799,798,797,797,796,796,795,795,795,794,794,794,793,792,790,787,785,783,781,780,783,785,787,789,791,793,797,1111,1116,1121,1126,1126,1117,1107,1098,1088,1079,1070,1053,1036,1019,1003,986,969,959,953,947,941,934,928,926,930,935,939,944,948,953,957,961,965,969,973,977,970,956,942,928,915,901,890,887,883,879,876,872,868,878,887,897,906,916,925,932,942,955,965,970,970,970,970,970,967,962,952,942,937,937,936,933,928,922,915,908,901,895,888,881,874,866,859,851,844,836,829,823,818,813,807,802,797,795,794,794,793,793,792,792,793,793,794,794,795,795,795,794,794,794,794,793,792,790,788,786,785,783,782,785,788,790,793,795,798,802,1115,1119,1123,1126,1126,1117,1107,1098,1088,1079,1070,1055,1040,1025,1010,995,981,973,968,964,960,955,951,949,953,956,959,963,966,970,972,974,976,979,981,983,976,964,951,939,927,915,905,901,897,892,888,884,880,888,897,906,915,924,933,943,953,963,969,970,970,970,970,970,970,969,960,951,943,940,936,931,925,918,912,904,897,890,883,876,868,861,853,846,838,831,823,819,814,810,805,801,796,794,793,792,791,790,789,789,790,791,792,793,794,795,795,794,794,794,794,794,793,792,790,788,787,785,785,787,790,792,795,797,800,805,1119,1121,1124,1127,1126,1117,1107,1098,1088,1079,1069,1057,1044,1031,1018,1005,992,986,984,981,979,976,974,973,975,978,980,982,985,987,987,988,988,988,989,989,982,971,961,950,939,929,920,915,910,905,901,896,891,899,907,915,923,931,943,953,962,968,970,970,970,970,970,970,970,968,962,955,947,941,935,928,922,915,908,900,893,885,878,870,863,855,848,840,833,826,818,814,811,807,803,799,796,793,792,791,789,788,786,786,787,789,790,791,793,794,794,794,795,795,795,795,794,793,792,790,789,788,788,790,792,795,797,799,802,808,1122,1124,1126,1128,1126,1116,1107,1098,1088,1079,1069,1059,1048,1037,1026,1015,1004,1e3,999,999,998,997,997,997,998,999,1e3,1002,1003,1004,1002,1001,999,998,996,995,988,979,970,961,952,943,935,929,924,918,913,907,902,909,917,924,932,941,954,962,967,970,970,970,970,970,970,970,969,965,960,956,947,940,933,926,919,912,904,896,888,881,873,865,857,850,842,835,828,820,813,810,807,804,801,798,795,793,791,789,787,786,784,783,785,787,788,790,792,793,794,794,795,795,796,796,796,794,793,792,791,790,790,792,795,797,799,801,803,811,1126,1127,1128,1128,1126,1116,1107,1098,1088,1079,1069,1060,1052,1043,1034,1025,1016,1014,1015,1016,1017,1018,1019,1020,1020,1021,1021,1021,1021,1021,1018,1014,1011,1007,1004,1e3,994,987,979,972,964,957,949,943,937,931,925,919,913,920,927,933,941,952,962,967,970,970,970,970,970,970,970,970,967,962,957,954,946,938,931,923,916,908,900,892,884,876,868,860,852,844,837,830,822,815,808,806,803,801,799,797,795,792,790,788,785,783,781,780,782,784,787,789,791,793,794,794,795,796,796,797,797,796,795,794,794,793,793,795,797,799,801,803,805,813,1130,1130,1129,1129,1126,1116,1107,1097,1088,1079,1069,1062,1055,1048,1041,1035,1028,1027,1030,1033,1036,1039,1042,1044,1043,1042,1041,1040,1039,1038,1033,1028,1022,1017,1011,1006,1e3,994,988,982,976,970,964,958,951,944,938,931,924,930,937,943,951,961,967,969,970,970,970,970,970,970,970,968,964,959,954,953,945,937,929,921,913,905,897,888,880,871,863,854,846,839,832,824,817,810,803,801,800,798,797,795,794,792,789,786,784,781,778,777,780,782,785,787,790,792,793,794,795,796,797,798,798,797,797,796,796,795,795,797,799,801,803,805,807,816,1134,1132,1131,1129,1126,1116,1107,1097,1088,1079,1069,1064,1059,1054,1049,1044,1039,1041,1046,1050,1055,1060,1065,1068,1066,1064,1062,1060,1057,1055,1048,1041,1034,1026,1019,1012,1006,1002,998,993,989,984,979,972,964,957,950,943,936,941,946,953,961,967,970,970,970,970,970,970,970,970,969,966,961,956,953,952,944,935,927,918,910,901,893,884,875,867,858,849,841,834,826,819,812,805,797,797,796,795,795,794,794,791,788,785,782,778,775,774,777,780,783,786,789,792,793,794,795,797,798,799,799,799,799,798,798,798,798,800,802,804,805,807,809,819,1137,1135,1133,1130,1125,1116,1107,1097,1088,1079,1069,1066,1063,1060,1057,1054,1051,1054,1061,1068,1074,1081,1088,1091,1088,1085,1082,1079,1076,1073,1063,1054,1045,1036,1027,1018,1013,1010,1007,1004,1001,998,994,986,978,970,962,955,947,951,956,963,968,970,970,970,970,970,970,970,970,970,968,964,959,955,953,951,942,933,925,916,907,898,889,880,871,862,853,844,835,828,821,814,807,799,792,792,792,793,793,793,793,791,787,783,780,776,772,771,775,778,781,785,788,791,793,794,796,797,799,800,801,800,800,800,800,800,801,802,804,806,808,809,811,822,1139,1136,1132,1129,1124,1115,1105,1096,1087,1078,1069,1067,1066,1065,1063,1062,1061,1065,1073,1081,1089,1097,1105,1109,1106,1102,1099,1095,1092,1088,1078,1068,1057,1047,1037,1026,1021,1019,1017,1015,1013,1011,1007,998,990,982,974,966,958,961,966,969,971,970,970,970,970,970,970,970,970,969,967,962,957,954,952,950,941,932,923,914,905,896,887,878,869,860,851,841,833,826,818,811,804,796,789,790,790,791,791,792,792,790,786,782,778,774,770,769,772,776,780,783,787,790,792,794,796,798,799,801,802,802,802,802,803,803,803,805,807,808,810,812,813,825,1137,1132,1128,1124,1119,1110,1101,1093,1084,1075,1067,1067,1066,1066,1066,1066,1066,1071,1078,1086,1093,1101,1108,1113,1111,1109,1106,1104,1102,1100,1091,1081,1071,1061,1052,1042,1036,1033,1030,1027,1024,1020,1016,1008,999,991,983,975,967,970,971,972,971,970,970,970,970,970,970,970,970,967,962,957,953,951,949,947,939,931,923,915,907,899,890,881,872,863,854,845,837,829,821,814,806,798,791,791,791,791,791,791,791,789,785,781,777,773,769,767,771,774,778,781,785,789,791,793,795,797,800,802,803,804,804,805,805,806,807,808,810,811,813,815,816,827,1134,1129,1124,1119,1113,1105,1097,1089,1081,1073,1065,1066,1067,1068,1069,1070,1071,1076,1083,1090,1098,1105,1112,1117,1116,1115,1114,1114,1113,1112,1103,1094,1085,1076,1067,1058,1052,1047,1043,1039,1034,1030,1024,1017,1009,1001,993,985,977,976,975,972,970,970,970,970,970,970,970,970,968,963,957,952,949,947,946,944,937,930,923,916,909,902,893,884,876,867,858,849,840,832,824,816,808,800,792,793,793,793,793,793,793,792,787,780,776,772,768,766,770,773,776,780,783,787,789,792,795,797,800,803,804,805,806,807,808,809,810,811,813,814,816,817,819,829,1131,1126,1120,1114,1108,1101,1093,1086,1078,1071,1063,1065,1067,1070,1072,1074,1076,1081,1088,1095,1102,1109,1116,1120,1121,1122,1122,1123,1124,1124,1116,1107,1099,1090,1082,1073,1067,1061,1056,1050,1045,1040,1033,1026,1018,1010,1002,995,985,980,975,971,970,970,970,970,970,970,970,969,965,957,951,947,946,944,943,941,935,929,923,917,910,904,896,888,879,870,861,853,844,836,827,819,810,802,796,797,797,797,797,797,797,797,791,782,774,770,766,765,768,772,775,778,782,785,788,791,794,797,801,804,806,807,808,809,811,812,813,815,816,817,819,820,822,831,1128,1122,1116,1109,1103,1096,1089,1082,1075,1068,1061,1065,1068,1071,1075,1078,1081,1087,1093,1100,1106,1113,1119,1124,1126,1128,1130,1132,1134,1136,1128,1120,1113,1105,1097,1089,1082,1075,1069,1062,1056,1049,1042,1035,1027,1020,1012,1002,989,980,973,970,970,970,970,970,970,970,970,967,959,950,945,944,942,941,940,938,933,928,923,917,912,907,899,891,882,874,865,856,848,839,830,822,813,803,798,799,800,800,800,800,800,800,794,782,773,770,765,764,767,770,773,777,780,783,787,790,794,797,801,805,807,809,810,812,813,815,816,818,819,821,822,823,825,833,1126,1119,1112,1104,1098,1091,1085,1079,1072,1066,1060,1064,1069,1073,1078,1082,1087,1092,1098,1104,1111,1117,1123,1128,1132,1135,1138,1142,1145,1148,1141,1134,1126,1119,1112,1104,1097,1089,1082,1074,1066,1059,1051,1044,1036,1029,1021,1005,989,977,971,970,970,970,970,970,970,970,968,963,953,943,941,940,939,938,937,935,931,927,922,918,914,909,902,894,886,877,869,860,852,842,833,824,815,805,799,800,800,800,800,800,800,800,794,783,779,778,773,765,765,769,772,775,778,781,785,789,793,797,802,806,808,810,812,814,816,818,820,821,822,824,825,826,828,836,1123,1115,1107,1100,1092,1087,1081,1075,1069,1064,1058,1063,1069,1075,1080,1086,1092,1098,1103,1109,1115,1121,1127,1132,1137,1141,1146,1151,1155,1160,1154,1147,1140,1133,1127,1120,1112,1103,1094,1086,1077,1068,1060,1053,1046,1038,1024,1003,984,973,970,970,970,970,970,970,970,970,966,958,946,938,937,936,935,934,933,932,929,926,922,919,915,912,905,897,889,881,872,864,855,846,836,827,817,807,799,800,800,800,800,800,800,800,795,792,792,792,786,772,765,767,770,773,776,779,784,788,793,797,802,807,810,812,814,816,819,821,823,824,825,827,828,829,831,838,1120,1112,1103,1095,1087,1082,1077,1072,1066,1061,1056,1063,1070,1076,1083,1090,1097,1103,1108,1114,1119,1125,1130,1136,1142,1148,1154,1160,1166,1172,1166,1160,1154,1148,1142,1136,1127,1117,1107,1098,1088,1078,1069,1062,1055,1043,1020,996,978,970,970,970,970,970,970,970,970,969,962,952,940,934,934,933,932,931,930,930,927,925,922,920,917,915,908,900,892,884,876,868,859,849,839,830,820,809,800,800,800,800,800,800,800,800,799,800,800,800,794,776,765,766,769,772,775,777,782,787,792,797,802,807,811,813,816,819,821,824,826,827,828,830,831,832,833,840,1119,1111,1102,1093,1086,1081,1076,1071,1067,1062,1057,1064,1071,1078,1085,1092,1100,1106,1111,1117,1122,1128,1133,1139,1146,1152,1159,1165,1171,1178,1172,1166,1161,1155,1149,1143,1134,1124,1113,1103,1092,1082,1072,1065,1056,1034,1007,984,971,970,970,970,970,970,970,970,970,966,958,947,938,933,932,932,931,931,930,930,928,926,925,923,921,920,914,906,899,891,883,876,868,858,848,839,829,818,806,801,800,800,800,800,800,800,800,800,800,800,795,779,767,767,770,773,775,778,783,788,793,798,803,808,811,814,817,820,823,826,828,829,830,831,832,833,835,841,1119,1111,1103,1094,1087,1082,1078,1073,1069,1064,1060,1066,1073,1080,1087,1094,1101,1107,1113,1119,1124,1130,1136,1142,1148,1155,1161,1167,1173,1180,1174,1168,1163,1157,1151,1145,1136,1125,1114,1104,1093,1082,1072,1064,1046,1018,992,974,970,970,970,970,970,970,970,970,968,962,953,944,937,932,932,932,932,932,932,931,931,930,929,928,927,926,921,914,908,901,894,887,879,870,862,853,844,833,816,803,800,800,800,800,800,800,800,800,800,800,797,783,772,771,773,775,777,779,784,789,794,798,803,808,811,814,817,820,824,827,829,830,831,832,833,834,835,841,1120,1111,1103,1095,1088,1084,1079,1075,1071,1067,1062,1069,1075,1082,1089,1095,1102,1108,1114,1120,1126,1133,1139,1145,1151,1157,1163,1169,1175,1181,1176,1170,1164,1159,1153,1147,1138,1127,1116,1104,1093,1082,1072,1058,1030,1001,979,970,970,970,970,970,970,970,970,969,965,957,948,942,936,932,932,933,933,933,933,933,933,933,933,933,933,933,929,922,916,910,904,898,891,883,875,867,858,849,827,807,800,800,800,800,800,800,800,800,800,800,798,787,776,775,776,778,780,781,786,790,795,799,803,808,811,815,818,821,824,827,830,831,832,832,833,834,835,841,1120,1112,1104,1096,1089,1085,1081,1077,1073,1069,1065,1071,1077,1084,1090,1096,1103,1109,1116,1122,1129,1135,1141,1148,1154,1160,1165,1171,1177,1183,1178,1172,1166,1161,1155,1150,1140,1128,1117,1105,1094,1082,1070,1044,1013,986,972,970,970,970,970,970,970,970,970,966,959,951,945,940,935,932,932,933,934,934,935,935,936,937,937,938,939,939,936,931,925,920,914,909,903,895,888,880,873,865,840,812,800,800,800,800,800,800,800,800,800,800,799,790,781,778,779,781,782,783,787,791,795,800,804,808,812,815,818,822,825,828,831,832,832,833,834,834,835,841,1120,1112,1104,1097,1090,1086,1083,1079,1075,1071,1067,1073,1080,1086,1092,1098,1104,1110,1117,1124,1131,1137,1144,1151,1156,1162,1168,1173,1179,1185,1179,1174,1168,1163,1157,1152,1142,1130,1118,1106,1094,1082,1059,1026,995,975,970,970,970,970,970,970,970,970,967,961,953,947,943,938,934,932,933,933,934,935,936,937,938,940,941,943,944,946,943,939,934,929,925,920,915,908,901,894,888,880,854,818,800,800,800,800,800,800,800,800,800,800,800,793,785,782,783,783,784,785,788,792,796,800,804,808,812,815,819,822,826,829,832,832,833,833,834,835,835,841,1120,1112,1105,1098,1091,1088,1084,1081,1077,1074,1070,1076,1082,1087,1093,1099,1105,1112,1119,1126,1133,1140,1147,1154,1159,1165,1170,1176,1181,1187,1181,1176,1170,1165,1159,1154,1144,1132,1119,1107,1095,1081,1048,1009,981,970,970,970,970,970,970,970,970,969,962,954,947,943,940,937,933,931,933,934,935,936,938,939,941,943,946,948,950,952,950,947,943,939,935,931,926,920,914,908,902,896,869,826,801,800,800,800,800,800,800,800,800,800,800,795,789,785,786,786,786,786,790,794,797,801,804,808,812,815,819,823,827,830,833,833,834,834,834,835,835,841,1120,1113,1106,1098,1093,1089,1086,1083,1079,1076,1073,1078,1084,1089,1095,1101,1106,1113,1120,1128,1135,1142,1150,1156,1162,1167,1172,1178,1183,1188,1183,1178,1172,1167,1162,1156,1146,1133,1120,1108,1095,1081,1047,1006,978,970,970,970,970,970,970,970,970,965,955,946,942,940,937,935,932,931,933,934,936,938,939,941,944,947,950,953,958,963,962,959,956,953,950,947,943,938,932,927,918,911,886,838,809,808,808,808,806,804,800,800,800,800,800,797,792,789,789,789,788,788,791,795,798,801,805,808,812,816,819,823,827,831,834,834,834,835,835,835,835,841,1120,1113,1106,1099,1094,1091,1088,1085,1081,1078,1075,1081,1086,1091,1097,1102,1107,1114,1122,1129,1137,1145,1152,1159,1164,1170,1175,1180,1185,1190,1185,1180,1174,1169,1164,1158,1148,1135,1122,1109,1096,1082,1055,1021,995,980,972,970,970,970,970,970,967,959,946,940,938,936,935,933,931,931,933,935,937,939,941,943,946,950,954,964,978,988,987,986,984,982,981,979,977,973,970,966,952,933,915,875,847,841,837,831,824,806,800,800,800,800,800,799,796,793,792,791,790,790,793,796,799,802,805,808,812,816,820,824,828,832,835,835,835,835,835,835,836,841,1124,1118,1111,1105,1099,1096,1094,1091,1088,1085,1082,1087,1093,1098,1103,1108,1113,1120,1127,1134,1141,1148,1156,1162,1166,1170,1174,1179,1183,1187,1181,1175,1169,1164,1158,1152,1142,1129,1117,1105,1093,1081,1065,1039,1017,997,984,976,973,973,972,971,966,957,946,941,940,939,938,936,935,935,938,940,943,945,948,950,956,961,969,987,1006,1016,1016,1015,1014,1013,1013,1012,1011,1009,1008,1005,989,963,941,920,898,885,873,860,833,810,800,800,800,800,800,801,802,802,802,801,800,799,802,805,807,810,813,815,818,822,825,828,831,835,837,837,836,836,836,835,835,840,1129,1123,1117,1110,1105,1103,1100,1098,1095,1093,1090,1095,1100,1105,1110,1115,1120,1126,1133,1139,1146,1152,1159,1164,1167,1171,1174,1177,1180,1183,1177,1170,1164,1157,1151,1144,1135,1123,1112,1101,1090,1076,1053,1035,1020,1007,995,987,982,981,979,975,967,957,948,944,943,942,941,940,939,940,943,946,949,953,956,959,966,972,984,1003,1021,1029,1029,1029,1029,1029,1029,1028,1028,1028,1028,1027,1011,986,962,940,924,907,891,874,845,819,807,808,808,807,806,807,811,813,812,811,810,810,812,814,817,819,821,824,826,828,831,833,835,838,839,838,837,837,836,835,835,840,1134,1128,1122,1116,1112,1109,1107,1105,1102,1100,1098,1102,1107,1112,1117,1122,1127,1132,1138,1144,1150,1156,1162,1167,1169,1171,1173,1176,1178,1180,1173,1166,1158,1151,1144,1137,1127,1117,1107,1097,1087,1063,1032,1012,1005,1e3,995,992,989,988,985,980,969,959,950,947,946,945,945,944,943,944,948,952,956,960,964,968,976,984,995,1012,1025,1030,1030,1030,1030,1030,1030,1030,1030,1030,1030,1029,1018,998,979,957,939,922,904,886,865,844,832,830,828,826,822,821,823,823,822,822,821,820,822,824,826,828,830,832,833,835,836,838,839,840,841,840,839,838,836,835,834,840,1138,1133,1127,1122,1118,1116,1114,1111,1109,1107,1105,1110,1115,1119,1124,1129,1134,1139,1144,1149,1155,1160,1165,1169,1170,1172,1173,1174,1175,1176,1169,1161,1153,1145,1137,1129,1120,1111,1102,1093,1082,1052,1018,996,991,991,990,990,990,990,988,983,972,961,952,949,949,949,948,948,948,949,953,958,963,967,972,976,985,995,1007,1021,1029,1030,1030,1030,1030,1030,1030,1030,1030,1030,1030,1029,1022,1009,995,974,955,936,917,899,880,869,861,856,851,845,839,835,834,834,833,832,831,831,832,834,835,837,838,840,841,841,842,842,843,843,843,841,840,838,837,835,834,839,1143,1138,1133,1128,1124,1122,1120,1118,1116,1115,1113,1117,1122,1126,1131,1136,1140,1145,1150,1154,1159,1164,1168,1172,1172,1172,1172,1172,1173,1173,1164,1156,1147,1139,1130,1121,1113,1105,1097,1089,1079,1051,1018,995,990,990,990,990,990,990,990,985,974,963,955,952,952,952,952,952,952,954,959,964,969,974,979,985,995,1006,1019,1029,1032,1030,1030,1030,1030,1030,1030,1030,1030,1030,1030,1030,1026,1020,1012,990,970,950,931,911,891,880,874,868,862,856,850,845,845,844,843,842,842,841,842,843,845,846,847,848,848,848,847,847,846,846,845,843,841,839,837,835,833,839,1148,1143,1138,1134,1130,1128,1127,1125,1124,1122,1120,1125,1129,1134,1138,1143,1147,1151,1155,1159,1163,1168,1172,1174,1173,1173,1172,1171,1170,1169,1160,1151,1142,1132,1123,1114,1106,1099,1092,1085,1077,1052,1020,996,990,990,990,990,990,990,990,986,976,966,957,955,955,955,956,956,956,958,964,970,976,981,987,993,1005,1018,1030,1037,1036,1031,1031,1031,1030,1030,1030,1030,1030,1030,1030,1030,1031,1031,1028,1007,986,965,944,923,902,891,885,878,872,866,860,856,855,854,854,853,852,851,852,853,854,855,856,856,856,854,853,851,850,849,847,845,842,840,837,835,833,838,1152,1148,1144,1139,1136,1135,1133,1132,1131,1129,1128,1132,1136,1141,1145,1149,1154,1158,1161,1164,1168,1171,1175,1177,1175,1173,1171,1169,1168,1166,1156,1146,1136,1126,1116,1106,1099,1093,1087,1081,1075,1053,1021,997,990,990,990,990,990,990,990,987,978,968,960,957,958,959,959,960,960,963,969,976,982,989,995,1002,1015,1029,1042,1049,1048,1046,1046,1039,1030,1030,1030,1030,1033,1032,1032,1032,1037,1042,1045,1024,1001,979,957,935,913,901,895,889,883,877,870,866,865,865,864,863,863,862,862,863,863,864,864,865,863,861,858,856,854,851,849,846,843,841,838,835,832,838,1156,1153,1149,1145,1142,1141,1140,1139,1138,1137,1136,1140,1144,1148,1153,1157,1161,1164,1167,1170,1173,1176,1178,1179,1177,1174,1171,1168,1165,1162,1152,1141,1131,1120,1110,1099,1092,1087,1082,1077,1072,1053,1023,998,990,990,990,990,990,990,990,988,980,970,962,960,961,962,962,963,964,967,974,981,989,996,1003,1010,1025,1040,1054,1066,1071,1076,1067,1042,1030,1030,1030,1030,1036,1047,1046,1046,1051,1058,1061,1038,1016,993,970,947,924,912,906,899,893,887,880,876,875,874,873,872,872,871,871,871,871,871,872,872,870,867,864,861,858,855,852,849,846,843,839,836,833,839,1159,1155,1152,1149,1147,1147,1147,1146,1146,1146,1146,1150,1154,1158,1162,1166,1170,1172,1175,1177,1179,1181,1183,1183,1180,1176,1172,1168,1164,1160,1149,1137,1126,1115,1104,1093,1086,1081,1076,1071,1066,1050,1023,999,990,990,990,990,990,990,990,987,979,970,964,962,963,963,964,965,965,968,977,985,993,1002,1010,1018,1032,1046,1060,1074,1086,1087,1069,1042,1030,1030,1030,1030,1037,1054,1067,1066,1068,1070,1069,1046,1024,1002,979,957,935,923,916,908,901,894,887,882,881,879,878,876,875,873,873,874,874,874,874,875,873,870,868,865,863,860,858,855,852,849,846,843,841,846,1161,1158,1156,1153,1152,1153,1153,1154,1154,1155,1156,1159,1163,1167,1171,1175,1178,1181,1182,1184,1185,1187,1188,1188,1182,1177,1172,1167,1162,1157,1146,1134,1122,1110,1098,1086,1079,1075,1070,1066,1061,1047,1022,999,990,990,990,990,990,990,989,986,979,971,966,966,970,972,973,973,973,976,984,991,999,1006,1013,1021,1034,1052,1066,1079,1082,1071,1053,1043,1030,1030,1030,1030,1038,1058,1077,1084,1082,1079,1076,1054,1032,1011,989,967,946,933,925,918,910,905,899,891,886,884,882,880,878,876,876,876,876,877,877,877,876,874,872,870,868,866,863,861,858,856,853,851,848,853,1163,1161,1159,1158,1157,1158,1160,1161,1163,1164,1165,1169,1173,1176,1180,1183,1187,1189,1190,1191,1191,1192,1193,1192,1185,1179,1173,1167,1161,1155,1142,1130,1117,1105,1092,1080,1073,1068,1064,1060,1056,1044,1021,999,990,990,990,990,990,990,989,985,978,971,968,973,981,985,986,986,986,988,992,997,1001,1006,1010,1015,1028,1050,1071,1082,1079,1060,1037,1031,1030,1030,1030,1030,1039,1062,1084,1093,1090,1087,1083,1062,1041,1020,999,978,956,944,937,934,933,936,936,924,904,889,886,884,881,878,878,879,879,879,880,880,879,878,876,874,873,871,869,867,865,862,860,858,855,860,1165,1164,1163,1162,1162,1164,1166,1169,1171,1173,1175,1179,1182,1185,1189,1192,1196,1197,1197,1197,1198,1198,1198,1196,1188,1181,1174,1167,1159,1152,1139,1126,1113,1100,1087,1074,1066,1062,1058,1054,1050,1041,1020,999,990,990,990,990,990,990,989,985,978,972,972,980,990,996,997,997,997,997,998,1e3,1001,1002,1003,1005,1019,1046,1070,1073,1076,1061,1037,1030,1030,1030,1030,1030,1041,1066,1091,1101,1098,1094,1090,1070,1049,1029,1008,989,971,964,962,964,967,973,978,963,933,902,891,887,884,880,881,881,882,882,882,883,882,881,880,879,878,876,875,873,871,869,867,865,863,867,1167,1167,1166,1166,1167,1170,1173,1176,1179,1182,1185,1188,1191,1195,1198,1201,1205,1205,1205,1204,1204,1203,1203,1200,1191,1183,1175,1166,1158,1150,1136,1122,1108,1095,1081,1067,1060,1056,1052,1049,1045,1037,1018,999,990,990,990,990,990,990,989,984,977,972,975,983,994,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1002,1018,1047,1064,1057,1051,1054,1039,1032,1030,1030,1030,1030,1042,1071,1098,1110,1106,1102,1098,1077,1056,1035,1017,1001,990,987,989,992,997,1002,1006,990,954,916,895,891,887,883,883,884,884,885,885,886,885,885,884,883,883,882,881,879,877,875,874,872,870,874,1169,1170,1170,1170,1172,1176,1179,1183,1187,1191,1195,1198,1201,1204,1207,1210,1213,1214,1212,1211,1210,1209,1208,1204,1194,1185,1175,1166,1157,1147,1133,1118,1104,1090,1075,1061,1054,1050,1047,1043,1040,1033,1016,998,991,990,990,990,990,990,989,984,977,973,976,985,994,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1002,1020,1049,1061,1045,1033,1033,1033,1036,1030,1030,1030,1030,1043,1075,1105,1118,1114,1109,1099,1072,1051,1033,1019,1009,1004,1004,1006,1008,1010,1010,1010,1e3,968,930,902,895,890,885,886,886,887,887,888,889,889,888,888,888,888,887,887,885,884,882,880,879,877,881,1171,1172,1174,1175,1177,1181,1186,1191,1195,1200,1205,1207,1210,1213,1216,1219,1222,1222,1220,1218,1216,1214,1212,1208,1197,1187,1176,1166,1155,1145,1130,1115,1100,1084,1069,1054,1047,1044,1041,1037,1034,1029,1014,997,991,990,990,990,990,990,990,984,977,974,978,986,994,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1002,1022,1053,1063,1045,1030,1030,1030,1033,1030,1030,1030,1030,1045,1079,1113,1126,1121,1111,1085,1052,1034,1022,1015,1011,1010,1010,1010,1010,1010,1010,1010,1006,981,945,911,899,893,887,888,889,889,890,891,891,892,892,892,892,893,893,892,891,890,889,887,886,885,888,1176,1178,1179,1180,1183,1188,1193,1198,1203,1208,1213,1216,1219,1222,1224,1227,1230,1229,1227,1224,1222,1219,1216,1211,1200,1189,1178,1167,1156,1145,1130,1115,1100,1085,1069,1054,1047,1043,1039,1036,1032,1027,1013,997,990,990,990,990,990,990,990,984,976,972,977,985,994,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1002,1022,1054,1063,1045,1030,1030,1030,1033,1030,1030,1030,1030,1045,1081,1116,1130,1125,1106,1068,1030,1016,1011,1010,1010,1010,1010,1010,1010,1010,1010,1010,1009,992,958,922,901,895,890,890,891,891,892,893,893,894,894,895,896,896,897,897,896,895,894,892,891,890,893,1184,1185,1186,1188,1190,1195,1201,1206,1211,1216,1222,1224,1227,1229,1232,1234,1237,1236,1233,1229,1226,1223,1220,1214,1203,1192,1182,1171,1160,1149,1134,1120,1105,1090,1075,1060,1052,1047,1043,1038,1033,1027,1013,997,991,990,990,990,990,990,990,984,975,969,972,982,993,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1002,1021,1052,1062,1044,1030,1030,1030,1030,1030,1030,1030,1030,1045,1081,1115,1130,1125,1104,1064,1024,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1e3,970,932,905,897,892,892,893,893,893,894,894,895,896,897,897,898,899,899,899,898,897,896,895,894,897,1192,1193,1194,1195,1197,1203,1208,1213,1219,1224,1230,1232,1234,1237,1239,1242,1244,1242,1238,1234,1231,1227,1223,1217,1206,1196,1185,1174,1164,1153,1139,1124,1110,1096,1081,1067,1058,1052,1046,1040,1034,1027,1013,997,991,990,990,990,990,990,990,985,974,966,967,979,992,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1001,1020,1051,1061,1044,1030,1030,1030,1030,1030,1030,1030,1030,1045,1081,1115,1129,1126,1111,1075,1033,1012,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1006,981,944,911,899,894,894,895,895,895,895,895,896,897,898,899,900,902,902,901,901,900,899,899,898,900,1200,1200,1201,1202,1205,1210,1216,1221,1227,1232,1238,1240,1242,1244,1246,1249,1251,1249,1244,1240,1235,1231,1226,1220,1209,1199,1188,1178,1167,1157,1143,1129,1115,1101,1087,1073,1063,1056,1049,1042,1035,1027,1013,998,991,990,989,988,986,985,985,980,970,961,962,976,991,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1001,1019,1049,1060,1044,1030,1030,1030,1030,1030,1030,1030,1030,1045,1080,1115,1129,1126,1118,1088,1043,1016,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1009,991,956,920,901,897,897,896,896,896,896,896,897,898,900,901,903,904,905,904,904,903,903,902,902,904,1207,1208,1209,1210,1212,1218,1223,1229,1234,1240,1246,1248,1250,1252,1254,1256,1258,1255,1250,1245,1240,1234,1229,1222,1212,1202,1192,1181,1171,1161,1147,1134,1120,1106,1093,1079,1069,1061,1052,1044,1036,1027,1015,1e3,992,988,984,979,973,972,971,968,960,954,957,973,990,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1001,1018,1048,1059,1043,1030,1030,1030,1030,1030,1030,1030,1030,1045,1080,1114,1129,1126,1122,1099,1054,1022,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,999,968,931,904,899,899,898,898,897,897,897,898,900,901,903,905,907,908,907,907,906,906,906,905,907,1215,1216,1216,1217,1219,1225,1231,1236,1242,1248,1254,1256,1257,1259,1261,1263,1265,1262,1256,1250,1244,1238,1232,1225,1215,1205,1195,1185,1175,1165,1152,1138,1125,1112,1099,1085,1075,1065,1056,1046,1037,1027,1017,1004,993,985,977,968,958,957,956,954,950,948,952,970,989,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1001,1018,1046,1058,1043,1031,1030,1030,1030,1030,1030,1030,1030,1045,1080,1114,1128,1126,1123,1109,1066,1029,1011,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1008,1e3,970,933,906,901,901,900,899,899,898,898,899,901,903,905,907,909,910,910,910,910,910,909,909,911,1223,1223,1224,1224,1226,1232,1238,1244,1250,1256,1262,1263,1265,1267,1269,1270,1272,1268,1262,1255,1249,1242,1236,1228,1218,1208,1198,1189,1179,1169,1156,1143,1130,1117,1105,1092,1080,1070,1059,1048,1037,1027,1016,1005,993,983,972,961,949,948,947,946,945,944,947,966,987,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1001,1017,1046,1062,1053,1045,1047,1048,1040,1030,1030,1030,1030,1045,1079,1113,1128,1126,1124,1117,1076,1035,1014,1010,1010,1010,1010,1010,1010,1010,1009,1005,997,989,977,954,924,907,904,903,902,901,900,899,899,900,902,905,907,909,911,913,913,913,913,913,913,913,915,1231,1231,1231,1232,1234,1240,1246,1252,1258,1264,1270,1271,1273,1274,1276,1277,1279,1275,1268,1260,1253,1246,1239,1231,1221,1212,1202,1192,1183,1173,1160,1148,1135,1123,1110,1098,1086,1074,1062,1050,1038,1026,1015,1004,993,982,971,960,949,947,945,943,941,940,942,963,986,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1001,1016,1045,1070,1072,1072,1076,1053,1040,1030,1030,1030,1030,1045,1079,1113,1128,1126,1124,1121,1076,1034,1015,1010,1010,1010,1010,1010,1007,1003,995,983,970,958,946,931,914,909,906,905,904,903,902,901,899,901,903,906,909,911,914,916,916,916,916,916,917,917,918,1242,1242,1243,1243,1245,1251,1256,1262,1267,1273,1279,1280,1281,1283,1284,1285,1287,1283,1276,1269,1262,1255,1249,1241,1231,1222,1212,1203,1194,1184,1171,1158,1145,1132,1119,1106,1094,1081,1068,1056,1043,1030,1018,1007,997,986,975,964,953,951,949,947,945,943,945,964,987,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1001,1015,1043,1074,1088,1088,1067,1040,1030,1030,1030,1030,1030,1045,1078,1110,1123,1121,1119,1110,1064,1025,1012,1010,1010,1010,1010,1006,998,986,973,957,942,932,923,916,913,909,906,905,903,902,900,899,897,899,902,906,909,912,916,918,919,920,920,921,922,923,924,1254,1255,1255,1256,1258,1263,1268,1273,1278,1283,1287,1289,1290,1291,1292,1293,1294,1291,1285,1279,1272,1266,1260,1253,1244,1234,1225,1216,1206,1197,1184,1170,1156,1143,1129,1115,1102,1089,1075,1062,1049,1036,1023,1012,1002,991,980,969,958,956,954,952,950,948,949,967,987,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1001,1014,1041,1067,1076,1082,1066,1040,1030,1030,1030,1030,1030,1045,1076,1106,1118,1115,1113,1100,1056,1020,1010,1010,1010,1010,1009,1002,987,968,954,939,927,923,920,916,913,909,906,904,902,900,898,896,894,897,901,905,909,913,917,920,922,923,925,926,928,929,930,1267,1267,1268,1269,1270,1275,1279,1283,1288,1292,1296,1297,1298,1299,1300,1301,1302,1299,1294,1288,1283,1277,1272,1265,1256,1247,1238,1229,1219,1210,1196,1182,1167,1153,1139,1125,1111,1097,1083,1069,1055,1041,1028,1017,1007,996,985,975,964,962,959,957,955,953,954,970,988,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1013,1038,1055,1055,1056,1061,1040,1030,1030,1030,1030,1030,1044,1075,1103,1113,1110,1106,1096,1058,1025,1011,1010,1010,1010,1008,998,979,958,946,936,928,924,920,917,913,909,906,903,901,898,896,894,891,894,899,904,909,914,919,922,925,927,929,931,934,936,936,1279,1280,1281,1281,1283,1287,1291,1294,1298,1302,1305,1306,1307,1308,1309,1309,1310,1307,1302,1298,1293,1288,1283,1277,1268,1259,1250,1241,1232,1223,1209,1194,1179,1164,1149,1134,1119,1104,1090,1075,1060,1046,1033,1022,1011,1001,990,980,969,967,965,962,960,958,958,972,989,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1012,1035,1045,1038,1035,1036,1037,1030,1030,1030,1030,1030,1044,1073,1099,1108,1104,1099,1093,1060,1030,1013,1010,1010,1010,1009,999,980,958,946,936,929,925,921,917,913,909,905,903,900,897,894,891,888,891,897,903,909,914,920,925,928,931,934,936,939,942,943,1291,1292,1293,1294,1296,1299,1302,1305,1308,1311,1314,1315,1316,1316,1317,1317,1318,1315,1311,1307,1303,1299,1295,1289,1280,1272,1263,1254,1245,1237,1221,1205,1190,1174,1158,1143,1127,1112,1097,1082,1066,1051,1037,1027,1016,1006,996,985,975,972,970,967,965,963,963,975,990,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1011,1033,1043,1034,1030,1030,1030,1030,1030,1030,1030,1030,1044,1071,1096,1103,1098,1093,1087,1060,1031,1014,1010,1010,1010,1010,1001,983,960,945,937,930,926,921,917,913,909,905,902,899,895,892,889,885,889,895,902,908,915,921,927,931,934,938,942,945,949,949,1304,1305,1306,1307,1308,1311,1313,1316,1318,1321,1323,1324,1324,1325,1325,1325,1326,1324,1320,1317,1313,1310,1306,1301,1293,1284,1275,1267,1258,1250,1233,1217,1201,1184,1168,1152,1136,1120,1104,1088,1072,1056,1042,1032,1021,1011,1001,991,980,978,975,973,970,968,967,978,991,999,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1e3,1001,1011,1032,1042,1033,1030,1030,1030,1030,1030,1030,1030,1030,1043,1070,1092,1098,1092,1086,1080,1058,1032,1015,1010,1010,1010,1010,1004,986,963,944,937,931,926,922,918,913,909,905,901,897,894,890,886,882,886,894,901,908,916,923,929,934,938,942,947,951,955,955,1316,1317,1318,1319,1321,1323,1325,1327,1329,1330,1332,1333,1333,1333,1333,1333,1334,1332,1329,1326,1323,1321,1318,1313,1305,1296,1288,1280,1271,1263,1246,1229,1212,1195,1178,1161,1144,1128,1111,1094,1078,1061,1047,1037,1026,1016,1006,996,986,983,980,978,975,973,971,978,988,995,995,996,996,997,998,1e3,1001,1003,1005,1007,1017,1035,1042,1033,1030,1030,1030,1030,1030,1030,1030,1030,1043,1068,1089,1093,1086,1080,1073,1054,1031,1015,1010,1010,1010,1010,1006,990,966,945,937,932,927,923,918,914,909,905,900,896,892,888,884,879,884,892,900,908,916,924,931,937,942,947,952,957,962,961,1327,1329,1330,1331,1333,1334,1335,1337,1338,1339,1341,1341,1341,1341,1341,1341,1341,1340,1338,1335,1333,1331,1329,1325,1317,1308,1300,1292,1284,1276,1258,1241,1223,1205,1188,1170,1153,1136,1118,1101,1084,1067,1052,1042,1032,1021,1011,1001,991,989,986,983,981,978,975,978,984,988,989,989,990,992,996,999,1003,1007,1011,1015,1027,1041,1042,1033,1030,1030,1030,1030,1030,1030,1030,1030,1043,1066,1085,1088,1081,1074,1066,1050,1029,1014,1009,1010,1010,1010,1008,994,971,948,938,933,928,923,919,914,909,904,900,895,891,886,882,877,882,890,899,908,917,926,933,939,945,951,956,962,968,967,1328,1330,1332,1333,1335,1336,1337,1339,1340,1341,1343,1343,1344,1344,1345,1345,1346,1345,1343,1342,1340,1339,1337,1334,1326,1318,1310,1302,1294,1286,1269,1252,1234,1217,1200,1183,1165,1147,1128,1110,1092,1073,1058,1048,1038,1028,1018,1009,999,996,993,991,988,986,983,983,985,987,989,990,991,993,999,1005,1010,1016,1022,1027,1038,1046,1044,1037,1036,1037,1037,1038,1038,1038,1038,1038,1048,1068,1084,1085,1079,1074,1067,1053,1034,1017,1010,1010,1010,1010,1010,1e3,979,955,939,934,929,924,919,914,909,904,900,896,892,888,884,880,884,892,900,909,917,925,932,938,944,950,955,961,967,967,1329,1331,1333,1335,1337,1338,1339,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1350,1349,1348,1347,1346,1345,1342,1335,1327,1319,1311,1304,1296,1279,1262,1246,1229,1212,1196,1177,1158,1138,1119,1099,1080,1064,1054,1045,1035,1025,1016,1006,1003,1001,998,996,993,991,991,992,993,995,996,997,1e3,1006,1011,1017,1023,1029,1034,1042,1049,1049,1048,1050,1054,1055,1056,1057,1058,1058,1059,1066,1078,1086,1083,1078,1073,1069,1055,1039,1021,1011,1010,1010,1010,1010,1005,987,962,942,935,930,925,920,914,909,904,901,897,893,890,886,882,886,894,901,909,917,924,931,937,943,948,954,960,966,967,1331,1333,1335,1337,1339,1340,1341,1343,1344,1345,1346,1348,1349,1350,1352,1353,1354,1355,1354,1354,1354,1354,1354,1351,1344,1336,1329,1321,1313,1306,1290,1273,1257,1241,1224,1208,1189,1169,1148,1128,1107,1087,1070,1060,1051,1042,1032,1023,1014,1011,1008,1006,1003,1001,998,998,1e3,1001,1002,1003,1005,1007,1012,1018,1023,1028,1033,1038,1045,1051,1055,1057,1061,1066,1069,1071,1073,1075,1077,1079,1082,1086,1085,1081,1077,1073,1070,1057,1044,1026,1014,1010,1010,1010,1010,1008,993,970,946,935,930,925,920,915,910,905,901,898,895,891,888,885,889,896,903,910,917,924,930,936,942,947,953,959,965,967,1332,1334,1337,1339,1341,1342,1343,1345,1346,1347,1348,1350,1352,1353,1355,1357,1359,1360,1360,1361,1361,1362,1362,1360,1353,1345,1338,1331,1323,1316,1300,1284,1268,1253,1237,1221,1201,1180,1158,1137,1115,1093,1076,1067,1058,1048,1039,1030,1021,1018,1016,1013,1011,1008,1006,1007,1009,1010,1011,1012,1013,1015,1020,1024,1029,1033,1038,1042,1047,1051,1055,1059,1063,1067,1071,1073,1076,1079,1082,1085,1087,1084,1081,1079,1076,1073,1071,1060,1048,1032,1017,1011,1010,1010,1010,1009,999,977,951,936,931,926,920,915,910,905,902,899,896,893,890,887,891,897,904,910,917,923,929,935,941,946,952,958,964,967,1333,1335,1338,1341,1343,1344,1345,1347,1348,1349,1350,1352,1354,1357,1359,1361,1363,1365,1366,1367,1368,1369,1370,1369,1362,1355,1347,1340,1333,1326,1311,1295,1280,1264,1249,1233,1213,1191,1168,1145,1123,1100,1082,1073,1064,1055,1046,1037,1028,1026,1023,1021,1018,1016,1016,1020,1023,1023,1024,1025,1025,1027,1030,1033,1036,1039,1042,1045,1047,1049,1051,1052,1054,1056,1059,1062,1065,1068,1072,1075,1078,1079,1078,1076,1075,1073,1072,1062,1052,1038,1022,1012,1010,1010,1010,1010,1003,984,957,937,932,926,921,916,910,905,902,900,897,895,893,890,893,899,905,911,917,922,928,934,940,945,951,957,962,967,1334,1337,1340,1343,1345,1346,1347,1349,1350,1351,1352,1355,1357,1360,1362,1365,1368,1370,1371,1373,1375,1377,1379,1378,1371,1364,1357,1350,1343,1336,1321,1306,1291,1276,1261,1246,1225,1202,1178,1154,1131,1107,1088,1079,1071,1062,1053,1044,1036,1033,1031,1028,1026,1024,1027,1032,1034,1035,1035,1035,1035,1036,1037,1039,1040,1041,1043,1045,1045,1045,1045,1045,1046,1046,1047,1049,1051,1054,1056,1058,1062,1068,1074,1074,1074,1073,1073,1064,1055,1044,1028,1016,1010,1010,1010,1010,1006,990,963,940,933,927,921,916,910,905,903,901,899,897,895,893,896,901,906,911,916,922,927,933,939,944,950,956,961,967,1335,1338,1341,1345,1347,1348,1350,1351,1352,1353,1354,1357,1360,1363,1366,1369,1372,1375,1377,1379,1382,1384,1387,1386,1380,1373,1366,1360,1353,1346,1332,1317,1303,1288,1273,1259,1237,1213,1188,1163,1138,1114,1094,1086,1077,1069,1060,1052,1043,1041,1038,1036,1034,1032,1034,1037,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1041,1042,1041,1041,1041,1041,1041,1041,1041,1042,1043,1043,1044,1045,1049,1057,1067,1072,1073,1073,1074,1066,1059,1050,1035,1020,1012,1010,1010,1010,1009,996,970,943,933,928,922,916,911,905,903,902,900,899,897,895,898,903,907,912,916,921,926,932,937,943,949,955,960,966,1332,1336,1339,1343,1345,1347,1348,1349,1351,1352,1353,1357,1360,1363,1367,1370,1374,1377,1380,1383,1386,1389,1392,1392,1386,1380,1373,1367,1361,1354,1340,1326,1312,1298,1283,1269,1248,1222,1197,1171,1146,1120,1100,1092,1083,1075,1066,1058,1049,1047,1044,1042,1039,1037,1037,1039,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1043,1052,1063,1069,1071,1073,1074,1067,1061,1054,1041,1025,1014,1010,1010,1010,1010,1001,978,950,935,929,923,918,912,906,904,903,901,900,899,897,899,903,907,911,914,918,922,928,934,939,945,950,956,963,1323,1326,1330,1334,1337,1339,1340,1342,1344,1346,1348,1352,1356,1360,1364,1368,1372,1375,1379,1382,1386,1389,1393,1393,1388,1382,1376,1371,1365,1359,1346,1332,1318,1304,1290,1276,1254,1229,1203,1178,1152,1127,1107,1098,1089,1080,1071,1062,1052,1050,1047,1044,1042,1039,1038,1039,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1043,1051,1060,1067,1069,1071,1072,1067,1061,1055,1045,1029,1016,1010,1010,1010,1010,1005,985,958,940,933,927,921,914,908,906,905,903,901,899,898,899,901,904,906,909,911,915,920,925,930,935,940,945,952,1314,1317,1321,1325,1328,1331,1333,1335,1338,1340,1343,1347,1352,1356,1361,1365,1369,1374,1378,1382,1385,1389,1393,1394,1389,1384,1379,1374,1369,1364,1351,1337,1324,1310,1296,1283,1261,1236,1210,1185,1159,1134,1113,1104,1094,1085,1075,1065,1056,1053,1050,1047,1044,1041,1039,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1042,1049,1058,1064,1066,1069,1071,1066,1061,1056,1049,1034,1020,1011,1010,1010,1010,1007,992,967,946,937,930,924,917,910,908,906,904,902,900,898,899,900,901,902,903,905,907,912,916,921,926,930,935,942,1304,1308,1312,1316,1319,1322,1326,1329,1332,1335,1338,1343,1348,1353,1357,1362,1367,1372,1376,1381,1385,1390,1394,1396,1391,1387,1382,1378,1374,1369,1356,1343,1329,1316,1303,1289,1268,1242,1217,1191,1166,1140,1120,1110,1099,1089,1079,1069,1059,1056,1053,1050,1047,1043,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1042,1048,1056,1062,1064,1067,1069,1065,1061,1057,1052,1039,1024,1013,1010,1010,1010,1009,998,975,953,941,934,927,919,912,910,908,906,903,901,899,898,898,898,898,898,898,899,904,908,912,916,920,924,932,1295,1299,1303,1307,1311,1314,1318,1322,1325,1329,1333,1338,1344,1349,1354,1360,1365,1370,1375,1380,1385,1390,1395,1397,1393,1389,1386,1382,1378,1374,1361,1348,1335,1322,1309,1296,1275,1249,1224,1198,1172,1147,1126,1115,1105,1094,1084,1073,1063,1059,1056,1052,1049,1045,1041,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1042,1047,1054,1059,1062,1065,1067,1064,1061,1057,1054,1044,1029,1015,1010,1010,1010,1010,1003,983,960,945,937,929,922,914,912,909,907,904,902,899,898,896,895,894,893,891,892,895,899,903,906,910,914,922,1286,1290,1294,1298,1302,1306,1311,1315,1319,1323,1328,1334,1339,1345,1351,1357,1363,1368,1374,1379,1384,1390,1395,1398,1395,1392,1389,1385,1382,1379,1367,1354,1341,1328,1316,1303,1282,1256,1230,1205,1179,1153,1132,1121,1110,1099,1088,1077,1066,1062,1059,1055,1052,1047,1042,1041,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1045,1051,1056,1059,1062,1066,1063,1061,1058,1056,1049,1035,1018,1010,1010,1010,1010,1006,990,968,949,940,932,925,917,914,911,908,906,903,900,897,895,892,890,887,885,884,887,891,894,897,900,903,912,1276,1281,1285,1289,1293,1298,1303,1308,1313,1318,1323,1329,1335,1342,1348,1354,1361,1367,1373,1378,1384,1390,1396,1399,1397,1394,1392,1389,1387,1384,1372,1359,1347,1334,1322,1309,1288,1263,1237,1211,1186,1160,1139,1127,1116,1104,1093,1081,1069,1066,1062,1058,1054,1049,1044,1042,1041,1042,1042,1042,1042,1042,1042,1042,1042,1042,1042,1041,1041,1041,1040,1040,1040,1039,1040,1040,1040,1040,1040,1040,1041,1044,1049,1054,1057,1060,1064,1062,1060,1059,1057,1054,1041,1022,1011,1010,1010,1010,1008,996,976,955,944,935,927,919,916,913,910,907,904,900,897,893,889,886,882,878,877,879,882,885,887,890,893,902,1267,1271,1276,1280,1285,1290,1296,1301,1307,1312,1317,1324,1331,1338,1345,1352,1359,1365,1371,1378,1384,1390,1396,1400,1398,1396,1395,1393,1391,1389,1377,1365,1353,1341,1328,1316,1295,1269,1244,1218,1192,1167,1145,1133,1121,1109,1097,1085,1073,1069,1065,1061,1056,1052,1047,1045,1046,1047,1048,1049,1050,1050,1049,1049,1048,1048,1048,1047,1045,1043,1041,1039,1037,1036,1036,1036,1037,1038,1039,1039,1040,1042,1047,1051,1055,1058,1062,1061,1060,1060,1059,1057,1047,1027,1013,1010,1010,1010,1010,1001,983,961,947,938,930,921,918,914,911,908,904,901,897,892,886,881,876,871,869,871,873,876,878,880,882,892,1252,1257,1261,1266,1271,1277,1283,1289,1295,1301,1307,1315,1322,1330,1337,1344,1352,1359,1365,1372,1378,1385,1391,1396,1395,1394,1393,1392,1391,1390,1378,1367,1356,1344,1333,1322,1301,1277,1252,1227,1202,1178,1157,1143,1130,1117,1104,1091,1078,1073,1068,1063,1058,1053,1048,1047,1049,1051,1053,1054,1056,1057,1056,1055,1055,1054,1053,1053,1049,1045,1041,1038,1034,1031,1031,1032,1034,1035,1036,1038,1039,1042,1046,1050,1054,1058,1061,1061,1060,1060,1060,1059,1052,1032,1016,1010,1010,1010,1010,1005,989,969,951,941,931,922,918,915,911,908,904,901,896,890,885,879,873,868,865,867,869,871,873,875,877,887,1234,1239,1244,1250,1255,1262,1268,1275,1282,1288,1295,1303,1311,1319,1327,1335,1343,1350,1357,1363,1370,1377,1384,1388,1388,1388,1388,1388,1388,1388,1378,1367,1357,1347,1337,1326,1307,1284,1261,1237,1214,1191,1170,1156,1141,1127,1113,1098,1084,1078,1072,1066,1060,1054,1048,1047,1049,1051,1053,1054,1056,1057,1057,1056,1056,1055,1055,1054,1050,1046,1041,1037,1033,1029,1028,1030,1032,1034,1035,1037,1039,1043,1046,1050,1054,1057,1061,1061,1061,1061,1060,1060,1057,1037,1019,1011,1010,1010,1009,1005,994,981,966,950,933,923,919,915,911,907,903,900,894,889,883,877,872,866,863,865,867,869,870,872,874,884,1217,1222,1228,1233,1239,1246,1254,1261,1268,1275,1283,1291,1300,1308,1317,1325,1334,1341,1348,1355,1362,1369,1376,1381,1382,1383,1384,1384,1385,1386,1377,1368,1359,1349,1340,1331,1313,1292,1270,1248,1226,1204,1184,1168,1153,1137,1121,1105,1089,1082,1075,1069,1062,1055,1048,1046,1048,1049,1050,1052,1053,1054,1053,1053,1053,1053,1052,1052,1048,1044,1041,1037,1033,1030,1029,1031,1033,1034,1036,1037,1039,1043,1046,1050,1053,1057,1060,1061,1061,1061,1061,1061,1060,1042,1023,1013,1011,1010,1007,1004,999,995,987,967,941,923,919,915,911,907,903,899,893,887,882,876,870,864,861,863,864,866,868,869,871,882,1199,1205,1211,1216,1223,1231,1239,1247,1254,1262,1270,1279,1288,1297,1306,1315,1325,1332,1340,1347,1354,1361,1369,1374,1376,1377,1379,1381,1382,1384,1376,1368,1360,1352,1344,1336,1320,1299,1279,1258,1238,1217,1198,1181,1164,1147,1129,1112,1095,1087,1079,1071,1063,1055,1047,1045,1046,1047,1048,1049,1049,1050,1050,1050,1049,1048,1047,1046,1044,1042,1040,1038,1035,1032,1031,1032,1034,1035,1036,1038,1040,1043,1046,1050,1053,1057,1060,1060,1061,1061,1061,1060,1057,1043,1026,1017,1013,1011,1008,1007,1006,1007,1001,980,949,924,919,915,911,906,902,898,892,886,880,874,868,862,859,861,862,864,865,867,868,879,1181,1188,1194,1200,1207,1215,1224,1232,1241,1249,1258,1267,1277,1287,1296,1306,1316,1324,1331,1339,1346,1354,1361,1367,1370,1372,1375,1377,1380,1382,1375,1368,1361,1354,1347,1340,1326,1307,1288,1269,1250,1230,1212,1193,1175,1156,1138,1119,1101,1092,1083,1074,1065,1056,1047,1044,1044,1045,1045,1046,1046,1046,1046,1045,1044,1043,1042,1041,1041,1040,1040,1039,1038,1036,1035,1035,1035,1036,1037,1038,1040,1043,1046,1050,1053,1056,1059,1060,1058,1054,1050,1046,1041,1032,1022,1016,1012,1011,1010,1010,1010,1010,1006,987,957,927,920,915,910,906,901,897,891,885,879,873,867,861,857,858,860,861,862,864,865,877,1164,1170,1177,1183,1191,1200,1209,1218,1227,1236,1245,1255,1266,1276,1286,1296,1306,1315,1323,1330,1338,1346,1353,1360,1363,1367,1370,1374,1377,1381,1375,1369,1363,1357,1351,1345,1332,1314,1296,1279,1261,1244,1225,1206,1186,1166,1146,1127,1107,1097,1087,1077,1067,1056,1046,1043,1043,1043,1043,1043,1042,1042,1042,1041,1041,1040,1040,1040,1040,1040,1040,1040,1040,1039,1038,1038,1037,1037,1038,1039,1040,1043,1047,1050,1053,1056,1059,1056,1046,1038,1033,1027,1023,1017,1013,1011,1010,1010,1010,1010,1010,1010,1009,994,965,932,920,915,910,905,900,896,890,884,877,871,865,859,855,856,857,859,860,861,862,875,1146,1153,1160,1167,1175,1184,1194,1204,1213,1223,1233,1243,1254,1265,1276,1287,1297,1306,1314,1322,1330,1338,1346,1353,1357,1361,1366,1370,1374,1379,1374,1369,1364,1360,1355,1350,1338,1322,1305,1289,1273,1257,1239,1218,1197,1176,1155,1134,1113,1101,1090,1079,1068,1057,1046,1042,1041,1041,1040,1040,1039,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1039,1039,1039,1039,1041,1044,1047,1050,1053,1055,1058,1049,1034,1021,1016,1013,1011,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1e3,973,939,920,915,910,905,900,895,889,882,876,870,863,857,853,854,855,856,857,858,859,872,1128,1136,1143,1150,1159,1169,1179,1190,1200,1210,1220,1232,1243,1254,1266,1277,1288,1298,1306,1314,1322,1330,1338,1346,1351,1356,1361,1366,1372,1377,1373,1370,1366,1362,1358,1355,1344,1329,1314,1300,1285,1270,1253,1231,1208,1186,1163,1141,1118,1106,1094,1082,1070,1058,1046,1041,1040,1039,1038,1038,1039,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1044,1047,1049,1052,1055,1057,1046,1029,1014,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1004,981,947,922,915,910,904,899,894,887,881,875,868,862,855,851,852,853,854,855,855,856,870,1111,1118,1125,1132,1140,1151,1161,1172,1182,1193,1204,1215,1227,1238,1250,1262,1273,1283,1292,1301,1310,1319,1328,1335,1341,1347,1353,1359,1364,1370,1367,1364,1360,1357,1354,1350,1340,1326,1312,1298,1284,1270,1253,1232,1210,1189,1167,1145,1124,1111,1099,1086,1074,1061,1049,1044,1043,1042,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1039,1041,1044,1047,1049,1052,1055,1058,1049,1033,1017,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1007,988,954,925,914,908,903,897,892,886,879,873,866,860,853,849,850,851,852,853,854,855,868,1094,1101,1107,1114,1121,1132,1143,1154,1165,1176,1187,1199,1210,1222,1234,1246,1258,1268,1278,1288,1297,1307,1317,1325,1332,1338,1344,1350,1357,1363,1360,1357,1355,1352,1349,1346,1336,1323,1309,1296,1282,1269,1253,1232,1212,1191,1171,1150,1129,1116,1103,1091,1078,1065,1052,1047,1046,1045,1042,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1039,1040,1043,1046,1049,1053,1056,1059,1053,1038,1021,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1009,995,962,930,913,907,901,896,890,884,877,871,864,858,851,847,848,849,850,851,852,853,867,1077,1083,1089,1095,1103,1114,1125,1136,1147,1159,1170,1182,1194,1206,1218,1230,1242,1253,1264,1274,1285,1295,1306,1315,1322,1329,1336,1342,1349,1356,1354,1351,1349,1346,1344,1342,1332,1319,1307,1294,1281,1268,1253,1233,1214,1194,1174,1154,1135,1121,1108,1095,1082,1069,1055,1050,1049,1047,1043,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1039,1040,1043,1046,1050,1053,1056,1059,1056,1043,1025,1012,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1010,1001,971,937,912,906,900,894,888,882,875,869,862,856,849,845,846,847,848,849,850,851,865,1061,1066,1071,1077,1084,1095,1107,1119,1130,1142,1153,1165,1178,1190,1202,1215,1227,1239,1250,1261,1273,1284,1295,1305,1312,1320,1327,1334,1342,1349,1347,1345,1343,1341,1339,1337,1328,1316,1304,1292,1279,1267,1253,1234,1215,1196,1178,1159,1140,1127,1113,1099,1086,1072,1059,1053,1052,1050,1044,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1039,1040,1043,1046,1050,1053,1056,1059,1059,1047,1030,1015,1010,1010,1010,1010,1010,1011,1011,1010,1010,1010,1010,1010,1010,1005,980,945,914,904,898,892,886,880,873,867,860,854,847,843,844,845,846,847,848,849,864,1044,1049,1053,1058,1065,1077,1089,1101,1113,1124,1136,1149,1161,1174,1186,1199,1212,1224,1236,1248,1260,1272,1284,1295,1303,1311,1318,1326,1334,1342,1340,1339,1337,1336,1334,1333,1325,1313,1301,1290,1278,1266,1253,1235,1217,1199,1181,1163,1146,1132,1118,1104,1090,1076,1062,1057,1055,1052,1045,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1039,1039,1043,1046,1050,1053,1056,1060,1060,1051,1035,1019,1010,1011,1013,1015,1015,1015,1013,1010,1010,1010,1010,1010,1010,1009,988,954,919,903,897,891,885,878,872,865,858,852,845,841,842,843,844,845,846,848,862,1027,1031,1035,1040,1047,1059,1071,1083,1095,1107,1119,1132,1145,1158,1171,1183,1196,1209,1222,1235,1248,1261,1274,1285,1293,1302,1310,1318,1327,1335,1334,1333,1332,1331,1329,1328,1321,1310,1299,1288,1277,1266,1253,1236,1219,1202,1185,1168,1151,1137,1122,1108,1094,1080,1066,1060,1058,1055,1046,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1039,1039,1043,1046,1050,1053,1057,1060,1060,1055,1040,1026,1019,1022,1024,1025,1023,1020,1013,1010,1010,1010,1010,1010,1010,1010,996,963,926,902,895,889,883,876,870,863,856,850,843,839,840,841,842,843,844,846,861,1010,1014,1018,1021,1028,1040,1053,1065,1078,1090,1102,1116,1129,1142,1155,1168,1181,1194,1208,1222,1235,1249,1263,1275,1284,1293,1301,1310,1319,1328,1327,1327,1326,1325,1325,1324,1317,1306,1296,1286,1275,1265,1252,1236,1220,1204,1188,1172,1156,1142,1127,1113,1098,1083,1069,1063,1061,1057,1047,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1038,1039,1042,1046,1050,1053,1057,1061,1059,1058,1049,1039,1034,1037,1037,1034,1029,1022,1013,1009,1010,1010,1010,1010,1010,1010,1002,973,934,903,894,887,881,874,868,861,854,848,841,837,838,839,840,841,843,844,859,996,999,1003,1006,1012,1024,1037,1049,1061,1074,1086,1099,1113,1126,1139,1152,1165,1179,1194,1208,1222,1237,1251,1264,1273,1282,1292,1301,1310,1319,1319,1319,1318,1318,1318,1318,1311,1301,1291,1281,1271,1261,1250,1235,1220,1205,1190,1175,1160,1146,1131,1116,1102,1087,1073,1066,1065,1060,1047,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1038,1039,1042,1046,1050,1053,1057,1061,1059,1058,1056,1052,1049,1049,1046,1039,1031,1022,1013,1009,1010,1010,1010,1010,1010,1010,1007,982,943,907,892,885,879,872,866,859,852,846,839,835,836,837,838,839,841,842,857,990,993,996,998,1004,1015,1027,1038,1049,1060,1072,1085,1098,1111,1124,1137,1150,1164,1179,1194,1208,1223,1238,1251,1260,1269,1278,1287,1296,1305,1306,1306,1306,1306,1306,1306,1300,1290,1280,1270,1260,1250,1239,1226,1213,1199,1186,1173,1160,1146,1132,1118,1105,1091,1077,1071,1069,1062,1048,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1039,1040,1043,1046,1050,1053,1056,1060,1059,1058,1057,1056,1055,1055,1049,1041,1033,1025,1015,1010,1009,1010,1010,1010,1010,1010,1010,991,953,912,889,882,875,869,862,856,850,843,837,833,834,835,836,837,838,839,854,983,986,988,991,996,1006,1016,1027,1037,1047,1057,1070,1083,1096,1109,1122,1135,1149,1164,1179,1194,1209,1224,1238,1247,1256,1265,1274,1283,1292,1292,1293,1293,1294,1294,1294,1288,1278,1268,1258,1249,1239,1228,1217,1205,1194,1183,1171,1160,1147,1134,1121,1108,1094,1081,1075,1072,1065,1048,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1044,1047,1050,1053,1056,1059,1058,1058,1057,1057,1056,1056,1051,1043,1035,1027,1018,1011,1009,1010,1010,1010,1010,1010,1010,999,964,920,888,879,872,865,859,853,847,841,835,831,832,833,834,835,835,837,852,977,979,981,984,988,997,1006,1015,1024,1033,1042,1055,1068,1081,1094,1107,1120,1134,1149,1165,1180,1196,1211,1224,1233,1242,1251,1260,1269,1278,1279,1280,1281,1281,1282,1283,1277,1267,1257,1247,1237,1227,1218,1208,1198,1188,1179,1169,1159,1147,1135,1123,1110,1098,1086,1079,1076,1067,1049,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1044,1047,1050,1052,1055,1058,1058,1058,1058,1058,1058,1058,1052,1045,1037,1029,1020,1012,1008,1010,1010,1010,1010,1010,1010,1005,974,930,890,876,868,862,856,850,844,839,833,829,830,831,831,832,833,834,849,971,973,974,976,980,988,996,1004,1012,1020,1028,1040,1053,1066,1079,1091,1104,1119,1135,1150,1166,1182,1198,1211,1220,1229,1238,1247,1255,1264,1266,1267,1268,1269,1270,1271,1265,1256,1246,1236,1226,1216,1207,1199,1191,1183,1175,1167,1159,1148,1136,1125,1113,1102,1090,1084,1080,1069,1049,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1042,1045,1047,1050,1052,1054,1057,1057,1057,1058,1058,1059,1059,1054,1046,1039,1031,1023,1014,1009,1009,1010,1010,1010,1010,1010,1009,984,941,896,872,864,858,853,847,842,836,831,827,828,829,829,830,830,831,846,964,966,967,969,972,979,986,993,999,1006,1013,1026,1038,1051,1064,1076,1089,1104,1120,1136,1152,1168,1184,1198,1207,1215,1224,1233,1242,1251,1252,1254,1255,1257,1258,1260,1254,1244,1234,1225,1215,1205,1196,1190,1184,1178,1171,1165,1159,1148,1137,1127,1116,1105,1095,1088,1084,1072,1050,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1042,1043,1045,1048,1050,1052,1054,1056,1057,1057,1058,1059,1060,1060,1056,1048,1041,1034,1026,1017,1009,1008,1010,1010,1010,1010,1010,1010,994,951,901,869,861,855,849,844,839,834,829,826,826,826,827,827,828,828,843,958,959,960,962,964,970,976,981,987,993,998,1011,1023,1036,1049,1061,1074,1089,1105,1122,1138,1154,1171,1185,1193,1202,1211,1219,1228,1237,1239,1241,1243,1245,1246,1248,1243,1233,1223,1213,1204,1194,1186,1181,1177,1172,1167,1163,1158,1149,1139,1129,1119,1109,1099,1092,1087,1074,1050,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1043,1044,1046,1048,1050,1051,1053,1055,1056,1057,1058,1060,1061,1062,1057,1050,1043,1036,1028,1020,1010,1007,1010,1010,1010,1010,1007,1001,984,943,895,866,857,851,846,841,836,832,827,824,824,824,825,825,825,826,840,952,953,953,954,956,961,965,970,975,979,984,996,1009,1021,1033,1046,1058,1074,1090,1107,1124,1141,1157,1172,1180,1189,1197,1206,1215,1223,1226,1228,1230,1232,1235,1237,1231,1222,1212,1202,1192,1183,1175,1172,1169,1167,1164,1161,1158,1149,1140,1131,1122,1113,1104,1097,1091,1076,1050,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1043,1045,1047,1048,1050,1051,1052,1054,1055,1057,1059,1060,1062,1063,1059,1052,1045,1038,1031,1023,1012,1006,1008,1007,1002,994,981,968,950,916,880,863,854,848,843,838,834,829,825,822,822,822,822,822,823,823,837,942,943,944,944,946,951,955,960,965,969,974,986,998,1010,1022,1034,1046,1061,1077,1093,1109,1125,1141,1155,1164,1172,1181,1190,1198,1207,1210,1212,1215,1217,1220,1222,1217,1208,1199,1190,1181,1171,1165,1163,1162,1160,1159,1157,1156,1147,1139,1130,1121,1112,1104,1097,1091,1075,1050,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1044,1046,1048,1049,1050,1052,1053,1055,1056,1058,1059,1060,1062,1063,1059,1052,1044,1037,1030,1023,1012,1002,1e3,993,981,964,944,927,910,887,870,861,852,846,841,837,832,828,823,820,820,820,820,820,820,820,834,930,931,932,933,935,940,946,951,956,962,967,978,990,1001,1013,1024,1035,1049,1064,1079,1094,1109,1123,1136,1145,1154,1163,1171,1180,1189,1192,1194,1197,1200,1203,1205,1201,1193,1185,1177,1168,1160,1155,1154,1154,1154,1153,1153,1152,1144,1135,1126,1118,1109,1100,1094,1089,1073,1049,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1044,1047,1049,1050,1052,1054,1055,1057,1058,1059,1059,1060,1061,1062,1057,1050,1042,1034,1027,1019,1008,995,986,973,954,933,911,898,886,877,869,860,852,846,841,837,832,827,823,819,819,819,818,818,818,818,830,917,918,920,921,924,930,936,942,948,954,960,971,982,993,1003,1014,1025,1038,1051,1065,1078,1092,1106,1118,1126,1135,1144,1153,1162,1171,1174,1177,1179,1182,1185,1188,1185,1178,1170,1163,1156,1149,1145,1145,1146,1147,1147,1148,1149,1140,1132,1123,1114,1106,1097,1091,1086,1070,1048,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1045,1047,1050,1051,1053,1055,1057,1059,1059,1060,1060,1060,1060,1061,1055,1048,1040,1032,1024,1016,1005,988,972,955,936,917,900,892,884,876,868,860,852,846,841,836,832,827,822,819,818,817,817,816,815,815,827,905,906,908,909,912,919,926,933,940,946,953,964,974,984,994,1005,1015,1026,1039,1051,1063,1075,1088,1099,1108,1117,1126,1135,1143,1152,1156,1159,1162,1165,1168,1171,1168,1162,1156,1150,1144,1138,1135,1136,1138,1140,1142,1143,1145,1137,1128,1120,1111,1103,1094,1088,1083,1068,1047,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1045,1048,1051,1053,1055,1057,1059,1061,1061,1061,1060,1060,1060,1059,1054,1045,1037,1029,1021,1012,1001,984,966,949,932,914,897,890,882,874,867,859,852,846,841,836,831,826,821,818,817,816,815,814,813,812,823,893,894,896,897,901,908,916,924,931,939,947,956,966,976,985,995,1005,1015,1026,1037,1048,1059,1070,1080,1089,1098,1107,1116,1125,1134,1138,1141,1144,1148,1151,1154,1152,1147,1142,1137,1132,1127,1124,1127,1130,1133,1136,1139,1142,1133,1125,1116,1108,1099,1091,1085,1080,1066,1046,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1045,1049,1052,1054,1056,1059,1061,1064,1063,1062,1061,1060,1059,1058,1052,1043,1035,1026,1018,1009,997,980,963,946,929,911,894,887,880,873,866,859,852,846,841,836,831,826,821,817,816,814,813,812,810,809,820,880,882,884,885,889,898,906,915,923,931,940,949,958,967,976,985,994,1004,1013,1023,1033,1042,1052,1061,1070,1079,1089,1098,1107,1116,1120,1123,1127,1130,1134,1137,1136,1132,1128,1124,1120,1116,1114,1118,1122,1126,1130,1134,1138,1130,1121,1113,1104,1096,1087,1082,1077,1064,1045,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1046,1050,1053,1055,1058,1061,1063,1066,1064,1063,1061,1060,1058,1057,1050,1041,1032,1023,1014,1006,994,977,960,943,926,908,892,885,878,872,865,858,852,846,841,835,830,825,820,816,814,813,811,810,808,807,816,868,870,872,874,878,887,896,905,915,924,933,942,950,959,967,976,984,992,1001,1009,1017,1025,1034,1042,1052,1061,1070,1079,1089,1098,1102,1105,1109,1113,1117,1120,1120,1117,1114,1111,1108,1105,1104,1109,1114,1119,1124,1129,1134,1126,1118,1109,1101,1093,1084,1079,1075,1062,1045,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1046,1051,1054,1056,1059,1062,1065,1068,1066,1064,1062,1060,1058,1056,1049,1039,1030,1021,1011,1002,990,973,956,939,922,905,889,882,876,870,864,858,851,846,841,835,830,824,819,815,813,811,809,807,806,804,812,855,858,860,862,866,876,886,896,906,916,926,934,942,950,958,966,974,981,988,995,1002,1009,1016,1024,1033,1042,1052,1061,1070,1080,1084,1088,1092,1095,1099,1103,1103,1101,1099,1097,1095,1093,1094,1100,1106,1112,1119,1125,1131,1123,1114,1106,1098,1089,1081,1076,1072,1059,1044,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1046,1051,1055,1058,1061,1064,1067,1070,1068,1065,1062,1060,1057,1054,1047,1037,1028,1018,1008,999,986,970,953,936,919,902,886,880,874,869,863,857,851,846,840,835,829,824,818,814,812,810,808,805,803,801,809,851,853,854,855,860,870,880,890,900,911,921,929,937,945,954,962,970,977,983,989,996,1002,1008,1015,1024,1032,1041,1049,1058,1066,1070,1073,1077,1080,1084,1088,1088,1087,1086,1085,1085,1084,1085,1091,1097,1103,1109,1115,1121,1114,1106,1099,1091,1084,1076,1071,1068,1057,1043,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1046,1051,1054,1057,1060,1062,1065,1068,1064,1061,1057,1053,1049,1046,1037,1027,1017,1007,997,987,974,959,943,927,911,895,879,874,869,864,859,853,848,843,838,833,828,823,818,813,811,809,806,804,802,800,807,849,849,850,850,854,864,874,885,895,905,916,924,933,941,950,959,967,974,980,985,991,997,1003,1009,1016,1024,1031,1038,1046,1053,1056,1060,1063,1066,1069,1072,1073,1074,1074,1074,1074,1074,1076,1082,1087,1093,1099,1104,1110,1103,1097,1090,1084,1077,1071,1067,1064,1054,1043,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1046,1050,1053,1055,1058,1060,1063,1065,1060,1055,1050,1045,1041,1036,1027,1016,1005,995,984,973,961,946,931,917,902,887,872,868,863,859,854,849,845,840,835,831,826,821,817,813,810,808,805,803,800,798,805,846,846,845,845,848,858,869,879,889,900,910,919,928,937,946,955,965,971,976,981,987,992,997,1002,1009,1015,1021,1028,1034,1040,1043,1046,1049,1051,1054,1057,1059,1060,1061,1062,1063,1065,1067,1072,1078,1083,1088,1094,1099,1093,1088,1082,1077,1071,1065,1062,1060,1052,1043,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1042,1046,1050,1052,1054,1056,1058,1060,1063,1056,1050,1044,1038,1032,1026,1016,1005,993,982,971,960,948,934,920,906,893,879,866,861,857,853,849,845,841,837,833,828,824,820,816,812,810,807,804,802,799,797,803,844,843,841,840,842,852,863,873,884,894,905,914,924,933,943,952,962,968,973,977,982,987,991,996,1001,1006,1012,1017,1022,1027,1030,1032,1034,1037,1039,1041,1044,1046,1048,1050,1053,1055,1058,1063,1068,1073,1078,1083,1088,1083,1079,1074,1069,1065,1060,1058,1056,1052,1044,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1042,1047,1049,1051,1053,1055,1056,1058,1060,1052,1045,1038,1030,1023,1016,1005,993,982,970,958,946,934,921,909,896,884,871,859,855,852,848,844,841,837,834,830,826,822,819,815,812,809,806,803,801,798,795,801,841,839,837,834,836,847,857,868,878,889,900,910,919,929,939,949,959,965,969,973,977,981,985,989,994,998,1002,1006,1010,1014,1016,1018,1020,1022,1024,1026,1029,1032,1036,1039,1042,1045,1049,1054,1058,1063,1068,1070,1073,1070,1067,1063,1058,1056,1053,1052,1051,1050,1045,1041,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1044,1047,1049,1050,1052,1053,1054,1056,1057,1048,1040,1031,1023,1014,1005,994,982,970,957,945,933,921,909,898,886,875,863,852,849,846,843,840,837,834,831,827,824,821,817,814,811,808,805,802,800,797,794,799,839,836,832,829,830,841,852,862,873,884,894,905,915,925,936,946,957,962,966,969,973,976,980,983,986,989,992,995,998,1001,1003,1005,1006,1008,1009,1011,1014,1018,1023,1027,1031,1036,1040,1044,1049,1053,1055,1052,1052,1051,1050,1046,1044,1044,1045,1044,1044,1045,1046,1043,1041,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1043,1046,1048,1048,1049,1050,1051,1052,1053,1054,1044,1035,1025,1015,1005,995,984,971,958,945,932,919,907,897,886,876,866,855,845,842,840,838,835,833,830,827,825,822,819,816,813,810,807,804,801,798,795,793,798,836,832,828,824,824,835,846,857,867,878,889,900,911,921,932,943,954,960,962,965,968,971,974,977,979,981,983,985,987,989,990,991,992,993,994,995,999,1005,1010,1015,1021,1026,1031,1035,1039,1043,1044,1043,1041,1041,1041,1040,1040,1040,1040,1040,1040,1041,1043,1044,1043,1042,1041,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1043,1044,1046,1047,1047,1048,1048,1049,1050,1050,1051,1051,1040,1029,1018,1007,996,985,973,959,946,933,919,906,894,884,875,866,856,847,838,836,834,832,830,828,826,824,822,820,817,815,812,810,807,804,800,797,794,791,796,834,829,824,819,819,830,841,851,862,873,884,895,906,918,929,940,951,957,959,962,964,967,969,971,972,973,974,975,976,977,978,979,980,980,981,982,986,993,999,1005,1011,1018,1023,1027,1030,1034,1039,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1042,1043,1042,1042,1041,1041,1040,1040,1040,1040,1040,1040,1041,1042,1043,1045,1046,1047,1048,1048,1047,1046,1046,1047,1049,1049,1049,1049,1037,1025,1013,1001,988,976,963,949,935,921,907,893,881,873,864,856,848,840,831,830,829,827,826,824,823,821,819,817,815,813,811,809,806,803,800,796,793,790,794,829,824,820,816,816,827,837,848,858,869,879,891,903,915,927,938,950,956,959,961,964,966,969,971,972,973,974,974,975,976,977,978,978,979,980,981,985,991,997,1003,1009,1015,1020,1024,1027,1031,1037,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1042,1043,1043,1043,1043,1043,1043,1043,1043,1043,1044,1045,1046,1048,1051,1052,1052,1052,1051,1049,1044,1039,1039,1043,1049,1052,1052,1053,1039,1025,1011,998,984,970,956,942,928,914,899,885,873,866,858,850,842,835,827,825,824,822,821,819,818,816,815,814,812,811,810,808,805,802,799,796,793,791,794,824,820,816,813,813,823,834,844,854,864,874,887,899,912,924,937,949,955,958,961,963,966,968,970,971,972,973,974,975,975,976,977,977,978,978,979,983,989,994,1e3,1006,1011,1017,1020,1024,1029,1035,1039,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1042,1042,1043,1045,1046,1047,1047,1048,1049,1050,1051,1053,1055,1056,1058,1058,1057,1055,1050,1044,1036,1030,1029,1035,1046,1053,1055,1056,1040,1025,1010,995,979,964,950,935,921,906,892,877,866,858,851,844,837,830,822,821,819,818,816,814,813,812,811,810,810,809,808,807,804,802,799,796,794,791,794,819,816,813,809,810,820,830,840,850,860,870,883,896,909,922,935,948,954,957,960,963,965,968,970,971,972,972,973,974,974,975,975,976,977,977,978,981,987,992,998,1003,1008,1013,1017,1021,1026,1034,1039,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1042,1042,1043,1045,1047,1049,1051,1053,1055,1056,1058,1059,1060,1062,1063,1063,1059,1052,1043,1035,1027,1022,1021,1029,1040,1051,1058,1059,1042,1025,1009,992,975,958,943,928,914,899,884,870,858,851,844,838,831,824,818,816,815,813,811,810,808,807,807,807,807,807,807,806,803,801,799,796,794,792,793,814,812,809,806,807,817,827,836,846,856,865,879,893,906,920,933,947,954,957,959,962,965,968,970,970,971,972,972,973,973,974,974,975,975,976,976,980,985,990,995,1e3,1005,1010,1014,1018,1023,1032,1039,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1042,1043,1046,1049,1051,1054,1056,1059,1061,1062,1064,1065,1067,1067,1062,1052,1042,1032,1025,1021,1020,1020,1024,1034,1046,1057,1062,1044,1025,1007,989,971,952,936,922,907,892,877,862,850,844,838,832,826,819,813,812,810,808,807,805,803,803,803,804,804,804,805,804,802,800,798,796,794,792,793,809,807,805,803,804,814,823,832,842,851,861,875,889,903,918,932,946,953,956,959,962,965,967,970,970,970,971,971,972,972,973,973,973,974,974,975,978,983,988,992,997,1002,1007,1011,1015,1020,1031,1038,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1042,1043,1047,1050,1053,1057,1060,1063,1065,1067,1068,1070,1069,1063,1052,1040,1030,1023,1020,1020,1020,1020,1020,1027,1039,1053,1063,1045,1025,1006,986,966,947,930,915,900,884,869,854,842,837,831,826,820,814,809,807,805,804,802,800,798,798,799,800,801,802,803,803,802,800,798,796,795,793,793,805,803,801,800,801,810,820,829,838,847,856,871,886,900,915,930,945,952,955,958,961,964,967,969,970,970,970,971,971,971,971,972,972,973,973,973,976,981,985,990,994,999,1003,1008,1012,1018,1029,1038,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1040,1041,1042,1044,1048,1051,1055,1059,1063,1067,1069,1071,1072,1068,1060,1049,1037,1027,1021,1020,1020,1020,1020,1020,1020,1022,1031,1045,1060,1047,1026,1004,983,962,941,923,908,893,877,862,846,834,829,824,819,814,809,804,802,801,799,797,795,793,794,795,797,799,800,802,802,801,799,798,796,795,793,792,800,799,798,796,798,807,816,825,834,843,851,867,882,898,913,928,944,951,954,957,961,964,967,969,969,969,970,970,970,970,970,971,971,971,971,972,975,979,983,987,992,996,1e3,1005,1009,1015,1027,1036,1039,1039,1039,1040,1040,1040,1040,1040,1040,1040,1040,1041,1041,1044,1048,1053,1058,1062,1067,1072,1074,1072,1066,1056,1045,1033,1024,1020,1020,1020,1020,1020,1020,1020,1020,1020,1024,1037,1053,1045,1026,1003,980,957,935,917,901,885,870,854,839,827,822,818,813,809,804,800,798,796,794,792,790,788,789,791,794,796,798,800,801,800,799,797,796,795,794,792,797,796,795,794,797,806,814,823,832,841,850,865,880,896,911,927,942,950,953,956,959,963,966,968,968,969,969,969,969,969,969,970,970,970,970,971,973,977,981,985,989,993,997,1001,1005,1009,1018,1028,1031,1032,1034,1036,1038,1037,1037,1037,1038,1037,1037,1037,1038,1040,1045,1050,1055,1059,1064,1068,1065,1057,1048,1037,1028,1021,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1027,1041,1038,1022,998,975,952,928,910,895,879,864,848,833,821,817,813,809,804,800,796,794,792,790,789,787,785,786,788,790,793,795,797,798,797,796,795,794,793,792,790,796,795,794,794,796,805,815,824,833,842,851,866,881,895,910,925,939,947,950,954,957,961,965,967,967,967,968,968,968,968,969,969,969,970,970,970,972,976,979,982,986,989,993,996,1e3,1004,1008,1014,1018,1019,1021,1024,1026,1027,1028,1029,1029,1029,1028,1029,1030,1032,1036,1041,1045,1050,1052,1051,1044,1036,1029,1023,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1021,1029,1029,1014,990,967,944,921,903,889,874,859,845,830,819,815,810,806,802,798,793,792,790,788,786,785,783,784,785,787,789,791,793,794,793,792,791,790,789,788,786,795,794,794,793,796,805,815,824,834,843,853,867,881,895,909,923,937,944,948,952,955,959,963,966,966,966,967,967,967,968,968,968,969,969,969,969,971,974,977,980,983,986,989,992,995,999,1002,1005,1008,1010,1011,1013,1015,1016,1018,1019,1020,1020,1021,1021,1022,1024,1028,1032,1036,1037,1037,1034,1029,1024,1021,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1022,1022,1010,986,959,936,913,896,883,869,855,841,827,817,812,808,804,799,795,791,789,787,786,784,782,781,781,783,784,786,787,789,789,788,787,787,786,785,784,782,793,793,793,793,796,805,815,825,835,845,855,868,881,894,908,921,934,942,946,950,954,958,962,964,965,965,966,966,966,967,967,967,968,968,969,969,971,973,975,978,980,982,985,988,990,993,996,999,1001,1003,1005,1006,1008,1009,1011,1012,1012,1013,1013,1014,1014,1016,1019,1023,1025,1026,1026,1024,1021,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1010,984,952,928,906,890,877,864,850,837,824,814,810,805,801,797,792,788,787,785,783,782,780,779,779,780,781,782,783,785,785,784,783,782,781,780,779,778,792,792,792,792,795,805,816,826,836,846,856,869,881,894,907,919,932,939,943,947,952,956,960,963,964,964,965,965,965,966,966,967,967,967,968,968,970,971,973,975,977,979,981,983,986,988,990,992,995,996,998,999,1e3,1002,1003,1004,1005,1005,1005,1006,1006,1007,1011,1014,1018,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1019,1008,980,945,921,898,883,871,858,846,834,821,812,807,803,799,794,790,786,784,783,781,780,778,777,777,777,778,779,780,780,781,780,779,778,777,776,775,774,791,791,792,792,795,805,816,826,837,847,858,870,882,894,905,917,929,936,941,945,950,954,959,962,962,963,963,964,965,965,966,966,966,967,967,968,969,970,971,973,974,976,977,979,981,982,984,986,988,989,991,992,993,995,996,997,997,997,998,998,998,999,1002,1006,1013,1018,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1015,999,969,935,913,891,876,865,853,841,830,818,809,805,800,796,792,787,783,781,780,779,777,776,775,774,775,775,775,776,776,776,775,774,773,772,772,771,770,790,791,791,791,795,805,816,827,838,849,860,871,882,893,904,915,926,933,938,943,948,952,957,960,961,962,962,963,964,964,965,965,966,966,967,967,968,969,970,970,971,972,973,974,976,977,978,980,981,982,984,985,986,988,989,989,990,990,990,990,990,991,993,998,1006,1013,1018,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1019,1017,1004,982,952,926,905,884,869,859,848,837,826,815,807,802,798,794,789,785,780,779,778,776,775,774,773,772,772,772,772,772,772,772,771,770,769,768,767,766,766,789,790,790,790,794,805,817,828,839,850,861,872,882,893,903,913,924,931,936,941,946,951,956,959,960,961,961,962,963,964,964,965,965,965,966,966,967,967,968,968,968,969,969,970,971,972,972,973,974,975,977,978,979,980,982,982,982,982,982,982,982,983,985,987,994,1004,1013,1019,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1019,1017,1013,1009,988,963,940,918,897,876,863,853,843,833,823,813,804,800,796,791,787,782,778,776,775,774,773,772,770,770,769,769,769,768,768,767,766,765,765,764,763,762,762,787,788,789,790,794,805,816,828,839,850,861,871,880,890,900,909,919,925,930,935,940,945,951,954,955,956,957,958,959,960,961,961,962,963,963,964,964,964,964,964,964,964,965,965,966,966,967,968,968,969,971,972,973,974,975,976,976,976,976,977,977,977,979,980,983,992,1004,1014,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1019,1017,1012,1005,998,991,968,948,928,908,888,868,855,846,836,827,818,808,801,797,792,788,784,780,775,774,773,772,771,770,769,768,767,766,766,765,764,764,763,762,761,760,760,759,760,785,786,788,789,794,805,816,827,838,850,861,869,878,887,895,904,913,919,924,929,934,939,944,948,949,951,952,953,955,956,957,958,958,959,960,961,961,961,960,960,960,960,960,960,961,961,962,962,963,964,965,966,967,969,970,970,971,971,971,972,972,972,973,974,975,980,991,1005,1016,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1020,1017,1012,1004,995,984,976,970,952,933,914,896,877,859,847,838,830,821,813,804,797,793,789,785,781,777,773,772,771,770,769,768,767,766,765,764,763,762,761,761,760,759,758,757,757,756,757,783,785,786,788,793,804,816,827,838,849,860,868,876,884,891,899,907,913,918,923,928,933,938,942,944,945,947,948,950,952,953,954,955,956,957,958,958,957,957,956,956,955,955,955,956,956,956,957,957,958,959,961,962,963,964,965,965,966,966,967,967,968,968,968,968,969,977,991,1006,1018,1020,1020,1020,1020,1020,1020,1020,1020,1018,1013,1006,995,982,971,962,957,953,935,918,901,884,867,850,839,831,823,815,807,799,793,789,786,782,778,775,771,770,769,768,767,766,765,764,763,762,761,760,758,757,757,756,755,755,754,753,754,780,783,785,788,793,804,815,826,837,849,860,867,873,880,887,894,901,907,912,917,922,927,932,936,938,940,942,944,946,947,949,950,951,952,953,955,954,954,953,952,951,950,950,950,951,951,951,951,952,953,954,954,953,950,948,951,957,961,961,962,962,963,962,962,961,961,963,975,992,1009,1019,1020,1020,1020,1020,1020,1020,1015,1006,995,984,970,957,950,945,940,935,919,904,888,873,857,841,831,824,817,809,802,795,789,786,782,779,776,772,769,768,767,766,765,764,764,762,761,760,758,757,755,754,754,753,752,752,751,750,752,778,781,784,787,793,804,815,826,837,848,859,865,871,877,883,889,895,900,905,910,915,921,926,930,932,934,936,939,941,943,945,946,947,949,950,951,951,950,949,948,947,946,945,945,945,946,946,946,946,945,943,940,936,932,928,932,942,953,956,957,958,958,957,956,955,954,953,958,974,994,1013,1020,1020,1020,1020,1017,1008,996,982,969,957,946,940,934,929,923,918,903,889,875,861,847,833,824,817,810,804,797,790,785,782,779,776,773,770,767,766,765,764,763,763,762,760,759,757,756,754,752,751,750,750,749,749,748,747,749,776,779,783,786,792,803,814,825,836,847,859,864,869,874,879,884,889,894,899,904,909,914,919,924,926,929,931,934,936,939,941,942,944,945,947,948,948,947,945,944,943,941,940,940,940,940,939,937,934,931,928,924,921,917,914,918,931,944,951,952,953,953,951,950,948,947,945,944,954,975,999,1016,1020,1020,1013,1e3,984,967,952,942,937,931,925,919,912,906,900,887,875,862,849,837,824,816,810,804,798,792,786,781,778,776,773,770,767,765,764,763,762,762,761,760,759,757,755,753,751,749,748,747,747,746,746,745,745,747,773,777,782,786,792,803,814,825,836,847,858,862,866,871,875,879,883,888,893,898,903,908,913,918,920,923,926,929,932,935,936,938,940,942,944,945,945,943,941,940,938,936,935,934,933,930,928,925,921,919,916,913,911,910,910,913,923,936,945,947,948,948,946,944,942,939,937,935,937,953,979,1004,1016,1006,990,970,952,936,927,926,923,917,910,903,896,889,883,871,860,849,838,826,815,808,803,797,792,787,781,777,775,772,770,767,765,762,762,761,760,760,759,758,757,755,753,751,748,746,745,744,744,743,743,742,742,744,771,776,780,785,792,803,814,825,836,847,858,861,864,867,871,874,877,882,887,892,897,902,907,911,915,918,921,924,927,930,932,934,936,938,940,942,941,940,938,936,933,930,927,925,922,920,917,915,913,911,910,910,910,910,910,911,918,928,938,942,944,943,941,938,935,932,929,926,926,933,955,980,989,978,957,937,923,916,915,913,910,902,895,887,880,873,865,855,846,836,826,816,806,800,795,791,786,781,777,773,771,769,767,764,762,760,760,759,758,758,757,757,755,752,750,748,746,743,742,741,741,740,740,739,739,741,772,777,782,787,794,805,816,827,838,849,860,863,866,868,871,874,877,881,885,889,894,898,903,907,910,912,915,918,921,924,926,928,930,932,934,936,936,934,931,928,925,922,919,916,914,913,911,910,910,910,910,910,910,910,910,910,914,923,932,938,940,940,937,934,931,928,925,922,921,920,930,944,950,942,925,913,909,906,903,900,896,888,881,873,866,859,851,842,833,825,816,807,798,792,788,783,779,775,770,767,765,763,761,759,757,755,754,754,753,753,752,751,750,748,746,744,742,740,738,738,738,737,737,737,737,739,772,777,783,788,795,806,818,829,840,851,862,865,867,869,872,874,876,880,883,887,891,895,899,902,904,907,910,912,915,917,919,922,924,926,928,929,928,925,922,919,916,914,912,911,910,910,910,910,910,910,910,910,910,910,910,910,912,918,927,934,936,936,933,930,926,923,920,917,916,915,914,916,917,913,908,904,899,895,891,887,882,874,867,860,852,845,838,830,821,813,805,797,789,784,780,776,772,768,764,761,759,757,755,753,751,750,749,748,748,747,747,746,745,743,741,739,738,736,734,734,734,734,734,734,734,736,773,778,784,790,797,808,820,831,842,853,865,867,868,870,872,874,876,878,882,885,888,891,894,896,897,899,900,900,902,906,912,915,917,919,920,920,918,916,914,913,911,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,915,922,929,932,932,929,925,922,919,916,913,911,910,909,908,906,905,901,896,890,885,879,874,868,860,853,846,838,831,824,817,809,802,795,788,781,776,772,769,765,761,758,755,753,751,750,748,746,744,744,743,743,742,742,741,740,738,737,735,734,732,731,731,731,731,732,732,732,733,773,779,785,791,799,810,822,833,844,856,867,869,870,871,873,874,875,877,879,881,882,884,885,885,886,886,885,885,886,891,901,909,911,912,913,913,912,911,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,912,917,924,928,928,925,921,918,915,911,908,907,905,904,902,901,899,894,888,881,874,867,861,854,846,839,832,825,817,810,804,797,791,785,778,772,768,764,761,758,755,752,749,747,746,744,742,740,739,738,738,738,737,737,736,735,734,732,731,729,728,727,728,728,728,729,729,730,731,774,780,786,793,801,812,824,835,847,858,869,870,871,872,872,873,873,874,875,875,876,876,876,876,875,875,874,874,874,880,890,902,907,909,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,911,915,920,924,924,921,917,914,910,907,903,902,900,898,897,895,894,888,880,872,864,856,847,840,832,825,818,811,803,796,791,785,780,774,769,763,760,757,754,751,748,745,743,741,740,738,737,735,733,733,733,732,732,732,731,730,729,728,727,725,724,724,724,725,726,726,727,727,728,774,781,788,794,803,814,826,837,849,862,871,871,871,871,871,871,871,871,871,871,871,871,871,871,870,870,870,870,870,875,884,896,904,909,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,911,911,914,918,921,920,917,913,909,906,902,899,897,895,893,892,890,888,881,872,862,853,844,834,826,818,811,804,797,790,782,778,773,769,764,759,755,752,749,747,744,742,739,737,735,734,733,731,730,728,728,728,727,727,727,726,725,724,723,722,721,720,720,721,722,723,723,724,725,725,775,782,789,796,804,816,828,839,852,865,872,871,871,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,873,879,889,900,906,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,911,911,912,913,915,917,916,913,909,905,901,898,894,892,890,888,886,884,882,874,864,853,843,832,821,812,805,797,790,783,776,769,765,761,757,754,750,746,744,741,739,737,735,733,731,730,728,727,725,724,723,723,722,722,722,722,721,721,720,719,718,717,717,716,717,719,720,721,722,723,723,774,781,789,796,805,817,829,841,854,867,872,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,872,876,884,895,903,909,910,910,910,910,910,910,910,910,910,910,910,910,910,910,910,909,908,908,908,908,908,908,909,909,910,911,910,906,902,898,895,891,887,884,882,880,878,875,873,865,854,843,832,821,809,800,793,786,779,772,765,758,755,752,749,745,742,739,737,735,733,731,729,727,726,725,723,722,721,720,718,718,718,718,718,717,717,717,716,715,715,714,713,713,715,716,717,718,719,721,720,770,778,786,794,804,816,828,841,854,867,872,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,871,875,881,892,901,908,910,910,910,910,910,910,910,910,910,910,910,910,909,908,906,904,902,901,900,900,899,899,899,899,900,900,899,895,891,887,882,878,874,872,869,866,863,861,858,850,840,830,820,811,801,792,786,779,773,767,761,755,751,748,744,741,738,734,732,730,729,727,726,724,723,721,720,719,718,717,716,716,716,716,715,715,715,714,714,713,713,712,711,711,713,714,715,716,717,719,719,766,775,783,792,802,815,828,841,854,868,873,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,874,880,889,898,906,910,910,910,910,910,910,910,910,910,910,908,907,904,900,898,895,893,891,890,889,889,889,889,889,889,889,888,883,879,875,870,866,862,859,855,852,849,846,843,836,827,818,809,800,792,784,778,773,768,762,757,751,747,744,740,737,733,729,727,726,724,723,722,720,719,718,717,716,716,715,714,714,713,713,713,713,713,712,712,711,711,710,709,710,711,712,713,714,715,716,717,762,772,781,790,801,814,827,841,855,868,874,871,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,872,878,886,896,904,909,910,910,910,910,910,910,909,908,906,903,900,895,891,888,885,883,882,881,881,880,880,880,879,879,878,877,872,867,863,858,854,849,846,842,838,835,831,827,821,813,806,798,790,783,776,771,767,762,757,752,748,744,740,736,732,728,724,722,721,720,719,718,717,716,715,714,714,713,712,711,711,711,711,711,711,711,710,710,709,709,708,708,708,709,710,711,712,713,714,715,759,768,778,788,799,813,827,841,855,869,876,871,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,872,877,885,894,903,908,910,910,910,909,909,908,907,904,900,896,892,887,883,881,879,877,876,874,873,872,871,870,869,868,867,865,861,856,851,846,842,837,833,829,824,820,816,812,806,800,793,787,780,774,768,764,760,756,752,748,744,740,736,732,728,724,720,718,717,716,715,714,713,713,712,711,711,710,710,709,709,709,709,709,708,708,708,708,707,707,706,706,706,707,708,709,710,711,712,713,755,765,776,786,798,812,827,841,856,870,877,871,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,871,876,884,892,901,908,909,909,908,907,906,905,903,899,895,891,887,883,880,877,875,872,870,867,864,863,861,860,859,858,857,854,849,844,839,834,829,825,820,815,811,806,801,797,791,786,781,776,770,765,760,757,754,750,747,744,740,736,732,728,723,719,715,713,712,712,711,711,710,709,709,708,708,708,707,707,707,706,706,706,706,706,706,705,705,705,704,704,704,705,706,707,708,709,710,711,751,762,773,784,796,811,826,841,856,871,879,872,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,870,875,883,891,900,906,908,907,906,905,903,902,900,896,892,888,885,881,878,874,871,867,863,860,856,854,852,851,849,847,846,843,838,833,828,822,817,812,807,802,797,791,786,781,777,773,768,764,760,756,752,750,747,745,742,739,737,732,728,723,719,714,710,708,708,708,707,707,706,706,706,706,705,705,705,704,704,704,704,704,704,704,704,703,703,702,702,702,702,703,704,705,706,707,708,710,747,759,770,782,794,810,826,841,857,872,880,872,870,870,870,870,870,870,870,870,870,869,869,869,869,868,868,868,868,868,870,875,883,890,898,905,907,906,905,903,902,900,898,895,891,887,883,879,876,871,866,862,857,853,848,845,843,841,839,837,835,832,826,821,816,810,805,800,794,788,783,777,771,766,762,759,756,753,750,747,744,743,741,739,737,735,733,728,724,719,715,710,705,704,704,703,703,703,703,703,703,703,702,702,702,702,702,702,702,702,702,702,702,701,701,700,700,700,700,701,702,703,704,705,706,708,745,757,768,779,791,806,821,836,851,866,876,871,870,870,869,868,866,865,864,864,863,863,862,862,862,862,862,862,862,863,867,872,879,886,893,900,901,900,898,897,895,894,892,888,883,879,875,871,867,862,857,852,847,843,838,835,833,831,829,827,824,821,816,811,806,801,796,791,785,780,774,769,763,758,754,752,749,747,744,742,739,738,736,735,733,731,730,725,721,716,712,708,703,702,702,702,702,702,702,701,701,701,701,701,701,701,701,701,701,701,701,701,701,700,700,700,699,699,699,700,701,702,703,704,705,707,745,755,765,775,786,800,813,827,840,854,868,866,866,864,861,857,853,851,850,850,849,850,850,850,851,851,852,853,854,855,860,866,873,879,885,891,893,891,889,887,886,884,881,877,872,868,863,858,854,849,845,840,836,831,827,824,822,820,818,816,814,811,807,802,797,793,788,783,779,774,769,764,759,754,751,748,746,743,741,738,736,735,733,731,729,728,726,722,718,714,711,707,703,702,701,701,701,701,701,701,701,701,701,701,701,701,701,701,701,701,701,701,700,700,700,699,699,698,699,700,701,702,703,704,705,707,744,753,762,772,782,794,806,818,830,842,855,855,854,851,846,841,835,833,833,834,834,836,837,838,840,841,843,845,847,849,855,860,866,872,878,883,884,882,880,878,876,874,871,866,861,856,851,846,841,836,832,828,824,820,816,813,811,809,808,806,804,801,797,793,789,785,781,776,772,768,763,759,754,750,747,745,742,740,738,735,733,731,730,728,726,724,722,719,716,712,709,706,702,701,701,701,701,701,701,701,701,701,701,701,701,701,701,700,700,700,700,700,700,700,699,699,699,698,698,699,701,702,703,704,705,707,743,751,760,768,777,788,798,809,820,830,841,839,837,834,830,825,821,821,823,824,826,828,830,832,834,836,838,840,842,844,849,854,860,865,870,875,875,873,871,869,866,864,861,855,850,844,839,833,828,824,820,816,812,808,804,802,800,799,797,795,794,792,788,784,780,777,773,769,765,762,758,754,750,746,743,741,739,736,734,732,730,728,726,724,723,721,719,716,713,710,708,705,702,701,701,701,701,701,701,701,701,701,701,701,700,700,700,700,700,700,700,700,700,699,699,699,698,698,698,699,700,701,703,704,705,706,742,750,757,765,772,782,791,800,809,819,828,826,824,823,821,819,817,818,819,820,822,823,825,826,828,831,833,835,837,839,844,848,853,858,862,867,867,864,862,859,857,854,851,845,839,833,827,821,815,811,808,804,800,797,793,791,789,788,787,785,784,782,778,775,772,769,765,762,759,756,752,749,745,742,739,737,735,733,731,729,727,725,723,721,719,717,715,713,711,708,706,704,702,701,701,701,701,700,700,700,700,700,700,700,700,700,700,700,700,700,700,700,699,699,699,698,698,698,698,699,700,701,702,704,705,706,742,748,755,761,768,776,783,791,799,807,815,815,814,814,814,814,814,814,815,816,817,818,819,821,823,825,827,830,832,834,838,842,847,851,855,859,858,856,853,850,847,844,840,834,827,821,815,808,802,798,795,792,789,785,782,780,779,777,776,775,773,772,769,766,763,761,758,755,752,749,747,744,741,738,736,734,732,730,728,726,724,722,720,718,716,714,712,710,708,706,705,703,701,700,700,700,700,700,700,700,700,700,700,700,700,700,700,700,700,700,700,699,699,699,698,698,698,697,697,699,700,701,702,704,705,706,741,746,752,757,763,770,776,782,789,795,801,803,804,806,807,809,810,811,812,812,813,813,814,815,817,820,822,825,827,829,833,837,840,844,847,851,850,847,844,840,837,834,830,823,816,809,803,796,789,786,783,780,777,774,771,769,768,767,765,764,763,762,759,757,755,753,750,748,746,743,741,739,736,734,732,730,728,726,724,722,720,718,716,714,712,710,708,707,706,704,703,702,701,700,700,700,700,700,700,700,700,700,700,700,700,700,700,700,700,699,699,699,699,698,698,698,697,697,697,698,700,701,702,703,705,706,740,745,749,754,759,764,768,773,778,783,788,791,794,798,801,804,807,808,808,808,808,808,809,809,812,815,817,820,822,825,828,831,834,837,840,843,841,838,835,831,828,824,820,812,805,798,790,783,776,773,770,768,765,762,759,758,757,756,755,754,753,752,750,748,746,745,743,741,739,737,736,734,732,730,728,726,725,723,721,719,717,715,713,711,709,707,704,704,703,702,702,701,700,700,700,700,700,700,700,700,700,700,700,700,700,700,700,699,699,699,699,699,699,698,698,697,697,697,697,698,699,701,702,703,705,706,738,742,746,750,754,758,763,767,771,776,780,783,786,789,792,795,798,799,799,799,799,799,799,800,802,805,807,809,811,813,816,819,821,824,827,829,828,825,822,819,816,813,809,803,796,790,783,777,770,768,765,763,761,758,756,754,753,752,752,751,750,748,746,745,743,741,739,737,735,734,732,730,728,727,725,723,722,720,718,717,715,713,711,709,707,706,704,703,703,702,702,701,700,700,700,700,700,700,700,699,699,699,699,699,699,699,699,699,699,699,698,698,698,698,698,698,697,697,697,699,700,701,702,704,705,706,736,740,743,746,750,753,757,761,765,769,772,775,778,781,783,786,789,790,790,790,790,790,790,790,792,794,796,798,800,802,804,806,809,811,813,816,815,812,810,807,804,802,798,793,787,782,776,770,765,763,761,759,757,755,753,751,751,750,749,748,747,746,744,741,739,737,735,733,732,730,728,726,725,723,721,720,718,717,715,714,713,711,709,708,706,705,703,703,702,702,701,701,701,700,700,700,700,700,700,699,699,699,699,699,699,699,699,698,698,698,698,698,698,698,698,698,698,698,698,699,701,702,703,704,705,706,735,737,740,742,745,748,752,755,758,761,765,767,770,772,775,777,780,780,780,780,780,780,780,781,782,784,785,787,789,790,792,794,796,798,800,802,801,799,797,795,793,791,788,783,778,774,769,764,759,758,756,754,753,751,750,749,748,747,746,745,744,743,741,738,736,734,732,730,728,726,724,723,721,719,718,717,715,714,713,711,710,709,708,707,705,704,703,703,702,702,701,701,701,701,700,700,700,700,700,699,699,699,699,699,698,698,698,698,698,697,697,697,697,697,698,698,698,699,699,700,701,702,703,704,705,706,733,735,737,738,741,743,746,749,752,754,757,759,761,764,766,768,770,771,771,771,771,771,771,771,772,774,775,776,777,778,780,782,783,785,786,788,788,786,784,783,781,780,777,773,769,766,762,758,754,753,751,750,749,748,747,746,745,744,743,742,741,740,738,735,733,731,728,726,724,722,721,719,717,716,714,713,712,711,710,709,708,707,706,705,704,703,702,702,702,702,701,701,701,701,700,700,700,700,700,699,699,699,699,698,698,698,698,697,697,697,697,696,697,697,698,698,699,699,700,701,702,703,704,704,705,706,731,732,733,735,736,738,741,743,745,747,749,751,753,755,757,759,761,762,762,761,761,761,761,761,762,763,764,765,766,767,768,769,771,772,773,774,774,773,772,771,769,768,767,764,761,758,755,751,748,748,747,746,745,744,744,743,742,741,740,739,739,737,735,732,730,727,725,722,720,719,717,715,714,712,711,710,709,708,707,706,705,705,704,704,703,703,702,702,702,702,701,701,701,701,701,700,700,700,700,699,699,699,698,698,698,697,697,697,697,696,696,696,696,697,698,699,699,700,701,702,702,703,704,705,705,706,729,730,730,731,732,733,735,737,738,740,741,743,745,747,748,750,752,752,752,752,752,752,752,752,752,753,753,754,754,755,756,757,758,759,760,761,761,760,759,758,758,757,756,754,752,750,747,745,743,743,742,742,741,741,740,740,739,738,737,737,736,734,732,729,726,724,721,718,717,715,713,712,710,708,707,707,706,705,704,704,703,703,703,702,702,702,701,701,701,701,701,701,701,701,701,700,700,700,700,699,699,698,698,698,697,697,697,696,696,696,695,695,696,697,698,699,700,701,702,702,703,704,704,705,706,706,727,727,727,727,727,728,729,731,732,733,734,735,737,738,740,741,743,743,743,743,742,742,742,742,742,742,743,743,743,743,744,745,745,746,746,747,747,747,747,746,746,746,745,744,743,742,740,739,738,738,738,738,737,737,737,737,736,735,735,734,733,732,729,726,723,720,717,714,713,711,710,708,706,705,704,703,703,702,702,701,701,701,701,701,701,701,701,701,701,701,701,701,701,701,701,701,700,700,700,699,699,698,698,697,697,696,696,696,695,695,695,695,695,697,698,699,700,702,703,703,704,704,705,705,706,706,725,725,724,724,724,724,725,726,726,727,727,729,730,731,732,734,735,735,735,735,734,734,734,734,734,734,734,734,734,734,734,734,735,735,735,736,736,736,736,736,737,737,737,736,736,735,734,734,733,734,734,734,734,735,735,734,734,733,732,732,731,729,726,723,721,718,715,712,710,709,707,706,704,703,702,701,701,701,700,700,700,700,700,700,701,701,701,701,702,702,702,702,702,702,702,701,701,701,700,700,699,699,698,697,697,696,696,696,695,695,695,695,695,697,698,700,701,702,704,704,705,705,706,706,707,707,723,723,723,722,723,723,724,724,725,726,726,727,728,729,730,731,732,732,732,732,732,731,731,731,731,731,731,731,730,730,731,731,732,732,732,733,733,733,734,734,734,734,735,734,734,734,733,733,733,733,733,734,734,734,734,734,733,732,732,731,730,729,726,724,721,718,715,713,711,710,709,707,706,705,704,704,704,703,703,703,703,703,703,704,704,704,705,705,705,705,705,705,705,705,704,704,704,704,703,703,702,701,700,700,699,698,698,698,697,697,697,697,698,699,700,701,702,703,704,705,706,707,708,709,709,710],boundary:[[-205.65,210.53],[-240.56,276.63],[-245.08,310.35],[-243.79,341.84],[-237.98,373.31],[-231.21,392.92],[-217.76,400.68],[-201.52,403.19],[-137.31,381.35],[-133.69,379.91],[22.74,318.06],[62.31,294.37],[92.76,257.36],[109.32,227.75],[124.14,202.15],[145.96,173.12],[161.81,150.71],[171.05,134.81],[174.73,118.3],[176.08,100.35],[176.25,40.27],[178.68,.21],[182.62,-28.39],[187.62,-58.72],[188.27,-84.41],[186.54,-131.96],[173.17,-296.92],[162.9,-347.86],[160.48,-349.28],[154.62,-349.41],[146.28,-346.09],[132.79,-339.14],[113.11,-333.51],[71.78,-316.33],[8.92,-279.37],[-11.79,-267.19],[-62.2,-190.54],[-93.43,-140.93],[-97.54,-125.4],[-97.85,-89.83],[-95.94,-67.15],[-94.92,-55.03],[-82.66,-14.52],[-84.56,21.8],[-85.85,45.14],[-78.02,98.09],[-59.2,156.51],[-46.9,176.62],[-48.68,196.56],[-96.97,195.1],[-127.28,192.17],[-154.44,184.54],[-219.26,152.33],[-213.05,178.94]],roads:[[[[45.16,-378.97],[32.19,-373.85],[17.52,-412.31],[31.95,-417.59]],4],[[[61.29,-384.7],[76.83,-335.27]],4],[[[32.19,-373.85],[48.9,-326.45]],4],[[[164.43,-388.11],[102.84,-368.12]],6],[[[143.47,-85.66],[159.91,-89.17],[165.97,-94.03],[168.73,-96.24],[180.19,-113.41],[181.37,-126.06],[176.19,-138.77],[172.36,-144.38],[166.73,-154.01],[160.6,-165.73],[157.37,-187.67]],7],[[[157.37,-187.67],[158.39,-193.7],[163.45,-229.71],[162.5,-244.8],[160.18,-250.14],[154.4,-255.99],[144.5,-257.31],[129.69,-255.12],[122.28,-254.02],[107.22,-249.78],[92.46,-244.62],[80.09,-237.53],[63.86,-226.4],[54.39,-218.15],[47.66,-211.67],[41.27,-201.42],[34.71,-188.65],[30.97,-179.09],[27.07,-163.77],[27.92,-149.84]],7],[[[-1.3,-213.86],[6.41,-220.75],[47.56,-248.39],[88.42,-273.17],[95.72,-275.87],[111.26,-276]],7],[[[-35.06,-164.48],[-59.74,-128.85],[-61.49,-122.22],[-59.76,-114.62]],7],[[[27.92,-149.84],[26.01,-141.22],[9.7,-105.22],[4.68,3.04],[47.94,5.64],[52.64,8.25],[56.29,12.59],[65.03,49.47]],7],[[[65.03,49.47],[52.48,54.53],[-21.79,51.93]],7],[[[52.48,54.53],[79.76,171.91]],7],[[[157.08,-4.33],[156.94,-9.26],[155.22,-13.9],[152.09,-17.74],[147.89,-20.37],[143.05,-21.51],[138.04,-21.02],[133.45,-18.94],[129.81,-15.48],[127.5,-11.02],[126.77,-6.05],[127.72,-1.12],[130.23,3.23],[134.03,6.52],[138.7,8.41],[143.73,8.66],[148.57,7.28],[152.69,4.39],[155.61,.4],[157.08,-4.33]],7],[[[54.86,209.71],[71.12,204.62],[85.04,196.2],[142.85,157.51],[148.49,151.69],[160.47,135.93],[164.85,116.9],[157.03,72.11],[152.69,4.39]],7],[[[54.86,209.71],[-37.63,264.18],[-41.54,269.54],[-66.48,276.35],[-94.84,277.33],[-148.15,293.39],[-153.72,294.95],[-211.15,310.88],[-233.74,317.26],[-236.19,330.89],[-229.83,364.97],[-221.52,380.06],[-204.39,387.37],[-132.45,359.55],[-21.97,320.17],[9.6,310.42],[50.16,282.84],[68.39,268.06],[75.07,261.14],[84.85,247.39],[101.86,215.42],[113.47,201.42],[125.2,190.72],[141.59,183.16]],7],[[[-41.54,269.54],[-21.97,320.17]],7],[[[-94.44,-312.2],[-93.7,-306.7],[-83.83,-243.08],[-68.92,-245.35],[-51.47,-248.01],[-36.35,-250.31],[-46.98,-319.43],[-61.77,-317.18],[-78.93,-314.56],[-94.44,-312.2]],4],[[[-103.96,-378.46],[-62.23,-383.64],[-57.8,-348.17],[-98.91,-344.16]],4],[[[-153.72,294.95],[-132.45,359.55]],7],[[[47.24,327.58],[56.84,333.19],[63.34,335.11],[69.85,335.66],[81.99,333.34],[125.49,321.64],[138.48,318.86],[176.01,312.77],[186.48,310.99],[196.37,310.15],[230.36,310.73],[235.98,310.24],[249.19,306.47]],6],[[[-380.45,242.02],[-379.15,216.03],[-378.54,210.55],[-370.96,195.59],[-333.79,136.06],[-331.22,127.54],[-330.12,115.61],[-328.04,104.05],[-320.58,97.35],[-311.66,95.9],[-302.86,99.18],[-294.3,107.94],[-286.96,113.91],[-278.03,119.99],[-270.7,118.17],[-256.63,110.86]],7],[[[-304.98,388.41],[-286.84,356.01],[-269.96,328.38],[-263.36,314.26],[-258.38,293.07],[-258.96,282.36],[-262.75,247.67],[-266.07,244.62],[-318.88,244.88],[-380.45,242.02],[-411.8,240.62],[-428.92,241.59],[-493.1,251.08],[-491.27,266.97],[-489.07,270.44],[-481.37,273.97],[-462.41,277.38],[-443.59,282],[-408.99,294.67],[-387.86,305.24],[-344.69,328.68],[-314.24,346.13]],6],[[[-258.38,293.07],[-285.14,290.87],[-320.97,288.57],[-380.01,286.81]],6],[[[-20.25,-424.91],[5.05,-349.76],[14.83,-336.49],[25.84,-318.72],[48.9,-326.45],[76.83,-335.27]],4],[[[76.83,-335.27],[103.2,-345.3],[102.84,-368.12],[84.88,-424.28],[68.85,-439.37],[61.49,-445.52],[53.43,-452.26],[-.94,-433.74],[-13.09,-428.2],[-27.72,-467.73],[-35.67,-472.68]],4],[[[-9.54,477.49],[-22.21,424.53],[-33.09,374.64]],6],[[[141.59,183.16],[121.12,216.55],[87.8,270.56],[70.79,295.39],[56.86,313.16],[47.24,327.58]],6],[[[284.35,-286.75],[222.59,-282.53],[207.22,-264.45],[186.04,-260.41]],7],[[[184.21,133.19],[179.2,134.32],[173.59,139.73],[169.41,146.19],[161.99,157.96]],6],[[[-152.9,479.15],[-149.22,465.88],[-139.03,426.95],[-135,418.14],[-127.88,408.59],[-116.96,400.64],[-107.11,395.88],[-33.09,374.64],[-20.02,370.07],[-4.52,365.03],[9.6,358],[24.82,348.38],[32.89,341.96],[47.24,327.58]],6],[[[120.38,-235.43],[98.86,-226.66],[90.3,-221.55],[81,-215.21],[78.93,-212.47],[78.81,-208.94],[80.52,-205.59],[95.19,-204.51]],4],[[[90.3,-221.55],[120.62,-223.81],[152.17,-226.17],[154.13,-221.3],[151.14,-209.51],[147.04,-193.3],[148.53,-178.54],[150.22,-162.87],[136.51,-161.51],[125.6,-160.53]],4],[[[151.14,-209.51],[121.63,-206.88],[95.19,-204.51]],4],[[[147.04,-193.3],[122.99,-190.99],[98.86,-188.69]],4],[[[148.53,-178.54],[124.26,-176.19],[105.95,-174.08]],4],[[[128.14,-130.74],[130.41,-123.68],[134.38,-120.08],[138.31,-119.21],[143.86,-119.54],[155.35,-124.65],[165.14,-132.93],[172.36,-144.38]],4],[[[121.63,-206.88],[122.99,-190.99],[124.26,-176.19],[125.6,-160.53],[127,-144.13],[128.14,-130.74]],4],[[[121.63,-206.88],[120.62,-223.81],[120.38,-235.43]],4],[[[-9.33,265.06],[-22.77,274.62],[-.17,306.13]],7],[[[9.6,310.42],[5.91,301.8]],7],[[[-.17,306.13],[5.91,301.8],[13.27,296.56],[-9.33,265.06]],7],[[[-213.22,294.07],[-231.43,298.14]],7],[[[-211.15,310.88],[-213.22,294.07],[-216.45,278.94],[-234.69,282.43]],7],[[[129.69,-255.12],[127.71,-266.7],[140.18,-271.02],[143.91,-273.39],[146.78,-277.11],[143.48,-335.58]],7],[[[152.09,-17.74],[150.51,-32.27],[151.12,-44.44],[159.91,-89.17]],7],[[[127.5,-11.02],[117.99,-40.55],[145.3,-48.6]],7],[[[134.03,6.52],[141.71,52.08],[157.03,72.11]],7],[[[-54.89,-48.95],[-75.07,-46.76],[-62.91,-5.01]],7],[[[-45.44,-102],[-38.33,-96.24],[-31.36,-93.56],[-21.88,-92.28],[-9.65,-94.35],[1.17,-99.52],[9.7,-105.22]],7],[[[-59.76,-114.62],[-60.97,-111.86],[-61.27,-108.85],[-60.61,-105.91],[-59.07,-103.31],[-56.8,-101.31]],7],[[[-56.8,-101.31],[-54.89,-48.95],[-53.39,-13.59]],7],[[[-56.8,-101.31],[-54.03,-100.11],[-51.01,-99.81],[-48.05,-100.47],[-45.44,-102],[-43.42,-104.26],[-42.22,-107.02],[-41.93,-110.03],[-42.58,-112.97],[-44.12,-115.58],[-46.39,-117.57],[-49.17,-118.77],[-52.18,-119.07],[-55.14,-118.42],[-57.76,-116.89],[-59.76,-114.62]],7],[[[120.38,-235.43],[159.57,-244.39],[162.5,-244.8]],4],[[[160.6,-165.73],[170.57,-171.39],[180.96,-174.2],[193.79,-174.83]],7],[[[192.96,-185.07],[174.06,-182.56],[165.66,-182.77],[157.37,-187.67]],7],[[[60.04,193.9],[54.86,209.71]],7],[[[143.47,-85.66],[145.82,-71.97],[145.3,-48.6],[143.05,-21.51]],7],[[[65.03,49.47],[92.45,159.76],[79.76,171.91],[60.04,193.9]],7],[[[127,-144.13],[154.82,-145.86]],4],[[[27.92,-149.84],[37.02,-147.16],[48.08,-144.5],[60.61,-140.54],[67.94,-135.36],[76.13,-124.51],[85.26,-111.61],[93.99,-101.43],[100.47,-96.47],[108.2,-92.75],[129.4,-87.78],[143.47,-85.66]],7],[[[-35.06,-164.48],[-18.89,-191.14],[-11.05,-204.52],[-1.3,-213.86]],7],[[[27.07,-163.77],[-35.06,-164.48]],7],[[[-1.3,-213.86],[13.69,-180],[17.4,-170.5],[27.07,-163.77]],7],[[[268.45,-336.19],[260.71,-357.34],[254.95,-367.14],[248.76,-375.4],[243.41,-378.48],[235.26,-381],[228.5,-382.12],[215.7,-378.21],[185.59,-367.84],[170.93,-362.39]],7],[[[185.59,365.65],[185.68,359.32],[185.88,342.46],[186.48,310.99]],4],[[[185.68,359.32],[221.36,359.4],[221.34,342.43],[185.88,342.46],[171.96,342.46],[150.63,342.47]],4],[[[171.77,373.76],[171.96,342.46]],4],[[[125.42,405.44],[125.49,321.64]],7],[[[221.36,359.4],[221.31,366.6],[231.83,370.87],[238.32,373.82],[229.98,392.27],[226.46,398.36],[221.45,406.3],[218.12,409.25],[213.48,410.54],[209.03,410.18],[198.1,405.2],[183.84,401.5],[170.86,399.47],[158.63,399.84],[147.51,400.39],[125.42,405.44],[105.99,410.72],[90.43,413.13],[70.05,413.86],[58.92,415.89],[37.43,422.54],[18.71,428.07],[7.4,430.28],[1.84,430.28],[-2.05,428.44],[-11.9,420.82]],7],[[[-22.21,424.53],[-11.9,420.82],[-9.23,418.73],[-8.01,417.33],[-7.37,414.93],[-7.5,412.55],[-11.35,387.71],[-10.51,385.96],[-8.2,384.12],[11.54,375.27],[24.79,368.72],[28.96,366.04],[32.25,363.33],[36.09,360.13]],4],[[[33.91,373.37],[37.22,389.21],[40.4,404.43],[63.5,399.66],[60.36,384.65],[57.01,368.59],[33.91,373.37]],4],[[[32.25,363.33],[33.91,373.37]],4],[[[60.36,384.65],[37.22,389.21]],4],[[[-61.77,-317.18],[-51.47,-248.01]],4],[[[-78.93,-314.56],[-68.92,-245.35]],4],[[[-125.78,-465.89],[-124.07,-454.2],[-112.53,-435.93],[-110.04,-421.11],[-106.39,-399.41],[-103.96,-378.46],[-102.17,-368.49],[-98.91,-344.16],[-94.44,-312.2]],4],[[[-218.53,440.55],[-239.7,429.7],[-265.68,413.65],[-304.98,388.41]],14],[[[36.09,360.13],[57.1,355.4],[65.17,355.88]],4],[[[188.84,177.78],[185.89,165.88],[184.21,133.19]],14],[[[161.99,157.96],[170.08,151.89],[176.31,144.82],[184.21,133.19]],6],[[[141.59,183.16],[161.99,157.96]],6],[[[161.99,157.96],[167.39,156.39],[173.51,159.8],[176.56,166.98],[188.84,177.78]],6],[[[236.89,246.9],[215.27,223.97],[201.96,205.02],[193.28,189.84],[188.84,177.78]],14],[[[183.9,243.78],[189.28,251.81],[182.91,278.71],[184.75,293.81],[186.48,310.99]],4],[[[121.12,216.55],[130.35,222.48],[141.79,204.84],[172.28,219.2],[173.62,228.33],[183.9,243.78]],4],[[[186.04,-260.41],[180.72,-303.82],[174.52,-345.99],[170.93,-362.39]],14],[[[-35.74,-351.07],[-17.72,-353.84]],4],[[[-38.09,-367.32],[-23.23,-369.42]],4],[[[-46.98,-319.43],[-33.45,-335.35]],4],[[[-21.73,-337.1],[-16.75,-304.43],[-12.59,-270.84]],4],[[[-62.23,-383.64],[-40.71,-385.37],[-38.09,-367.32],[-35.74,-351.07],[-33.45,-335.35],[-21.73,-337.1],[-9.9,-338.88],[-6.11,-333.4],[-1.7,-306.37],[-16.75,-304.43]],4],[[[184.21,133.19],[185.99,87.64],[187.72,7.47],[197.84,-44.38],[199.66,-54.92],[201.37,-81.14],[201,-99.03],[198.1,-130.69],[195.71,-156.81],[193.79,-174.83],[192.96,-185.07],[186.71,-248.26],[186.04,-260.41]],14],[[[170.93,-362.39],[164.43,-388.11],[159.69,-403.07],[144.18,-448.74],[140.77,-459]],14],[[[-224.12,-479.27],[-215.58,-452.61],[-207.55,-424.84],[-208.4,-396.24],[-186.42,-339.86],[-171.63,-311.26],[-152.19,-299.9],[-142.89,-295.7]],7]],build:[["\uC804\uC0B0\uAD00",[[90.51,79.9],[96.32,99.61],[123.85,91.58],[137.62,138.34],[156.32,132.88],[136.72,66.41]],5,101],["\uC778\uC131\uAD00",[[88.86,-35.76],[113.98,56.35],[124.16,53.6],[99.06,-38.51]],5,101],["\uD638\uC2EC\uAD00",[[-43.5,17.94],[-44.14,39.99],[47.9,42.71],[48.56,20.66]],20,104],["\uD559\uC0DD\uD68C\uAD00",[[83.95,-68.99],[93.23,-40.75],[133.17,-53.75],[123.89,-82]],5,101],["\uD589\uC815\uAD00",[[86.69,-309.96],[88.29,-294.62],[100.13,-295.84],[101.29,-284.67],[113.83,-285.96],[115.06,-274.22],[140.15,-276.81],[138.84,-289.4],[136.17,-315.06]],5,89],["\uC131\uC2E4\uAD00",[[-15.27,-250.79],[-3.23,-230.47],[82.45,-280.77],[70.39,-301.1]],5,93],["\uADF9\uAE30\uAD00",[[-71.49,-129.92],[-89.14,-141.52],[-27.4,-234.63],[-9.76,-223.04]],5,97],["\uD0D0\uC9C4\uAD00",[[-68.04,-63.81],[-88.75,-62.06],[-93.55,-118.36],[-72.83,-120.1]],5,99],["\uD638\uC2EC\uAE30\uB150\uB3C4\uC11C\uAD00",[[-3.21,255.95],[19.9,290.02],[77.6,251.22],[54.47,217.14]],6,102],["\uB9E4\uC6D0\uAD00",[[-131.95,320.1],[-122.83,345.23],[-42.52,316.37],[-51.65,291.22]],7,91],["\uC0AC\uC784\uB2F9\uAD00",[[-222.67,328.01],[-218.74,358.82],[-153.38,350.57],[-157.31,319.74]],8,87],["\uCCB4\uC721\uAD00",[[-38.33,-20.47],[-.85,-20.93],[-1.66,-85.16],[-39.13,-84.69]],3,100],["\uBC31\uC778\uAD00",[[18.53,-11.43],[47.94,-11.24],[48.56,-110.85],[62.57,-110.76],[62.67,-126.11],[24.85,-126.34],[24.78,-113.77],[36.3,-113.7],[36.17,-90.84],[30.76,-90.87],[30.73,-85.53],[36.26,-85.5],[36.18,-69.83],[30.34,-69.86],[30.38,-78.27],[20.6,-78.32],[20.47,-52.64],[32.87,-52.59],[32.91,-62.16],[35.32,-62.15],[35.19,-39.87],[31.43,-39.89],[31.34,-25.15],[18.62,-25.23]],5,103],["\uD589\uC815\uAD00 \uD0C0\uC6CC",[[112,-312],[112,-293],[90,-293],[90,-312]],15,89]],trees:[[-263.9,-361.5,9.1],[-263.9,-341.1,6.4],[-262.9,-335.6,10.3],[-262.1,-330.5,8.6],[-263.7,-323.4,6.6],[-262.7,-288.7,8],[-263.2,-268.7,9.8],[-263.3,-244.1,12.6],[-263.8,-238,8.4],[-262.1,-234.5,6.5],[-262.2,-223.1,9.7],[-262.7,-196.4,8.9],[-263.2,-190.7,7.7],[-263.8,-179.8,6.8],[-263.5,-174.7,11.8],[-263.8,-161.8,9.9],[-263.3,-139.3,9],[-263.2,-125.8,9.7],[-262.5,-112.5,11.4],[-263.3,-107.6,8.2],[-262.7,-90.1,7.8],[-262.1,-53.5,11.7],[-262.7,-43.6,8.8],[-263.3,-36.8,12.4],[-262.4,-25.3,10.3],[-263.2,-11.7,11.8],[-263.6,-5.6,6.9],[-263.9,13.4,8.5],[-262.1,28.5,11.4],[-262.7,34.2,11.1],[-263,42.1,8.8],[-262.7,54.4,7.7],[-262.1,72.1,9],[-263.4,83.7,11.9],[-263,102.8,7.9],[-263.5,133,9.7],[-263.8,151.2,12.7],[-262.4,160.6,12.6],[-262.1,172.4,6.6],[-262.2,186.5,7.9],[-263.7,194,12.1],[-262.8,223,10],[-262.8,228.5,11.6],[-262,337.1,7.1],[-263.8,342.5,9.1],[-263,353.9,8.4],[-262.8,365.6,8.6],[-262.9,384.8,11.1],[-258.4,-371,8.8],[-258.6,-367.4,8.4],[-258.8,-361.7,8.5],[-256.3,-352.9,11.9],[-258.9,-349.5,7.6],[-259,-337.6,10.9],[-259.4,-317.1,11.1],[-258.6,-311.8,11.9],[-259.8,-306.5,11.5],[-259.5,-301.8,6.8],[-258.3,-292.5,6.7],[-257.3,-288.7,11.2],[-258.2,-281.1,12],[-257,-274.4,8],[-258,-268.9,11.1],[-256.6,-262.7,10.5],[-259.8,-258.1,12.4],[-256.6,-252.2,12.2],[-257.4,-247.2,12.1],[-257.7,-233,7.8],[-257.9,-229.3,9],[-256.8,-223.5,8.7],[-259.1,-205,8.1],[-259.2,-199.7,7.3],[-256.4,-193.8,7.5],[-257.1,-188,11.2],[-259.9,-180.4,9.4],[-258.9,-166.9,6.7],[-259.2,-163.7,7],[-259.7,-154.6,9.5],[-258,-148.8,6.3],[-257.3,-146,10.4],[-256.6,-140,8.2],[-257.7,-133.9,12.7],[-256.6,-118.7,6.6],[-256.8,-112.6,8.2],[-256.1,-107.5,11.5],[-259.8,-94.5,10],[-257.2,-88.4,6.7],[-258,-85.1,6.8],[-259.6,-77.7,7.9],[-258.4,-73.6,12.3],[-259.9,-64.8,11.1],[-259,-55.3,12],[-259.4,-35.1,7.3],[-257.9,-31.1,8.5],[-258.2,-22.3,9.9],[-257.1,-19.2,11.3],[-256.7,-12.2,6.5],[-256.4,-.6,12],[-256.2,6.7,12.1],[-259.9,12.3,12.2],[-257.5,16.8,6.3],[-257,25.1,7.6],[-257.8,28.8,8.4],[-258.7,36.8,8.3],[-257.7,43.8,8.1],[-258.9,47.3,11.7],[-259.3,54.9,10],[-258,60.4,10.3],[-258.4,67.1,8.9],[-256.1,70.7,6.9],[-257.2,76.4,6.6],[-258.8,84.5,9],[-256,90.9,12.4],[-257.7,97.2,8.7],[-257.2,103,7.1],[-258.6,118.1,10.4],[-257,133.2,6.2],[-258.9,136.9,10.5],[-257.6,143.4,7.6],[-258.9,148.5,12],[-257.3,173.4,11.3],[-257.1,179.1,10.6],[-257.1,190.8,7.4],[-258.5,210.4,8.6],[-258.2,216.8,7.1],[-257.4,222.1,9.1],[-256.5,228.6,9.5],[-258.4,233.7,9.1],[-259.7,238.9,6.3],[-256.9,310.6,6.6],[-258.1,323.4,9.2],[-258.9,328.9,8.3],[-259.1,342.6,7.7],[-257.8,347.1,9.2],[-258.7,367.4,12.3],[-258.2,373.5,8.8],[-259.5,383.6,6.5],[-259.5,388.3,9],[-256.4,396.6,8.3],[-258.7,401.6,6.1],[-253.8,-372,9.2],[-253.4,-364.4,12.5],[-252.5,-353.5,10.1],[-252.5,-346.6,9.9],[-251.1,-331.4,9.4],[-251.6,-324.9,12.6],[-251.6,-317.8,11.3],[-253.3,-310.9,7.1],[-250.4,-300,8.8],[-251.1,-293.9,12.8],[-252,-289.8,6.7],[-252.9,-282.2,9.1],[-252.2,-275.9,10.8],[-253.8,-271.1,8.3],[-252.2,-262.6,11.7],[-250.1,-251.7,8],[-250.5,-241.7,10.6],[-253.2,-233.7,9.8],[-252.6,-226.4,8.5],[-253.4,-222.8,10.5],[-253.9,-217,12],[-252.6,-209.1,10.6],[-251.5,-203,8.3],[-253,-199.1,9.8],[-253.2,-193.7,7.5],[-253.4,-185.5,9.7],[-251.4,-180.3,11.2],[-250.9,-175.4,10.8],[-251.2,-169.3,8.7],[-251.8,-160.7,8.6],[-250.3,-157.3,11.5],[-251.5,-150.1,6.4],[-251.4,-144.9,12.5],[-252,-138.4,8],[-251.5,-131.1,6],[-252.4,-127.3,7.1],[-252.7,-115,10.6],[-253,-109,9.7],[-253.7,-100.6,8.1],[-251.8,-96.2,7],[-251.4,-91.3,10.9],[-250.9,-85.6,7.4],[-253.9,-71,8.7],[-250.7,-67.3,10],[-250.6,-58.8,12],[-253,-55.9,11.2],[-251.9,-48,6.2],[-250.3,-41.7,9.5],[-250.5,-36.1,11.6],[-253.4,-28.7,8.3],[-253.4,-23.9,6],[-253,-7,10.7],[-253.9,7,12.7],[-250.6,11.9,10.9],[-251.8,25.2,6.5],[-250.7,35.2,12.8],[-252,41.3,7.2],[-251.7,46.3,6.8],[-253.8,55,7.1],[-252.4,61.6,7.9],[-252.1,67.6,9.3],[-252.9,76.9,11.6],[-250.9,84.6,11.6],[-250.4,88.5,7.5],[-253.5,94.6,10.9],[-252.1,102.2,11.8],[-250.1,108.8,6.4],[-251.1,118.5,9],[-251.5,127.9,10.9],[-252.3,133.6,11.4],[-251.7,138.9,8.7],[-252.2,144.5,10.1],[-252.6,150,8.7],[-252.7,154.3,7.1],[-252.4,169.6,12.5],[-251.4,175.8,6.6],[-254,181.8,10.6],[-250.2,187.9,8.3],[-251.6,192.8,11.6],[-252.2,209.7,9.6],[-253.1,215.5,6.1],[-251.7,220.3,6.4],[-253.3,227.8,12.9],[-250.9,235.3,9.6],[-253.9,246.8,12.2],[-250.3,251.6,7.6],[-253.2,259.5,11.8],[-252.7,265.1,9.5],[-254,277.8,13],[-252.4,283.6,10],[-251.5,287,7.2],[-252.8,306.9,10.9],[-253.3,310.9,12.9],[-250.3,322.6,7.5],[-252.6,329.2,10.1],[-253.1,335.3,7.9],[-253.6,346.1,9.6],[-252.8,353.6,10.6],[-253,361.5,10],[-252.6,367,9.5],[-253.3,370.3,12],[-250.3,377.6,7.4],[-250.3,382.5,6.5],[-251.3,401.9,6.2],[-253.3,409.3,10.8],[-246,-364.9,8.4],[-245.1,-358.9,9.7],[-246.1,-354.2,10],[-244.6,-349,8.6],[-246.8,-340.3,6.6],[-245.9,-336.6,6.8],[-245.6,-330.6,6.8],[-245.9,-324.2,6.4],[-244.8,-317.9,7.2],[-244.7,-313.9,8.1],[-246.6,-304.1,7.3],[-248,-300.5,6.3],[-245.3,-292.2,10.2],[-244.1,-289.3,9.5],[-244.5,-277.5,9.5],[-246.2,-271.3,7.1],[-245.3,-265.6,12],[-246.7,-258.4,9.4],[-246.8,-246.9,10.6],[-245.9,-239.8,7.8],[-245.9,-233.9,10.5],[-244.1,-229.5,10.2],[-247.4,-222.5,9.8],[-245.2,-216.9,7.4],[-246.6,-204.6,12.2],[-244.3,-199.8,8.8],[-247,-191.3,8.6],[-244.1,-185.6,10.8],[-247.5,-180.3,7.3],[-247.2,-168.1,7.3],[-246.5,-160.5,9.9],[-245.5,-158,8.5],[-247.8,-150.2,10.7],[-247,-138.8,8.1],[-246.1,-126.5,6.2],[-246.1,-120.6,8.8],[-245.3,-113.4,9.7],[-246.3,-108.5,11.7],[-247.3,-103,12.4],[-246.1,-97.4,8.2],[-244.7,-92,11.1],[-246.2,-77.2,12.2],[-244.1,-71.6,10.9],[-244.7,-66.4,8.9],[-244.6,-58.7,9.8],[-244.1,-53.1,9.4],[-247.7,-48.9,7.2],[-246.3,-37.8,10.6],[-245,-28.6,9],[-245.1,-24.9,12.9],[-246.7,-17.6,10.7],[-244.2,-10.9,12.5],[-248,-5.7,8.9],[-244.8,6.1,9.6],[-247.1,12.2,12.6],[-247,17.1,12.6],[-244.8,23.4,11.7],[-245.7,30.3,10.2],[-244.3,42.2,9],[-246.6,48.3,12.4],[-247,53.8,11.2],[-244.5,61.9,10.2],[-247.6,64.2,10.3],[-245.2,78.8,8.1],[-245.8,83.3,10.6],[-247,96.2,6.3],[-246.4,106.6,6.3],[-245.9,112.5,11.3],[-244.9,119.4,9.6],[-247.1,126.8,12.7],[-244.7,130,9.2],[-247.8,137.9,6.2],[-247.4,145.1,12.1],[-246.4,150.6,6.1],[-245.3,155.2,10.9],[-245.8,160.8,11.8],[-244.4,167.3,12.7],[-247.4,174,10.6],[-245.7,181.2,7.6],[-246.7,185.3,6.8],[-244.6,192.6,10.6],[-244.9,197.8,7.5],[-247.5,205.9,10.4],[-245.6,209.7,6.3],[-245.2,215.7,12.6],[-245.9,220.1,8.2],[-246,226,10.6],[-245.3,233.4,7],[-247.8,238.1,11.8],[-246.7,247.6,11.6],[-244.1,252.6,11.7],[-245.3,257.7,6.6],[-245.3,271.8,8.8],[-246,275.8,11.8],[-247.3,280.9,10.9],[-246.4,287.2,8.2],[-247.3,295.2,10.8],[-247.9,301.9,9.8],[-247.3,305.3,9.6],[-246.9,324.8,9.7],[-245.5,331.4,6.6],[-246.9,337,9.2],[-247.8,353.5,10.6],[-244.4,365,6.1],[-247.6,371.4,10.9],[-247.5,382.9,10.1],[-244.2,388.8,10.2],[-247.3,401.3,6.2],[-246.4,407.7,12.6],[-241.5,-371.3,6.5],[-239.4,-367.4,9],[-239.3,-360.7,6.7],[-238.6,-352.8,10.5],[-241.6,-347.5,12.7],[-239.3,-335.5,9.1],[-239.1,-331.7,10.1],[-241.5,-323.9,11.6],[-239.7,-316.7,9.5],[-241.2,-310,10.4],[-238.7,-307.3,11.5],[-239.1,-301.4,10.3],[-239.7,-292.6,7.3],[-238.9,-288.3,7],[-241,-283.5,9.6],[-241.6,-277.3,7.3],[-239,-271.9,7],[-239.8,-264.1,9],[-238.6,-259.8,6.4],[-240.6,-250.4,6.4],[-238.1,-247.9,7],[-239.6,-238.7,12.4],[-239.3,-235.5,8.7],[-238.9,-226.5,12.1],[-239.5,-223.9,8],[-239.7,-214.9,6.5],[-241.8,-209.9,7.9],[-239.1,-202.5,6.7],[-241.9,-199.6,11.7],[-240.8,-184.2,7.3],[-241.3,-178.6,6.2],[-241.9,-173.3,7.2],[-238.4,-168.6,7.7],[-241.7,-155.5,6.6],[-239.4,-151.3,12.8],[-241.8,-144.1,7.2],[-238.1,-139.7,8.2],[-239.6,-131.8,10],[-240.1,-124.1,9.3],[-240.7,-118.1,9.5],[-238.9,-112,6.3],[-241.4,-109.5,6.2],[-238.2,-102.4,7.8],[-241.2,-94.1,12.1],[-241.8,-90.1,10],[-241.2,-79,7.6],[-238.7,-66.6,9.5],[-240.9,-60.6,7.6],[-238.2,-52.5,11],[-238,-48.1,10.5],[-238.9,-42.2,13],[-239.1,-35.3,8.9],[-239.5,-28.5,6.6],[-239.1,-22.6,11],[-240.7,-18.7,6.7],[-238.8,-10.7,9.8],[-239.9,-4.8,7.5],[-241.4,1.9,10.9],[-240.8,7.2,8.8],[-238,13.9,8.4],[-238.2,19.9,8.5],[-239.5,23.3,8.1],[-240.5,29.9,12.5],[-239.4,35.8,11.6],[-239.5,41.7,11.2],[-239.4,47.4,7.2],[-239.7,58.1,7.6],[-238.6,73.2,11.1],[-240.8,77.4,6.1],[-239.5,83.3,7.6],[-241.2,91.9,7.5],[-239.4,97.5,10.1],[-238.7,103.5,10],[-241,114.2,6.8],[-240.9,119.7,12.4],[-240.8,127.6,12.3],[-240.1,130.1,6.5],[-241.5,136.2,9.4],[-239.3,142.8,11.2],[-241.6,150.8,6.1],[-238.9,156.1,8],[-241.4,162.3,12.9],[-238.8,169.6,8.6],[-240.5,172.5,10.2],[-240.8,178.7,7.6],[-240,188,7.7],[-242,199.6,8.1],[-239.8,202.4,6.7],[-238.1,209.7,12.8],[-238.4,217.3,8.6],[-239.9,223,12.6],[-239.5,229.7,9.5],[-240,233.2,9.5],[-240.5,239,8.7],[-241,244.2,10.7],[-241.5,253.6,6.7],[-241.8,259.2,6.4],[-239.2,263,10],[-240.9,271.5,10.4],[-239.3,276.2,8.1],[-238.6,295.8,10.7],[-239.4,307.9,12.5],[-241.2,313,11.8],[-239.5,317.2,7.3],[-239.6,343.1,12.6],[-240,348.1,8.9],[-241.5,352,6.5],[-241.6,361.9,8.4],[-240.1,370.3,8.2],[-239.4,378.1,6.5],[-239.1,383,8.9],[-239.7,391.8,12.2],[-240.9,396.6,11.3],[-240.3,403.7,12.2],[-240.1,408.9,7.6],[-239.8,414.5,11.9],[-234.5,-367.4,7.9],[-233.3,-359.1,12.2],[-235.2,-347.2,7.7],[-232.8,-337.5,8],[-235.6,-329,9.1],[-233.7,-324.6,6.6],[-233,-317.1,8.1],[-232,-313.1,6.5],[-232.3,-305,8.6],[-235.4,-301.3,9.2],[-234.6,-293.8,11.8],[-233.6,-289.5,6.8],[-234,-282.2,12.9],[-233.2,-276.5,10.5],[-235.6,-269.9,8.1],[-234.5,-263.4,12.3],[-235.7,-253.7,7.9],[-235.4,-246.5,7.7],[-233.7,-239.2,7],[-232.1,-234.3,6.8],[-233,-223.7,12.8],[-232,-214.6,12.5],[-232.8,-210.3,6.1],[-235.7,-204.4,6.9],[-235.3,-191.8,8.8],[-235.7,-180.6,12.4],[-233.2,-174.5,12.8],[-235.7,-166.1,6.1],[-235.8,-160.6,12.1],[-233.8,-145.7,7.6],[-235.2,-137,9.1],[-235.6,-130.6,6.2],[-233.1,-125.2,11.3],[-234.7,-118.8,9.3],[-233,-114.8,10.4],[-235.8,-107.6,12.9],[-232,-102.3,6.7],[-232.1,-97.8,9.2],[-232.1,-82.4,6.7],[-232.7,-71,7.4],[-235.1,-65,6.5],[-233.3,-59.7,9.3],[-235,-52.1,10],[-233.4,-50,8.4],[-233.6,-36.3,12.1],[-234.6,-22.6,12],[-234.7,-10.7,9.9],[-235.9,-5,10.8],[-235.6,-.3,7.1],[-234.8,6.7,10.2],[-235.8,13,10.3],[-235.9,19.6,9.7],[-234.3,23.1,7.7],[-232.8,28.7,12.2],[-234.8,37.4,8.3],[-234.5,40.2,10.1],[-234.4,46,7.8],[-234.3,54.2,11.9],[-232.6,60.8,12.4],[-234.8,65.7,9],[-232,73.9,9.2],[-235,77.9,8],[-232,86,7],[-233.5,95,12],[-235.3,102,7.3],[-232.5,109.6,8.6],[-235.2,112.3,8],[-235.8,119.2,10.7],[-233.1,127.8,11.8],[-232.7,133.6,11.6],[-232.6,136.2,12],[-232.3,144.5,8.6],[-233.8,149.6,11.8],[-233.2,155.8,6.3],[-233,161.9,12.9],[-233,173,12.3],[-233.6,179.1,9.6],[-234.3,188,11],[-234.7,190.1,12.7],[-234.3,198.8,7.3],[-234.6,204.5,9.2],[-235.5,215.2,12.1],[-234.7,223,11.2],[-235.6,227.3,9.8],[-232.7,235.7,10.6],[-232.3,239.5,6.5],[-234,247.2,9.7],[-233.3,251.8,12.5],[-232.9,256.2,9.4],[-234.4,264.7,7.7],[-233.9,274.9,7.1],[-234.9,307.2,7],[-232.2,310.6,12.6],[-235.6,366.7,8.4],[-235.6,389.8,12.4],[-232.1,397.7,7.5],[-235.1,402.2,6.2],[-232.2,407.1,12.7],[-235.3,414.9,10.9],[-226.9,-370.8,7.7],[-226,-367.3,12.5],[-226.5,-360.6,7.1],[-228.6,-347,9.8],[-229.5,-341.4,12.4],[-228.9,-334.9,11.5],[-229.3,-319.6,7.3],[-227,-305.8,11],[-227.3,-301.6,8.8],[-227.1,-294.6,9.7],[-229.1,-289.9,7.9],[-227.7,-282,6.5],[-227.7,-275.1,11.5],[-229.8,-271.9,10.8],[-227.8,-263.7,6.6],[-229.1,-258.7,12.5],[-227.4,-245.5,6.8],[-226.8,-241,6.9],[-229.2,-235.6,6.3],[-226.6,-226.1,6.8],[-227.5,-220.2,8.7],[-229.9,-208.4,11.9],[-229,-203.4,8.9],[-228.2,-198.6,6.3],[-226.6,-190.9,11],[-227.7,-181.9,6.8],[-226.8,-174.4,8.5],[-229.6,-168.6,12.3],[-228.4,-160.4,7.8],[-229.6,-149.2,12.3],[-229.7,-145.9,6.4],[-229.6,-139.2,6.8],[-227.2,-131.4,9.5],[-228.7,-125.5,12.8],[-229.7,-118.4,11.6],[-226.7,-112.1,6.8],[-227,-108.7,10.9],[-227,-100.2,6.5],[-226.2,-95.1,6.3],[-226.8,-89.2,12.5],[-229.9,-84.6,9],[-229.7,-59.5,8.5],[-226.4,-53.2,7.1],[-226.3,-47,9.4],[-229,-41.3,9.2],[-226.7,-36.4,12.9],[-229.3,-30.4,12.4],[-229.8,-22.7,6.1],[-227.1,-17.3,9.3],[-229.3,-13.7,10.8],[-228.4,-6.5,7.2],[-227.4,6.5,7.1],[-228.1,10.4,8.9],[-229.9,19.2,10.3],[-229.2,24.9,8.7],[-228.1,30.7,6.9],[-228.8,37.7,8.7],[-226.4,43.7,9.6],[-226.4,48.7,12.2],[-229,55.5,11],[-229.1,59.3,9],[-227.5,67.5,8.7],[-228.9,72.1,12],[-229.5,78.1,10.4],[-228.5,89.7,11.5],[-227.9,101.9,12.5],[-228.6,106.2,8.5],[-226.2,115.2,12.6],[-227.4,124.7,6.7],[-226.5,145.9,9],[-229.1,151.1,11.5],[-229.8,156,10.8],[-228.1,162.1,6.4],[-229.4,167.1,8.2],[-227.8,175.9,9.6],[-228.2,181,11.8],[-228.4,187.2,7.7],[-227.5,191.4,11.3],[-226.4,197.8,10.6],[-228.4,205.5,10.9],[-226.1,211.6,7.9],[-228.7,217.3,6.7],[-228.4,222.5,7.8],[-227.5,228.5,7.1],[-227.9,232.7,12.6],[-226.2,241.2,6.2],[-229.9,247.5,10.7],[-227.3,252.5,10.4],[-229.1,256.4,9.4],[-228.8,268.4,6.2],[-227.8,322.4,9.2],[-229.7,328.4,10.7],[-229,338,12.9],[-226.8,340.3,9.4],[-228.9,379.9,9.7],[-227.4,382.5,9.8],[-227.6,388.3,11.2],[-229.7,401.8,6.8],[-228.2,409.8,8.5],[-228.9,413.4,8.4],[-222,-371.5,11.7],[-223.1,-367.9,9.1],[-223.4,-360,10.2],[-222.7,-354.5,7],[-223.5,-340,9.2],[-222.2,-336.1,7.8],[-222.5,-330.6,10.5],[-220.4,-322.1,9.8],[-222.5,-319.5,6.4],[-222.3,-304.3,12.2],[-222,-298.9,10.3],[-220,-295.1,7],[-223.9,-288.1,12.4],[-221.6,-281.6,11.4],[-223.4,-270.7,8.8],[-221.4,-265.6,7.3],[-221.7,-250.6,12.7],[-220.5,-244.2,11.8],[-222.4,-239.4,7.4],[-223.5,-226.6,8.7],[-222.5,-223.6,12.2],[-223.7,-214.2,7.9],[-223.2,-211.6,11.4],[-221.7,-196.8,7.5],[-221.7,-191.9,10.4],[-222.6,-184.2,13],[-221.4,-181.5,11.3],[-223.4,-174.9,12],[-221,-168.9,12.5],[-220.8,-163.4,11],[-223.5,-155.4,12.8],[-223.4,-145.2,12.8],[-220.3,-137.8,7.2],[-223.1,-132.5,6.6],[-221.7,-125.4,8.7],[-220.5,-115.1,9.1],[-221.4,-106.7,10.7],[-222.4,-103.2,6.2],[-223.4,-97.4,12.7],[-222.2,-90.8,12.8],[-223,-83.7,9.2],[-221.2,-76.9,8.9],[-221.8,-66.8,9.9],[-221.1,-58.3,10.1],[-223.4,-54.6,10.9],[-223.4,-46.4,8.7],[-222.1,-41.9,7],[-221.8,-34.7,10.6],[-220.7,-30.5,9.6],[-222.9,-24.4,7.9],[-222.8,-16.7,11.2],[-222.5,-13.4,7.6],[-220.5,-6.1,7.7],[-222.5,8,10.1],[-223.4,13.8,11.1],[-222.5,18.7,9.1],[-221.9,43.8,10.3],[-221.8,47.5,7.1],[-222.6,58.2,11.3],[-223,73.7,7.2],[-222.5,89.8,6.9],[-223.6,103.8,8.9],[-220.4,109.4,9.7],[-220.3,114.4,8.4],[-222.9,120.5,9.2],[-221.9,125.8,9],[-223,133.7,12.4],[-223.8,137.8,10.4],[-220.3,144.5,6.6],[-222.1,150.4,7.4],[-223.8,155.1,7.9],[-222.7,163.2,8.6],[-220.7,168.8,12.2],[-221.2,175.9,12.3],[-222.6,187.9,10.9],[-220.3,192.7,13],[-220.2,197.7,10.3],[-221.2,203.6,6.6],[-221.1,209.3,11.7],[-222.4,217.8,7],[-222.4,223.8,6.6],[-223.5,227.4,11.8],[-221.9,235.7,11.2],[-221.1,240.6,8.6],[-223.3,253,10.7],[-222.2,259.8,8.7],[-222.4,263.4,6.7],[-221.3,270.7,10.3],[-222.2,323.1,6.3],[-223.7,391.9,8.5],[-221.3,394.9,11.2],[-220.1,403.7,7.7],[-214.8,-366.7,8.3],[-215.7,-361.7,11.3],[-216.7,-354.5,12.4],[-215.8,-341.7,11.8],[-216.8,-337.1,12.8],[-216.9,-329.9,12.6],[-217.8,-317.9,9.2],[-214.9,-307.2,8.8],[-214.8,-293.8,8.5],[-217.9,-288.6,7.3],[-216,-283.8,7.3],[-217.1,-275.5,9.2],[-215.8,-271.9,8.8],[-216.1,-265.4,9.6],[-214.9,-253.1,12.3],[-217.4,-245.2,10.2],[-214.8,-238.9,9.5],[-215.7,-227,12.9],[-216.3,-222.8,10.3],[-215.3,-205.4,12.3],[-216.4,-199,7.7],[-214.1,-193.7,12.6],[-216.9,-174.7,9.1],[-215.4,-166.2,12.4],[-216.6,-163.5,7.2],[-216.3,-142.7,10.5],[-215.1,-139.6,8.8],[-214.2,-126.9,9.8],[-215.4,-119.9,11.2],[-214.3,-113.2,10.6],[-214.5,-101.9,9.4],[-217.5,-96.2,7.4],[-215.7,-84.9,6.4],[-216.8,-78.4,8.8],[-217.8,-73.3,10.5],[-217,-65.2,9.5],[-217.1,-61.1,10.8],[-217.8,-52.8,6.6],[-217.3,-47.3,8.5],[-215.5,-34,10.4],[-215.2,-24.3,6.4],[-215.5,-19,11.1],[-214.1,-13.5,8.9],[-218,-5.3,11.5],[-215.9,.2,9.5],[-215.3,7.7,7.3],[-216.8,14,10.2],[-216.6,23.5,9.2],[-216.9,29.8,6.1],[-215.7,34.1,8.5],[-216.8,42.5,10.4],[-217.7,46.8,9.8],[-217.6,67.6,11.6],[-216.6,72.4,10.9],[-215.6,77.2,6.9],[-215.6,82.6,10.1],[-214.5,94.7,12.6],[-216,101.8,8.8],[-217.1,107.1,12.2],[-216.7,114.1,7.4],[-216,121.2,9.9],[-218,127.5,8.8],[-216,131.6,9.9],[-217.2,137.5,11.6],[-214.3,144.3,6.2],[-216.7,160.4,7.8],[-215.1,169.7,12.2],[-216.9,179.5,11.7],[-214.6,185.4,11.4],[-216,190.1,6.8],[-215.9,197.4,6.7],[-215.7,210.8,11.7],[-214.6,226.8,6.8],[-216.1,233.3,12.5],[-217.4,244.4,8.4],[-214.3,253.6,12.1],[-216.1,259.5,9.3],[-217.2,263.2,11.3],[-215.4,270.5,7],[-215.3,367,6.9],[-217,370.5,9.4],[-217.8,388.2,11.3],[-217.9,394.4,10.7],[-216.5,400.7,7.8],[-215.1,408.5,10.4],[-215.4,414.7,7.1],[-210.1,-366.4,11.7],[-209.8,-360.6,8.9],[-209.3,-355.5,11.6],[-208.3,-346.4,10.3],[-211.8,-343.3,9.9],[-209.8,-336.2,6.8],[-211.4,-328.8,7.3],[-209.1,-324.6,9],[-211,-316.1,9.9],[-208.3,-313.6,11.1],[-208.2,-299.7,7.2],[-210.8,-294.7,9.6],[-209.6,-286.3,7.2],[-208.4,-281.9,8],[-210,-274.7,10.4],[-210.7,-269.1,8.2],[-211.1,-265.7,9.8],[-210.2,-238.3,12],[-211,-234.5,10.7],[-208,-228.7,10.7],[-210.3,-220.2,6.4],[-209.9,-216.5,8.7],[-210.5,-210.7,12.2],[-208.9,-204,10.8],[-211.1,-199,9.6],[-210.6,-192.7,12.9],[-210.6,-187.5,6.4],[-212,-180.1,12.6],[-209.9,-163.2,11.8],[-209.4,-154.9,8.9],[-211.5,-149.7,10.7],[-208.9,-142.9,11.8],[-209.9,-137.8,11.4],[-208.1,-131.1,12.5],[-211.4,-125.4,8.2],[-210.1,-119.4,10.3],[-210.2,-115.1,7.4],[-210.5,-107.6,8.9],[-208.8,-102.5,9.1],[-208.8,-97.7,12.5],[-210.2,-89.3,9.1],[-210.8,-82.5,10.1],[-210.8,-76.6,11.7],[-210,-73.4,8],[-211.4,-67.6,8],[-211.8,-61.3,9.7],[-211.9,-42.5,9.6],[-210.3,-36,11.7],[-210.4,-30.6,12.5],[-211,-24.5,6.3],[-210.2,-7.5,7.9],[-210.3,-1,7.9],[-208.5,8,9.1],[-210,16,10],[-208,24,11],[-211.6,30.7,9],[-211.1,43,12],[-211.4,49.1,7.3],[-211.8,52.6,6.8],[-209.7,62,10.7],[-210.4,65.1,12.2],[-209,72.5,12.4],[-211.2,78.4,6.1],[-209.3,85.2,7.5],[-208.2,106.3,7],[-210.4,114,9.5],[-211.4,126.3,12.3],[-210.1,131.4,9],[-211.3,137,7.8],[-210.8,143.8,7.4],[-208.4,149,6.9],[-210.6,156.1,11],[-209.7,163,9.9],[-211.2,168.8,12.1],[-210.7,175.6,11.3],[-211.9,180.4,12.8],[-209,184.8,11.4],[-210.1,190,12.2],[-211,197.8,9.6],[-211,208.2,8.2],[-209.8,216.8,8.6],[-208,222.5,12],[-209.2,234.7,8.3],[-210.9,241.8,6.8],[-208.4,245,12.3],[-211.5,250,9.4],[-209,256.7,8.5],[-208.3,265.3,9],[-208.1,367,9.5],[-210,373.6,12.2],[-208.2,394.4,10.2],[-210.2,408.2,11.7],[-210.9,412.7,6.7],[-202.9,-366.4,10.5],[-205.2,-361.9,6.9],[-202.9,-355.7,6.7],[-205.5,-347.1,10.6],[-203.2,-341.5,9.2],[-202.3,-336.3,7.1],[-205.6,-330.4,9.8],[-202.4,-325.2,9],[-204.3,-316,10.2],[-204.8,-312.1,8.9],[-202.5,-307,11.4],[-203.5,-301.9,10.8],[-202.9,-293.7,8],[-203.1,-287.7,12.6],[-202.7,-283.4,7.1],[-202.2,-275.9,7.4],[-202.8,-270.1,7],[-204.8,-263,12.6],[-202.8,-258.7,8.1],[-202,-252.4,7.2],[-204.1,-245.9,10.8],[-203.6,-240.2,7.7],[-205.6,-234.1,10.6],[-204.1,-229.5,9.4],[-205.2,-220.2,12.3],[-203.7,-216.6,10.8],[-204.4,-212,7],[-202.9,-204.4,8.2],[-203.5,-196.8,10.4],[-204.4,-193.6,8.2],[-205,-187.5,12.8],[-204.2,-174.2,8.3],[-205.8,-167.7,7.4],[-203.6,-163.3,10.7],[-203.4,-155.4,12.2],[-202.8,-139.3,9.4],[-203.4,-124.6,12.1],[-204.6,-120.6,6.2],[-205.6,-112.2,6.7],[-203,-108.6,7.5],[-205.5,-94.6,7],[-202.6,-88.3,10.3],[-202.5,-86,7.3],[-204.7,-79.7,7.5],[-205.6,-73.6,10.6],[-202.4,-65.8,6.6],[-205.8,-61.1,12],[-202.3,-55.8,11],[-205,-40.2,7.4],[-205.2,-28.1,10.9],[-204.9,-24.1,11.7],[-203.7,-17.6,6.4],[-203,-7.2,11.2],[-202.5,7,7.1],[-203.2,16.5,9.7],[-205.3,26,10.6],[-205,29.9,12],[-205.3,37,9.1],[-204.5,46.1,6.2],[-205.3,53.3,11.5],[-205.4,60.7,11.8],[-205.3,65.4,9.4],[-203.7,73.2,10],[-203.5,78.1,10],[-205.3,85.2,7.7],[-205.7,89.2,8.1],[-202.8,103.3,9.2],[-204.6,106.9,9.8],[-202.9,121.6,12.4],[-204.8,125.8,12.8],[-203.3,133,13],[-204.6,139.4,9.7],[-203.7,143,12],[-202.5,151.9,12.3],[-202.8,160.1,11.1],[-204.7,168.6,10.3],[-203.1,175.6,12],[-205.2,179.7,6.1],[-203.3,190.3,11],[-205.6,197.4,12],[-204.5,208.8,11.4],[-205.5,217.3,6.9],[-203.4,228.6,6],[-205.4,234.4,10.8],[-204.9,238.8,7],[-203.1,251.6,11.9],[-203.8,265.1,6.8],[-202.5,277.9,7.6],[-205.1,318.4,12.1],[-205.3,365.3,9],[-204.6,400.4,12.4],[-205.6,413.9,9.9],[-196.3,-347.1,8.2],[-199,-342.3,6.1],[-196.6,-337.8,6.8],[-196.3,-330.1,9.8],[-197.6,-324.7,7.3],[-197.7,-316.8,12.9],[-199.1,-307.7,12.1],[-196.5,-298,7.7],[-197.3,-293.7,9],[-196.9,-286.9,8.8],[-197.2,-280.7,7.7],[-196.5,-274.6,7],[-197,-269.5,8.1],[-198.5,-262.8,11.3],[-197.8,-258.7,11.2],[-198.9,-251.5,12.4],[-196.9,-247.5,7],[-196.1,-239.4,7.2],[-197.8,-235.3,12.7],[-197.5,-227.9,6.4],[-197,-214.8,9.3],[-200,-210.7,12],[-196.4,-191.2,12.3],[-196.4,-186.3,11],[-200,-178.4,8.2],[-197.1,-172.3,12.6],[-196.3,-168.4,9.2],[-196.2,-164,11.3],[-196.9,-157.8,6],[-197.8,-138.8,7.8],[-196.6,-127.3,12.3],[-197.9,-112.9,10.1],[-196.2,-102.3,6.3],[-196.6,-95.2,11.1],[-196.6,-89.8,10.7],[-198.4,-82.6,9.9],[-199.5,-77.6,12.7],[-196.4,-64.9,10.6],[-196.9,-60,7.9],[-198.7,-55.4,11],[-196.5,-47,6.4],[-196.8,-40.5,12],[-196,-23.5,8.4],[-196.9,-17.8,13],[-197.8,-12.6,8.3],[-196.7,7.9,9],[-199.8,10.4,7.3],[-199.8,19.2,6.4],[-197.7,22.3,9.3],[-199.8,28.3,9.7],[-197.9,41.9,12.3],[-197.3,48.8,12.1],[-197.3,55,6.3],[-199.9,58.7,9.5],[-197.7,64.7,10.1],[-196.5,79.4,6.3],[-198.1,91.6,10.9],[-196.5,96.5,10.9],[-196.1,102.5,8],[-200,109.5,9.9],[-197,114.2,6.2],[-197.2,120.7,11.4],[-198,126.3,11.1],[-197.4,130.2,12.7],[-198.5,139.9,9.9],[-197.8,143,8.1],[-199.9,164,9.7],[-198.9,168.5,9.8],[-197,175.9,10.5],[-199.2,180.6,6.5],[-199.2,191,10.7],[-196.8,198.6,7.9],[-199.2,204,7.7],[-198.6,209.5,8.5],[-197.5,215.3,12.7],[-199.8,222.5,12.4],[-197.2,233.6,8.3],[-198.2,240.3,8.1],[-199.2,244.9,10.2],[-198.7,251.3,8.5],[-196.8,258.3,8.7],[-197.2,265.8,12.8],[-198.2,274.6,6],[-199.5,282.8,7],[-197.8,292.9,10.8],[-199.2,319.9,7.4],[-196.5,366.1,7.7],[-198.3,374,10.6],[-198.8,377.1,10.1],[-197.4,394.5,6.4],[-199.1,403.8,11.9],[-196.6,414.5,9.7],[-193.5,-335.8,11.5],[-190.9,-330.8,12.3],[-192.2,-324.4,10.6],[-190,-318.1,8.9],[-190.1,-312.7,8],[-191.8,-305.8,8.2],[-193.3,-298.8,8.4],[-191,-293.9,8.7],[-190.8,-287.5,8.4],[-190.1,-282.6,11],[-193.6,-276.5,9.2],[-192,-271,10.5],[-193.2,-264.1,6.4],[-193.9,-256.1,9.7],[-190.4,-251,6.6],[-190.3,-244.2,6.5],[-192,-240,11.7],[-190.8,-235.6,11.8],[-191.4,-226.9,7.6],[-190,-223.5,12.6],[-190.8,-214.8,8.5],[-190.8,-190.1,11.5],[-191.7,-186.6,10.6],[-194,-175,7.4],[-190.1,-168.1,10.2],[-192.1,-162.2,8.9],[-193.4,-157.5,9.2],[-193.8,-148.8,9.1],[-190,-142.5,9.4],[-192.2,-138.8,12.9],[-193.7,-131.2,10.6],[-192.3,-125.4,11.3],[-191.6,-119.4,9.7],[-192.5,-115.2,6.3],[-191.9,-106.1,6.9],[-190.7,-102.4,9.9],[-192.4,-96.4,6.4],[-191.7,-82.3,11.9],[-191.1,-77.4,12.7],[-192.8,-73,6.5],[-193,-66.1,12],[-190.7,-58.2,9.6],[-193,-54,13],[-190.8,-48.2,10.9],[-190.8,-41.7,6.8],[-192.2,-36.4,6.4],[-193.8,-22.9,7],[-191.4,-17.8,10.4],[-191.8,-11,9.7],[-191.9,.8,9.8],[-193.8,7,8.9],[-192.2,11.6,10.2],[-190.1,18.7,8],[-190.2,25.6,6.7],[-192.9,37.5,6.1],[-190.5,41.6,7.3],[-193.5,61.5,8.2],[-191.6,66.9,9.8],[-192.2,73.3,11.5],[-192.4,77.8,10.1],[-191.6,85.8,12.5],[-191,90.9,10.9],[-191.9,95.3,12.6],[-191.7,102.9,9.1],[-191.3,106.6,10.1],[-193,126.7,8.8],[-193,133.6,11.8],[-191.1,136.5,9.1],[-191.5,144.9,7],[-191,150.2,10.7],[-190.8,155.8,12.2],[-193.1,161,6.6],[-193.3,166.8,11],[-191.2,172.6,10.8],[-190.7,180.2,9.6],[-190,184.3,8.3],[-190.8,191,8.9],[-192.5,197.2,6.1],[-190.3,202.7,12.8],[-193.7,210.1,8.7],[-193.3,217.1,11.6],[-193.6,229,11.5],[-192.1,241.8,12.5],[-190.8,246.9,10.5],[-192,251,12.2],[-190.9,258.4,11.6],[-193.1,265.7,10.1],[-192.7,268.6,9.5],[-193.4,283.5,11.2],[-191.6,287.9,12.3],[-190.8,292.3,11.8],[-193,313.8,11.9],[-190.1,318.1,11.5],[-193.4,367,11.8],[-190.5,372.7,9.3],[-190.3,397.2,11],[-190.9,401.9,12.2],[-192.5,408.3,12.6],[-193.9,415.3,6.1],[-184.3,-371.1,9.7],[-185.4,-367.3,8.5],[-186.3,-358.5,6.1],[-185,-352.1,12.3],[-185.6,-322.8,7.7],[-184.8,-317.9,7.2],[-186.5,-310.9,11.3],[-184.5,-307.7,7.1],[-187.3,-301.6,8.5],[-186.2,-293,8.6],[-184.2,-289.1,8.9],[-187.7,-283.7,9],[-188,-274.9,8.8],[-187.4,-268.6,6.9],[-186.1,-262.1,12.6],[-184.3,-259.2,12.5],[-184.4,-251.1,7.2],[-185.3,-238.8,9.7],[-186.8,-233.5,6.4],[-186.1,-228.7,11.5],[-186.4,-223.2,10.6],[-184.3,-215.1,8],[-186,-209.7,9.8],[-186.9,-205.4,10.4],[-187.7,-199.2,8.9],[-185.4,-192.7,10.7],[-187.7,-184.3,12.3],[-187,-181,7],[-184.6,-173.4,12],[-187.7,-160.6,10.3],[-187.1,-155.7,6.1],[-185.2,-149,11.8],[-185.3,-137.7,10.1],[-185.5,-126.5,10.3],[-184.9,-120.1,7.6],[-184.5,-114.2,10.6],[-187.9,-101.9,7.4],[-186.5,-95.3,12.6],[-186.1,-90.8,8.7],[-184,-76.8,7],[-186.3,-73.2,8.6],[-186,-64.5,8.3],[-185.3,-60.9,7.2],[-186.1,-55.9,7.6],[-185.7,-40.3,10],[-184.1,-35.7,9.5],[-186.8,-31.5,11.2],[-184.3,-24.2,10.5],[-185.7,-19.1,9.1],[-185.2,-10.9,12.2],[-184.4,-5.4,11.9],[-185,6,11.7],[-185.7,18.5,8.6],[-184.7,24.2,6.8],[-185.1,28.7,7.8],[-187.4,36,13],[-187.1,44,12.5],[-185.6,48.8,9.3],[-186.5,54,8.8],[-187.6,64.5,11.9],[-184.7,72.2,8],[-184.1,76.7,6.4],[-186.8,83,6.5],[-186.4,88.3,6.1],[-184.6,94.3,11.8],[-187.9,100.4,12.6],[-185.9,106.9,10.3],[-185.1,112.3,10.8],[-186.6,120.6,12.1],[-184.1,139.4,8.5],[-184.2,142,10.9],[-185.3,151.2,11],[-187.4,155.1,7.1],[-187.7,172.2,7.4],[-184.7,181.9,9.4],[-186.6,184.9,7],[-184.1,190.5,12.1],[-185.9,200,9.4],[-186.3,204.5,8.3],[-187.4,209.5,9.6],[-187.2,217.2,12],[-184.6,221.6,12.2],[-187.9,229.3,9.5],[-186.2,238.5,11.2],[-185.8,246.5,7.9],[-186.5,250.1,12.6],[-187.8,256.1,11.7],[-184.1,269.2,9.8],[-185.3,274.1,8.2],[-187.9,280.4,9.3],[-184.5,288.6,9.4],[-187.9,292.5,11.9],[-186.8,359.5,12.5],[-186,372.9,6.3],[-186.3,401.6,7.6],[-184.2,407.5,10.9],[-186.4,414.5,10.5],[-178.4,-365.8,11],[-179.1,-359.5,9.1],[-180.5,-353.4,6.4],[-180,-342.8,10.9],[-180,-313.3,8.8],[-179.6,-307.9,9.9],[-180,-301.6,12.8],[-178.9,-292,11.9],[-180.7,-282.5,6.1],[-178.3,-269.1,6],[-178.1,-262.4,7.6],[-179.8,-256.9,6],[-181.9,-250.4,7.2],[-180.8,-239.8,13],[-181.8,-214.4,11.6],[-180.1,-211.9,11.1],[-179.3,-203.8,10],[-178.6,-198.7,6.3],[-181.1,-193.5,11.5],[-181.8,-184.4,12.5],[-178.6,-175.4,6.6],[-178.1,-166.7,11.2],[-178.4,-160.8,9.8],[-179.4,-156.8,6.7],[-180.2,-151.6,8.3],[-178.6,-144.8,6.9],[-179.6,-136.1,11.8],[-181.6,-130.1,10.4],[-179.1,-126,11.2],[-179.8,-119.8,6.4],[-181.3,-114.3,11.5],[-178.3,-107.3,10.6],[-181.7,-101.3,11.9],[-181.3,-94.8,9.3],[-178.6,-85.9,11.9],[-180.5,-77.7,12.3],[-181.4,-70.7,6.6],[-181.8,-67.4,6.2],[-178.1,-61.9,10.2],[-180.7,-52.1,6.9],[-179.5,-48,11.6],[-179.9,-43.9,8.3],[-180,-37.3,6.1],[-178.5,-12.6,11.1],[-181.5,-4.6,9.5],[-181.7,.5,6.8],[-179.8,5.3,6.9],[-178.1,17.6,10.7],[-179.6,23.3,12.9],[-181.1,28.6,11.1],[-180.6,37.7,12],[-179.6,40.2,9.7],[-179.1,46.3,6.5],[-181.6,53.1,9.5],[-179.2,68,12.6],[-181.6,71,11.6],[-180.5,88.3,10.5],[-178.9,95.1,9.8],[-181.6,103.2,9.4],[-181.1,109,7.8],[-178.8,112.3,11.2],[-179.5,125.6,9.1],[-180.9,130.5,10.4],[-178.3,143.6,10.2],[-179.1,149.5,11.8],[-181.9,156.2,12.4],[-178.8,162.6,12.2],[-182,168.6,9.3],[-178.8,175,12],[-181,184.9,9.3],[-178.2,192.5,12.9],[-179.7,196.6,11.1],[-180.7,205.4,8.9],[-178.1,214.9,7.1],[-181.5,223.5,12.1],[-180.2,227.8,10.6],[-180.1,235.6,10.4],[-180.4,239.8,10.7],[-178.9,247.8,10.8],[-181.9,251.7,12.9],[-180.4,262.2,8.4],[-180.8,270.9,7.9],[-178.4,276.3,12.3],[-181.5,280.2,12.3],[-180,286.7,12.7],[-178.1,292.9,7.5],[-178.7,307.8,9.4],[-178,310.1,8.4],[-181.1,365.8,12.6],[-181.4,385.8,9],[-181.9,388.2,8.7],[-181.9,398,10.3],[-180.3,402.3,9.4],[-179.9,409.1,11.4],[-178.9,414.1,9.5],[-173,-366.7,7.9],[-174.9,-362,9.4],[-174.8,-353.5,8],[-175.8,-347.1,8.4],[-172.6,-341.9,8.9],[-172.4,-336.4,13],[-173.2,-329.4,6.7],[-174.9,-299.5,8.3],[-174.4,-293.2,9.8],[-175.7,-287.4,10.3],[-175,-283.9,6],[-172.3,-277.8,6],[-172,-269.4,6.5],[-175.1,-262.4,11.4],[-174.2,-259.1,9.4],[-172.1,-252.8,6.2],[-174.3,-245.8,6.8],[-174.7,-240.8,12.5],[-173.9,-235.2,7.9],[-175.5,-227.4,6.4],[-174.5,-223.8,6.1],[-173.7,-216.9,7],[-174.2,-209.7,12.2],[-173.3,-204.7,9.2],[-172.2,-198.2,10],[-174.8,-192.8,6.5],[-173.9,-184.4,9.7],[-175.5,-174.1,12.4],[-175,-169.5,6.4],[-173.4,-162.6,6.7],[-174.9,-157.3,10.9],[-176,-150,12.6],[-173.8,-145.7,7.1],[-172.7,-138.9,6.6],[-172.7,-120.3,7.6],[-173.9,-113.7,6.6],[-174.3,-106.7,8.4],[-174.1,-103,8.1],[-175.2,-97.9,8.4],[-175.3,-91.4,11.2],[-175.4,-85.5,12.6],[-174.7,-78.4,8.1],[-172.3,-70.2,9.4],[-174.8,-67.6,12.6],[-175,-60.7,11],[-175.7,-54.3,10],[-174.2,-40.4,9],[-175,-30.5,7.6],[-172.6,-25.7,12.1],[-172.9,-16.5,9.2],[-175,-10.6,11],[-172.3,-5.3,10.4],[-174.8,-.5,8.2],[-174.8,5,11.7],[-173.5,11.1,12.7],[-172.2,17,10.8],[-173.5,22.8,9.4],[-172.1,31.1,11.5],[-173.1,34.9,6.8],[-174.6,42.7,9.1],[-175,47.1,7],[-175.9,61.6,7.7],[-172.2,66,6.8],[-175,71.2,7.2],[-174.4,78.6,7.6],[-172.1,83.6,8.7],[-172.7,91,8.7],[-175.4,94.3,6.4],[-174.1,102.4,11],[-173,106.9,10.8],[-175.2,113.5,8.2],[-172.6,118.3,6.7],[-173.8,132.6,9.7],[-175.4,139.8,12.9],[-175.7,142.9,10],[-173.9,148.8,8.8],[-174.2,154.2,9.3],[-175,175.1,6.5],[-175.2,179.7,9.3],[-175.9,187.2,12.9],[-172.2,191.5,12.5],[-175.5,196,11.9],[-173.5,204.8,7.7],[-174,211,10.7],[-172.8,217.9,7.6],[-172,223.6,8.7],[-174.5,227,10.8],[-172.2,234.3,9.4],[-174.9,239.5,7.1],[-174.9,244.9,8.3],[-174.3,253.5,6.4],[-173.1,263,11.3],[-173.2,268.4,10.8],[-175.5,275.4,7.7],[-173,283.1,6],[-174.4,289.7,8.7],[-173.5,292.4,9.2],[-173.8,310.4,8.4],[-173.6,316.5,8.6],[-175.3,361.8,12.2],[-174.1,366.9,6.6],[-173.8,382.7,11.7],[-175.1,389.2,10.1],[-172.8,395.1,12.5],[-174.1,402.7,11.9],[-172.7,415.1,9.7],[-166.1,-367.1,7.5],[-167.2,-353.2,7.6],[-167.9,-348.1,9.7],[-169.5,-335.1,8],[-169.2,-331.8,10],[-169.5,-323.6,10.6],[-168.6,-300.5,8.5],[-169,-293.8,7.2],[-168.7,-290,7.5],[-169.1,-283.5,12.1],[-166.1,-277.6,7],[-169.7,-271.4,7.2],[-169.1,-265.6,6.7],[-169.2,-257.5,12],[-169.4,-251.9,7],[-166.1,-247,11.8],[-168.1,-241,9.6],[-169.2,-233.3,10.1],[-166.5,-226.8,7.1],[-168.2,-221.8,12.3],[-169.3,-217.1,6.2],[-168.8,-199.4,12.9],[-169,-193.1,7.6],[-167.3,-185.6,10.8],[-167.3,-181,11.7],[-168,-173,8.9],[-167.6,-169.2,11.1],[-169.4,-160.2,9.9],[-168.7,-155.2,10.1],[-169.9,-150.8,6.4],[-166.4,-144.2,6.1],[-169.1,-138.6,8.6],[-168.5,-130.1,11.7],[-167.1,-124.5,10.6],[-166.9,-119.8,12.5],[-167.3,-115.4,10.8],[-168.2,-106.6,7.5],[-166.5,-101.2,10.6],[-166.7,-94.5,7.2],[-167.4,-89.8,12.6],[-167.8,-84.6,10.1],[-166.6,-72.8,13],[-168.5,-65.8,9.1],[-166.7,-53.1,9.4],[-170,-49.8,11.7],[-168.6,-41.6,10.1],[-169.2,-36.9,8.2],[-168.7,-30.4,9.3],[-168.9,-17.7,8],[-166.7,-7.4,10.1],[-168.7,1.8,6],[-168.4,7.1,10.2],[-168.8,10.2,12.1],[-169.4,17.5,8.5],[-166.9,24.3,10.4],[-167.1,29.3,10.2],[-166.7,35.8,12.7],[-169.9,46.9,7.6],[-166.5,53.2,12.5],[-168.6,60.5,7],[-168.1,66.1,11.6],[-168.3,70.7,9.9],[-167.2,79,9.6],[-168.1,90,8.5],[-169.8,94.1,6.6],[-166.1,107,8.5],[-169.7,118.9,8.6],[-166.4,127.3,12.7],[-166.8,130.4,9.5],[-169.1,149.2,7.8],[-168.9,155.6,11.5],[-169.2,160.4,7.6],[-166.8,168.2,7.3],[-167.9,172.4,8.4],[-167.3,181.1,9.9],[-166.1,184.1,7.5],[-167.7,194,11.1],[-169.9,199.8,6.5],[-168.6,205.9,6.5],[-166.5,211.5,12.2],[-167.9,215.3,7.7],[-168.2,223.2,9.1],[-166.6,228.3,12.2],[-166.6,235.7,12.8],[-166.1,238.1,9.9],[-167.9,248,10.7],[-168.5,256.1,11.7],[-168.9,262.2,10.7],[-166.6,269.8,10.2],[-169.5,274.7,9],[-167.2,283.3,12],[-169.9,286.3,8.2],[-167,307.4,9.2],[-168.4,313.3,11.5],[-168.7,359.8,10.9],[-167.8,388.2,9.6],[-166.5,401,6],[-169.9,409.1,9.7],[-166.8,415.7,9.6],[-160.9,-371.1,6.6],[-161.3,-367.1,6.5],[-160.3,-358.3,12],[-163.9,-352,9.8],[-163.3,-349.5,9.5],[-161.6,-341.1,12.6],[-163.6,-335.8,8],[-162.8,-329.1,11.5],[-160.5,-323.1,12.3],[-162.5,-299.3,7.1],[-160.2,-289.1,7.5],[-160.6,-280.8,12.7],[-162.6,-277.3,7.7],[-163.6,-270.1,12.2],[-160.9,-265.2,6.8],[-162,-253,8.3],[-163.7,-244.3,8.3],[-160.5,-233.1,9.4],[-163.5,-221.3,12.7],[-163.6,-215.8,12.7],[-162.9,-205.5,13],[-161,-198,6.3],[-161.3,-191.8,12.8],[-160.5,-186.6,12.8],[-162,-175.6,6.6],[-163.7,-167.5,7],[-163.7,-162.1,8.6],[-162.9,-156.6,10.9],[-163.1,-151.6,8.8],[-160.5,-143.7,12.9],[-162.6,-130.1,11.5],[-160.4,-118.2,11.9],[-162.8,-109.4,9.6],[-163.1,-101.6,11.1],[-161.6,-96.8,11.5],[-161,-91.4,8.1],[-161.3,-82.9,10.7],[-160.4,-76.6,11.2],[-161.1,-73,9.5],[-161.3,-67.5,6.8],[-163.9,-59.6,8.3],[-161,-54.3,12.7],[-162,-48.8,12.3],[-163.8,-40.9,11.6],[-161.4,-35.7,11.5],[-163.1,-29.8,6.2],[-160.1,-22.6,11],[-160.3,-17.3,10.8],[-163.3,-6.7,10.7],[-163.8,17.6,12.3],[-160.3,29.3,9.7],[-163.1,34.1,7.3],[-163,43.9,7.7],[-160.4,47.4,10.2],[-162.7,52,12.8],[-163.5,61.3,12.1],[-161.7,77.4,6.7],[-162.7,84,11.2],[-160.3,88.3,7.3],[-163.9,94.5,7.8],[-160,101.1,7.9],[-162.5,114.1,12.9],[-162.9,118.2,7.2],[-164,132.5,11.4],[-163.7,138.2,11.4],[-160.6,150.2,8],[-161.4,168.7,12.3],[-161.9,178.2,12.2],[-160.3,186.1,9.2],[-162.4,198.9,8.7],[-160.7,204.4,11.5],[-162.3,211.8,12],[-162.5,214.4,12],[-163.8,221.9,8.3],[-163.4,233.8,8.8],[-162.7,238.8,11.7],[-160.5,244.2,6],[-163,253.4,7.9],[-162,259.8,11.2],[-162,265.9,9.3],[-161.3,270.7,7.3],[-160,276.7,10.4],[-163.5,283.9,10.9],[-161.4,288.7,6.2],[-161.5,305.3,7.4],[-162.3,313.4,12],[-161.5,359.2,7.8],[-161.9,377.6,7.6],[-161.5,388.8,12],[-160.1,396.6,7.4],[-160.5,402.9,9.1],[-160.8,415.2,7.9],[-156.5,-370.5,9.3],[-155,-367.8,12.6],[-154.6,-359.4,6.3],[-157.7,-343,8.1],[-157.1,-336.6,10.5],[-154.4,-317.6,6.6],[-157,-311.7,9.3],[-154.9,-294.1,8.8],[-157.6,-289.4,7.4],[-155.7,-270.3,11.5],[-154.3,-264.8,6.5],[-157.8,-258.6,11.6],[-156.5,-251.7,11.9],[-154.4,-234,10.5],[-155.4,-229.5,11.4],[-156.8,-220.7,11.6],[-155.5,-217.3,8.2],[-154.3,-211.9,10.5],[-156.2,-205.9,9.7],[-155.3,-198.4,11.4],[-154.5,-192.9,12.4],[-154.8,-187.4,10.9],[-156.3,-181.9,9.3],[-155.4,-175.6,12.5],[-155.8,-161.3,8.9],[-154.8,-154.4,10.3],[-155.6,-148.8,12.7],[-156.9,-142.6,8.5],[-155.7,-136.3,12.6],[-154.2,-130.7,8.4],[-157.2,-125.7,7],[-157.2,-118.9,8.7],[-155.7,-100.9,9.7],[-157,-95.8,12.4],[-155.3,-82.6,9.8],[-156.1,-70.5,6.5],[-157.8,-67.9,8.2],[-155.1,-59.6,10.4],[-154.2,-54.1,8.3],[-156.1,-49.3,11.1],[-154.9,-40.8,6.5],[-156,-35,6.7],[-157,-24.6,7.6],[-157.2,-19,8.2],[-154.9,-10.3,12.4],[-154.1,-1.2,9],[-155.8,6.9,11.4],[-156.4,12.6,9.4],[-155.5,18.5,6.6],[-156.1,22.3,12.4],[-155.1,31.6,12.8],[-156.1,34,8.8],[-155.6,41.6,9],[-157.7,52.3,8.2],[-156.9,61.2,11.4],[-157.7,64.9,11.9],[-157,73,10.2],[-154.3,78.2,9.3],[-157,85.5,10.4],[-156.3,95.1,12.6],[-155.7,101.1,12],[-157.7,116,12.2],[-157.6,121.1,10.7],[-155.9,124.1,8.2],[-157.2,131.4,7.8],[-155.8,136,11.9],[-154.4,143.7,9.8],[-155,155,10.9],[-157.8,161.3,8.7],[-157.2,166.8,8.1],[-156.8,172.4,9.7],[-155.3,181.4,10.2],[-156.2,185.7,8.2],[-154.9,193.4,10.1],[-154.7,199.6,11.2],[-156.2,205.8,7.2],[-154.9,211.9,10.6],[-155.9,217.6,8],[-154,221.1,11.8],[-155.1,228.9,7.9],[-157.2,234.8,9.7],[-156.7,239.5,7.5],[-156.9,247,8.9],[-156,252.3,6.8],[-157.1,263.3,12.4],[-154.3,271.1,7.9],[-154.7,276.7,11.2],[-157.4,280.6,10.7],[-156.5,311.8,10.3],[-156.3,360.6,7.7],[-157.8,377.1,12.4],[-156.8,385.5,7.1],[-154.1,389.8,11],[-155.5,396.7,9.9],[-157.3,401.1,7.8],[-154.9,407.1,7.9],[-154.8,414.8,11.5],[-150.5,-352.9,12.3],[-150.9,-348.5,12.4],[-151.3,-343,12.3],[-151.2,-337.7,8.4],[-148.6,-330.1,8],[-150.2,-324,11.9],[-150,-313.6,10.1],[-151,-305.6,7.9],[-151.4,-286.6,9.3],[-151.7,-283,8.7],[-150.4,-270.8,11.2],[-150.9,-262.1,11.5],[-148.5,-259.8,7.2],[-150,-252.3,12.4],[-151.4,-245.6,7.8],[-150.4,-221.3,7.9],[-151,-215.6,11.8],[-148.7,-210.8,6.7],[-151,-204,7.6],[-150.4,-192.5,8],[-151,-179.6,9],[-151,-175.6,10.4],[-151.5,-166.7,12],[-149.6,-162.6,10.6],[-150.1,-156.5,9.4],[-149,-148.1,6.9],[-150.1,-145.6,10.9],[-148.4,-136.1,8.6],[-149.2,-132.2,10.2],[-151.8,-124.9,8.9],[-150.5,-120.1,9.1],[-151.5,-101.1,9.7],[-149.8,-95.3,7.8],[-148.8,-89.8,12.2],[-150.3,-82.5,7.1],[-148.4,-71.4,6.7],[-151.5,-64.1,11.3],[-148.3,-60.8,8.5],[-148.2,-55.3,10.5],[-149.8,-46,11.8],[-150.8,-40.8,11.5],[-150.4,-37,11.3],[-149.9,-30.6,10.6],[-148.7,-23.8,7.3],[-148.5,-18,11.6],[-148.3,-12.7,10.3],[-149.7,-6.6,6.9],[-151.5,1.3,7.8],[-151.3,7.3,10.7],[-151.6,22.4,11.3],[-149.9,29.5,6.5],[-150.8,37.5,8.3],[-149.2,46.2,11.3],[-149.3,54.8,7.7],[-151.3,58.3,7.2],[-151,65.8,9],[-151.1,73.4,7],[-148.8,76.6,10],[-148.1,91.4,11.8],[-151.1,95.9,8.6],[-149.2,101.4,7.5],[-148.3,112.4,11.7],[-149.8,118.8,10.4],[-151,126.9,9.7],[-150.5,134,11.8],[-151.9,139.3,9.1],[-150.8,145.2,8],[-150.5,149.5,8.9],[-151.6,167.9,9.7],[-150.6,172.6,9.2],[-151.1,181.5,9.9],[-151,184.3,8.2],[-148.8,191.3,12.5],[-151.7,198.3,7.2],[-148.2,205.7,7],[-150,208.1,10.3],[-151.2,217.7,8.9],[-149.6,222.6,6.6],[-148.8,227,10.8],[-151.8,233.3,10.4],[-150.9,241.9,10.5],[-149.8,244.2,11.9],[-149.4,252.4,6],[-151.4,262.5,9.1],[-148.2,269.4,6],[-150.1,275.2,12.1],[-151.4,280.4,12.2],[-150.8,335.6,12.1],[-149.6,341.5,9.8],[-149.1,349.2,8],[-149.6,353.1,7.3],[-150.9,360.6,11.8],[-150.2,378.6,12.9],[-149.4,384.1,10.2],[-148.6,390,10.1],[-148.9,397,8.9],[-149.7,400.1,7.6],[-150.8,408.1,12.6],[-150.7,415.1,7.3],[-144.4,-365.3,9.7],[-145.3,-360.4,7.9],[-142.5,-355,9.8],[-142.9,-346.4,8.1],[-145.9,-328.2,6.4],[-144.5,-323.2,7.9],[-142.7,-318.7,8],[-145.8,-310.3,9.1],[-142.3,-306.7,11.3],[-142.7,-288.4,10.6],[-142.7,-282.1,7.3],[-145.1,-269.9,9.5],[-142.2,-262.5,8.4],[-143.5,-257.5,10.1],[-142.4,-253.3,12.6],[-142.1,-246.2,11.7],[-144.7,-241.1,10.4],[-144.9,-235.1,6.3],[-142.6,-228.9,8.9],[-144.5,-221.3,6.9],[-144.6,-216.1,12.8],[-142.4,-211.5,9.9],[-145.5,-202.5,11.5],[-143.1,-197.9,9.3],[-142.8,-193,6.5],[-144.8,-187.9,8.3],[-144.7,-180.3,7.8],[-143.5,-175.5,9.4],[-142.9,-169.4,9.9],[-144.8,-160.6,9],[-144.6,-154,8.6],[-145.6,-148,6.1],[-142.7,-143,6.8],[-144.2,-137.1,12.9],[-145.6,-133.8,12.2],[-145.3,-127.4,6.1],[-145.1,-119.8,6.8],[-145.6,-88.2,8.1],[-145.1,-83.4,12.1],[-145.8,-76.6,12.7],[-143.4,-71.1,10.3],[-145.6,-67.2,7.9],[-142.6,-61.7,9.3],[-144.7,-53,9.6],[-143.1,-48.2,10.7],[-145.6,-40.9,9.6],[-145.3,-37.6,10.7],[-143.6,-30.3,12.3],[-145.9,-19.4,9.9],[-143.6,-12.4,7.1],[-142.9,-6,11.4],[-142.2,-.1,6.7],[-144.9,17.8,8.3],[-142.9,22.2,6.2],[-142.4,29.9,10.1],[-145.5,36.3,7.7],[-144.1,40.4,10.5],[-145.9,46.8,6.4],[-145.1,53.8,7.4],[-143,66.3,12.9],[-144.5,71.6,9.5],[-144.1,78.7,6.7],[-143.6,97.7,10.7],[-144.6,102.8,10.4],[-145.6,106.4,7.3],[-143.9,113.7,10.7],[-145.6,127.6,6.2],[-142.2,139.3,9.6],[-145.1,143.5,11.6],[-143.4,148,8],[-145.6,155.1,10.6],[-143.7,161.6,6.4],[-143.4,166.3,10.5],[-143.7,174.4,9.4],[-143.1,179.9,9.2],[-145.3,187.5,9],[-142.5,192,13],[-144.9,198.9,7.5],[-145.9,204,11.7],[-145.2,210,10.8],[-142.5,214.9,9.8],[-143.6,222.8,8],[-144,228.6,12.7],[-145.2,236,12.6],[-143.5,240.5,7],[-143.7,245.6,7.3],[-145.2,252.9,7.6],[-142.1,265,7.1],[-144.6,268.8,11.1],[-143,274.8,10.7],[-143.4,282.1,8.9],[-143.1,299.1,8.3],[-144.2,305.3,6.8],[-145.1,341.4,7.8],[-143.3,348.7,6.2],[-143.9,370.5,11.5],[-143.6,378.6,7],[-143.2,383.4,8.8],[-142.5,389.2,8.2],[-143.5,395.6,9],[-144.7,402.6,8.3],[-142.9,406.3,9.9],[-144.8,414.1,8.5],[-139.5,-364.3,12.9],[-138.5,-359.9,6.9],[-136.7,-352.6,12.8],[-138.8,-342.5,10.2],[-139.4,-334.6,8.5],[-138.8,-328,7.9],[-139.8,-325,8.4],[-136.1,-310.3,10.5],[-138.6,-306,7.8],[-137,-301.4,11.5],[-137.6,-289.9,10.8],[-137.6,-282.7,9.7],[-139.3,-274,6.9],[-136.3,-270.7,10.2],[-136.8,-262.1,9.4],[-139.4,-256.2,11.7],[-139.6,-250.9,6.7],[-139.6,-244.9,11.9],[-137.8,-234.8,10.8],[-136.3,-220.3,12],[-138.5,-196.8,9],[-139.3,-191.7,9.6],[-139.8,-184.6,11.6],[-137.1,-180.5,11.8],[-138.7,-175,8.3],[-137.8,-169.1,6.7],[-136.6,-162.8,12.3],[-136.4,-154.2,6.1],[-139.7,-150.6,10.6],[-139.7,-144,11.4],[-137.1,-131.6,7.5],[-138.9,-126.3,8],[-137.9,-120.2,7.8],[-138.6,-108.8,12.1],[-139.7,-95.1,11.2],[-138.9,-90.7,12.1],[-136.7,-84,7.4],[-137.9,-79.8,9.7],[-137.4,-70.3,7.1],[-138.8,-66.5,12],[-139.1,-61.4,9.4],[-139,-52.9,7.4],[-139.1,-47.7,10.4],[-138.1,-41.2,11.4],[-137.8,-37.3,7.5],[-136.5,-30.8,9.8],[-136.6,-23.9,12.8],[-139.3,-17.5,10.9],[-137.3,-12.2,9.3],[-138.7,-4.3,11.2],[-138.9,-.3,9.3],[-139.6,13.2,12.3],[-137.9,18.4,10.4],[-139.2,22.4,9.8],[-136.4,31.9,7.6],[-136.4,37.8,12.8],[-138.5,43.2,12.3],[-137.8,46.5,7.5],[-138.2,55.9,6.6],[-137.9,60.8,13],[-138.1,65.8,7.6],[-136.3,72.9,10.7],[-136.4,79.3,7.5],[-136.9,85.5,11.5],[-138.3,106.1,12.8],[-136.3,112.1,6.9],[-136.7,118.9,6.1],[-136.7,130.9,9.1],[-136.6,137.4,11.2],[-137,145.8,11.3],[-136.7,149.9,7.6],[-138.9,161.7,8.3],[-138.3,169.7,7.7],[-139.9,179.8,12.4],[-139.2,192,9.8],[-138.8,214.7,8.1],[-138.8,222.5,7],[-136.8,228.9,11.1],[-137.6,233.9,10],[-136.5,238.7,10],[-138.6,244.2,12.1],[-137.7,250,9.3],[-136.9,257.7,7.4],[-136.9,263.1,8.7],[-136.9,268.6,8.8],[-139.1,277.8,11.5],[-138.5,280.3,9.1],[-136.8,301.3,11.6],[-139.2,305.1,10.4],[-139.2,311.9,7],[-138.2,323.3,7.3],[-139.4,373.2,12.1],[-138.2,378.6,10],[-136.9,383.1,11.1],[-137.8,391.1,6.8],[-139.9,395.1,6.6],[-136.5,401.1,11.2],[-134,-367.1,9.2],[-131,-358.5,9.6],[-133.6,-355.7,12],[-132.2,-347.7,12.9],[-131.5,-341.7,9.3],[-133.9,-337.7,10.7],[-130.4,-322.2,8.1],[-133.8,-317.3,7],[-132.6,-310.1,11.9],[-133.1,-307.7,10.4],[-133.7,-300.9,10.1],[-130.7,-286.9,11.6],[-132.8,-277.5,9.7],[-131.9,-269.8,7.1],[-133.1,-265.3,8.8],[-131,-253.4,10.9],[-132.1,-244.4,6.1],[-131.5,-239.8,9.2],[-133.6,-235.8,10.7],[-132.5,-226.8,11.6],[-130.1,-221.3,6.2],[-132.6,-216.2,6],[-130.6,-208.7,12.9],[-132.2,-202.3,11.9],[-131.7,-197.3,6.4],[-131.7,-191.3,12],[-133,-184.8,6.6],[-132.2,-179.5,12.2],[-133.9,-172.9,9],[-132.8,-167.5,6.9],[-133.1,-157.2,8.6],[-133.5,-148.8,12.1],[-133.5,-137.2,9.8],[-132.8,-131.1,8.2],[-132.3,-127.2,9.4],[-133,-118.2,10.9],[-130.2,-114.9,8.1],[-131.4,-108.1,7.2],[-131.8,-100,10.8],[-130.4,-94.4,9.5],[-132.1,-90,10.5],[-132.5,-73.2,6.2],[-132.8,-64.9,10.9],[-133.4,-60,12.7],[-132.3,-55.7,6.5],[-130.5,-48.4,11.7],[-130,-35.3,11.6],[-130.3,-30,12.2],[-131.9,-25.5,8.3],[-132.1,-18.7,6],[-131.5,-7.1,11.3],[-133.5,1.1,8.1],[-131.7,6,11],[-131.5,13.8,11.6],[-132.5,19.9,6.4],[-131.6,24.8,6.1],[-130.5,31,12.3],[-130.3,37.2,11.9],[-133.2,42.5,12.4],[-134,46.9,9.6],[-130.6,55.5,6.6],[-131.7,61.9,6.1],[-133.5,66.1,12.2],[-131.4,71,6.8],[-132.2,76.9,9.4],[-131.2,85.2,8.6],[-130.7,88.4,10.2],[-133,94.6,9.6],[-133.4,103.4,12],[-133.6,106.4,9.3],[-131.6,112.4,8],[-130.3,130.3,8.1],[-132.9,137.6,9.5],[-133.2,142.3,6.4],[-131.3,150,10.3],[-131.3,155,9.3],[-130.7,162.7,9.1],[-130,169.2,11.4],[-130.1,175.3,6.1],[-132.8,185.2,11.6],[-133.9,192.9,12.4],[-133.4,198.7,12.5],[-131.1,203.4,12.1],[-132.6,208,11.1],[-130.6,216.7,9.3],[-133.7,223.8,9.6],[-132.7,226.9,9.6],[-130.1,232.3,11.5],[-130.5,247,9.8],[-131.4,252.6,8.2],[-132.9,257.6,6.1],[-130.1,266,12.3],[-132.4,268.2,7],[-130.6,276.6,10.4],[-130,280.3,7.1],[-131.1,299.3,7.4],[-130.5,307.1,10.2],[-131.5,312.4,8.1],[-132,384.3,11.2],[-133.4,388.3,9.3],[-131.1,397.3,6.2],[-131.6,400.6,10.5],[-127.8,-370,12.9],[-124.2,-367.4,8.2],[-125.1,-361.8,7.7],[-124.9,-355.8,9.1],[-126.6,-349.4,10],[-127.8,-343.6,7.3],[-127.6,-335.7,9.3],[-127,-330.5,9.3],[-127.1,-317,8.3],[-127.4,-311.6,8.6],[-126.6,-304.7,7.3],[-127.6,-301.1,9.7],[-127.1,-290,6.7],[-126.2,-282.3,10.1],[-126.4,-275.8,6.1],[-126.3,-270.8,12.5],[-124.5,-263.9,9.3],[-124.9,-257,12.4],[-128,-253.4,12],[-125.8,-246.5,11.4],[-127.2,-233.6,8.8],[-127.6,-226.9,12.5],[-127.9,-221.7,7.7],[-125.3,-210.5,10],[-126.3,-203.5,12.8],[-127.3,-198.5,11.7],[-127.7,-184.6,8.3],[-124.1,-181.8,11.3],[-126.3,-173,8.4],[-126.4,-168.9,11.4],[-125.4,-154.5,12],[-127,-150.1,7.7],[-124,-145.7,12.4],[-124.8,-136,8.3],[-124.1,-131,6.4],[-126.8,-124.2,6.8],[-125.9,-120.9,6.7],[-126.4,-113.5,12.1],[-126.4,-108.3,12.8],[-127.3,-103.4,6.7],[-124.9,-94,12.2],[-126.7,-91.2,6.2],[-124.6,-82.2,6.5],[-124.5,-76.1,9.4],[-125.6,-66.3,10.8],[-125,-60.2,8.6],[-124.1,-55.9,8.9],[-125.8,-41.9,7.8],[-124.3,-34.9,6.5],[-126.4,-30.8,8.2],[-125.3,-23.1,12.9],[-125,-16.6,10.5],[-126.1,-11.1,8],[-126.7,-7.7,7.2],[-125.2,1.7,6.2],[-126.8,10.7,6.5],[-126.7,16.6,11.2],[-127.6,25.1,6.5],[-124.7,29.6,12.6],[-124.2,36.1,6],[-126.2,42.7,9.1],[-124.9,48.6,12.9],[-126.5,54.9,6.1],[-127.2,58.3,9.7],[-126.2,64.8,8.3],[-127.2,73.3,11.9],[-126.1,78.6,6.2],[-126.4,88.6,7.6],[-124.9,102.4,10.5],[-127.8,107.8,10.9],[-124.4,118.1,12.8],[-124.9,126.1,11.5],[-124.2,131.4,6.9],[-126.9,137.9,6.3],[-126.6,142.7,8.2],[-124.7,148.8,10.8],[-125.3,154.7,11],[-124.8,163.5,7.7],[-126.9,166.6,12.3],[-124.7,173.8,10.8],[-127.9,184.5,7.8],[-124.8,190.1,7.5],[-126.5,198.2,7.3],[-124.5,210.2,10.9],[-124.8,217.7,6.9],[-124.7,227.8,7.8],[-125.6,233.7,6],[-125.1,240.3,6.2],[-124.1,252.6,12.1],[-126.1,256.8,9.4],[-125,270.6,11.2],[-126.1,276.4,7.5],[-124.5,280,7.3],[-127.3,292.9,10.1],[-127.9,298.7,7.6],[-125.5,306.9,6.6],[-125.4,349.9,10.1],[-124.3,379.1,10.7],[-127.4,384.4,7.7],[-124.7,391.6,9.1],[-127.3,395.9,10.8],[-126.2,415.7,12.1],[-119.5,-365.7,11.2],[-121.4,-361.5,8.5],[-118.3,-355,8.9],[-120.4,-347.7,7.6],[-120.6,-335,8.1],[-119.5,-328.3,7.7],[-121.9,-318.3,12.7],[-120.3,-304,6.2],[-119.8,-295.9,6.5],[-119.5,-281.4,8.7],[-118.6,-277,11],[-120.1,-269.6,6.8],[-118.7,-265.9,12],[-118.4,-258.3,7.7],[-118.8,-247.4,7.3],[-121.4,-238.6,8],[-118.4,-234.8,9.5],[-119.8,-226.6,9.9],[-119.8,-221.2,9.9],[-120.6,-217,12.1],[-118.7,-210.8,8.3],[-121.2,-204.6,10],[-120.2,-197.9,11.2],[-118.8,-193.9,6.1],[-120.5,-186.6,7.4],[-121.2,-181,7.7],[-120.9,-174.9,12.7],[-118.3,-169.7,6.1],[-118.6,-162.9,11.3],[-120.3,-156.7,11.7],[-119.1,-151.3,8.7],[-119,-143.5,6.6],[-118.5,-137.1,12.4],[-119.7,-133.5,9.4],[-119.4,-126.3,11],[-119,-119.6,11],[-118.1,-113.5,8.2],[-118.3,-107.1,11],[-118.3,-102.8,9.2],[-120.4,-94.2,11.7],[-120.1,-91.6,11.2],[-120.5,-85.8,8.2],[-121.8,-76.2,12.2],[-118.9,-70.7,8.1],[-119.5,-64.6,8],[-119.4,-60.8,8.4],[-118.1,-53.8,6.3],[-119,-49.1,9],[-121.1,-42.5,10.1],[-118.9,-36.5,7.3],[-119.2,-23.1,6.8],[-122,-16.4,8.2],[-119.1,-6.7,9.6],[-118.7,1.8,8.6],[-120.8,12.9,12.5],[-121.8,19.1,10.7],[-121.9,25.9,12.1],[-119.5,31.6,7.6],[-120.3,34.8,7.9],[-118.3,41.3,12.2],[-118.8,53.6,9],[-118.9,58.9,12.3],[-118.6,66.5,9.2],[-118.4,72.7,7.1],[-120.1,78.2,10.8],[-118.6,91.4,7.5],[-119,94.8,11.5],[-120.4,102.8,8.8],[-121.1,106.1,8.7],[-120.3,113.1,8.2],[-119,122,8.5],[-119.7,127.3,11.5],[-119.4,132.6,12.1],[-119.2,138.8,12.3],[-118.6,148.3,9.3],[-118.4,156.7,9.1],[-119.8,162.4,11.6],[-119.5,168.5,9.2],[-121.1,174.6,12.5],[-121.7,185,12.6],[-118.7,191,12.7],[-118,199.3,10.6],[-119.6,202.9,7.9],[-121.3,210.8,10.1],[-122,217.2,8.4],[-121.1,222.9,6.4],[-120.4,233.4,9.7],[-121,239.2,6.4],[-119.9,244.5,12.8],[-119.3,252.6,9.9],[-121.2,256.5,12.1],[-118.3,262.9,8.1],[-121.2,271.9,11.6],[-121.8,296,11.1],[-118.9,300.6,12.8],[-119.9,307.2,6.8],[-119.6,373.9,9.5],[-120.2,379.1,12.5],[-119.8,383.6,6.3],[-121.4,391,7.4],[-118,413.2,13],[-115.4,-371.5,10],[-113,-364.1,9.5],[-115.9,-358.8,11.5],[-113.5,-352.8,12.7],[-115.8,-347.3,6.2],[-112.7,-340.7,12.2],[-113.4,-337.2,6.4],[-113.9,-328.3,7.3],[-114.8,-324.1,10.5],[-114.7,-317.8,7.6],[-115.2,-312.6,9],[-114.8,-305.5,11.9],[-114.2,-301.7,7.5],[-112.4,-292.1,11.7],[-113,-286.1,11.1],[-113.3,-275.2,8.9],[-112.9,-271.4,6.7],[-113.5,-263.7,6.4],[-112.9,-258.5,6.4],[-113.9,-247,12.1],[-114.7,-238.4,8.3],[-115,-232.5,8.6],[-113.7,-227.1,6.9],[-116,-220.1,12.8],[-115,-217.3,6.5],[-113.2,-204.3,7.2],[-114,-197.2,10.1],[-112.2,-193.1,7.6],[-114.8,-185.2,8.8],[-113.6,-180,11.4],[-112.5,-173.4,12.7],[-114.3,-168.3,9.6],[-112.1,-163.6,7.3],[-115.9,-157.6,8.5],[-113.4,-151.8,8.5],[-113.5,-145.2,10.1],[-115.9,-138.6,12.4],[-114.1,-134,7.9],[-114.7,-125.1,7.9],[-114.1,-119.4,10.9],[-112.8,-115.3,9],[-112.4,-109.1,6.8],[-115.7,-100.1,11.5],[-112.3,-96.9,7],[-113.6,-89.6,11.5],[-113.4,-85.3,6.4],[-115.5,-79.5,12.5],[-115,-72.7,12.1],[-115.5,-65.4,10.4],[-113.6,-59.9,10.6],[-113.6,-54.1,10.5],[-114.1,-47.8,9.1],[-115.4,-42.7,8.3],[-114.4,-35.4,7.9],[-112.4,-29.7,9.7],[-112.2,-24,9.9],[-114.5,-20,11.6],[-113.4,-12.3,12.6],[-114.9,-7.9,12.6],[-113.1,-.3,9.2],[-115.4,7.4,9],[-116,13,11.2],[-112.8,19.7,9],[-115.3,24.4,10.3],[-112.5,31.6,9.6],[-114,36.1,6.2],[-114.7,40.9,11.4],[-113.8,48.9,8],[-112.7,60.2,6.2],[-113,71.5,9.2],[-115.6,79.4,11.9],[-112.8,84.6,7.3],[-114.1,91,7.9],[-114.8,96.4,7.6],[-113.7,106.5,10.9],[-115.8,112.2,12.5],[-115.1,119.8,9.4],[-114.7,125.9,6.9],[-115.7,130.1,7],[-113.5,136.4,11.5],[-115.2,142.7,7.1],[-115.7,150.2,12.1],[-112.7,157.9,7],[-113.8,163.4,11.9],[-112.9,168.8,8.9],[-114.8,175.4,6.1],[-115.8,181,6.7],[-114.5,184.2,9.6],[-113.7,198.4,8.9],[-114.5,203.3,10.6],[-115.5,210.4,11.6],[-113.9,216.2,8.5],[-112.1,221.3,7.7],[-113,227.6,12.6],[-114.6,241.3,12.3],[-112.2,252.1,12.8],[-113.7,257.6,6.7],[-113.9,264.3,8.4],[-114,271.9,10.4],[-113.7,275.3,8.1],[-113.2,289.5,7.7],[-114.2,295,11.6],[-115.7,300.6,10.5],[-115.9,305.6,10.9],[-115,384.3,6.6],[-115.5,390.1,10.9],[-115.6,407.2,8.3],[-113.6,415,8.2],[-110,-371.1,9.6],[-107.2,-366.5,10.5],[-106.6,-361.3,8],[-107.8,-352.9,8.7],[-108.8,-346.7,12.1],[-109.3,-336.1,7.2],[-109.6,-328.9,7.3],[-108.3,-322.8,10],[-109.5,-317.8,12],[-107.5,-311.8,11.2],[-110,-307.6,13],[-106.9,-295.3,7.7],[-108.5,-289.2,9.6],[-109.8,-277.2,9.7],[-109.3,-269,6.6],[-107.9,-263.7,9.1],[-106.6,-252.4,6.1],[-109.8,-244.6,9.1],[-106.4,-241.8,9.7],[-106.7,-234.2,12],[-108.6,-227.1,11.2],[-106.6,-221,11.7],[-110,-211.1,12.7],[-109.4,-203.4,6.9],[-108.6,-197.2,8.1],[-109.4,-193,8.9],[-109.2,-186.7,9.9],[-106,-181.4,9.7],[-109.5,-169.8,9.3],[-109.7,-162.1,12.5],[-106.6,-154.5,11],[-109.8,-148.2,12.1],[-109.8,-143.4,11.3],[-106.8,-136.5,11],[-107.7,-132.9,6.3],[-109.9,-121.6,11.3],[-107.6,-114.1,6.7],[-107.7,-101.4,12.2],[-107.1,-89.8,9.4],[-106.4,-85.7,9.3],[-107.5,-78.8,8.2],[-109.4,-72,11],[-108.3,-67.1,8.3],[-106.7,-60.6,9.3],[-108,-55.6,9.4],[-109.8,-42.6,11.6],[-107.9,-36.9,6.9],[-106.6,-28.7,8.6],[-108.9,-25.9,11.6],[-107,-17,11.3],[-106.5,-12.3,8.2],[-106,-5.9,10.9],[-106.2,.1,12.1],[-108.6,7.6,11.8],[-109,11.2,10.4],[-107.3,17.6,12.7],[-107.6,24.5,10.8],[-108.1,29.9,12.1],[-108.4,42.3,8.6],[-109.5,48.9,12.2],[-109.6,54.9,11.2],[-108.4,58.2,10.4],[-107,76.7,12],[-106.6,85.4,10.2],[-107.1,94.4,9.2],[-107.3,102.5,11.5],[-107.6,113.4,11.3],[-109.2,124.2,12.4],[-109.2,132.3,9],[-106.6,139.6,6.9],[-108,145.6,8.9],[-106.7,150.9,6.9],[-108,155.4,6.7],[-109.5,162.6,11.2],[-107.9,166.4,9.6],[-107.3,174.3,12.2],[-108.6,186.3,6.1],[-108.7,191.1,6.3],[-108.9,199,6.8],[-110,210.5,10.4],[-108.1,214.7,6.8],[-106.2,222.5,11.1],[-110,229.9,7.8],[-107.7,235.5,9],[-108.6,250.6,6.3],[-106.2,256.8,8.8],[-106.5,263.3,12.6],[-107,269.5,10.6],[-107.7,275.3,8.6],[-106.4,288.2,8.7],[-108.3,292.3,6.5],[-107.6,302,9],[-109.7,370.7,8.7],[-108.7,382.8,7],[-108.2,390.3,8.3],[-106.8,409.2,8.3],[-106.7,415.9,12.9],[-101.2,-325.5,8.8],[-100.9,-307.2,6.1],[-100.5,-298.4,12.7],[-101.4,-294.7,6.2],[-102.5,-286.6,6],[-100.8,-274.9,11],[-103.8,-271.4,12.9],[-102.3,-265.1,6.6],[-103.4,-256.7,7.9],[-100.9,-253.5,8.9],[-100.6,-246.5,8.6],[-100.5,-240.4,6.2],[-103.3,-235.8,7.8],[-101.6,-226.8,7],[-102,-223.9,9.3],[-101.9,-214.7,7.8],[-100.3,-203.8,9.6],[-100.3,-198,7.9],[-102.8,-192.5,7.5],[-100.5,-173.5,12],[-103.9,-168.4,6.6],[-101.1,-161.9,7.4],[-100.7,-157.4,13],[-100.6,-152,11.8],[-100.2,-144.4,7.5],[-101.8,-136.4,11],[-100.6,-132.5,7.9],[-101.4,-126.8,12.6],[-101.5,-120.5,12.2],[-102.3,-113,6.2],[-102.9,-106.6,8],[-103.3,-100.2,7.6],[-103.5,-97.6,7.4],[-101.5,-79.4,7.4],[-101.7,-73.8,7.5],[-103.5,-64.5,6.2],[-103,-53.5,9.1],[-103,-47.8,10.2],[-102.2,-42.3,10.6],[-101.3,-36.4,7.7],[-102.3,-22.3,10.2],[-103.2,-18.8,8],[-101.3,-5.4,12.1],[-101.8,.7,9.1],[-103.5,4.3,8.8],[-100.6,12.4,8.4],[-102.2,19.3,12.8],[-103.3,22.5,7.6],[-102.5,29.9,12.1],[-102.8,36.2,10.4],[-102.9,44,10.4],[-102.2,52.3,7.8],[-101.5,59.7,11.8],[-102.9,64.9,9.2],[-102.6,70.7,6.2],[-100.9,78.1,7.5],[-103.6,88.1,10.9],[-100.8,97.1,11.2],[-100.1,100.7,10.8],[-102.3,109.1,8],[-100.7,114.7,6],[-100.4,120.6,7.4],[-103.2,130,7.8],[-103.2,138.4,11.5],[-101.4,144.2,7],[-101.2,150.5,10.9],[-102.6,169.8,12],[-101.8,174.1,9.5],[-103.4,179,9],[-101.5,187.6,7.5],[-101.1,193.6,8.1],[-102.3,200,10],[-103.3,202.6,11.7],[-100.2,209.2,7.6],[-101.1,216.7,6.9],[-103.1,221.1,10.5],[-103.1,227.6,10.2],[-100.8,239.3,11.5],[-101.4,247.6,12.2],[-102.2,253.6,11.8],[-101.1,259.7,8.4],[-102.8,287.3,12.3],[-102.8,298.9,8.1],[-101.7,366.8,7.9],[-101.7,372.1,7.6],[-102.6,379.4,8.3],[-102,382.4,6.5],[-100.2,403.7,8],[-102.9,407.7,9.4],[-103.6,415.8,11.4],[-95.6,-353.3,11.3],[-96.5,-289.5,7.8],[-97.3,-282.9,6.8],[-95.1,-276.4,10.8],[-94.5,-263.6,7.2],[-96,-258.8,11.4],[-94.1,-253.4,8.5],[-95.8,-244.8,11.1],[-97.7,-241.3,8.5],[-97.4,-233,12],[-95.7,-221.8,13],[-96.5,-205.9,11.2],[-96.6,-190.4,7.7],[-95.5,-184.2,7.4],[-96,-181.8,12],[-96.4,-173.2,12.6],[-95.5,-160.7,9.2],[-94,-148.4,7.9],[-97.8,-142.1,10.6],[-95.2,-133.8,7.5],[-97.1,-124.1,12.5],[-95.9,-95.7,7.6],[-97.1,-73.1,12.8],[-95.9,-67.6,6.1],[-96.7,-60.6,9.5],[-97,-52.6,12.4],[-96.9,-46.5,6.8],[-95.3,-36.7,7],[-95.5,-31.8,9.8],[-96.2,-22.9,7.9],[-96.6,-19.3,10],[-97.4,-10.1,9.9],[-96.8,1.7,7.4],[-94.2,7,9.5],[-95.1,10.6,12.2],[-97.9,16.5,9.8],[-95.7,22.7,10.4],[-95.9,29.8,6.9],[-95.6,35.7,12.9],[-94.9,42.7,7.8],[-96.4,46.8,8.7],[-97.5,52.4,10.7],[-95.5,61.7,9.3],[-97.4,70.3,11.7],[-98,80,12],[-96.3,91.1,8.6],[-95.6,101.5,12.7],[-97.7,108.9,9.6],[-97.6,114.9,8.1],[-94,119.8,9.4],[-97.3,127.2,8.8],[-95,131.8,10.2],[-97,136,7.5],[-97.4,142.4,11.7],[-95.1,151.3,11.1],[-95.4,155.6,12.6],[-97.3,162.3,6.3],[-95.4,167.4,11.3],[-97.2,174.7,12.6],[-97.6,187.8,8.4],[-96.8,196.2,8.2],[-97.3,204.8,12.3],[-96.1,209.1,10.8],[-95.5,217.3,8.7],[-96.2,224,8.7],[-97.2,245.5,6.1],[-95.2,265,7.5],[-96.6,295.7,10.6],[-95.3,299.1,11.9],[-95.2,367.2,11.1],[-96.1,370.6,12.9],[-95.9,377.2,11],[-94,397.6,9.9],[-96.8,406.2,12.7],[-97.3,414.5,11],[-88.5,-370.9,10.6],[-90.5,-365.2,10.7],[-89.5,-361.8,12.7],[-89.7,-352.7,7.4],[-91.4,-340,6.6],[-88.7,-328.1,9.7],[-88.9,-325.9,8.4],[-90.9,-160.1,8.5],[-88.7,.8,6.8],[-89.7,11.4,10.3],[-90.9,18,9.9],[-89.6,22.6,10.6],[-90.6,28.8,7.8],[-90.1,34.9,7.9],[-91.4,52.5,12.6],[-90.3,61.2,12.3],[-88.4,66.5,11],[-89,70.8,7.9],[-91.8,79.2,7],[-91.4,85.5,12.8],[-91.1,89,9.1],[-90.7,95.7,9.2],[-91.8,102.3,11.9],[-88,112.7,7.1],[-89.1,120.2,10.3],[-91.1,133.5,9.8],[-91.6,139.4,7.4],[-89,150.9,8.3],[-91.8,156.9,11.8],[-88.6,162.2,11.4],[-88.9,167.1,7.2],[-88.7,184,7.1],[-90.1,190.7,12.8],[-91,366.9,6.3],[-89.8,373,6.3],[-88.6,379.7,11.6],[-88.1,384.1,9.2],[-91.8,402.4,10.8],[-90.7,406.9,6.8],[-90.2,413.5,10],[-83.6,-371.1,6.3],[-85.1,-367.8,11.2],[-83.1,-361.4,10.4],[-85.1,-354.1,8.7],[-84.2,-337.2,11.1],[-83.4,-328.5,6.3],[-84.8,-324.2,7.7],[-83.6,-319.1,9.9],[-82.1,-307.7,11],[-83.3,-300.3,8.9],[-83.4,-288.8,7.7],[-84.9,-277.5,10.6],[-83.5,-268.8,9.6],[-82,-257.5,11.4],[-82.5,-30.5,6.5],[-82.4,11,6.4],[-86,18.9,6.5],[-84.8,23.1,12.5],[-82.3,28.8,6],[-84,36.9,13],[-84.6,43.5,6.5],[-83.9,46.1,11.7],[-83.8,60,13],[-83.4,73.6,9.6],[-83.4,84.9,12],[-85.7,89.7,9.9],[-82.1,101.6,12.5],[-82,108.3,7.5],[-82,114.3,6.9],[-84,125,6.3],[-83.5,132.6,12.5],[-84.6,139.5,10.3],[-83.7,148.1,6.4],[-83.3,156.7,6],[-82.6,160,7.3],[-82.6,166.4,11.1],[-84.1,175.1,9.3],[-84.2,178.6,12.5],[-85.7,185.2,7.4],[-83.7,192.1,11.7],[-82.5,365,7.8],[-83.8,370.3,12.6],[-85,378.8,12.1],[-82.6,400.3,12.6],[-82.9,415.7,8.7],[-77.9,-364.8,6.6],[-77,-359,7.1],[-76.7,-337.5,9.1],[-78.4,-325.6,6.1],[-77.9,-319.4,10.4],[-77.3,-264.7,11.2],[-76.6,-259.5,6.2],[-77.7,-16.5,7.1],[-78.9,1.2,12.8],[-76.3,25.5,9.7],[-78.6,28,8.9],[-78,34.6,9.1],[-76.4,40.5,6.1],[-77.6,48.9,6.1],[-78.8,53.3,12.4],[-80,61,9.6],[-79.2,64.1,7.5],[-79,79.3,11.1],[-76.9,82.8,11.8],[-76,91.7,11.6],[-78.9,97.9,11.1],[-78.2,109.1,11.7],[-79,113.7,10.4],[-79.8,119.4,7.5],[-77.9,136.9,8.4],[-76.8,142.5,9.6],[-76.1,150,12.1],[-79.1,157.5,9.7],[-77.6,160.2,12.7],[-76,169.3,9.1],[-77.2,173.6,7.1],[-78.7,181.1,9.3],[-77.1,187.6,6.9],[-79.4,257.6,7.6],[-78.7,264.8,8],[-76.3,361.1,11.8],[-78,366.7,11.8],[-78,373.8,10.1],[-79.1,379.8,6.2],[-79.8,402.7,6.3],[-77.4,413,13],[-71.4,-365.5,8.8],[-74,-360.5,6.5],[-73.7,-354.3,10.5],[-72.9,-340.9,12.1],[-72.4,-337.5,11.7],[-73.1,-329.1,12.1],[-73.2,-322.4,6.7],[-71.7,-299.6,10],[-71.1,-210.5,8.8],[-73,-125,5.2],[-72.7,2,9.2],[-72.2,7.8,11.9],[-72.9,13.9,10.4],[-72.4,19.2,12.3],[-73.9,24.4,10.6],[-72,35.2,6.4],[-70.6,40.1,8.6],[-73.5,47.5,7.1],[-72.7,53.3,9.7],[-72.1,70.7,11.2],[-70,76.5,6.2],[-73.9,83.1,9],[-72.2,89.8,10.6],[-72.4,97.9,10.6],[-72.9,102,9.2],[-73,109.1,12.9],[-73.1,115.8,6.5],[-71.9,118.8,12.1],[-70.6,124.4,8.1],[-70.2,131.9,12.7],[-71.6,136.2,12.1],[-71.9,144.4,7.2],[-72.8,151.9,10.6],[-73,157.9,12.2],[-70.7,161,10.1],[-70.8,166.5,10.9],[-70.9,179,9.4],[-73.2,185.8,7.6],[-71.1,193.8,7.3],[-72.8,199.9,8.8],[-72.7,239.9,7.1],[-73.5,244.9,8.4],[-70.7,282.7,5.4],[-73.9,289.4,7.1],[-71.6,361.3,7.3],[-72.8,373.5,7.6],[-71.8,378.6,9.8],[-70.2,391.9,9.3],[-71.6,395,12.6],[-70.4,408.6,8.6],[-64.4,-366,10.9],[-66.9,-353.6,6.7],[-67.9,-342.6,6.1],[-66.4,-337.5,8.6],[-64.6,-330.7,9],[-67.3,-294.1,9.4],[-66.3,-281.4,11.6],[-67.9,-274.5,10.2],[-66.2,-270.7,7],[-66.4,-265.2,7.3],[-64,-253.2,7],[-66.2,7,7.1],[-67.3,13.7,6.4],[-66.4,16.4,10.4],[-65.4,24.4,6.3],[-64.1,35,10.2],[-67.6,48.4,7.7],[-65.9,54.8,8.3],[-66,58.7,9.6],[-66.9,67.8,9],[-65.2,73.5,6.6],[-65.5,79.5,12.3],[-65,82.5,7.3],[-65.7,88.9,8.4],[-67.8,98,7.7],[-65.8,103.4,12.2],[-66.7,107.3,9.7],[-64.8,121.6,6.7],[-65,124.6,7],[-65.5,133.6,11.2],[-64.2,136.6,8.7],[-66.6,144.2,10.7],[-66.4,148.7,10.9],[-64.5,157.6,11.1],[-65,161.7,12.4],[-66.9,167.4,9.9],[-64.8,172.2,7.5],[-66.2,179.7,8.3],[-65.2,186.7,9.2],[-67.5,191,11.8],[-66.7,258.9,5.8],[-64.1,353.2,10.5],[-65.6,365,8.9],[-66.9,373.5,10.6],[-64.4,390.5,8],[-64.4,395.7,8.5],[-64.5,403.4,7.8],[-65.5,406.3,7.7],[-65.6,415.6,11.3],[-61.6,-340.2,10.8],[-59,-337.3,10.2],[-58.5,-330.5,8.3],[-59.9,-322.9,8.7],[-61.1,-277.1,9.4],[-60.6,-270.1,11],[-58.1,-256.2,11.4],[-60.3,-252.5,6.6],[-60.9,-223.4,6.3],[-58.1,6,11.2],[-59.4,11,6.4],[-59.4,19.9,11.5],[-58.7,23.1,7.6],[-59.2,30.2,11.7],[-58.7,37.4,6.6],[-60,46.6,9.2],[-59.2,54.1,9.9],[-61.7,61.4,7.4],[-59.5,72.7,8.9],[-60.2,78.3,8],[-58.1,82.8,10.7],[-62,91.2,6.5],[-61.8,96.5,7.2],[-61.7,103.5,12.3],[-59.3,121.8,6.6],[-59.3,133.6,8.8],[-61.6,138.2,8],[-59.6,145.9,10.8],[-58.7,151.9,9.2],[-59.6,156.1,9.3],[-59.5,163.7,12.4],[-59.4,166.6,6.6],[-61.4,173.1,8.3],[-59.7,180.7,6.4],[-61.4,187.9,9.9],[-58.2,190.3,7],[-59.3,196.9,9.3],[-58.6,240.2,8.1],[-59.8,268.5,8.1],[-61.6,287,5.5],[-61.1,355.8,8.7],[-61.8,364.5,7.6],[-61.5,370.9,11.9],[-59,390.7,7.7],[-59.1,395.5,11.7],[-61.7,403.2,9.7],[-59.6,409,12.6],[-59.4,413.9,12.5],[-56,-371.5,12.5],[-52.3,-367.2,10.2],[-54.6,-361.3,6.6],[-52.1,-346.5,12.6],[-55.7,-335.5,8.1],[-55.6,-324.1,9.7],[-54.5,-311.1,12.7],[-54,-307.1,12],[-54.6,-298.1,9.7],[-52.5,-295.5,8.7],[-53.2,4.5,7.7],[-55,17.2,6.1],[-53.7,24.2,9.1],[-54,29.4,8.1],[-52.4,43.6,8.9],[-52.9,47.2,6.2],[-55.1,52,6.4],[-54.9,60.9,9.5],[-55.6,64.9,6.7],[-53.5,73.1,12.7],[-53.3,76.1,11.5],[-52.7,83.5,11],[-54.1,88.4,7.7],[-53.1,96.4,7],[-53.3,102.4,12.6],[-52.4,109,10.2],[-53.4,115.2,9.1],[-55.2,121,10.7],[-54.2,127.4,6.8],[-55.4,130.9,11.4],[-53.7,138.3,10.3],[-55.5,146,11.6],[-54.5,148.9,6.6],[-55.5,155.1,9.2],[-53.9,160.9,10.2],[-53.3,167.2,11],[-55.2,174.2,8.5],[-52,180.9,12.8],[-55.1,184.3,11.1],[-53.3,191.8,11.6],[-52.3,198,8.1],[-54.7,349.6,6.5],[-53.6,353,6.3],[-54,359.2,7.8],[-53.5,364.6,8.1],[-54.6,371.9,12.9],[-52.4,388.1,8.4],[-53.8,396.9,8.9],[-53.4,401.6,9.3],[-55.9,406.8,6.2],[-46.5,-365.5,9.5],[-47.4,-361.2,6.7],[-46.6,-353.5,9.4],[-48.3,-349.1,8.3],[-46.2,-343.6,7.1],[-46.9,-334.6,12.1],[-48.1,-331.1,9.1],[-48.1,-299.9,12.7],[-46.7,-287.9,6.8],[-46.5,-280.6,9.3],[-48.3,-270,8.6],[-47.4,-262.5,10.2],[-48.1,-258,8.4],[-48.4,13.1,7.8],[-48.2,24.8,12.7],[-48.6,31.1,6.2],[-49.1,36,8.6],[-48.7,46.3,12.3],[-49.6,52.9,10.6],[-48.2,64.3,12.9],[-46.4,77.3,6.1],[-46.6,90.8,8.6],[-47.3,94.9,6.9],[-47.8,106.4,11.2],[-46.4,113.3,10.7],[-47.4,125.4,11.6],[-48,133.1,11],[-48.5,144.9,7.8],[-49.1,149.3,11],[-48.2,155.7,11],[-46.1,163.8,11.1],[-47.3,173,9.9],[-46.3,180,7],[-46.9,187.5,10],[-47.8,192.2,8.6],[-48.7,250.3,7.2],[-49.1,349.6,12.1],[-46.8,353.9,12.2],[-49.1,384.6,10.8],[-50,389.1,10.2],[-46.7,403.3,7],[-47.1,406.7,6.8],[-47.3,413.5,10.5],[-44,-371.2,12.4],[-41.9,-349.3,10.5],[-42.7,-341,9],[-42.8,-334.1,7.5],[-41.8,-331.8,8.1],[-40.5,-312.9,6.9],[-40.3,-307.1,7.4],[-43.4,-263.4,10.7],[-42.6,-257.3,11.6],[-40.8,-133.1,7.6],[-43.4,-6.6,5.8],[-42.4,7.1,7],[-43.8,11.5,9.7],[-43.6,48,8.2],[-40.4,53.7,11.3],[-40.2,66,11.5],[-41.5,70.1,6.2],[-43.4,77.4,6.3],[-43.4,84.2,6.7],[-43.7,89.6,12.8],[-43.2,96.3,8.5],[-42.7,109.3,8.3],[-40.7,112.1,11.3],[-43.1,120.5,10.4],[-43,124.4,7.3],[-43.9,131.1,10.8],[-42.1,136.1,12.1],[-42.5,143.8,7],[-43.5,150.2,8.7],[-40.1,154.8,12.9],[-41.6,161.4,11.9],[-42.6,167.3,6.5],[-43.5,172.3,7.5],[-42.2,187.1,6.7],[-43,196.3,9.6],[-40.1,216.6,6],[-42.4,234.1,6],[-41.4,289.9,5],[-40.2,353,8.4],[-41.8,359.1,12.1],[-43.9,366.1,12.9],[-41.1,371,10.7],[-41.2,383.8,12.1],[-40.3,389.4,12.1],[-42.2,408.9,7.4],[-35.6,-325.6,9.8],[-36.1,-319.2,9.1],[-36.3,-312.3,11.5],[-34.8,-299.8,11.5],[-36.9,-295.1,7.7],[-36.3,-288.4,6.1],[-34.9,-268.1,12.8],[-34.2,-265.1,6.1],[-37.8,-149.5,8.3],[-37.9,-144.3,6.5],[-37.4,5.8,11],[-35.4,10.4,6],[-37.7,49.3,7.4],[-37.6,53.8,7.4],[-35.3,65.5,10.1],[-36.5,73.6,12.4],[-37.7,90.6,11.3],[-36.2,101.8,10.5],[-37.7,114.6,8.5],[-38,132.3,8.7],[-37.2,145.8,7],[-36.4,148.8,11.2],[-36.8,163.1,11.8],[-35.9,166.7,9],[-36.5,179,9.9],[-36.3,187.7,8.7],[-36.7,193.4,11.6],[-35.9,197.2,11.8],[-36.4,232.9,6.4],[-37.7,300.6,7.9],[-37.2,334.3,9.7],[-34.1,340.1,6.2],[-37.4,348.6,10.8],[-35.4,355,9.4],[-37.7,365.3,8.8],[-37.1,391.7,6.9],[-37.1,396.9,6.4],[-35.9,403.1,10.1],[-34.8,407,9.1],[-28.4,-328.5,12.2],[-29.1,-325.1,9.8],[-30.8,-317.5,10.2],[-31.9,-307.2,10],[-31.3,-301.2,7.6],[-30.1,-295.7,8.9],[-28.6,-289.8,8.4],[-29.4,-282.7,11.2],[-29.8,-276.5,10.7],[-29.1,-270.9,11.1],[-30.6,-264.6,6.1],[-31.8,-257.3,8.7],[-29.7,-251.7,12.7],[-31.6,91.9,5.2],[-31.5,311.2,7.6],[-31.6,335.2,8.6],[-30.6,342.4,10.4],[-30.5,349.5,6.9],[-28.5,352.3,9.2],[-31.5,361.8,8.7],[-31.2,367.2,9.7],[-22.1,-364.9,12.2],[-24.1,-361.1,9.8],[-23.8,-342.1,6.6],[-25.2,-328.1,9.1],[-24.8,-323.5,6.2],[-24.4,-313.8,8.6],[-25.5,-305.3,8.7],[-25.5,-299,10.7],[-22.4,-295.2,6.7],[-25.8,-288.1,7.9],[-25.7,-281.7,9.8],[-25.7,-269.2,10.2],[-24.9,-262.8,6.6],[-22.4,-259,6.5],[-22.7,-253.2,9.9],[-24.5,-119.4,5.5],[-24.8,-109.9,8.9],[-24.3,76.2,6.4],[-25,329.2,10.5],[-23.4,337.2,10.8],[-23.6,349.6,9.8],[-25.4,353.6,12],[-23.7,359.6,9.2],[-25.2,378.9,8.6],[-23.9,382.9,10.5],[-23.6,389.7,10.5],[-18,-371.4,9],[-17.8,-365.4,8],[-17.8,-361.3,10.1],[-17.6,-347.3,6.1],[-19,-341.6,6.2],[-19,-277.5,7.1],[-19.2,-271.4,8.8],[-19,-263.3,7.6],[-19.3,-245.9,8.9],[-17.7,-13.2,5.7],[-18.9,72.9,6.2],[-18.9,77.1,6.9],[-19.9,330,12.7],[-17.2,336.1,9.2],[-19.9,340.5,10.1],[-16.4,354.7,6.8],[-18.3,360.2,12.3],[-18,376.3,7.4],[-19.8,383.3,11.2],[-18.4,389.9,11.5],[-18.3,400.7,12.1],[-19.7,406.2,9.1],[-16.2,412.8,12.9],[-10.9,-371.2,9.8],[-10.8,-364.7,7.5],[-10.9,-360.5,6.6],[-11.4,-354.5,6.6],[-12.2,-348,11],[-12.1,-329.8,6.5],[-13.6,-323.2,7.8],[-13.9,-319.8,11.1],[-11.6,-313.8,11],[-10.3,-264.8,9.2],[-13.3,-178.5,8],[-12.4,331.2,10.1],[-13.2,343.1,9.3],[-11.1,349.8,8.3],[-10.1,352.9,11.8],[-11.4,360.1,8.2],[-11.4,376.7,9.9],[-13,412.2,7.4],[-7.7,-365.1,10.9],[-7,-359.8,7],[-7.9,-353.6,8.5],[-5.4,-347.5,11.7],[-7.5,-312.1,7.6],[-7.4,-294.9,8.3],[-6.9,-289.9,9.5],[-4.3,-274.3,8.9],[-5.1,-268.2,8],[-5.6,-262.3,11],[-4.7,-220.4,6.9],[-5.9,-172.7,7.4],[-5.8,-144.9,6.2],[-5.7,.8,9],[-6.3,211.2,8.9],[-5.2,222.8,5.5],[-4.5,230,5.7],[-4.6,323.5,7.5],[-6,330.3,9.1],[-5.3,337.2,11.3],[-5.2,340,11.8],[-5.1,355.5,10.6],[-6.7,360.4,9.2],[-6,376.5,10.8],[-4.8,396.9,10.2],[-5.2,400.7,6.3],[-2,-354.6,8.3],[-.5,-346.4,7],[-.9,-341.3,9.1],[1.4,-317.7,7.8],[-.8,-196.2,6],[-1.6,-181.1,8.5],[-1.6,-155.6,5.9],[-1.1,-11.6,5.8],[.6,10.8,8.8],[.7,324,8.8],[1.9,331.6,7.2],[-1.5,343.5,6.2],[-.4,347.6,10.5],[.1,355.5,11.1],[-1.6,389.3,10.7],[-1.6,396.2,12.2],[-2,413.2,10.2],[6.3,-301.8,8],[6.9,13.8,5.5],[4.6,220.9,5.6],[5.9,322.7,12.5],[5.6,337.8,8.5],[7.3,371.7,10.6],[8,382.3,6.6],[8,395.1,9.4],[4.4,403.2,11.2],[4.3,412.9,6.7],[10.4,-329.8,7.4],[10.6,-145.8,6],[10.6,-120.6,7.9],[13.7,335.3,12],[14,343.3,7.4],[10.8,347.1,11.5],[13.5,366.8,9.7],[11.6,370.2,7],[10.5,384.6,11.6],[13,391.4,8.9],[13.5,395,9.7],[13.5,400.2,9.5],[10.9,406,8.7],[11.5,412.1,7.6],[19.1,-221.7,8.5],[17.6,-215.3,5.6],[18.4,-102.2,5.6],[16.3,-90.1,8.5],[16.3,215.5,8.2],[17.9,334,11.1],[18,360.3,8.7],[16.7,366.4,10.6],[17.8,379.8,11],[18,389.3,6.4],[17.9,396.5,8.5],[19.6,403.1,9.1],[18.5,406.4,11.2],[22.7,-286.4,8.1],[24.5,-106.7,7.9],[25.1,-34.3,7.9],[23.7,10.7,8.3],[24.9,73.4,8.4],[23.6,199.2,7],[26,311,5.6],[22.3,323.7,7.3],[25.9,330.6,12.2],[23.2,336.2,7.9],[24,341.8,11.3],[25.5,355.7,10.1],[22.3,358.8,6.5],[23,378.2,9.2],[23.1,382.7,10.2],[22.1,388.2,7.4],[23.4,397.4,9.4],[25.3,406.8,12.9],[25.9,415.4,6],[29.6,-197.2,6.2],[31.7,-107.3,6.9],[29.1,-5.6,7],[30.1,67.1,8.1],[31.9,306,6.7],[30.9,317.3,6.7],[30.1,322.6,11.9],[32,328.3,9],[29.5,337.2,12.3],[30.9,355.5,8.5],[29.3,383,11.5],[30.1,388.7,9.8],[28.2,395.6,6.2],[29.4,401.4,11.2],[28.4,414.6,8.5],[36.4,-211.6,7.5],[36.1,-164,7.2],[34.3,-154.5,7.6],[36.9,-132.6,6.8],[37.5,67.2,8.8],[34.9,76.9,8.4],[34.5,210.9,8.8],[35.2,324.7,10.2],[37.6,328.4,11.4],[36.7,348.1,9.4],[37.5,355.4,6.5],[35.8,409.5,11.6],[36.9,415.2,10.1],[41.2,-306.4,8.4],[43.3,-252.7,7.7],[43.1,-139.3,5.8],[43.6,12.4,5.6],[43.9,121.3,5.5],[43.1,131.3,7.5],[41.5,155.2,8.6],[43.2,304.2,8.4],[42.3,324.3,11.2],[42.7,341.5,7.6],[43.2,354.2,12.9],[41.4,377,8.8],[42.9,383.5,7.2],[43.6,409.8,10],[47.5,-367.9,7.5],[48.5,-186.1,5.9],[46.6,-166.2,5.7],[47.8,-130.5,5],[49.7,84.7,7],[48.2,156.5,8],[47.9,298.9,6.1],[48.2,342.2,11],[48.1,346.8,6.6],[47.8,366,9.8],[49.1,379.6,11.5],[47.3,396.8,10.5],[49.4,409.1,6],[53.3,-186.2,8.3],[55.5,-102.5,7.9],[54.7,-64.8,5.5],[54.2,40.3,5.1],[54.4,47.4,5.7],[53.8,151.1,5.5],[54.8,343.2,10.8],[55.7,348.2,6.9],[53.2,378.1,9.7],[54,394.7,12.7],[54.3,406.4,6.9],[59.2,-342.4,7.8],[61.7,-300.9,5.3],[59.7,-185.8,7.4],[60.4,-174.6,9],[60.6,-17.4,5.6],[58.4,322.6,8.6],[58.8,407.5,9.6],[65.2,-217.1,6.9],[65.4,-180.3,5.1],[65.2,-174.4,8.5],[67.1,-166.1,7.4],[66.3,-72.6,9],[67.5,-30.9,7.7],[64.4,-10.5,8.4],[66.5,-4.5,7],[65,18.2,6.1],[67.1,389.2,6.8],[72.4,-166,7.6],[71.5,-82.8,8.2],[71,-78.2,6.9],[72.5,-35.3,7],[77.2,-228.4,7.3],[77.5,-199.6,5.6],[79.9,-184.2,5.2],[79.5,-132.2,6.2],[78.4,-46.3,6.4],[79.3,25.4,8.4],[76.5,29.4,8.2],[76.7,37.6,8.2],[78,41.7,7],[79.3,223.3,5.8],[85.7,-319.5,6.3],[84.9,-181.2,5.6],[83.6,-42.9,7.3],[83.9,-22.9,5.4],[84.8,180.3,6.9],[83,211.3,7.8],[82.6,221.1,6.6],[83.7,227.1,6.6],[82.3,265.4,5.1],[88.1,-250,8.2],[91.1,-233.5,7.5],[91.1,-133.6,5.9],[88.1,29.5,5.9],[88.1,65.8,5],[88.9,178.8,5.8],[88.2,347.2,8.6],[95.3,-359.5,5.1],[97,-324.7,5.2],[96.2,-258.9,6.3],[97.6,-126.7,7.2],[97.6,29.3,7.6],[95.4,36.1,9],[94,55.3,5.6],[96.8,109.7,6.8],[95.8,406.2,5.1],[102.5,30.9,7.2],[102.7,49.8,5.3],[101.3,126.1,8.2],[104,136.9,7],[102.3,157.4,5.5],[101.2,167.4,6.6],[101.1,198.2,8.3],[101.9,300,7.5],[103.4,306.1,7.9],[101.4,377.1,8.7],[106.5,-330.2,6.6],[106.3,-107.9,7.3],[108.8,-103,6.6],[108,-84.8,8.9],[106.3,55.2,6.6],[106.8,103.9,5.9],[106.6,110,5.5],[108.6,126.6,6.2],[107.8,173.2,6.9],[107.5,271.5,5.6],[110,306.2,5.5],[114.7,-352.3,5.2],[114.9,-319.8,5.8],[112,103.2,6.4],[112.1,107.2,5.2],[121.7,-329.8,7.7],[119.4,-131.4,6.5],[119.7,-114.3,5.9],[119.4,-109.9,8.3],[118.3,114.3,8.9],[121.6,184.5,8.5],[126,-352.6,5.2],[128,-106.5,7.4],[132.3,-354.4,7.2],[131.1,-101,5.9],[133.5,-76.5,8.9],[133.5,140,7.4],[130.1,142.8,8.6],[131.9,233.5,7.2],[136.1,-60.9,5],[139.2,142.2,5],[136.8,149.4,6],[138.3,167.6,5.9],[136.7,179.2,5.6],[137.4,330,5.9],[136.1,385.7,6.1],[150.6,-347.2,8.4],[148.6,-268.7,7.5],[151.9,-102.4,5.8],[150.3,97.3,8.3],[148.4,187.8,6.7],[148.7,239.2,6.6],[155.8,-347.8,6.5],[155.3,-316.9,8.9],[157.8,-299.3,8.6],[154.7,-269,8],[156.8,-238.6,5.2],[155.1,109,7.8],[157.6,113.4,7.3],[157.3,173.7,8.3],[154.1,359.2,6.6],[161.2,-150.8,8.9],[162,-40,8],[160.5,-16.2,7.9],[163.8,-5.3,6.2],[163.6,-1.9,7.1],[163.3,34.6,5.1],[161.3,179.1,8.7],[161,415.6,6.3],[169.5,-305.6,8],[169.8,-288,6.9],[167,-210.1,8.8],[166.8,-198.2,8.3],[168.2,-73,8.2],[167.5,-52.3,7.3],[168.8,11.3,5.1],[169.9,47.4,6.1],[168.1,61.7,7.4],[169.8,72,8.6],[168.3,132,6.7],[166.9,138,7.2],[167.9,247,6.2],[167.6,305.2,8.4],[168,336.4,7.2],[172.2,-254,6.5],[173,-232.3,5.9],[173.3,1.1,7.8],[175.1,19.2,5.3],[175.9,52.8,6.1],[172.4,115.7,6.5],[173.9,274.5,7.1],[179.1,-167,6.9],[180.5,-100.5,8.3],[181.8,-70.7,5.8],[182,-53.4,8.7],[179.7,-35.4,5.9],[179.2,361.6,7.1],[185.2,-136,8.9],[186.7,-131.7,8.1],[185.1,-97.2,7.9],[186.3,-76,8.4],[184.7,-72.4,7.5],[187.4,-58.9,6.6],[186.3,-52.3,8.4],[184.5,-41.1,8.5],[190.2,378.7,6.5],[193.7,395.4,8.6],[199.7,72.5,6.4],[196.9,103.3,8.7],[198.8,155.9,7],[199.7,300.9,5.8],[205.6,-325.5,6.4],[205.5,78.3,5.4],[202.7,89.8,5.1],[202.6,133,7.3],[203.6,389,8.1],[208.5,-48.2,7.9],[211.7,13,6.2],[210.3,178.9,6.4],[209.5,185.6,7.2],[217.3,-358.4,8.7],[216.8,-331.9,5.4],[214.5,-307,7.6],[215.4,-240.7,6.7],[215.7,-24.4,5.2],[216.7,59,6.6],[216.3,184.2,6.1],[217.8,298.7,7.2],[216.7,390,7.6],[222.9,-365.7,7.4],[222,-316.1,7.6],[223.3,-218,7.3],[223.2,-205.8,6.1],[223.6,143,5.5],[222,156.6,7],[220.5,197.3,8]],fields:[["basketball",[[-59.13,230.22],[-44.04,230.49],[-43.54,202.61],[-58.63,202.34]]],["basketball",[[-77.08,229.66],[-61.98,229.97],[-61.41,202.63],[-76.51,202.31]]],["tennis",[[85.14,-142.42],[107.07,-144.65],[108.43,-131.45],[124.26,-133.07],[120.68,-167.85],[104.44,-166.2],[103.02,-179.97],[97.55,-179.41],[81.52,-177.78]]],["track",[[-32.11,181.54],[-29.3,187.34],[-26,191.67],[-22.66,194.24],[-19.15,196.6],[-15.37,198.74],[-11.59,200.25],[-8.05,201.39],[-4.03,201.76],[4.6,202.61],[11.38,201.82],[18,200.25],[22.87,197.96],[27.44,195.75],[31.54,193.15],[34.29,191.32],[36.55,188.82],[38.51,185.2],[39.38,181.76],[41.54,97.05],[40.45,90.38],[36.66,83.21],[31.43,78.82],[26.27,76.03],[20.19,73.87],[15.34,72.6],[9.96,71.62],[6.22,71.35],[2.89,71.48],[.17,71.57],[-4.7,72.57],[-10.57,74.68],[-15.62,77.23],[-19.97,79.87],[-23.55,82.77],[-26.44,86.01],[-27.79,89.25],[-29.55,94.15],[-29.84,100.35],[-31.75,173.8]]],["soccer",[[-26.03,86.34],[38.57,87.99],[36,188.43],[-28.62,186.79]]]],parking:[[[-231.95,308.36],[-200.33,301.16],[-205.02,280.71],[-211.01,276.86],[-217.42,272.75],[-239,277.66]],[[-3.21,255.95],[-15.17,265.85],[-31.06,279],[-11.8,316.22],[7.66,308.64],[18.53,299.89],[19.9,290.02]],[[66.41,169.44],[101.5,162.42],[85.17,96.96],[66.78,23.23],[61.64,25.32],[67.91,52.67],[51.09,63.9],[51.05,66.45],[51.15,80.25],[51.99,102.55],[52.32,117.93]],[[127.06,52.29],[138.85,51.15],[159.87,48.87],[157.39,-16.84],[152.81,-31.07],[144.23,-54.05],[136.9,-51.49],[100.73,-39.05],[120.16,28.36]],[[120.68,-167.85],[127.06,-168.55],[131.64,-130.39],[136.6,-124.87],[145.75,-123.55],[155.86,-128.49],[157.77,-130.95],[153.58,-163.43],[149.38,-186.02],[158.73,-231.59],[156.06,-235.77],[145.18,-235.96],[124.58,-232.92],[122.67,-239.75],[134.88,-242.04],[134.5,-247.35],[129.16,-247.73],[120.01,-245.08],[103.21,-237.48],[78.42,-224.19],[68.89,-217.17],[70.41,-205.57],[95.21,-202.35],[97.55,-179.41],[103.02,-179.97],[104.44,-166.2]],[[132.79,-339.14],[134.01,-316.72],[142.69,-317.33],[144.16,-289.94],[138.84,-289.4],[140.15,-276.81],[151,-278.02],[146.6,-340.57]],[[91.99,-267.5],[88.42,-273.17],[35.54,-240.1],[39.12,-234.43]],[[-30.74,57.29],[-30.88,65.07],[51.05,66.45],[51.09,63.9],[51.18,58.68]],[[-124.62,351.13],[-120.07,362.88],[-132.96,367.82],[-130.19,374.98],[-44.75,342.21],[-52.07,323.3]],[[-90.35,-55.65],[-82.11,-33.37],[-71.16,-3.79],[-55.75,-10.48],[-33.86,-10],[-33.86,-18.88],[-45.11,-19.25],[-42.18,-81.57],[-60.27,-81.57],[-63.34,-116.62],[-70.3,-116.13],[-66.26,-55.16]]],route:[[180.96,-174.2],[170.57,-171.39],[160.6,-165.73],[160.6,-165.73],[157.37,-187.67],[158.39,-193.7],[163.45,-229.71],[162.5,-244.8],[160.18,-250.14],[154.4,-255.99],[144.5,-257.31],[129.69,-255.12],[122.28,-254.02],[107.22,-249.78],[92.46,-244.62],[80.09,-237.53],[63.86,-226.4],[54.39,-218.15],[47.66,-211.67],[41.27,-201.42],[34.71,-188.65],[30.97,-179.09],[27.07,-163.77],[27.92,-149.84],[26.01,-141.22],[9.7,-105.22],[4.68,3.04],[5,17]]};var Pr=i=>document.querySelector(i),Wt=i=>Pr("#"+i),Ci=D,R2={cube:"M12 2 2 7v10l10 5 10-5V7Z M2 7l10 5 10-5M12 12v10",hill:"m2 19 8-15 5 9 3-5 5 11Z M7 10l3 2 3-2",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",plus:"M4 12h16M12 4v16",minus:"M4 12h16",home:"M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9",tag:"M3 3h9l10 10-9 9L3 12Z M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",flat:"M3 4h18v16H3zM9 4v16M15 4v16",chart:"M3 4v16h18M6 15l5-6 4 3 6-8",arrow:"m9 6 6 6-6 6",close:"M6 6l12 12M6 18 18 6",info:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.5"},$c=i=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+R2[i]+'"/></svg>';document.querySelectorAll("[data-i]").forEach(i=>{i.insertAdjacentHTML("afterbegin",$c(i.dataset.i)),i.title&&i.setAttribute("aria-label",i.title)});var Ms=Wt("map"),Ss=new Xs,ke=new _i(-500,500,400,-400,1,3e3);if(!Ms.getContext("webgl2",{alpha:!0,antialias:!0}))throw Wt("detail").hidden=!1,Wt("detail").innerText="3D \uC9C0\uB3C4\uB97C \uBCF4\uB824\uBA74 WebGL 2\uB97C \uC9C0\uC6D0\uD558\uB294 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC744 \uCF1C \uC8FC\uC138\uC694.",Error("WebGL2 required");var ni=new Va({canvas:Ms,alpha:!0,antialias:!0});ni.setPixelRatio(Math.min(devicePixelRatio,2));ni.shadowMap.enabled=!0;ni.shadowMap.type=W1;ni.shadowMap.autoUpdate=!1;ni.shadowMap.needsUpdate=!0;var Ii=new xr(16774367,2.12);Ii.position.set(430,730,245);Ii.castShadow=!0;Ii.shadow.mapSize.set(2048,2048);Object.assign(Ii.shadow.camera,{left:-540,right:540,top:550,bottom:-550,near:100,far:1700});Ii.shadow.normalBias=.45;Ii.shadow.bias=-22e-5;Ss.add(Ii,new _r(15989503,14997184,1.72));var Yc=941,ti=()=>(Yc=Math.imul(Yc,1664525)+1013904223>>>0)/4294967296,ys=(i,t,e)=>Math.max(t,Math.min(i,e)),Sn=(i,t,e)=>i+(t-i)*e;function Nn(i,t){let e=ys((i+268)/4,0,124.9999),n=ys((t+376)/4,0,199.9999),s=Math.floor(e)+126*Math.floor(n),r=be.h;return Sn(Sn(r[s],r[s+1],e%1),Sn(r[s+126],r[s+127],e%1),n%1)/10}var Ir=new Yn(500,800,125,200).rotateX(-Math.PI/2).translate(-18,0,24),Dr=Ir.attributes.position;for(let i=0;i<Dr.count;i++)Dr.setY(i,be.h[i]/10);Ir.computeVertexNormals();var Ri=(i,t,e=Ss)=>{let n=new we(i,t);return n.receiveShadow=!0,e.add(n),n},Lr=(i,t)=>new pr({color:i,...t});function Kc(i){let t=document.createElement("canvas");t.width=1500,t.height=2400;let e=t.getContext("2d");e.scale(3,3),e.translate(268,376);function n(o,l,c,h=!1){e.beginPath(),o.forEach(([u,d])=>e.lineTo(u,d)),h&&(e.closePath(),e.fillStyle=l,e.fill()),c&&(e.lineWidth=c,e.strokeStyle=l,e.stroke())}let s=(o,l)=>n(o,l,0,!0),r=(o,l,c,h,u)=>{e.beginPath(),e.arc(o,l,c,0,Math.PI*2),u?(e.lineWidth=u,e.strokeStyle=h,e.stroke()):(e.fillStyle=h,e.fill())};if(e.lineJoin="round",e.lineCap="round",i){let o=["#317da0","#59bba9","#d7df90","#f4b569","#bd5342"].map(h=>new kt(h)),l=e.createImageData(t.width,t.height),c=new kt;for(let h=0,u=0;h<t.height;h++)for(let d=0;d<t.width;d++){let p=Nn(d/3-268,h/3-376),g=ys((p-70)/17.5,0,3.999),y=Math.floor(g);c.copy(o[y]).lerp(o[y+1],g-y).convertLinearToSRGB(),l.data[u++]=c.r*255,l.data[u++]=c.g*255,l.data[u++]=c.b*255,l.data[u++]=255}e.putImageData(l,0,0)}else{e.fillStyle="#bbd19e",e.fillRect(-268,-376,500,800),s(be.boundary,"#c3d99e");for(let[o,l,c]of be.trees)r(o,l,c*.64,"#517c4426");for(let[o,l]of be.build)n([...l,l[0]],"#dedac7",10);for(let o of be.parking){s(o,"#a9b1b2"),e.save(),e.clip(),e.translate(...o[0]),e.rotate(-.15);for(let l=-160;l<160;l+=16)for(let c=-100;c<100;c+=3)n([[c,l],[c,l+5],[c+3,l+5]],"#f7f4e6",.24),ti()<.32&&(e.fillStyle=["#e2e8e7","#667780","#faf8f1","#65717b","#9b6460"][Math.floor(5*ti())],e.fillRect(c+.5,l+.4,2,4));e.restore()}}e.globalAlpha=i?.52:1;for(let o of[!0,!1])for(let[l,c]of be.roads)n(l,o?"#edebdc":"#919c9d",c+(o?3:0));for(let[o,l]of be.roads)l>9&&(e.setLineDash([5,4]),n(o,"#f9f4d8",.6),e.setLineDash([]));for(let[o,l]of be.fields){if(o==="track"){s(l,"#c97a61"),n([...l,l[0]],"#f5c7ae",.65);continue}let c=o==="soccer";if(s(l,c?"#68a46a":"#52978d"),c){e.save(),e.translate(-26,86),e.rotate(.026);for(let h=0;h<10;h+=2)e.fillStyle="#7db475",e.fillRect(0,h*10,64,10);e.lineWidth=.68,e.strokeStyle="white",e.strokeRect(2,2,60,96),e.strokeRect(14,2,36,15),e.strokeRect(14,83,36,15),e.strokeRect(24,2,16,5),e.strokeRect(24,93,16,5),r(32,50,8.5,"white",.7),n([[2,50],[62,50]],"white",.7),e.restore()}else n([...l,l[0]],"#fff",.5),l.length==4&&n([0,3].map(h=>[(l[h][0]+l[h==0?1:2][0])/2,(l[h][1]+l[h==0?1:2][1])/2]),"white",.4)}e.globalAlpha=1,i&&(e.setLineDash([5,3]),n([...be.boundary,be.boundary[0]],"#fff",1.4));let a=new Js(t);return a.colorSpace=Pe,a.anisotropy=8,a}var jc=Kc(!1),qa=Ri(Ir,Lr(16777215,{map:jc})),P2,Qc=[],th=[];function Ya(i,t){let e=new Ci().fromBufferAttribute(Dr,i),n=new Ci().fromBufferAttribute(Dr,t),s=e.y,r=n.y;for(let[a,o]of[[2,"#879967"],[4,"#cabc9f"],[10,"#d6cfb9"],[11,"#c0b699"],[999,"#ded9c9"]]){let l=Math.max(57,e.y-a),c=Math.max(57,n.y-a);Qc.push(e.x,s,e.z,n.x,r,n.z,e.x,l,e.z,e.x,l,e.z,n.x,r,n.z,n.x,c,n.z);for(let h=0;h<6;h++)th.push(...new kt(o).toArray());s=l,r=c}}for(let i=0;i<125;i++)Ya(i,i+1),Ya(25200+i,25201+i);for(let i=0;i<25200;i+=126)Ya(i,i+126),Ya(i+125,i+251);var $a=new Se;$a.setAttribute("position",new $t(Qc,3));$a.setAttribute("color",new $t(th,3));$a.computeVertexNormals();Ri($a,Lr(16777215,{vertexColors:!0,side:je}));var I2=Ri(new Yn(2e3,2e3).rotateX(-Math.PI/2),new fr({opacity:.115}));I2.position.y=49;qa.castShadow=!0;var eh=[];for(let i=0;i<Ir.index.count;i+=3){let t=[0,1,2].map(e=>new Ci().fromBufferAttribute(Dr,Ir.index.array[i+e]));for(let e=70;e<=140;e+=5)t.forEach((n,s)=>{let r=t[(s+1)%3];n.y<e!=r.y<e&&eh.push(Sn(n.x,r.x,(e-n.y)/(r.y-n.y)),e+.32,Sn(n.z,r.z,(e-n.y)/(r.y-n.y)))})}var nh=new Se;nh.setAttribute("position",new $t(eh,3));var R0=new Zs(nh,new ns({color:2702903,transparent:!0,opacity:.46}));Ss.add(R0);R0.visible=!1;var Fr=new fn;Ss.add(Fr);function Or(i,t,e){let n=new Ys(i,Lr(16777215),t.length),s=new _e;return t.forEach(([r,a,o,l,c,h,u,d],p)=>{s.position.set(r,a,o),s.rotation.y=u,s.scale.set(l,c,h),s.updateMatrix(),n.setMatrixAt(p,s.matrix),n.setColorAt(p,new kt(d))}),n.castShadow=n.receiveShadow=!0,e.add(n),n}var ih=[],sh=[],rh=[];for(let[i,t,e]of be.trees){let n=Nn(i,t),s=e*(.29+ti()*.19);sh.push([i,n+e*.16,t,.7,e*.65,.7,0,"#856a4a"]),ti()<.22?rh.push([i,n+e*.56,t,s*.82,e,s*.82,ti()*6,"#39765b"]):ih.push([i,n+e*.65,t,s,e*.46,s,ti()*6,["#6b995a","#84ae59","#9ab962","#478663","#71a76a","#abc36c","#418364"][Math.floor(ti()*7)]])}Or(new Qs(1),ih,Fr);Or(new yn,sh,Fr);Or(new js(1,1,7),rh,Fr);var P0=[],Br=[],_s=new fn;Ss.add(_s);function I0(i,t,e,n){let s=document.createElement("button");s.className="pin"+(i==="\uC815\uBB38"?" gate":""),s.innerText=i,Wt("labels").append(s);let r={n:i,x:t,z:e,h:n,a:s};return s.onclick=()=>Za(r),Br.push(r),r}var D2=I0("\uC815\uBB38",181,-174,12),L2=I0("\uC885\uD569\uC6B4\uB3D9\uC7A5",5,138,0),D0=[];for(let i of[-191,-178,-162])D0.push([181,Nn(181,i)+5,i,5,12,4,0,"#b97c62"],[181,Nn(181,i)+11,i,6,1,5,0,"#fff2db"]);D0.push([181,89,-176,3,1.5,32,0,"#eadcc5"]);var ah=Or(new yn,D0,_s);ah.userData.place=D2;P0.push(ah);for(let[i,t,e,n]of be.build){let s=new pi(t.map(([g,y])=>new Q(g,-y))),r=e>=15,a=e*3.65+1,o=new vr().setFromPoints(t.map(([g,y])=>new Q(g,y))).getCenter(new Q),l=i==="\uD589\uC815\uAD00 \uD0C0\uC6CC"?Br.find(g=>g.n==="\uD589\uC815\uAD00"):I0(i,o.x,o.y,a);i==="\uD589\uC815\uAD00 \uD0C0\uC6CC"&&Object.assign(l,{x:o.x,z:o.y,h:a});let c=new cr(s,{depth:a+3,bevelEnabled:!1}).rotateX(-Math.PI/2),h=Ri(c,Lr(r?"#af6851":"#c68b69"),_s);h.position.y=n-3,h.castShadow=!0;let u=[];for(let g=0;g<t.length;g++){let A=function(R,I,b,M,P,O){u.push([Sn(y,f,R),n+I,Sn(m,T,R),b,M,P,x,O])},[y,m]=t[g],[f,T]=t[(g+1)%t.length],v=Math.hypot(y-f,m-T),x=-Math.atan2(T-m,f-y);A(.5,a+.45,v+.6,1,.95,"#fff5db"),A(.5,a-1.2,v,.56,.72,"#e9d8bd"),A(.5,.7,v,1.6,.55,"#d7cfbb");let w=Math.floor(v/3.75);if(!(w<1)){for(let R=0;R<w;R++){let I=(R+.5)/w;R%3===0&&A(R/w,a*.5,.54,a,1,"#efd7b7");for(let b=0;b<e;b++){let M=b===0&&R===Math.floor(w/2);A(I,b*3.65+(M?1.62:2.23),v/w*(r?.76:.68),M?3.2:1.88,.38,ti()>.24?"#476476":"#739099")}}if(r&&v>14)for(let R=0;R<=v-2;R+=12)A((R+1)/v,a+1.55,1.7,3.3,1.8,"#f3e3cf"),A((R+1)/v,a+3.4,1,.8,1,"#f4edde")}}(i==="\uD638\uC2EC\uAD00"||i==="\uD589\uC815\uAD00 \uD0C0\uC6CC"||i==="\uD638\uC2EC\uAE30\uB150\uB3C4\uC11C\uAD00"||i==="\uC131\uC2E4\uAD00"||i==="\uB9E4\uC6D0\uAD00")&&u.push([o.x,n+a+1.5,o.y,12,3,7,0,"#e6decb"],[o.x,n+a+3.25,o.y,13,.6,8,0,"#a3b3b0"]);let d=Ri(new hr(s).rotateX(-Math.PI/2),Lr(i==="\uCCB4\uC721\uAD00"?"#92b7ae":"#e2e2d8"),_s);d.position.y=n+a+.07;let p=Or(new yn,u,_s);l.meshes??=[];for(let g of[h,d,p])g.userData.place=l,P0.push(g),l.meshes.push(g)}var tn=[new Ci(be.route[0][0],0,be.route[0][1])],Ur=[0];for(let[i,t]of be.route.slice(1)){let e=tn.at(-1),n=new Ci(i,0,t),s=e.distanceTo(n),r=Math.ceil(s/2);for(let a=1;a<=r;a++)tn.push(e.clone().lerp(n,a/r)),Ur.push(Ur.at(-1)+s/r)}tn.forEach(i=>i.y=Nn(i.x,i.z)+1);var Ka=Ri(new dr(new fi().copy(Object.assign(new fi,{curves:tn.slice(1).map((i,t)=>new ss(tn[t],i))})),tn.length,1.6,6),new qn({color:15817512}));Ka.visible=!1;var Pi=Ri(new ur(4),new qn({color:16738603}));Pi.visible=!1;var vs=Math.round(tn[0].y-1),L0=Math.round(tn.at(-1).y-1),U0=Ur.at(-1);Wt("start").innerText=vs+" m";Wt("end").innerText=L0+" m";Wt("rise").innerText="\u2197 +"+(L0-vs)+" m";Wt("distance").innerText="\uC57D "+Math.round(U0)+" m";var Nr=tn.map((i,t)=>[4+222*Ur[t]/U0,49-40*(i.y-1-vs)/(L0-vs)]),Zc="M"+Nr.join(" L");Wt("graph").innerHTML='<defs><linearGradient id="grad" x2="0" y2="1"><stop stop-color="#58c89b" stop-opacity=".55"/><stop offset="1" stop-color="#58c89b" stop-opacity=".04"/></linearGradient></defs><path d="'+Zc+' V55 H4Z" fill="url(#grad)"/><path d="'+Zc+'" stroke="#168065" stroke-width="2.2" fill="none"/>'+[Nr[0],Nr.at(-1)].map(([i,t])=>'<circle cx="'+i+'" cy="'+t+'" r="3.4" fill="#168065"/>').join("")+'<circle id="dot" r="4" fill="#ed632f" cy="-10"/>';var me=new Wa(ke,Ms);me.enableDamping=!0;me.dampingFactor=.14;me.minPolarAngle=.001;me.maxPolarAngle=1.42;me.screenSpacePanning=!1;me.minZoom=.6;me.maxZoom=8;var pe,ze,wi,xs,Be=!1,Xa=!0,gs=null,un=!0,ms=!1;function oh(){pe=innerWidth,ze=innerHeight,ni.setSize(pe,ze),wi=Math.max(940*ze/pe,675),pe<700&&ze>pe&&(wi=Math.max(625*ze/pe,1080)),Object.assign(ke,{left:-wi*pe/ze/2,right:wi*pe/ze/2,top:wi/2,bottom:-wi/2}),ke.updateProjectionMatrix(),un=!0}function ja(i,t,e,n,s,r,a=!1){let o=me.getAzimuthalAngle(),l=n-o;xs={time:performance.now(),speed:a||matchMedia("(prefers-reduced-motion: reduce)").matches?0:590,a:o,b:o+Math.atan2(Math.sin(l),Math.cos(l)),p:me.getPolarAngle(),q:s,from:me.target.clone(),to:new Ci(i,e,t),s:ke.zoom,t:r},un=!0}function Qa(i=!1){Di();let t=pe<700&&ze>pe;ja(-18,24,98,t?.09:1.29,t?.54:.83,1,i)}oh();Qa(!0);window.onresize=()=>{let i=pe<700&&ze>pe;oh(),i!==(pe<700&&ze>pe)&&Qa()};me.addEventListener("change",()=>un=!0);me.addEventListener("start",()=>{xs=null,to()});function U2(){ke.updateMatrixWorld(),Wt("compass").style.transform="rotate("+-me.getAzimuthalAngle()+"rad)";let i=[],t=["\uD638\uC2EC\uAD00","\uC815\uBB38","\uC885\uD569\uC6B4\uB3D9\uC7A5","\uD589\uC815\uAD00","\uD638\uC2EC\uAE30\uB150\uB3C4\uC11C\uAD00","\uADF9\uAE30\uAD00","\uB9E4\uC6D0\uAD00","\uD559\uC0DD\uD68C\uAD00","\uC804\uC0B0\uAD00","\uD0D0\uC9C4\uAD00","\uC131\uC2E4\uAD00","\uC0AC\uC784\uB2F9\uAD00","\uCCB4\uC721\uAD00","\uC778\uC131\uAD00","\uBC31\uC778\uAD00"],e=r=>r===gs?-1:t.indexOf(r.n);for(let r of[...Br].sort((a,o)=>e(a)-e(o))){let{n:a,x:o,z:l,h:c,a:h}=r,u=new Ci(o,Nn(o,l)+(Be?0:c),l).project(ke),d=(u.x+1)*pe/2,p=(1-u.y)*ze/2-15,g=a.length*(pe<=820?11:13)/2+12,y=!Xa&&r!==gs||d<g||d>pe-g||p<(pe<=820?148:105)||p>ze-38||i.some(([m,f,T])=>Math.abs(p-f)<42&&Math.abs(d-m)<g+T+5);h.hidden=y,!y&&(h.style.left=d+"px",h.style.top=p+"px",h.classList.toggle("active",r===gs||!gs&&a==="\uD638\uC2EC\uAD00"),i.push([d,p,g]))}let n=ze*ke.zoom/wi,s=[200,100,50,20,10,5].find(r=>r*n<126)||5;Wt("scale").style.width=s*n+"px",Wt("scale").innerHTML="<span>"+s+" m</span>",ni.render(Ss,ke)}function lh(i){if(requestAnimationFrame(lh),xs){let{a:t,b:e,p:n,q:s,time:r,speed:a,from:o,to:l,s:c,t:h}=xs,u=a?ys((i-r)/a,0,1):1,d=u*u*(3-2*u);me.target.lerpVectors(o,l,d),ke.position.setFromSphericalCoords(1100,Sn(n,s,d),Sn(t,e,d)).add(me.target),ke.zoom=Sn(c,h,d),ke.updateProjectionMatrix(),u>=1&&(xs=null),un=!0}me.update(),un&&(U2(),un=!1)}requestAnimationFrame(lh);function Di(){gs=null,Pi.visible=!1,Wt("detail").hidden=!0,un=!0;for(let i of Br)for(let t of i.meshes||[])t.material.emissive.setHex(0)}function Za(i){to(),Di(),gs=i;let{n:t,x:e,z:n,h:s}=i;for(let r of i.meshes||[])r.material.emissive.setHex(474162);ch(t,e,n),ja(e,n,Nn(e,n)+(Be?0:s*.35),me.getAzimuthalAngle(),Be?.37:.99,pe<700?2.9:2.55)}function ch(i,t,e){let n=Math.round(Nn(t,e)),s=(35.106-e/110940).toFixed(6),r=(126.895+t/91170).toFixed(6),a=Wt("detail");a.hidden=!1,a.innerHTML='<button class="close" title="\uB2EB\uAE30">'+$c("close")+"</button><b>"+i+"</b>\uCD94\uC815 \uD45C\uACE0 \uC57D "+n+" m\u3000\xB7\u3000\uC815\uBB38 \uB300\uBE44 "+(n>vs?"+":"")+(n-vs)+' m<br><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+s+","+r+'">Google \uC9C0\uB3C4\uC5D0\uC11C \uC704\uCE58 \uBCF4\uAE30 \u2197</a>',a.querySelector("button").onclick=Di}function hh(i){Be=i,Di(),Fr.visible=_s.visible=!Be,R0.visible=Be,qa.material.map=Be?P2??=Kc(!0):jc,Wt("legend").hidden=!Be,Wt("profile").hidden=Be,Wt("normal").setAttribute("aria-pressed",!Be),Wt("alt").setAttribute("aria-pressed",Be),ni.shadowMap.needsUpdate=!0,un=!0}Wt("normal").onclick=()=>hh(!1);Wt("alt").onclick=()=>hh(!0);Wt("home").onclick=()=>Qa();Wt("names").onclick=i=>{Xa=!Xa,i.currentTarget.setAttribute("aria-pressed",Xa),un=!0};function N0(i=me.getAzimuthalAngle(),t=me.getPolarAngle(),e=ke.zoom){let{x:n,y:s,z:r}=me.target;ja(n,r,s,i,t,e)}Wt("north").onclick=()=>N0(0);Wt("top").onclick=()=>N0(void 0,me.getPolarAngle()<.1?.83:.001);function uh(i){N0(void 0,void 0,ys((xs?.t||ke.zoom)*i,.6,8))}Wt("plus").onclick=()=>uh(1.33);Wt("minus").onclick=()=>uh(1/1.33);Wt("info").onclick=()=>Pr("dialog").showModal();Pr("dialog .close").onclick=()=>Pr("dialog").close();Wt("showRoute").onclick=()=>{ms=!ms,Ka.visible=ms,Wt("showRoute").setAttribute("aria-pressed",ms),ms?(Di(),ja(85,-112,93,pe<700?.15:1.18,.63,pe<700?1.6:1.95)):Qa()};Wt("graph").onpointermove=i=>{let t=i.currentTarget.getBoundingClientRect(),e=Math.round(ys(((i.clientX-t.left)/t.width*230-4)/222,0,1)*(tn.length-1));Pi.position.copy(tn[e]),Pi.visible=!0,Ka.visible=!0,un=!0,Wt("dot").setAttribute("cx",Nr[e][0]),Wt("dot").setAttribute("cy",Nr[e][1]),Wt("distance").innerText=Math.round(Ur[e])+" m \uC9C0\uC810 \xB7 "+Math.round(tn[e].y-1)+" m"};Wt("graph").onpointerleave=()=>{Pi.visible=!1,Ka.visible=ms,un=!0,Wt("dot").setAttribute("cy",-10),Wt("distance").innerText="\uC57D "+Math.round(U0)+" m"};var ei=Wt("query"),Ai=Wt("results");function N2(){Ai.hidden=!1,Ai.replaceChildren();for(let i of Br.filter(t=>t.n.includes(ei.value.trim())).sort((t,e)=>t.n.localeCompare(e.n,"ko"))){let t=document.createElement("button");t.innerHTML=i.n+"<span>\uC57D "+Math.round(Nn(i.x,i.z))+" m</span>",t.onclick=()=>Za(i),Ai.append(t)}Ai.childElementCount||(Ai.innerHTML="<p>\u3000\uC77C\uCE58\uD558\uB294 \uC7A5\uC18C\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.</p>")}function to(){Ai.hidden=!0,ei.blur(),ei.value=""}ei.oninput=ei.onfocus=N2;ei.onkeydown=i=>{i.key==="Enter"&&!i.isComposing&&Ai.querySelector("button")?.click()};document.addEventListener("pointerdown",i=>{i.target.closest(".search")||to()});document.onkeydown=i=>{Pr("dialog").open||(i.key==="Escape"&&(to(),Di()),i.key==="/"&&i.target!==ei&&(i.preventDefault(),ei.focus()))};var Rr,Ja=new Set,Jc=new yr;Ms.addEventListener("pointerdown",i=>{Ja.add(i.pointerId),Rr=Ja.size===1?[i.clientX,i.clientY]:null});Ms.addEventListener("pointercancel",i=>{Ja.delete(i.pointerId),Rr=null});Ms.addEventListener("pointerup",i=>{if(Ja.delete(i.pointerId),!Rr||i.button!==0||Math.hypot(i.clientX-Rr[0],i.clientY-Rr[1])>5)return;Jc.setFromCamera(new Q(i.clientX/pe*2-1,1-i.clientY/ze*2),ke);let t=Jc.intersectObjects(Be?[qa]:[qa,...P0],!1)[0];if(Di(),!t)return;if(t.object.userData.place)return Za(t.object.userData.place);let{x:e,z:n}=t.point;if(!Be&&Math.abs(e-5)<36&&Math.abs(n-138)<60)return Za(L2);Be&&(Pi.position.copy(t.point),Pi.visible=!0,ch("\uC120\uD0DD\uD55C \uC9C0\uC810",e,n))});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
