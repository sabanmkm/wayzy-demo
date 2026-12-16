(()=>{var Lu="170";var lm=0,Pd=1,cm=2;var Yf=1,oo=2,ys=3,rs=0,jn=1,Hn=2,Vn=0,ia=1,Id=2,Dd=3,Ld=4,Fu=5,ki=100,hm=101,um=102,dm=103,fm=104,xa=200,pm=201,mm=202,gm=203,lh=204,ch=205,zl=206,vm=207,Ol=208,xm=209,ym=210,_m=211,Mm=212,bm=213,Em=214,hh=0,uh=1,dh=2,oa=3,fh=4,ph=5,mh=6,gh=7,Zf=0,Sm=1,wm=2,Ns=0,ku=1,Uu=2,Nu=3,wr=4,Tm=5,Bu=6,zu=7;var Jf=300,la=301,ca=302,vh=303,xh=304,Hl=306,Ai=1e3,pr=1001,yh=1002,oi=1003,Am=1004;var Ro=1005;var is=1006,wc=1007;var mr=1008;var Xi=1009,jf=1010,Kf=1011,ja=1012,Ou=1013,gr=1014,ss=1015,cs=1016,Hu=1017,Vu=1018,zs=1020,Qf=35902,tp=1021,ep=1022,Ti=1023,np=1024,ip=1025,sa=1026,Os=1027,Gu=1028,Wu=1029,sp=1030,$u=1031;var Xu=1033,ll=33776,cl=33777,hl=33778,ul=33779,_h=35840,Mh=35841,bh=35842,Eh=35843,Sh=36196,wh=37492,Th=37496,Ah=37808,Rh=37809,Ch=37810,Ph=37811,Ih=37812,Dh=37813,Lh=37814,Fh=37815,kh=37816,Uh=37817,Nh=37818,Bh=37819,zh=37820,Oh=37821,dl=36492,Hh=36494,Vh=36495,rp=36283,Gh=36284,Wh=36285,$h=36286;var pl=2300,Xh=2301,Tc=2302,Fd=2400,kd=2401,Ud=2402;var Rm=3200,Cm=3201;var qu=0,Pm=1,Us="",bn="srgb",ya="srgb-linear",Vl="linear",ln="srgb";var Ur=7680;var Nd=519,Im=512,Dm=513,Lm=514,ap=515,Fm=516,km=517,Um=518,Nm=519,qh=35044;var Bd="300 es",Ms=2e3,ml=2001,Hs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,Yh=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]).toLowerCase()}function Zn(i,t,e){return Math.max(t,Math.min(e,i))}function Bm(i,t){return(i%t+t)%t}function Ac(i,t,e){return(1-e)*i+e*t}function ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],A=s[1],w=s[4],M=s[7],$=s[2],I=s[5],B=s[8];return r[0]=a*x+o*A+l*$,r[3]=a*m+o*w+l*I,r[6]=a*p+o*M+l*B,r[1]=c*x+h*A+u*$,r[4]=c*m+h*w+u*I,r[7]=c*p+h*M+u*B,r[2]=d*x+f*A+g*$,r[5]=d*m+f*w+g*I,r[8]=d*p+f*M+g*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rc.makeScale(t,e)),this}rotate(t){return this.premultiply(Rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new ze;function op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zm(){let i=gl("canvas");return i.style.display="block",i}var zd={};function Xa(i){i in zd||(zd[i]=!0,console.warn(i))}function Om(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Hm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var je={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ln&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ln&&(i.r=ra(i.r),i.g=ra(i.g),i.b=ra(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Us?Vl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Od=[.64,.33,.3,.6,.15,.06],Hd=[.2126,.7152,.0722],Vd=[.3127,.329],Gd=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);je.define({[ya]:{primaries:Od,whitePoint:Vd,transfer:Vl,toXYZ:Gd,fromXYZ:Wd,luminanceCoefficients:Hd,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:Od,whitePoint:Vd,transfer:ln,toXYZ:Gd,fromXYZ:Wd,luminanceCoefficients:Hd,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}});var Nr,Zh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Nr===void 0&&(Nr=gl("canvas")),Nr.width=t.width,Nr.height=t.height;let n=Nr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Nr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Es(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Es(e[n]/255)*255):e[n]=Es(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gm=0,vl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cc(s[a].image)):r.push(Cc(s[a]))}else r=Cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,xi=class i extends Hs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pr,s=pr,r=is,a=mr,o=Ti,l=Xi,c=i.DEFAULT_ANISOTROPY,h=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=bs(),this.name="",this.source=new vl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case pr:t.x=t.x<0?0:1;break;case yh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case pr:t.y=t.y<0?0:1;break;case yh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=Jf;xi.DEFAULT_ANISOTROPY=1;var un=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,$=(p+1)/2,I=(h+d)/4,B=(u+x)/4,V=(g+m)/4;return w>M&&w>$?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=I/n,r=B/n):M>$?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=I/s,r=V/s):$<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt($),n=B/r,s=V/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-x)/A,this.z=(d-h)/A,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jh=class extends Hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new un(0,0,t,e),this.scissorTest=!1,this.viewport=new un(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:is,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new vl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Jh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xl=class extends xi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jh=class extends xi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,A=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let $=Math.sqrt(w),I=Math.atan2($,p*A);m=Math.sin(m*I)/$,o=Math.sin(o*I)/$}let M=o*A;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+x*M,m===1-o){let $=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=$,c*=$,h*=$,u*=$}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new F,$d=new qi,Ss=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gi):Gi.fromBufferAttribute(r,a),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ka),Po.subVectors(this.max,ka),Br.subVectors(t.a,ka),zr.subVectors(t.b,ka),Or.subVectors(t.c,ka),Ps.subVectors(zr,Br),Is.subVectors(Or,zr),ar.subVectors(Br,Or);let e=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-ar.z,ar.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,ar.z,0,-ar.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-ar.y,ar.x,0];return!Ic(e,Br,zr,Or,Po)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,Br,zr,Or,Po))?!1:(Io.crossVectors(Ps,Is),e=[Io.x,Io.y,Io.z],Ic(e,Br,zr,Or,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ps=[new F,new F,new F,new F,new F,new F,new F,new F],Gi=new F,Co=new Ss,Br=new F,zr=new F,Or=new F,Ps=new F,Is=new F,ar=new F,ka=new F,Po=new F,Io=new F,or=new F;function Ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){or.fromArray(i,r);let o=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),l=t.dot(or),c=e.dot(or),h=n.dot(or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $m=new Ss,Ua=new F,Dc=new F,Vs=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$m.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ua.subVectors(t,this.center);let e=Ua.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ua,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ua.copy(t.center).add(Dc)),this.expandByPoint(Ua.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ms=new F,Lc=new F,Do=new F,Ds=new F,Fc=new F,Lo=new F,kc=new F,Ka=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ms.copy(this.origin).addScaledVector(this.direction,e),ms.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lc.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),Ds.copy(this.origin).sub(Lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Do),o=Ds.dot(this.direction),l=-Ds.dot(Do),c=Ds.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lc).addScaledVector(Do,d),f}intersectSphere(t,e){ms.subVectors(t.center,this.origin);let n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ms)!==null}intersectTriangle(t,e,n,s,r){Fc.subVectors(e,t),Lo.subVectors(n,t),kc.crossVectors(Fc,Lo);let a=this.direction.dot(kc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ds.subVectors(this.origin,t);let l=o*this.direction.dot(Lo.crossVectors(Ds,Lo));if(l<0)return null;let c=o*this.direction.dot(Fc.cross(Ds));if(c<0||l+c>a)return null;let h=-o*Ds.dot(kc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hr.setFromMatrixColumn(t,0).length(),r=1/Hr.setFromMatrixColumn(t,1).length(),a=1/Hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xm,t,qm)}lookAt(t,e,n){let s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Ls.crossVectors(n,Ei),Ls.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Ls.crossVectors(n,Ei)),Ls.normalize(),Fo.crossVectors(Ei,Ls),s[0]=Ls.x,s[4]=Fo.x,s[8]=Ei.x,s[1]=Ls.y,s[5]=Fo.y,s[9]=Ei.y,s[2]=Ls.z,s[6]=Fo.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],A=n[3],w=n[7],M=n[11],$=n[15],I=s[0],B=s[4],V=s[8],S=s[12],b=s[1],D=s[5],Z=s[9],N=s[13],tt=s[2],ft=s[6],K=s[10],pt=s[14],st=s[3],bt=s[7],zt=s[11],Zt=s[15];return r[0]=a*I+o*b+l*tt+c*st,r[4]=a*B+o*D+l*ft+c*bt,r[8]=a*V+o*Z+l*K+c*zt,r[12]=a*S+o*N+l*pt+c*Zt,r[1]=h*I+u*b+d*tt+f*st,r[5]=h*B+u*D+d*ft+f*bt,r[9]=h*V+u*Z+d*K+f*zt,r[13]=h*S+u*N+d*pt+f*Zt,r[2]=g*I+x*b+m*tt+p*st,r[6]=g*B+x*D+m*ft+p*bt,r[10]=g*V+x*Z+m*K+p*zt,r[14]=g*S+x*N+m*pt+p*Zt,r[3]=A*I+w*b+M*tt+$*st,r[7]=A*B+w*D+M*ft+$*bt,r[11]=A*V+w*Z+M*K+$*zt,r[15]=A*S+w*N+M*pt+$*Zt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],A=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,w=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,M=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,$=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,I=e*A+n*w+s*M+r*$;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return t[0]=A*B,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*B,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*B,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*B,t[4]=w*B,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*B,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*B,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*B,t[8]=M*B,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*B,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*B,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*B,t[12]=$*B,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*B,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*B,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,A=l*c,w=l*h,M=l*u,$=n.x,I=n.y,B=n.z;return s[0]=(1-(x+p))*$,s[1]=(f+M)*$,s[2]=(g-w)*$,s[3]=0,s[4]=(f-M)*I,s[5]=(1-(d+p))*I,s[6]=(m+A)*I,s[7]=0,s[8]=(g+w)*B,s[9]=(m-A)*B,s[10]=(1-(d+x))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hr.set(s[0],s[1],s[2]).length(),a=Hr.set(s[4],s[5],s[6]).length(),o=Hr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wi.copy(this);let c=1/r,h=1/a,u=1/o;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=u,Wi.elements[9]*=u,Wi.elements[10]*=u,e.setFromRotationMatrix(Wi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ms){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(o===Ms)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ml)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ms){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,g,x;if(o===Ms)g=(a+r)*u,x=-2*u;else if(o===ml)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hr=new F,Wi=new De,Xm=new F(0,0,0),qm=new F(1,1,1),Ls=new F,Fo=new F,Ei=new F,Xd=new De,qd=new qi,Ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Zn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qd.setFromEuler(this),this.setFromQuaternion(qd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ym=0,Yd=new F,Vr=new qi,gs=new De,ko=new F,Na=new F,Zm=new F,Jm=new qi,Zd=new F(1,0,0),Jd=new F(0,1,0),jd=new F(0,0,1),Kd={type:"added"},jm={type:"removed"},Gr={type:"childadded",child:null},Uc={type:"childremoved",child:null},Gn=class i extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Ri,n=new qi,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ze}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.premultiply(Vr),this}rotateX(t){return this.rotateOnAxis(Zd,t)}rotateY(t){return this.rotateOnAxis(Jd,t)}rotateZ(t){return this.rotateOnAxis(jd,t)}translateOnAxis(t,e){return Yd.copy(t).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zd,t)}translateY(t){return this.translateOnAxis(Jd,t)}translateZ(t){return this.translateOnAxis(jd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Na,ko,this.up):gs.lookAt(ko,Na,this.up),this.quaternion.setFromRotationMatrix(gs),s&&(gs.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(gs),this.quaternion.premultiply(Vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kd),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jm),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kd),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,t,Zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,Jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Gn.DEFAULT_UP=new F(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=new F,vs=new F,Nc=new F,xs=new F,Wr=new F,$r=new F,Qd=new F,Bc=new F,zc=new F,Oc=new F,Hc=new un,Vc=new un,Gc=new un,_s=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$i.subVectors(s,e),vs.subVectors(n,e),Nc.subVectors(t,e);let a=$i.dot($i),o=$i.dot(vs),l=$i.dot(Nc),c=vs.dot(vs),h=vs.dot(Nc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(a,xs.y),l.addScaledVector(o,xs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hc.setScalar(0),Vc.setScalar(0),Gc.setScalar(0),Hc.fromBufferAttribute(t,e),Vc.fromBufferAttribute(t,n),Gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hc,r.x),a.addScaledVector(Vc,r.y),a.addScaledVector(Gc,r.z),a}static isFrontFacing(t,e,n,s){return $i.subVectors(n,e),vs.subVectors(t,e),$i.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),$i.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Wr.subVectors(s,n),$r.subVectors(r,n),Bc.subVectors(t,n);let l=Wr.dot(Bc),c=$r.dot(Bc);if(l<=0&&c<=0)return e.copy(n);zc.subVectors(t,s);let h=Wr.dot(zc),u=$r.dot(zc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Wr,a);Oc.subVectors(t,r);let f=Wr.dot(Oc),g=$r.dot(Oc);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector($r,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Qd.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Qd,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(Wr,a).addScaledVector($r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,je.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=je.workingColorSpace){return this.r=t,this.g=e,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=je.workingColorSpace){if(t=Bm(t,1),e=Zn(e,0,1),n=Zn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wc(a,r,t+1/3),this.g=Wc(a,r,t),this.b=Wc(a,r,t-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}copyLinearToSRGB(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return je.fromWorkingColorSpace(ai.copy(this),t),Math.round(Zn(ai.r*255,0,255))*65536+Math.round(Zn(ai.g*255,0,255))*256+Math.round(Zn(ai.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=je.workingColorSpace){je.fromWorkingColorSpace(ai.copy(this),e);let n=ai.r,s=ai.g,r=ai.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=je.workingColorSpace){return je.fromWorkingColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=bn){je.fromWorkingColorSpace(ai.copy(this),t);let e=ai.r,n=ai.g,s=ai.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fs),this.setHSL(Fs.h+t,Fs.s+e,Fs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fs),t.getHSL(Uo);let n=Ac(Fs.h,Uo.h,e),s=Ac(Fs.s,Uo.s,e),r=Ac(Fs.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new pe;pe.NAMES=lp;var Km=0,as=class extends Hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=bs(),this.name="",this.blending=ia,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ia&&(n.blending=this.blending),this.side!==rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lh&&(n.blendSrc=this.blendSrc),this.blendDst!==ch&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$e=class extends as{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ln=new F,No=new Ct,Fn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=ss,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qh&&(t.usage=this.usage),t}};var yl=class extends Fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _l=class extends Fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qm=0,Fi=new De,$c=new Gn,Xr=new F,Si=new Ss,Ba=new Ss,Yn=new F,xn=class i extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(op(t)?_l:yl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,n){return Fi.makeTranslation(t,e,n),this.applyMatrix4(Fi),this}scale(t,e,n){return Fi.makeScale(t,e,n),this.applyMatrix4(Fi),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Yn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Yn),Yn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Yn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Yn.addVectors(Si.min,Ba.min),Si.expandByPoint(Yn),Yn.addVectors(Si.max,Ba.max),Si.expandByPoint(Yn)):(Si.expandByPoint(Ba.min),Si.expandByPoint(Ba.max))}Si.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yn.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(t,c),Yn.add(Xr)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let V=0;V<n.count;V++)o[V]=new F,l[V]=new F;let c=new F,h=new F,u=new F,d=new Ct,f=new Ct,g=new Ct,x=new F,m=new F;function p(V,S,b){c.fromBufferAttribute(n,V),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,V),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[V].add(x),o[S].add(x),o[b].add(x),l[V].add(m),l[S].add(m),l[b].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let V=0,S=A.length;V<S;++V){let b=A[V],D=b.start,Z=b.count;for(let N=D,tt=D+Z;N<tt;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let w=new F,M=new F,$=new F,I=new F;function B(V){$.fromBufferAttribute(s,V),I.copy($);let S=o[V];w.copy(S),w.sub($.multiplyScalar($.dot(S))).normalize(),M.crossVectors(I,S);let D=M.dot(l[V])<0?-1:1;a.setXYZW(V,w.x,w.y,w.z,D)}for(let V=0,S=A.length;V<S;++V){let b=A[V],D=b.start,Z=b.count;for(let N=D,tt=D+Z;N<tt;N+=3)B(t.getX(N+0)),B(t.getX(N+1)),B(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Fn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tf=new De,lr=new Ka,Bo=new Vs,ef=new F,zo=new F,Oo=new F,Ho=new F,Xc=new F,Vo=new F,nf=new F,Go=new F,Ht=class extends Gn{constructor(t=new xn,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xc.fromBufferAttribute(u,t),a?Vo.addScaledVector(Xc,h):Vo.addScaledVector(Xc.sub(e),h))}e.add(Vo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(Bo.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Bo,ef)===null||lr.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(r).invert(),lr.copy(t.ray).applyMatrix4(tf),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],A=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=A,$=w;M<$;M+=3){let I=o.getX(M),B=o.getX(M+1),V=o.getX(M+2);s=Wo(this,p,t,n,c,h,u,I,B,V),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let A=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=Wo(this,a,t,n,c,h,u,A,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],A=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=A,$=w;M<$;M+=3){let I=M,B=M+1,V=M+2;s=Wo(this,p,t,n,c,h,u,I,B,V),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let A=m,w=m+1,M=m+2;s=Wo(this,a,t,n,c,h,u,A,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function t0(i,t,e,n,s,r,a,o){let l;if(t.side===jn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===rs,o),l===null)return null;Go.copy(o),Go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:i}}function Wo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,zo),i.getVertexPosition(l,Oo),i.getVertexPosition(c,Ho);let h=t0(i,t,e,n,zo,Oo,Ho,nf);if(h){let u=new F;_s.getBarycoord(nf,zo,Oo,Ho,u),s&&(h.uv=_s.getInterpolatedAttribute(s,o,l,c,u,new Ct)),r&&(h.uv1=_s.getInterpolatedAttribute(r,o,l,c,u,new Ct)),a&&(h.normal=_s.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};_s.getNormal(zo,Oo,Ho,d.normal),h.face=d,h.barycoord=u}return h}var Oe=class i extends xn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2));function g(x,m,p,A,w,M,$,I,B,V,S){let b=M/B,D=$/V,Z=M/2,N=$/2,tt=I/2,ft=B+1,K=V+1,pt=0,st=0,bt=new F;for(let zt=0;zt<K;zt++){let Zt=zt*D-N;for(let ie=0;ie<ft;ie++){let Ae=ie*b-Z;bt[x]=Ae*A,bt[m]=Zt*w,bt[p]=tt,c.push(bt.x,bt.y,bt.z),bt[x]=0,bt[m]=0,bt[p]=I>0?1:-1,h.push(bt.x,bt.y,bt.z),u.push(ie/B),u.push(1-zt/V),pt+=1}}for(let zt=0;zt<V;zt++)for(let Zt=0;Zt<B;Zt++){let ie=d+Zt+ft*zt,Ae=d+Zt+ft*(zt+1),ot=d+(Zt+1)+ft*(zt+1),Ut=d+(Zt+1)+ft*zt;l.push(ie,Ae,Ut),l.push(Ae,ot,Ut),st+=6}o.addGroup(f,st,S),f+=st,d+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ha(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fi(i){let t={};for(let e=0;e<i.length;e++){let n=ha(i[e]);for(let s in n)t[s]=n[s]}return t}function e0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}var Ji={clone:ha,merge:fi},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends as{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ha(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ml=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Ms}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ks=new F,sf=new Ct,rf=new Ct,Jn=class extends Ml{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yh*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,sf,rf),e.subVectors(rf,sf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qr=-90,Yr=1,Kh=class extends Gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(qr,Yr,t,e);s.layers=this.layers,this.add(s);let r=new Jn(qr,Yr,t,e);r.layers=this.layers,this.add(r);let a=new Jn(qr,Yr,t,e);a.layers=this.layers,this.add(a);let o=new Jn(qr,Yr,t,e);o.layers=this.layers,this.add(o);let l=new Jn(qr,Yr,t,e);l.layers=this.layers,this.add(l);let c=new Jn(qr,Yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ms)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ml)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bl=class extends xi{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:la,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qh=class extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:is}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oe(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:ha(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:Vn});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===mr&&(e.minFilter=is),new Kh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},qc=new F,s0=new F,r0=new ze,wi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qc.subVectors(n,e).cross(s0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r0.getNormalMatrix(t),s=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new Vs,$o=new F,to=class{constructor(t=new wi,e=new wi,n=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ms){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],A=s[13],w=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,m-f,M-p).normalize(),n[1].setComponents(l+r,d+c,m+f,M+p).normalize(),n[2].setComponents(l+a,d+h,m+g,M+A).normalize(),n[3].setComponents(l-a,d-h,m-g,M-A).normalize(),n[4].setComponents(l-o,d-u,m-x,M-w).normalize(),e===Ms)n[5].setComponents(l+o,d+u,m+x,M+w).normalize();else if(e===ml)n[5].setComponents(o,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){return cr.center.set(0,0,0),cr.radius=.7071067811865476,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hp(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function a0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var pi=class i extends xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let A=p*d-a;for(let w=0;w<c;w++){let M=w*u-r;g.push(M,-A,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<o;A++){let w=A+c*p,M=A+c*(p+1),$=A+1+c*(p+1),I=A+1+c*p;f.push(w,M,I),f.push(M,$,I)}this.setIndex(f),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`struct PhysicalMaterial {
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`#include <common>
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
}`,fv=`#if DEPTH_PACKING == 3200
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
}`,pv=`#define DISTANCE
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
}`,mv=`#define DISTANCE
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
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
}`,yv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,Mv=`uniform vec3 diffuse;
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
}`,bv=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,Sv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define STANDARD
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
}`,Iv=`#define STANDARD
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
}`,Dv=`#define TOON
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
}`,Lv=`#define TOON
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
}`,Fv=`uniform float size;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Nv=`uniform vec3 color;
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
}`,Bv=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:o0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:v0,beginnormal_vertex:x0,bsdfs:y0,iridescence_fragment:_0,bumpmap_pars_fragment:M0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:w0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:P0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:D0,displacementmap_pars_vertex:L0,displacementmap_vertex:F0,emissivemap_fragment:k0,emissivemap_pars_fragment:U0,colorspace_fragment:N0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:O0,envmap_pars_fragment:H0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:Q0,envmap_vertex:G0,fog_vertex:W0,fog_pars_vertex:$0,fog_fragment:X0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:j0,lights_pars_begin:K0,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:dg,map_fragment:fg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:xg,morphinstance_vertex:yg,morphcolor_vertex:_g,morphnormal_vertex:Mg,morphtarget_pars_vertex:bg,morphtarget_vertex:Eg,normal_fragment_begin:Sg,normal_fragment_maps:wg,normal_pars_fragment:Tg,normal_pars_vertex:Ag,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Lg,opaque_fragment:Fg,packing:kg,premultiplied_alpha_fragment:Ug,project_vertex:Ng,dithering_fragment:Bg,dithering_pars_fragment:zg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Wg,shadowmask_pars_fragment:$g,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:Jg,specularmap_pars_fragment:jg,tonemapping_fragment:Kg,tonemapping_pars_fragment:Qg,transmission_fragment:tv,transmission_pars_fragment:ev,uv_pars_fragment:nv,uv_pars_vertex:iv,uv_vertex:sv,worldpos_vertex:rv,background_vert:av,background_frag:ov,backgroundCube_vert:lv,backgroundCube_frag:cv,cube_vert:hv,cube_frag:uv,depth_vert:dv,depth_frag:fv,distanceRGBA_vert:pv,distanceRGBA_frag:mv,equirect_vert:gv,equirect_frag:vv,linedashed_vert:xv,linedashed_frag:yv,meshbasic_vert:_v,meshbasic_frag:Mv,meshlambert_vert:bv,meshlambert_frag:Ev,meshmatcap_vert:Sv,meshmatcap_frag:wv,meshnormal_vert:Tv,meshnormal_frag:Av,meshphong_vert:Rv,meshphong_frag:Cv,meshphysical_vert:Pv,meshphysical_frag:Iv,meshtoon_vert:Dv,meshtoon_frag:Lv,points_vert:Fv,points_frag:kv,shadow_vert:Uv,shadow_frag:Nv,sprite_vert:Bv,sprite_frag:zv},de={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},es={basic:{uniforms:fi([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:fi([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:fi([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:fi([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:fi([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:fi([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:fi([de.points,de.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:fi([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:fi([de.common,de.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:fi([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:fi([de.sprite,de.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:fi([de.common,de.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:fi([de.lights,de.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};es.physical={uniforms:fi([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Xo={r:0,b:0,g:0},hr=new Ri,Ov=new De;function Hv(i,t,e,n,s,r,a){let o=new pe(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(A){let w=A.isScene===!0?A.background:null;return w&&w.isTexture&&(w=(A.backgroundBlurriness>0?e:t).get(w)),w}function x(A){let w=!1,M=g(A);M===null?p(o,l):M&&M.isColor&&(p(M,1),w=!0);let $=i.xr.getEnvironmentBlendMode();$==="additive"?n.buffers.color.setClear(0,0,0,1,a):$==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,w){let M=g(w);M&&(M.isCubeTexture||M.mapping===Hl)?(h===void 0&&(h=new Ht(new Oe(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ha(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function($,I,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hr.copy(w.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(hr)),h.material.toneMapped=je.getTransfer(M.colorSpace)!==ln,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ht(new pi(2,2),new En({name:"BackgroundMaterial",uniforms:ha(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=je.getTransfer(M.colorSpace)!==ln,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,w){A.getRGB(Xo,cp(i)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(o,l)},render:x,addToRenderList:m}}function Vv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,D,Z,N,tt){let ft=!1,K=u(N,Z,D);r!==K&&(r=K,c(r.object)),ft=f(b,N,Z,tt),ft&&g(b,N,Z,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(ft||a)&&(a=!1,M(b,D,Z,N),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,Z){let N=Z.wireframe===!0,tt=n[b.id];tt===void 0&&(tt={},n[b.id]=tt);let ft=tt[D.id];ft===void 0&&(ft={},tt[D.id]=ft);let K=ft[N];return K===void 0&&(K=d(l()),ft[N]=K),K}function d(b){let D=[],Z=[],N=[];for(let tt=0;tt<e;tt++)D[tt]=0,Z[tt]=0,N[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Z,attributeDivisors:N,object:b,attributes:{},index:null}}function f(b,D,Z,N){let tt=r.attributes,ft=D.attributes,K=0,pt=Z.getAttributes();for(let st in pt)if(pt[st].location>=0){let zt=tt[st],Zt=ft[st];if(Zt===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(Zt=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(Zt=b.instanceColor)),zt===void 0||zt.attribute!==Zt||Zt&&zt.data!==Zt.data)return!0;K++}return r.attributesNum!==K||r.index!==N}function g(b,D,Z,N){let tt={},ft=D.attributes,K=0,pt=Z.getAttributes();for(let st in pt)if(pt[st].location>=0){let zt=ft[st];zt===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(zt=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(zt=b.instanceColor));let Zt={};Zt.attribute=zt,zt&&zt.data&&(Zt.data=zt.data),tt[st]=Zt,K++}r.attributes=tt,r.attributesNum=K,r.index=N}function x(){let b=r.newAttributes;for(let D=0,Z=b.length;D<Z;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){let Z=r.newAttributes,N=r.enabledAttributes,tt=r.attributeDivisors;Z[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),tt[b]!==D&&(i.vertexAttribDivisor(b,D),tt[b]=D)}function A(){let b=r.newAttributes,D=r.enabledAttributes;for(let Z=0,N=D.length;Z<N;Z++)D[Z]!==b[Z]&&(i.disableVertexAttribArray(Z),D[Z]=0)}function w(b,D,Z,N,tt,ft,K){K===!0?i.vertexAttribIPointer(b,D,Z,tt,ft):i.vertexAttribPointer(b,D,Z,N,tt,ft)}function M(b,D,Z,N){x();let tt=N.attributes,ft=Z.getAttributes(),K=D.defaultAttributeValues;for(let pt in ft){let st=ft[pt];if(st.location>=0){let bt=tt[pt];if(bt===void 0&&(pt==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),pt==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor)),bt!==void 0){let zt=bt.normalized,Zt=bt.itemSize,ie=t.get(bt);if(ie===void 0)continue;let Ae=ie.buffer,ot=ie.type,Ut=ie.bytesPerElement,te=ot===i.INT||ot===i.UNSIGNED_INT||bt.gpuType===Ou;if(bt.isInterleavedBufferAttribute){let Et=bt.data,ue=Et.stride,oe=bt.offset;if(Et.isInstancedInterleavedBuffer){for(let le=0;le<st.locationSize;le++)p(st.location+le,Et.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let le=0;le<st.locationSize;le++)m(st.location+le);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let le=0;le<st.locationSize;le++)w(st.location+le,Zt/st.locationSize,ot,zt,ue*Ut,(oe+Zt/st.locationSize*le)*Ut,te)}else{if(bt.isInstancedBufferAttribute){for(let Et=0;Et<st.locationSize;Et++)p(st.location+Et,bt.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Et=0;Et<st.locationSize;Et++)m(st.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let Et=0;Et<st.locationSize;Et++)w(st.location+Et,Zt/st.locationSize,ot,zt,Zt*Ut,Zt/st.locationSize*Et*Ut,te)}}else if(K!==void 0){let zt=K[pt];if(zt!==void 0)switch(zt.length){case 2:i.vertexAttrib2fv(st.location,zt);break;case 3:i.vertexAttrib3fv(st.location,zt);break;case 4:i.vertexAttrib4fv(st.location,zt);break;default:i.vertexAttrib1fv(st.location,zt)}}}}A()}function $(){V();for(let b in n){let D=n[b];for(let Z in D){let N=D[Z];for(let tt in N)h(N[tt].object),delete N[tt];delete D[Z]}delete n[b]}}function I(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let Z in D){let N=D[Z];for(let tt in N)h(N[tt].object),delete N[tt];delete D[Z]}delete n[b.id]}function B(b){for(let D in n){let Z=n[D];if(Z[b.id]===void 0)continue;let N=Z[b.id];for(let tt in N)h(N[tt].object),delete N[tt];delete Z[b.id]}}function V(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:S,dispose:$,releaseStatesOfGeometry:I,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function Gv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let B=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==Ti&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){let V=B===cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==Xi&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==ss&&!V)}function l(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),$=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:$,maxSamples:I}}function $v(i){let t=this,e=null,n=0,s=!1,r=!1,a=new wi,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let A=r?0:n,w=A*4,M=p.clippingState||null;l.value=M,M=h(g,d,w,f);for(let $=0;$!==w;++$)M[$]=e[$];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=f;w!==x;++w,M+=4)a.copy(u[w]).applyMatrix4(A,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Xv(i){let t=new WeakMap;function e(a,o){return o===vh?a.mapping=la:o===xh&&(a.mapping=ca),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===vh||o===xh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Qh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ua=class extends Ml{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ea=4,af=[.125,.215,.35,.446,.526,.582],fr=20,Yc=new ua,of=new pe,Zc=null,Jc=0,jc=0,Kc=!1,dr=(1+Math.sqrt(5))/2,Zr=1/dr,lf=[new F(-dr,Zr,0),new F(dr,Zr,0),new F(-Zr,0,dr),new F(Zr,0,dr),new F(0,dr,-Zr),new F(0,dr,Zr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Gs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zc,Jc,jc),this._renderer.xr.enabled=Kc,t.scissorTest=!1,qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===la||t.mapping===ca?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:is,minFilter:is,generateMipmaps:!1,type:cs,format:Ti,colorSpace:ya,depthBuffer:!1},s=cf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qv(r)),this._blurMaterial=Yv(r,t,e)}return s}_compileMaterial(t){let e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,Yc)}_sceneToCubeUV(t,e,n,s){let o=new Jn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(of),h.toneMapping=Ns,h.autoClear=!1;let f=new $e({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),g=new Ht(new Oe,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(of),x=!0);for(let p=0;p<6;p++){let A=p%3;A===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):A===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let w=this._cubeSize;qo(s,A*w,p>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===la||t.mapping===ca;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ht(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;qo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Yc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lf[(s-r-1)%lf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ht(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):fr;m>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fr}`);let p=[],A=0;for(let B=0;B<fr;++B){let V=B/x,S=Math.exp(-V*V/2);p.push(S),B===0?A+=S:B<m&&(A+=2*S)}for(let B=0;B<p.length;B++)p[B]=p[B]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let M=this._sizeLods[s],$=3*M*(s>w-ea?s-w+ea:0),I=4*(this._cubeSize-M);qo(e,$,I,3*M,2*M),l.setRenderTarget(e),l.render(u,Yc)}};function qv(i){let t=[],e=[],n=[],s=i,r=i-ea+1+af.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ea?l=af[a-i+ea-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,A=new Float32Array(x*g*f),w=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let I=0;I<f;I++){let B=I%3*2/3-1,V=I>2?0:-1,S=[B,V,0,B+2/3,V,0,B+2/3,V+1,0,B,V,0,B+2/3,V+1,0,B,V+1,0];A.set(S,x*g*I),w.set(d,m*g*I);let b=[I,I,I,I,I,I];M.set(b,p*g*I)}let $=new xn;$.setAttribute("position",new Fn(A,x)),$.setAttribute("uv",new Fn(w,m)),$.setAttribute("faceIndex",new Fn(M,p)),t.push($),s>ea&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cf(i,t,e){let n=new yi(i,t,e);return n.texture.mapping=Hl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Yv(i,t,e){let n=new Float32Array(fr),s=new F(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function hf(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function uf(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Yu(){return`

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
	`}function Zv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===vh||l===xh,h=l===la||l===ca;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Gs(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Gs(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Jv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jv(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let A=f.array;x=f.version;for(let w=0,M=A.length;w<M;w+=3){let $=A[w+0],I=A[w+1],B=A[w+2];d.push($,I,I,B,B,$)}}else if(g!==void 0){let A=g.array;x=g.version;for(let w=0,M=A.length/3-1;w<M;w+=3){let $=w+0,I=w+1,B=w+2;d.push($,I,I,B,B,$)}}else return;let m=new(op(d)?_l:yl)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Kv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let A=0;A<g;A++)p+=f[A]*x[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tx(i,t,e){let n=new WeakMap,s=new un;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,$=1;M>t.maxTextureSize&&($=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let I=new Float32Array(M*$*4*u),B=new xl(I,M,$,u);B.type=ss,B.needsUpdate=!0;let V=w*4;for(let b=0;b<u;b++){let D=m[b],Z=p[b],N=A[b],tt=M*$*4*b;for(let ft=0;ft<D.count;ft++){let K=ft*V;f===!0&&(s.fromBufferAttribute(D,ft),I[tt+K+0]=s.x,I[tt+K+1]=s.y,I[tt+K+2]=s.z,I[tt+K+3]=0),g===!0&&(s.fromBufferAttribute(Z,ft),I[tt+K+4]=s.x,I[tt+K+5]=s.y,I[tt+K+6]=s.z,I[tt+K+7]=0),x===!0&&(s.fromBufferAttribute(N,ft),I[tt+K+8]=s.x,I[tt+K+9]=s.y,I[tt+K+10]=s.z,I[tt+K+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:B,size:new Ct(M,$)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ex(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var da=class extends xi{constructor(t,e,n,s,r,a,o,l,c,h=sa){if(h!==sa&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===sa&&(n=gr),n===void 0&&h===Os&&(n=zs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:oi,this.minFilter=l!==void 0?l:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},up=new xi,df=new da(1,1),dp=new xl,fp=new jh,pp=new bl,ff=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),vf=new Float32Array(4);function _a(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gl(i,t){let e=pf[t];e===void 0&&(e=new Int32Array(t),pf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2fv(this.addr,t),$n(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Wn(e,t))return;i.uniform3fv(this.addr,t),$n(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4fv(this.addr,t),$n(e,t)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$n(e,t)}else{if(Wn(e,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),$n(e,n)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$n(e,t)}else{if(Wn(e,n))return;gf.set(n),i.uniformMatrix3fv(this.addr,!1,gf),$n(e,n)}}function lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$n(e,t)}else{if(Wn(e,n))return;mf.set(n),i.uniformMatrix4fv(this.addr,!1,mf),$n(e,n)}}function cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2iv(this.addr,t),$n(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3iv(this.addr,t),$n(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4iv(this.addr,t),$n(e,t)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2uiv(this.addr,t),$n(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3uiv(this.addr,t),$n(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4uiv(this.addr,t),$n(e,t)}}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(df.compareFunction=ap,r=df):r=up,e.setTexture2D(t||r,s)}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fp,s)}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pp,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dp,s)}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return _x}}function bx(i,t){i.uniform1fv(this.addr,t)}function Ex(i,t){let e=_a(t,this.size,2);i.uniform2fv(this.addr,e)}function Sx(i,t){let e=_a(t,this.size,3);i.uniform3fv(this.addr,e)}function wx(i,t){let e=_a(t,this.size,4);i.uniform4fv(this.addr,e)}function Tx(i,t){let e=_a(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ax(i,t){let e=_a(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rx(i,t){let e=_a(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cx(i,t){i.uniform1iv(this.addr,t)}function Px(i,t){i.uniform2iv(this.addr,t)}function Ix(i,t){i.uniform3iv(this.addr,t)}function Dx(i,t){i.uniform4iv(this.addr,t)}function Lx(i,t){i.uniform1uiv(this.addr,t)}function Fx(i,t){i.uniform2uiv(this.addr,t)}function kx(i,t){i.uniform3uiv(this.addr,t)}function Ux(i,t){i.uniform4uiv(this.addr,t)}function Nx(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||up,r[a])}function Bx(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fp,r[a])}function zx(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||pp,r[a])}function Ox(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dp,r[a])}function Hx(i){switch(i){case 5126:return bx;case 35664:return Ex;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Dx;case 5125:return Lx;case 36294:return Fx;case 36295:return kx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Ox}}var tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mx(e.type)}},eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hx(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function xf(i,t){i.seq.push(t),i.map[t.id]=t}function Vx(i,t,e){let n=i.name,s=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),a=Qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xf(e,c===void 0?new tu(o,i,t):new eu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new nu(o),xf(e,u)),e=u}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Vx(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function yf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gx=37297,Wx=0;function $x(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _f=new ze;function Xx(i){je._getMatrix(_f,je.workingColorSpace,i);let t=`mat3( ${_f.elements.map(e=>e.toFixed(4))} )`;switch(je.getTransfer(i)){case Vl:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$x(i.getShaderSource(t),a)}else return s}function qx(i,t){let e=Xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yx(i,t){let e;switch(t){case ku:e="Linear";break;case Uu:e="Reinhard";break;case Nu:e="Cineon";break;case wr:e="ACESFilmic";break;case Bu:e="AgX";break;case zu:e="Neutral";break;case Tm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yo=new F;function Zx(){je.getLuminanceCoefficients(Yo);let i=Yo.x.toFixed(4),t=Yo.y.toFixed(4),e=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function jx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qa(i){return i!==""}function bf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ef(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(Qx,ey)}var ty=new Map;function ey(i,t){let e=Ve[t];if(e===void 0){let n=ty.get(t);if(n!==void 0)e=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return iu(e)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(i){return i.replace(ny,iy)}function iy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===oo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ys&&(t="SHADOWMAP_TYPE_VSM"),t}function ry(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case la:case ca:t="ENVMAP_TYPE_CUBE";break;case Hl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ay(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ca:t="ENVMAP_MODE_REFRACTION";break}return t}function oy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zf:t="ENVMAP_BLENDING_MULTIPLY";break;case Sm:t="ENVMAP_BLENDING_MIX";break;case wm:t="ENVMAP_BLENDING_ADD";break}return t}function ly(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function cy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sy(e),c=ry(e),h=ay(e),u=oy(e),d=ly(e),f=Jx(e),g=jx(r),x=s.createProgram(),m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qa).join(`
`),p.length>0&&(p+=`
`)):(m=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),p=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ns?"#define TONE_MAPPING":"",e.toneMapping!==Ns?Ve.tonemapping_pars_fragment:"",e.toneMapping!==Ns?Yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qa).join(`
`)),a=iu(a),a=bf(a,e),a=Ef(a,e),o=iu(o),o=bf(o,e),o=Ef(o,e),a=Sf(a),o=Sf(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=A+m+a,M=A+p+o,$=yf(s,s.VERTEX_SHADER,w),I=yf(s,s.FRAGMENT_SHADER,M);s.attachShader(x,$),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function B(D){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog($).trim(),tt=s.getShaderInfoLog(I).trim(),ft=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ft=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,$,I);else{let pt=Mf(s,$,"vertex"),st=Mf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+pt+`
`+st)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(N===""||tt==="")&&(K=!1);K&&(D.diagnostics={runnable:ft,programLog:Z,vertexShader:{log:N,prefix:m},fragmentShader:{log:tt,prefix:p}})}s.deleteShader($),s.deleteShader(I),V=new aa(s,x),S=Kx(s,x)}let V;this.getUniforms=function(){return V===void 0&&B(this),V};let S;this.getAttributes=function(){return S===void 0&&B(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Gx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=$,this.fragmentShader=I,this}var hy=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ru(t),e.set(t,n)),n}},ru=class{constructor(t){this.id=hy++,this.code=t,this.usedTimes=0}};function uy(i,t,e,n,s,r,a){let o=new Qa,l=new su,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,D,Z,N){let tt=Z.fog,ft=N.geometry,K=S.isMeshStandardMaterial?Z.environment:null,pt=(S.isMeshStandardMaterial?e:t).get(S.envMap||K),st=pt&&pt.mapping===Hl?pt.image.height:null,bt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let zt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Zt=zt!==void 0?zt.length:0,ie=0;ft.morphAttributes.position!==void 0&&(ie=1),ft.morphAttributes.normal!==void 0&&(ie=2),ft.morphAttributes.color!==void 0&&(ie=3);let Ae,ot,Ut,te;if(bt){let wt=es[bt];Ae=wt.vertexShader,ot=wt.fragmentShader}else Ae=S.vertexShader,ot=S.fragmentShader,l.update(S),Ut=l.getVertexShaderID(S),te=l.getFragmentShaderID(S);let Et=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),oe=N.isInstancedMesh===!0,le=N.isBatchedMesh===!0,we=!!S.map,vt=!!S.matcap,Tt=!!pt,U=!!S.aoMap,Vt=!!S.lightMap,At=!!S.bumpMap,jt=!!S.normalMap,z=!!S.displacementMap,et=!!S.emissiveMap,C=!!S.metalnessMap,y=!!S.roughnessMap,v=S.anisotropy>0,P=S.clearcoat>0,L=S.dispersion>0,X=S.iridescence>0,O=S.sheen>0,nt=S.transmission>0,lt=v&&!!S.anisotropyMap,gt=P&&!!S.clearcoatMap,at=P&&!!S.clearcoatNormalMap,ct=P&&!!S.clearcoatRoughnessMap,yt=X&&!!S.iridescenceMap,Gt=X&&!!S.iridescenceThicknessMap,Qt=O&&!!S.sheenColorMap,Pt=O&&!!S.sheenRoughnessMap,me=!!S.specularMap,fe=!!S.specularColorMap,qt=!!S.specularIntensityMap,G=nt&&!!S.transmissionMap,Jt=nt&&!!S.thicknessMap,rt=!!S.gradientMap,_t=!!S.alphaMap,ce=S.alphaTest>0,Yt=!!S.alphaHash,Me=!!S.extensions,cn=Ns;S.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(cn=i.toneMapping);let on={shaderID:bt,shaderType:S.type,shaderName:S.name,vertexShader:Ae,fragmentShader:ot,defines:S.defines,customVertexShaderID:Ut,customFragmentShaderID:te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:le,batchingColor:le&&N._colorsTexture!==null,instancing:oe,instancingColor:oe&&N.instanceColor!==null,instancingMorph:oe&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ya,alphaToCoverage:!!S.alphaToCoverage,map:we,matcap:vt,envMap:Tt,envMapMode:Tt&&pt.mapping,envMapCubeUVHeight:st,aoMap:U,lightMap:Vt,bumpMap:At,normalMap:jt,displacementMap:d&&z,emissiveMap:et,normalMapObjectSpace:jt&&S.normalMapType===Pm,normalMapTangentSpace:jt&&S.normalMapType===qu,metalnessMap:C,roughnessMap:y,anisotropy:v,anisotropyMap:lt,clearcoat:P,clearcoatMap:gt,clearcoatNormalMap:at,clearcoatRoughnessMap:ct,dispersion:L,iridescence:X,iridescenceMap:yt,iridescenceThicknessMap:Gt,sheen:O,sheenColorMap:Qt,sheenRoughnessMap:Pt,specularMap:me,specularColorMap:fe,specularIntensityMap:qt,transmission:nt,transmissionMap:G,thicknessMap:Jt,gradientMap:rt,opaque:S.transparent===!1&&S.blending===ia&&S.alphaToCoverage===!1,alphaMap:_t,alphaTest:ce,alphaHash:Yt,combine:S.combine,mapUv:we&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:Vt&&x(S.lightMap.channel),bumpMapUv:At&&x(S.bumpMap.channel),normalMapUv:jt&&x(S.normalMap.channel),displacementMapUv:z&&x(S.displacementMap.channel),emissiveMapUv:et&&x(S.emissiveMap.channel),metalnessMapUv:C&&x(S.metalnessMap.channel),roughnessMapUv:y&&x(S.roughnessMap.channel),anisotropyMapUv:lt&&x(S.anisotropyMap.channel),clearcoatMapUv:gt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(S.sheenRoughnessMap.channel),specularMapUv:me&&x(S.specularMap.channel),specularColorMapUv:fe&&x(S.specularColorMap.channel),specularIntensityMapUv:qt&&x(S.specularIntensityMap.channel),transmissionMapUv:G&&x(S.transmissionMap.channel),thicknessMapUv:Jt&&x(S.thicknessMap.channel),alphaMapUv:_t&&x(S.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(jt||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!ft.attributes.uv&&(we||_t),fog:!!tt,useFog:S.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ue,skinning:N.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Zt,morphTextureStride:ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:cn,decodeVideoTexture:we&&S.map.isVideoTexture===!0&&je.getTransfer(S.map.colorSpace)===ln,decodeVideoTextureEmissive:et&&S.emissiveMap.isVideoTexture===!0&&je.getTransfer(S.emissiveMap.colorSpace)===ln,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Hn,flipSided:S.side===jn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Me&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&S.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return on.vertexUv1s=c.has(1),on.vertexUv2s=c.has(2),on.vertexUv3s=c.has(3),c.clear(),on}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(A(b,S),w(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function A(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function w(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let b=g[S.type],D;if(b){let Z=es[b];D=Ji.clone(Z.uniforms)}else D=S.uniforms;return D}function $(S,b){let D;for(let Z=0,N=h.length;Z<N;Z++){let tt=h[Z];if(tt.cacheKey===b){D=tt,++D.usedTimes;break}}return D===void 0&&(D=new cy(i,b,S,r),h.push(D)),D}function I(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function B(S){l.remove(S)}function V(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:$,releaseProgram:I,releaseShaderCache:B,programs:h,dispose:V}}function dy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Tf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Af(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||fy),n.length>1&&n.sort(d||Tf),s.length>1&&s.sort(d||Tf)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function py(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Af,i.set(n,[a])):s>=r.length?(a=new Af,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function my(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new pe};break;case"SpotLight":e={position:new F,direction:new F,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function gy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vy=0;function xy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yy(i){let t=new my,e=gy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new De,a=new De;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,A=0,w=0,M=0,$=0,I=0,B=0;c.sort(xy);for(let S=0,b=c.length;S<b;S++){let D=c[S],Z=D.color,N=D.intensity,tt=D.distance,ft=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=Z.r*N,u+=Z.g*N,d+=Z.b*N;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],N);B++}else if(D.isDirectionalLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let pt=D.shadow,st=e.get(D);st.shadowIntensity=pt.intensity,st.shadowBias=pt.bias,st.shadowNormalBias=pt.normalBias,st.shadowRadius=pt.radius,st.shadowMapSize=pt.mapSize,n.directionalShadow[f]=st,n.directionalShadowMap[f]=ft,n.directionalShadowMatrix[f]=D.shadow.matrix,A++}n.directional[f]=K,f++}else if(D.isSpotLight){let K=t.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(Z).multiplyScalar(N),K.distance=tt,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[x]=K;let pt=D.shadow;if(D.map&&(n.spotLightMap[$]=D.map,$++,pt.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[x]=pt.matrix,D.castShadow){let st=e.get(D);st.shadowIntensity=pt.intensity,st.shadowBias=pt.bias,st.shadowNormalBias=pt.normalBias,st.shadowRadius=pt.radius,st.shadowMapSize=pt.mapSize,n.spotShadow[x]=st,n.spotShadowMap[x]=ft,M++}x++}else if(D.isRectAreaLight){let K=t.get(D);K.color.copy(Z).multiplyScalar(N),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=K,m++}else if(D.isPointLight){let K=t.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let pt=D.shadow,st=e.get(D);st.shadowIntensity=pt.intensity,st.shadowBias=pt.bias,st.shadowNormalBias=pt.normalBias,st.shadowRadius=pt.radius,st.shadowMapSize=pt.mapSize,st.shadowCameraNear=pt.camera.near,st.shadowCameraFar=pt.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=ft,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=K,g++}else if(D.isHemisphereLight){let K=t.get(D);K.skyColor.copy(D.color).multiplyScalar(N),K.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[p]=K,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let V=n.hash;(V.directionalLength!==f||V.pointLength!==g||V.spotLength!==x||V.rectAreaLength!==m||V.hemiLength!==p||V.numDirectionalShadows!==A||V.numPointShadows!==w||V.numSpotShadows!==M||V.numSpotMaps!==$||V.numLightProbes!==B)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+$-I,n.spotLightMap.length=$,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=B,V.directionalLength=f,V.pointLength=g,V.spotLength=x,V.rectAreaLength=m,V.hemiLength=p,V.numDirectionalShadows=A,V.numPointShadows=w,V.numSpotShadows=M,V.numSpotMaps=$,V.numLightProbes=B,n.version=vy++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let w=c[p];if(w.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(w.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Rf(i){let t=new yy(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _y(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Rf(i),t.set(s,[o])):r>=a.length?(o=new Rf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var au=class extends as{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ou=class extends as{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`;function Ey(i,t,e){let n=new to,s=new Ct,r=new Ct,a=new un,o=new au({depthPacking:Cm}),l=new ou,c={},h=e.maxTextureSize,u={[rs]:jn,[jn]:rs,[Hn]:Hn},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:My,fragmentShader:by}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new xn;g.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yf;let p=this.type;this.render=function(I,B,V){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Vn),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let N=p!==ys&&this.type===ys,tt=p===ys&&this.type!==ys;for(let ft=0,K=I.length;ft<K;ft++){let pt=I[ft],st=pt.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let bt=st.getFrameExtents();if(s.multiply(bt),r.copy(st.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/bt.x),s.x=r.x*bt.x,st.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/bt.y),s.y=r.y*bt.y,st.mapSize.y=r.y)),st.map===null||N===!0||tt===!0){let Zt=this.type!==ys?{minFilter:oi,magFilter:oi}:{};st.map!==null&&st.map.dispose(),st.map=new yi(s.x,s.y,Zt),st.map.texture.name=pt.name+".shadowMap",st.camera.updateProjectionMatrix()}i.setRenderTarget(st.map),i.clear();let zt=st.getViewportCount();for(let Zt=0;Zt<zt;Zt++){let ie=st.getViewport(Zt);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),Z.viewport(a),st.updateMatrices(pt,Zt),n=st.getFrustum(),M(B,V,st.camera,pt,this.type)}st.isPointLightShadow!==!0&&this.type===ys&&A(st,V),st.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,D)};function A(I,B){let V=t.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new yi(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(B,null,V,d,x,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(B,null,V,f,x,null)}function w(I,B,V,S){let b=null,D=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(D!==void 0)b=D;else if(b=V.isPointLight===!0?l:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let Z=b.uuid,N=B.uuid,tt=c[Z];tt===void 0&&(tt={},c[Z]=tt);let ft=tt[N];ft===void 0&&(ft=b.clone(),tt[N]=ft,B.addEventListener("dispose",$)),b=ft}if(b.visible=B.visible,b.wireframe=B.wireframe,S===ys?b.side=B.shadowSide!==null?B.shadowSide:B.side:b.side=B.shadowSide!==null?B.shadowSide:u[B.side],b.alphaMap=B.alphaMap,b.alphaTest=B.alphaTest,b.map=B.map,b.clipShadows=B.clipShadows,b.clippingPlanes=B.clippingPlanes,b.clipIntersection=B.clipIntersection,b.displacementMap=B.displacementMap,b.displacementScale=B.displacementScale,b.displacementBias=B.displacementBias,b.wireframeLinewidth=B.wireframeLinewidth,b.linewidth=B.linewidth,V.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Z=i.properties.get(b);Z.light=V}return b}function M(I,B,V,S,b){if(I.visible===!1)return;if(I.layers.test(B.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===ys)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);let N=t.update(I),tt=I.material;if(Array.isArray(tt)){let ft=N.groups;for(let K=0,pt=ft.length;K<pt;K++){let st=ft[K],bt=tt[st.materialIndex];if(bt&&bt.visible){let zt=w(I,bt,S,b);I.onBeforeShadow(i,I,B,V,N,zt,st),i.renderBufferDirect(V,null,N,zt,I,st),I.onAfterShadow(i,I,B,V,N,zt,st)}}}else if(tt.visible){let ft=w(I,tt,S,b);I.onBeforeShadow(i,I,B,V,N,ft,null),i.renderBufferDirect(V,null,N,ft,I,null),I.onAfterShadow(i,I,B,V,N,ft,null)}}let Z=I.children;for(let N=0,tt=Z.length;N<tt;N++)M(Z[N],B,V,S,b)}function $(I){I.target.removeEventListener("dispose",$);for(let V in c){let S=c[V],b=I.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Sy={[hh]:uh,[dh]:mh,[fh]:gh,[oa]:ph,[uh]:hh,[mh]:dh,[gh]:fh,[ph]:oa};function wy(i,t){function e(){let G=!1,Jt=new un,rt=null,_t=new un(0,0,0,0);return{setMask:function(ce){rt!==ce&&!G&&(i.colorMask(ce,ce,ce,ce),rt=ce)},setLocked:function(ce){G=ce},setClear:function(ce,Yt,Me,cn,on){on===!0&&(ce*=cn,Yt*=cn,Me*=cn),Jt.set(ce,Yt,Me,cn),_t.equals(Jt)===!1&&(i.clearColor(ce,Yt,Me,cn),_t.copy(Jt))},reset:function(){G=!1,rt=null,_t.set(-1,0,0,0)}}}function n(){let G=!1,Jt=!1,rt=null,_t=null,ce=null;return{setReversed:function(Yt){if(Jt!==Yt){let Me=t.get("EXT_clip_control");Jt?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT);let cn=ce;ce=null,this.setClear(cn)}Jt=Yt},getReversed:function(){return Jt},setTest:function(Yt){Yt?Et(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Yt){rt!==Yt&&!G&&(i.depthMask(Yt),rt=Yt)},setFunc:function(Yt){if(Jt&&(Yt=Sy[Yt]),_t!==Yt){switch(Yt){case hh:i.depthFunc(i.NEVER);break;case uh:i.depthFunc(i.ALWAYS);break;case dh:i.depthFunc(i.LESS);break;case oa:i.depthFunc(i.LEQUAL);break;case fh:i.depthFunc(i.EQUAL);break;case ph:i.depthFunc(i.GEQUAL);break;case mh:i.depthFunc(i.GREATER);break;case gh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Yt}},setLocked:function(Yt){G=Yt},setClear:function(Yt){ce!==Yt&&(Jt&&(Yt=1-Yt),i.clearDepth(Yt),ce=Yt)},reset:function(){G=!1,rt=null,_t=null,ce=null,Jt=!1}}}function s(){let G=!1,Jt=null,rt=null,_t=null,ce=null,Yt=null,Me=null,cn=null,on=null;return{setTest:function(wt){G||(wt?Et(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(wt){Jt!==wt&&!G&&(i.stencilMask(wt),Jt=wt)},setFunc:function(wt,Je,ee){(rt!==wt||_t!==Je||ce!==ee)&&(i.stencilFunc(wt,Je,ee),rt=wt,_t=Je,ce=ee)},setOp:function(wt,Je,ee){(Yt!==wt||Me!==Je||cn!==ee)&&(i.stencilOp(wt,Je,ee),Yt=wt,Me=Je,cn=ee)},setLocked:function(wt){G=wt},setClear:function(wt){on!==wt&&(i.clearStencil(wt),on=wt)},reset:function(){G=!1,Jt=null,rt=null,_t=null,ce=null,Yt=null,Me=null,cn=null,on=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,A=null,w=null,M=null,$=null,I=null,B=new pe(0,0,0),V=0,S=!1,b=null,D=null,Z=null,N=null,tt=null,ft=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,pt=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(st)[1]),K=pt>=1):st.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),K=pt>=2);let bt=null,zt={},Zt=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),Ae=new un().fromArray(Zt),ot=new un().fromArray(ie);function Ut(G,Jt,rt,_t){let ce=new Uint8Array(4),Yt=i.createTexture();i.bindTexture(G,Yt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<rt;Me++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Jt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(Jt+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return Yt}let te={};te[i.TEXTURE_2D]=Ut(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),a.setFunc(oa),At(!1),jt(Pd),Et(i.CULL_FACE),U(Vn);function Et(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function ue(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function oe(G,Jt){return u[G]!==Jt?(i.bindFramebuffer(G,Jt),u[G]=Jt,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Jt),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Jt),!0):!1}function le(G,Jt){let rt=f,_t=!1;if(G){rt=d.get(Jt),rt===void 0&&(rt=[],d.set(Jt,rt));let ce=G.textures;if(rt.length!==ce.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Yt=0,Me=ce.length;Yt<Me;Yt++)rt[Yt]=i.COLOR_ATTACHMENT0+Yt;rt.length=ce.length,_t=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,_t=!0);_t&&i.drawBuffers(rt)}function we(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let vt={[ki]:i.FUNC_ADD,[hm]:i.FUNC_SUBTRACT,[um]:i.FUNC_REVERSE_SUBTRACT};vt[dm]=i.MIN,vt[fm]=i.MAX;let Tt={[xa]:i.ZERO,[pm]:i.ONE,[mm]:i.SRC_COLOR,[lh]:i.SRC_ALPHA,[ym]:i.SRC_ALPHA_SATURATE,[Ol]:i.DST_COLOR,[zl]:i.DST_ALPHA,[gm]:i.ONE_MINUS_SRC_COLOR,[ch]:i.ONE_MINUS_SRC_ALPHA,[xm]:i.ONE_MINUS_DST_COLOR,[vm]:i.ONE_MINUS_DST_ALPHA,[_m]:i.CONSTANT_COLOR,[Mm]:i.ONE_MINUS_CONSTANT_COLOR,[bm]:i.CONSTANT_ALPHA,[Em]:i.ONE_MINUS_CONSTANT_ALPHA};function U(G,Jt,rt,_t,ce,Yt,Me,cn,on,wt){if(G===Vn){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&(Et(i.BLEND),x=!0),G!==Fu){if(G!==m||wt!==S){if((p!==ki||M!==ki)&&(i.blendEquation(i.FUNC_ADD),p=ki,M=ki),wt)switch(G){case ia:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Id:i.blendFunc(i.ONE,i.ONE);break;case Dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ld:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Id:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ld:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}A=null,w=null,$=null,I=null,B.set(0,0,0),V=0,m=G,S=wt}return}ce=ce||Jt,Yt=Yt||rt,Me=Me||_t,(Jt!==p||ce!==M)&&(i.blendEquationSeparate(vt[Jt],vt[ce]),p=Jt,M=ce),(rt!==A||_t!==w||Yt!==$||Me!==I)&&(i.blendFuncSeparate(Tt[rt],Tt[_t],Tt[Yt],Tt[Me]),A=rt,w=_t,$=Yt,I=Me),(cn.equals(B)===!1||on!==V)&&(i.blendColor(cn.r,cn.g,cn.b,on),B.copy(cn),V=on),m=G,S=!1}function Vt(G,Jt){G.side===Hn?ue(i.CULL_FACE):Et(i.CULL_FACE);let rt=G.side===jn;Jt&&(rt=!rt),At(rt),G.blending===ia&&G.transparent===!1?U(Vn):U(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let _t=G.stencilWrite;o.setTest(_t),_t&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),et(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(G){b!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),b=G)}function jt(G){G!==lm?(Et(i.CULL_FACE),G!==D&&(G===Pd?i.cullFace(i.BACK):G===cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),D=G}function z(G){G!==Z&&(K&&i.lineWidth(G),Z=G)}function et(G,Jt,rt){G?(Et(i.POLYGON_OFFSET_FILL),(N!==Jt||tt!==rt)&&(i.polygonOffset(Jt,rt),N=Jt,tt=rt)):ue(i.POLYGON_OFFSET_FILL)}function C(G){G?Et(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function y(G){G===void 0&&(G=i.TEXTURE0+ft-1),bt!==G&&(i.activeTexture(G),bt=G)}function v(G,Jt,rt){rt===void 0&&(bt===null?rt=i.TEXTURE0+ft-1:rt=bt);let _t=zt[rt];_t===void 0&&(_t={type:void 0,texture:void 0},zt[rt]=_t),(_t.type!==G||_t.texture!==Jt)&&(bt!==rt&&(i.activeTexture(rt),bt=rt),i.bindTexture(G,Jt||te[G]),_t.type=G,_t.texture=Jt)}function P(){let G=zt[bt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function L(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function O(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qt(G){Ae.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Ae.copy(G))}function Pt(G){ot.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ot.copy(G))}function me(G,Jt){let rt=c.get(Jt);rt===void 0&&(rt=new WeakMap,c.set(Jt,rt));let _t=rt.get(G);_t===void 0&&(_t=i.getUniformBlockIndex(Jt,G.name),rt.set(G,_t))}function fe(G,Jt){let _t=c.get(Jt).get(G);l.get(Jt)!==_t&&(i.uniformBlockBinding(Jt,_t,G.__bindingPointIndex),l.set(Jt,_t))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},bt=null,zt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,A=null,w=null,M=null,$=null,I=null,B=new pe(0,0,0),V=0,S=!1,b=null,D=null,Z=null,N=null,tt=null,Ae.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:ue,bindFramebuffer:oe,drawBuffers:le,useProgram:we,setBlending:U,setMaterial:Vt,setFlipSided:At,setCullFace:jt,setLineWidth:z,setPolygonOffset:et,setScissorTest:C,activeTexture:y,bindTexture:v,unbindTexture:P,compressedTexImage2D:L,compressedTexImage3D:X,texImage2D:yt,texImage3D:Gt,updateUBOMapping:me,uniformBlockBinding:fe,texStorage2D:at,texStorage3D:ct,texSubImage2D:O,texSubImage3D:nt,compressedTexSubImage2D:lt,compressedTexSubImage3D:gt,scissor:Qt,viewport:Pt,reset:qt}}function Cf(i,t,e,n){let s=Ty(n);switch(e){case tp:return i*t;case np:return i*t;case ip:return i*t*2;case Gu:return i*t/s.components*s.byteLength;case Wu:return i*t/s.components*s.byteLength;case sp:return i*t*2/s.components*s.byteLength;case $u:return i*t*2/s.components*s.byteLength;case ep:return i*t*3/s.components*s.byteLength;case Ti:return i*t*4/s.components*s.byteLength;case Xu:return i*t*4/s.components*s.byteLength;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mh:case Eh:return Math.max(i,16)*Math.max(t,8)/4;case _h:case bh:return Math.max(i,8)*Math.max(t,8)/2;case Sh:case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case Hh:case Vh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rp:case Gh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wh:case $h:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ty(i){switch(i){case Xi:case jf:return{byteLength:1,components:1};case ja:case Kf:case cs:return{byteLength:2,components:1};case Hu:case Vu:return{byteLength:2,components:4};case gr:case Ou:case ss:return{byteLength:4,components:1};case Qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ay(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,v){return f?new OffscreenCanvas(y,v):gl("canvas")}function x(y,v,P){let L=1,X=C(y);if((X.width>P||X.height>P)&&(L=P/Math.max(X.width,X.height)),L<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let O=Math.floor(L*X.width),nt=Math.floor(L*X.height);u===void 0&&(u=g(O,nt));let lt=v?g(O,nt):u;return lt.width=O,lt.height=nt,lt.getContext("2d").drawImage(y,0,0,O,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+O+"x"+nt+")."),lt}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){i.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(y,v,P,L,X=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let O=v;if(v===i.RED&&(P===i.FLOAT&&(O=i.R32F),P===i.HALF_FLOAT&&(O=i.R16F),P===i.UNSIGNED_BYTE&&(O=i.R8)),v===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(O=i.R8UI),P===i.UNSIGNED_SHORT&&(O=i.R16UI),P===i.UNSIGNED_INT&&(O=i.R32UI),P===i.BYTE&&(O=i.R8I),P===i.SHORT&&(O=i.R16I),P===i.INT&&(O=i.R32I)),v===i.RG&&(P===i.FLOAT&&(O=i.RG32F),P===i.HALF_FLOAT&&(O=i.RG16F),P===i.UNSIGNED_BYTE&&(O=i.RG8)),v===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(O=i.RG8UI),P===i.UNSIGNED_SHORT&&(O=i.RG16UI),P===i.UNSIGNED_INT&&(O=i.RG32UI),P===i.BYTE&&(O=i.RG8I),P===i.SHORT&&(O=i.RG16I),P===i.INT&&(O=i.RG32I)),v===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(O=i.RGB8UI),P===i.UNSIGNED_SHORT&&(O=i.RGB16UI),P===i.UNSIGNED_INT&&(O=i.RGB32UI),P===i.BYTE&&(O=i.RGB8I),P===i.SHORT&&(O=i.RGB16I),P===i.INT&&(O=i.RGB32I)),v===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),P===i.UNSIGNED_INT&&(O=i.RGBA32UI),P===i.BYTE&&(O=i.RGBA8I),P===i.SHORT&&(O=i.RGBA16I),P===i.INT&&(O=i.RGBA32I)),v===i.RGB&&P===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),v===i.RGBA){let nt=X?Vl:je.getTransfer(L);P===i.FLOAT&&(O=i.RGBA32F),P===i.HALF_FLOAT&&(O=i.RGBA16F),P===i.UNSIGNED_BYTE&&(O=nt===ln?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function M(y,v){let P;return y?v===null||v===gr||v===zs?P=i.DEPTH24_STENCIL8:v===ss?P=i.DEPTH32F_STENCIL8:v===ja&&(P=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===gr||v===zs?P=i.DEPTH_COMPONENT24:v===ss?P=i.DEPTH_COMPONENT32F:v===ja&&(P=i.DEPTH_COMPONENT16),P}function $(y,v){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==oi&&y.minFilter!==is?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function I(y){let v=y.target;v.removeEventListener("dispose",I),V(v),v.isVideoTexture&&h.delete(v)}function B(y){let v=y.target;v.removeEventListener("dispose",B),b(v)}function V(y){let v=n.get(y);if(v.__webglInit===void 0)return;let P=y.source,L=d.get(P);if(L){let X=L[v.__cacheKey];X.usedTimes--,X.usedTimes===0&&S(y),Object.keys(L).length===0&&d.delete(P)}n.remove(y)}function S(y){let v=n.get(y);i.deleteTexture(v.__webglTexture);let P=y.source,L=d.get(P);delete L[v.__cacheKey],a.memory.textures--}function b(y){let v=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(v.__webglFramebuffer[L]))for(let X=0;X<v.__webglFramebuffer[L].length;X++)i.deleteFramebuffer(v.__webglFramebuffer[L][X]);else i.deleteFramebuffer(v.__webglFramebuffer[L]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[L])}else{if(Array.isArray(v.__webglFramebuffer))for(let L=0;L<v.__webglFramebuffer.length;L++)i.deleteFramebuffer(v.__webglFramebuffer[L]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let L=0;L<v.__webglColorRenderbuffer.length;L++)v.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[L]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let P=y.textures;for(let L=0,X=P.length;L<X;L++){let O=n.get(P[L]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(P[L])}n.remove(y)}let D=0;function Z(){D=0}function N(){let y=D;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),D+=1,y}function tt(y){let v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function ft(y,v){let P=n.get(y);if(y.isVideoTexture&&z(y),y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){let L=y.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(P,y,v);return}}e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+v)}function K(y,v){let P=n.get(y);if(y.version>0&&P.__version!==y.version){ot(P,y,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+v)}function pt(y,v){let P=n.get(y);if(y.version>0&&P.__version!==y.version){ot(P,y,v);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+v)}function st(y,v){let P=n.get(y);if(y.version>0&&P.__version!==y.version){Ut(P,y,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+v)}let bt={[Ai]:i.REPEAT,[pr]:i.CLAMP_TO_EDGE,[yh]:i.MIRRORED_REPEAT},zt={[oi]:i.NEAREST,[Am]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[is]:i.LINEAR,[wc]:i.LINEAR_MIPMAP_NEAREST,[mr]:i.LINEAR_MIPMAP_LINEAR},Zt={[Im]:i.NEVER,[Nm]:i.ALWAYS,[Dm]:i.LESS,[ap]:i.LEQUAL,[Lm]:i.EQUAL,[Um]:i.GEQUAL,[Fm]:i.GREATER,[km]:i.NOTEQUAL};function ie(y,v){if(v.type===ss&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===is||v.magFilter===wc||v.magFilter===Ro||v.magFilter===mr||v.minFilter===is||v.minFilter===wc||v.minFilter===Ro||v.minFilter===mr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,bt[v.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,bt[v.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,bt[v.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,zt[v.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,zt[v.minFilter]),v.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Zt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===oi||v.minFilter!==Ro&&v.minFilter!==mr||v.type===ss&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ae(y,v){let P=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",I));let L=v.source,X=d.get(L);X===void 0&&(X={},d.set(L,X));let O=tt(v);if(O!==y.__cacheKey){X[O]===void 0&&(X[O]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),X[O].usedTimes++;let nt=X[y.__cacheKey];nt!==void 0&&(X[y.__cacheKey].usedTimes--,nt.usedTimes===0&&S(v)),y.__cacheKey=O,y.__webglTexture=X[O].texture}return P}function ot(y,v,P){let L=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(L=i.TEXTURE_3D);let X=Ae(y,v),O=v.source;e.bindTexture(L,y.__webglTexture,i.TEXTURE0+P);let nt=n.get(O);if(O.version!==nt.__version||X===!0){e.activeTexture(i.TEXTURE0+P);let lt=je.getPrimaries(je.workingColorSpace),gt=v.colorSpace===Us?null:je.getPrimaries(v.colorSpace),at=v.colorSpace===Us||lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let ct=x(v.image,!1,s.maxTextureSize);ct=et(v,ct);let yt=r.convert(v.format,v.colorSpace),Gt=r.convert(v.type),Qt=w(v.internalFormat,yt,Gt,v.colorSpace,v.isVideoTexture);ie(L,v);let Pt,me=v.mipmaps,fe=v.isVideoTexture!==!0,qt=nt.__version===void 0||X===!0,G=O.dataReady,Jt=$(v,ct);if(v.isDepthTexture)Qt=M(v.format===Os,v.type),qt&&(fe?e.texStorage2D(i.TEXTURE_2D,1,Qt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Qt,ct.width,ct.height,0,yt,Gt,null));else if(v.isDataTexture)if(me.length>0){fe&&qt&&e.texStorage2D(i.TEXTURE_2D,Jt,Qt,me[0].width,me[0].height);for(let rt=0,_t=me.length;rt<_t;rt++)Pt=me[rt],fe?G&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Pt.width,Pt.height,yt,Gt,Pt.data):e.texImage2D(i.TEXTURE_2D,rt,Qt,Pt.width,Pt.height,0,yt,Gt,Pt.data);v.generateMipmaps=!1}else fe?(qt&&e.texStorage2D(i.TEXTURE_2D,Jt,Qt,ct.width,ct.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,yt,Gt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Qt,ct.width,ct.height,0,yt,Gt,ct.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){fe&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Qt,me[0].width,me[0].height,ct.depth);for(let rt=0,_t=me.length;rt<_t;rt++)if(Pt=me[rt],v.format!==Ti)if(yt!==null)if(fe){if(G)if(v.layerUpdates.size>0){let ce=Cf(Pt.width,Pt.height,v.format,v.type);for(let Yt of v.layerUpdates){let Me=Pt.data.subarray(Yt*ce/Pt.data.BYTES_PER_ELEMENT,(Yt+1)*ce/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Yt,Pt.width,Pt.height,1,yt,Me)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Pt.width,Pt.height,ct.depth,yt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Qt,Pt.width,Pt.height,ct.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,Pt.width,Pt.height,ct.depth,yt,Gt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Qt,Pt.width,Pt.height,ct.depth,0,yt,Gt,Pt.data)}else{fe&&qt&&e.texStorage2D(i.TEXTURE_2D,Jt,Qt,me[0].width,me[0].height);for(let rt=0,_t=me.length;rt<_t;rt++)Pt=me[rt],v.format!==Ti?yt!==null?fe?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,Pt.width,Pt.height,yt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Qt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?G&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,Pt.width,Pt.height,yt,Gt,Pt.data):e.texImage2D(i.TEXTURE_2D,rt,Qt,Pt.width,Pt.height,0,yt,Gt,Pt.data)}else if(v.isDataArrayTexture)if(fe){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Qt,ct.width,ct.height,ct.depth),G)if(v.layerUpdates.size>0){let rt=Cf(ct.width,ct.height,v.format,v.type);for(let _t of v.layerUpdates){let ce=ct.data.subarray(_t*rt/ct.data.BYTES_PER_ELEMENT,(_t+1)*rt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,ct.width,ct.height,1,yt,Gt,ce)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,yt,Gt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Qt,ct.width,ct.height,ct.depth,0,yt,Gt,ct.data);else if(v.isData3DTexture)fe?(qt&&e.texStorage3D(i.TEXTURE_3D,Jt,Qt,ct.width,ct.height,ct.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,yt,Gt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Qt,ct.width,ct.height,ct.depth,0,yt,Gt,ct.data);else if(v.isFramebufferTexture){if(qt)if(fe)e.texStorage2D(i.TEXTURE_2D,Jt,Qt,ct.width,ct.height);else{let rt=ct.width,_t=ct.height;for(let ce=0;ce<Jt;ce++)e.texImage2D(i.TEXTURE_2D,ce,Qt,rt,_t,0,yt,Gt,null),rt>>=1,_t>>=1}}else if(me.length>0){if(fe&&qt){let rt=C(me[0]);e.texStorage2D(i.TEXTURE_2D,Jt,Qt,rt.width,rt.height)}for(let rt=0,_t=me.length;rt<_t;rt++)Pt=me[rt],fe?G&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,yt,Gt,Pt):e.texImage2D(i.TEXTURE_2D,rt,Qt,yt,Gt,Pt);v.generateMipmaps=!1}else if(fe){if(qt){let rt=C(ct);e.texStorage2D(i.TEXTURE_2D,Jt,Qt,rt.width,rt.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Gt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Qt,yt,Gt,ct);m(v)&&p(L),nt.__version=O.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function Ut(y,v,P){if(v.image.length!==6)return;let L=Ae(y,v),X=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+P);let O=n.get(X);if(X.version!==O.__version||L===!0){e.activeTexture(i.TEXTURE0+P);let nt=je.getPrimaries(je.workingColorSpace),lt=v.colorSpace===Us?null:je.getPrimaries(v.colorSpace),gt=v.colorSpace===Us||nt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,ct=v.image[0]&&v.image[0].isDataTexture,yt=[];for(let _t=0;_t<6;_t++)!at&&!ct?yt[_t]=x(v.image[_t],!0,s.maxCubemapSize):yt[_t]=ct?v.image[_t].image:v.image[_t],yt[_t]=et(v,yt[_t]);let Gt=yt[0],Qt=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type),me=w(v.internalFormat,Qt,Pt,v.colorSpace),fe=v.isVideoTexture!==!0,qt=O.__version===void 0||L===!0,G=X.dataReady,Jt=$(v,Gt);ie(i.TEXTURE_CUBE_MAP,v);let rt;if(at){fe&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,me,Gt.width,Gt.height);for(let _t=0;_t<6;_t++){rt=yt[_t].mipmaps;for(let ce=0;ce<rt.length;ce++){let Yt=rt[ce];v.format!==Ti?Qt!==null?fe?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ce,0,0,Yt.width,Yt.height,Qt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ce,me,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ce,0,0,Yt.width,Yt.height,Qt,Pt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ce,me,Yt.width,Yt.height,0,Qt,Pt,Yt.data)}}}else{if(rt=v.mipmaps,fe&&qt){rt.length>0&&Jt++;let _t=C(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,me,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(ct){fe?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,yt[_t].width,yt[_t].height,Qt,Pt,yt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,me,yt[_t].width,yt[_t].height,0,Qt,Pt,yt[_t].data);for(let ce=0;ce<rt.length;ce++){let Me=rt[ce].image[_t].image;fe?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ce+1,0,0,Me.width,Me.height,Qt,Pt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ce+1,me,Me.width,Me.height,0,Qt,Pt,Me.data)}}else{fe?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Qt,Pt,yt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,me,Qt,Pt,yt[_t]);for(let ce=0;ce<rt.length;ce++){let Yt=rt[ce];fe?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ce+1,0,0,Qt,Pt,Yt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ce+1,me,Qt,Pt,Yt.image[_t])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),O.__version=X.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function te(y,v,P,L,X,O){let nt=r.convert(P.format,P.colorSpace),lt=r.convert(P.type),gt=w(P.internalFormat,nt,lt,P.colorSpace),at=n.get(v),ct=n.get(P);if(ct.__renderTarget=v,!at.__hasExternalTextures){let yt=Math.max(1,v.width>>O),Gt=Math.max(1,v.height>>O);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,O,gt,yt,Gt,v.depth,0,nt,lt,null):e.texImage2D(X,O,gt,yt,Gt,0,nt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),jt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,X,ct.__webglTexture,0,At(v)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,X,ct.__webglTexture,O),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(y,v,P){if(i.bindRenderbuffer(i.RENDERBUFFER,y),v.depthBuffer){let L=v.depthTexture,X=L&&L.isDepthTexture?L.type:null,O=M(v.stencilBuffer,X),nt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=At(v);jt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,O,v.width,v.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,O,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,O,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,y)}else{let L=v.textures;for(let X=0;X<L.length;X++){let O=L[X],nt=r.convert(O.format,O.colorSpace),lt=r.convert(O.type),gt=w(O.internalFormat,nt,lt,O.colorSpace),at=At(v);P&&jt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,gt,v.width,v.height):jt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,gt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,gt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(y,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=n.get(v.depthTexture);L.__renderTarget=v,(!L.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ft(v.depthTexture,0);let X=L.__webglTexture,O=At(v);if(v.depthTexture.format===sa)jt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(v.depthTexture.format===Os)jt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function oe(y){let v=n.get(y),P=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){let L=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),L){let X=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,L.removeEventListener("dispose",X)};L.addEventListener("dispose",X),v.__depthDisposeCallback=X}v.__boundDepthTexture=L}if(y.depthTexture&&!v.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");ue(v.__webglFramebuffer,y)}else if(P){v.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[L]),v.__webglDepthbuffer[L]===void 0)v.__webglDepthbuffer[L]=i.createRenderbuffer(),Et(v.__webglDepthbuffer[L],y,!1);else{let X=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=v.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,O)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Et(v.__webglDepthbuffer,y,!1);else{let L=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(y,v,P){let L=n.get(y);v!==void 0&&te(L.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&oe(y)}function we(y){let v=y.texture,P=n.get(y),L=n.get(v);y.addEventListener("dispose",B);let X=y.textures,O=y.isWebGLCubeRenderTarget===!0,nt=X.length>1;if(nt||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=v.version,a.memory.textures++),O){P.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer[lt]=[];for(let gt=0;gt<v.mipmaps.length;gt++)P.__webglFramebuffer[lt][gt]=i.createFramebuffer()}else P.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)P.__webglFramebuffer[lt]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(nt)for(let lt=0,gt=X.length;lt<gt;lt++){let at=n.get(X[lt]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&jt(y)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let lt=0;lt<X.length;lt++){let gt=X[lt];P.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[lt]);let at=r.convert(gt.format,gt.colorSpace),ct=r.convert(gt.type),yt=w(gt.internalFormat,at,ct,gt.colorSpace,y.isXRRenderTarget===!0),Gt=At(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,yt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,P.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(P.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),ie(i.TEXTURE_CUBE_MAP,v);for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0)for(let gt=0;gt<v.mipmaps.length;gt++)te(P.__webglFramebuffer[lt][gt],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else te(P.__webglFramebuffer[lt],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let lt=0,gt=X.length;lt<gt;lt++){let at=X[lt],ct=n.get(at);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),ie(i.TEXTURE_2D,at),te(P.__webglFramebuffer,y,at,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(at)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(lt=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,L.__webglTexture),ie(lt,v),v.mipmaps&&v.mipmaps.length>0)for(let gt=0;gt<v.mipmaps.length;gt++)te(P.__webglFramebuffer[gt],y,v,i.COLOR_ATTACHMENT0,lt,gt);else te(P.__webglFramebuffer,y,v,i.COLOR_ATTACHMENT0,lt,0);m(v)&&p(lt),e.unbindTexture()}y.depthBuffer&&oe(y)}function vt(y){let v=y.textures;for(let P=0,L=v.length;P<L;P++){let X=v[P];if(m(X)){let O=A(y),nt=n.get(X).__webglTexture;e.bindTexture(O,nt),p(O),e.unbindTexture()}}}let Tt=[],U=[];function Vt(y){if(y.samples>0){if(jt(y)===!1){let v=y.textures,P=y.width,L=y.height,X=i.COLOR_BUFFER_BIT,O=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=n.get(y),lt=v.length>1;if(lt)for(let gt=0;gt<v.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let gt=0;gt<v.length;gt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,nt.__webglColorRenderbuffer[gt]);let at=n.get(v[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,P,L,0,0,P,L,X,i.NEAREST),l===!0&&(Tt.length=0,U.length=0,Tt.push(i.COLOR_ATTACHMENT0+gt),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Tt.push(O),U.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let gt=0;gt<v.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[gt]);let at=n.get(v[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let v=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function At(y){return Math.min(s.maxSamples,y.samples)}function jt(y){let v=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function z(y){let v=a.render.frame;h.get(y)!==v&&(h.set(y,v),y.update())}function et(y,v){let P=y.colorSpace,L=y.format,X=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||P!==ya&&P!==Us&&(je.getTransfer(P)===ln?(L!==Ti||X!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),v}function C(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=Z,this.setTexture2D=ft,this.setTexture2DArray=K,this.setTexture3D=pt,this.setTextureCube=st,this.rebindTextures=le,this.setupRenderTarget=we,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=jt}function Ry(i,t){function e(n,s=Us){let r,a=je.getTransfer(s);if(n===Xi)return i.UNSIGNED_BYTE;if(n===Hu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jf)return i.BYTE;if(n===Kf)return i.SHORT;if(n===ja)return i.UNSIGNED_SHORT;if(n===Ou)return i.INT;if(n===gr)return i.UNSIGNED_INT;if(n===ss)return i.FLOAT;if(n===cs)return i.HALF_FLOAT;if(n===tp)return i.ALPHA;if(n===ep)return i.RGB;if(n===Ti)return i.RGBA;if(n===np)return i.LUMINANCE;if(n===ip)return i.LUMINANCE_ALPHA;if(n===sa)return i.DEPTH_COMPONENT;if(n===Os)return i.DEPTH_STENCIL;if(n===Gu)return i.RED;if(n===Wu)return i.RED_INTEGER;if(n===sp)return i.RG;if(n===$u)return i.RG_INTEGER;if(n===Xu)return i.RGBA_INTEGER;if(n===ll||n===cl||n===hl||n===ul)if(a===ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_h||n===Mh||n===bh||n===Eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sh||n===wh||n===Th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sh||n===wh)return a===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Th)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Dh||n===Lh||n===Fh||n===kh||n===Uh||n===Nh||n===Bh||n===zh||n===Oh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ah)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ch)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ph)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ih)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===Hh||n===Vh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return a===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rp||n===Gh||n===Wh||n===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lu=class extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ce=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cy={type:"move"},Ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iy=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new xi,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:Py,fragmentShader:Iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Hs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new cu,m=e.getContextAttributes(),p=null,A=null,w=[],M=[],$=new Ct,I=null,B=new Jn;B.viewport=new un;let V=new Jn;V.viewport=new un;let S=[B,V],b=new lu,D=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let Ut=w[ot];return Ut===void 0&&(Ut=new Ya,w[ot]=Ut),Ut.getTargetRaySpace()},this.getControllerGrip=function(ot){let Ut=w[ot];return Ut===void 0&&(Ut=new Ya,w[ot]=Ut),Ut.getGripSpace()},this.getHand=function(ot){let Ut=w[ot];return Ut===void 0&&(Ut=new Ya,w[ot]=Ut),Ut.getHandSpace()};function N(ot){let Ut=M.indexOf(ot.inputSource);if(Ut===-1)return;let te=w[Ut];te!==void 0&&(te.update(ot.inputSource,ot.frame,c||a),te.dispatchEvent({type:ot.type,data:ot.inputSource}))}function tt(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",ft);for(let ot=0;ot<w.length;ot++){let Ut=M[ot];Ut!==null&&(M[ot]=null,w[ot].disconnect(Ut))}D=null,Z=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,A=null,Ae.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize($.width,$.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",ft),m.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize($),s.renderState.layers===void 0){let Ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new yi(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Ut=null,te=null,Et=null;m.depth&&(Et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=m.stencil?Os:sa,te=m.stencil?zs:gr);let ue={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(ue),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new yi(d.textureWidth,d.textureHeight,{format:Ti,type:Xi,depthTexture:new da(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ft(ot){for(let Ut=0;Ut<ot.removed.length;Ut++){let te=ot.removed[Ut],Et=M.indexOf(te);Et>=0&&(M[Et]=null,w[Et].disconnect(te))}for(let Ut=0;Ut<ot.added.length;Ut++){let te=ot.added[Ut],Et=M.indexOf(te);if(Et===-1){for(let oe=0;oe<w.length;oe++)if(oe>=M.length){M.push(te),Et=oe;break}else if(M[oe]===null){M[oe]=te,Et=oe;break}if(Et===-1)break}let ue=w[Et];ue&&ue.connect(te)}}let K=new F,pt=new F;function st(ot,Ut,te){K.setFromMatrixPosition(Ut.matrixWorld),pt.setFromMatrixPosition(te.matrixWorld);let Et=K.distanceTo(pt),ue=Ut.projectionMatrix.elements,oe=te.projectionMatrix.elements,le=ue[14]/(ue[10]-1),we=ue[14]/(ue[10]+1),vt=(ue[9]+1)/ue[5],Tt=(ue[9]-1)/ue[5],U=(ue[8]-1)/ue[0],Vt=(oe[8]+1)/oe[0],At=le*U,jt=le*Vt,z=Et/(-U+Vt),et=z*-U;if(Ut.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(et),ot.translateZ(z),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),ue[10]===-1)ot.projectionMatrix.copy(Ut.projectionMatrix),ot.projectionMatrixInverse.copy(Ut.projectionMatrixInverse);else{let C=le+z,y=we+z,v=At-et,P=jt+(Et-et),L=vt*we/y*C,X=Tt*we/y*C;ot.projectionMatrix.makePerspective(v,P,L,X,C,y),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function bt(ot,Ut){Ut===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(Ut.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let Ut=ot.near,te=ot.far;x.texture!==null&&(x.depthNear>0&&(Ut=x.depthNear),x.depthFar>0&&(te=x.depthFar)),b.near=V.near=B.near=Ut,b.far=V.far=B.far=te,(D!==b.near||Z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,Z=b.far),B.layers.mask=ot.layers.mask|2,V.layers.mask=ot.layers.mask|4,b.layers.mask=B.layers.mask|V.layers.mask;let Et=ot.parent,ue=b.cameras;bt(b,Et);for(let oe=0;oe<ue.length;oe++)bt(ue[oe],Et);ue.length===2?st(b,B,V):b.projectionMatrix.copy(B.projectionMatrix),zt(ot,b,Et)};function zt(ot,Ut,te){te===null?ot.matrix.copy(Ut.matrixWorld):(ot.matrix.copy(te.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(Ut.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(Ut.projectionMatrix),ot.projectionMatrixInverse.copy(Ut.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Yh*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ot){l=ot,d!==null&&(d.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Zt=null;function ie(ot,Ut){if(h=Ut.getViewerPose(c||a),g=Ut,h!==null){let te=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let Et=!1;te.length!==b.cameras.length&&(b.cameras.length=0,Et=!0);for(let oe=0;oe<te.length;oe++){let le=te[oe],we=null;if(f!==null)we=f.getViewport(le);else{let Tt=u.getViewSubImage(d,le);we=Tt.viewport,oe===0&&(t.setRenderTargetTextures(A,Tt.colorTexture,d.ignoreDepthValues?void 0:Tt.depthStencilTexture),t.setRenderTarget(A))}let vt=S[oe];vt===void 0&&(vt=new Jn,vt.layers.enable(oe),vt.viewport=new un,S[oe]=vt),vt.matrix.fromArray(le.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(le.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(we.x,we.y,we.width,we.height),oe===0&&(b.matrix.copy(vt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Et===!0&&b.cameras.push(vt)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let oe=u.getDepthInformation(te[0]);oe&&oe.isValid&&oe.texture&&x.init(t,oe,s.renderState)}}for(let te=0;te<w.length;te++){let Et=M[te],ue=w[te];Et!==null&&ue!==void 0&&ue.update(Et,Ut,c||a)}Zt&&Zt(ot,Ut),Ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ut}),g=null}let Ae=new hp;Ae.setAnimationLoop(ie),this.setAnimationLoop=function(ot){Zt=ot},this.dispose=function(){}}},ur=new Ri,Dy=new De;function Ly(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,cp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,A,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=t.get(p),w=A.envMap,M=A.envMapRotation;w&&(m.envMap.value=w,ur.copy(M),ur.x*=-1,ur.y*=-1,ur.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),m.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(ur)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,w){let M=w.program;n.uniformBlockBinding(A,M)}function c(A,w){let M=s[A.id];M===void 0&&(g(A),M=h(A),s[A.id]=M,A.addEventListener("dispose",m));let $=w.program;n.updateUBOMapping(A,$);let I=t.render.frame;r[A.id]!==I&&(d(A),r[A.id]=I)}function h(A){let w=u();A.__bindingPointIndex=w;let M=i.createBuffer(),$=A.__size,I=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,$,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let w=s[A.id],M=A.uniforms,$=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let I=0,B=M.length;I<B;I++){let V=Array.isArray(M[I])?M[I]:[M[I]];for(let S=0,b=V.length;S<b;S++){let D=V[S];if(f(D,I,S,$)===!0){let Z=D.__offset,N=Array.isArray(D.value)?D.value:[D.value],tt=0;for(let ft=0;ft<N.length;ft++){let K=N[ft],pt=x(K);typeof K=="number"||typeof K=="boolean"?(D.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,Z+tt,D.__data)):K.isMatrix3?(D.__data[0]=K.elements[0],D.__data[1]=K.elements[1],D.__data[2]=K.elements[2],D.__data[3]=0,D.__data[4]=K.elements[3],D.__data[5]=K.elements[4],D.__data[6]=K.elements[5],D.__data[7]=0,D.__data[8]=K.elements[6],D.__data[9]=K.elements[7],D.__data[10]=K.elements[8],D.__data[11]=0):(K.toArray(D.__data,tt),tt+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,w,M,$){let I=A.value,B=w+"_"+M;if($[B]===void 0)return typeof I=="number"||typeof I=="boolean"?$[B]=I:$[B]=I.clone(),!0;{let V=$[B];if(typeof I=="number"||typeof I=="boolean"){if(V!==I)return $[B]=I,!0}else if(V.equals(I)===!1)return V.copy(I),!0}return!1}function g(A){let w=A.uniforms,M=0,$=16;for(let B=0,V=w.length;B<V;B++){let S=Array.isArray(w[B])?w[B]:[w[B]];for(let b=0,D=S.length;b<D;b++){let Z=S[b],N=Array.isArray(Z.value)?Z.value:[Z.value];for(let tt=0,ft=N.length;tt<ft;tt++){let K=N[tt],pt=x(K),st=M%$,bt=st%pt.boundary,zt=st+bt;M+=bt,zt!==0&&$-zt<pt.storage&&(M+=$-zt),Z.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=M,M+=pt.storage}}}let I=M%$;return I>0&&(M+=$-I),A.__size=M,A.__cache={},this}function x(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function m(A){let w=A.target;w.removeEventListener("dispose",m);let M=a.indexOf(w.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var fa=class{constructor(t={}){let{canvas:e=zm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,A=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bn,this.toneMapping=Ns,this.toneMappingExposure=1;let M=this,$=!1,I=0,B=0,V=null,S=-1,b=null,D=new un,Z=new un,N=null,tt=new pe(0),ft=0,K=e.width,pt=e.height,st=1,bt=null,zt=null,Zt=new un(0,0,K,pt),ie=new un(0,0,K,pt),Ae=!1,ot=new to,Ut=!1,te=!1,Et=new De,ue=new De,oe=new F,le=new un,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Tt(){return V===null?st:1}let U=n;function Vt(R,j){return e.getContext(R,j)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lu}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),U===null){let j="webgl2";if(U=Vt(j,R),U===null)throw Vt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let At,jt,z,et,C,y,v,P,L,X,O,nt,lt,gt,at,ct,yt,Gt,Qt,Pt,me,fe,qt,G;function Jt(){At=new Jv(U),At.init(),fe=new Ry(U,At),jt=new Wv(U,At,t,fe),z=new wy(U,At),jt.reverseDepthBuffer&&d&&z.buffers.depth.setReversed(!0),et=new Qv(U),C=new dy,y=new Ay(U,At,z,C,jt,fe,et),v=new Xv(M),P=new Zv(M),L=new a0(U),qt=new Vv(U,L),X=new jv(U,L,et,qt),O=new ex(U,X,L,et),Qt=new tx(U,jt,y),ct=new $v(C),nt=new uy(M,v,P,At,jt,qt,ct),lt=new Ly(M,C),gt=new py,at=new _y(At),Gt=new Hv(M,v,P,z,O,f,l),yt=new Ey(M,O,jt),G=new Fy(U,et,jt,z),Pt=new Gv(U,At,et),me=new Kv(U,At,et),et.programs=nt.programs,M.capabilities=jt,M.extensions=At,M.properties=C,M.renderLists=gt,M.shadowMap=yt,M.state=z,M.info=et}Jt();let rt=new hu(M,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=At.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=At.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(R){R!==void 0&&(st=R,this.setSize(K,pt,!1))},this.getSize=function(R){return R.set(K,pt)},this.setSize=function(R,j,it=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,pt=j,e.width=Math.floor(R*st),e.height=Math.floor(j*st),it===!0&&(e.style.width=R+"px",e.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(K*st,pt*st).floor()},this.setDrawingBufferSize=function(R,j,it){K=R,pt=j,st=it,e.width=Math.floor(R*it),e.height=Math.floor(j*it),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(Zt)},this.setViewport=function(R,j,it,J){R.isVector4?Zt.set(R.x,R.y,R.z,R.w):Zt.set(R,j,it,J),z.viewport(D.copy(Zt).multiplyScalar(st).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,j,it,J){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,j,it,J),z.scissor(Z.copy(ie).multiplyScalar(st).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){z.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){bt=R},this.setTransparentSort=function(R){zt=R},this.getClearColor=function(R){return R.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(R=!0,j=!0,it=!0){let J=0;if(R){let Y=!1;if(V!==null){let Wt=V.texture.format;Y=Wt===Xu||Wt===$u||Wt===Wu}if(Y){let Wt=V.texture.type,Ft=Wt===Xi||Wt===gr||Wt===ja||Wt===zs||Wt===Hu||Wt===Vu,se=Gt.getClearColor(),kt=Gt.getClearAlpha(),ve=se.r,Ee=se.g,xe=se.b;Ft?(g[0]=ve,g[1]=Ee,g[2]=xe,g[3]=kt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=ve,x[1]=Ee,x[2]=xe,x[3]=kt,U.clearBufferiv(U.COLOR,0,x))}else J|=U.COLOR_BUFFER_BIT}j&&(J|=U.DEPTH_BUFFER_BIT),it&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),gt.dispose(),at.dispose(),C.dispose(),v.dispose(),P.dispose(),O.dispose(),qt.dispose(),G.dispose(),nt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",ke),rt.removeEventListener("sessionend",We),Te.stop()};function _t(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),$=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),$=!1;let R=et.autoReset,j=yt.enabled,it=yt.autoUpdate,J=yt.needsUpdate,Y=yt.type;Jt(),et.autoReset=R,yt.enabled=j,yt.autoUpdate=it,yt.needsUpdate=J,yt.type=Y}function Yt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Me(R){let j=R.target;j.removeEventListener("dispose",Me),cn(j)}function cn(R){on(R),C.remove(R)}function on(R){let j=C.get(R).programs;j!==void 0&&(j.forEach(function(it){nt.releaseProgram(it)}),R.isShaderMaterial&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,it,J,Y,Wt){j===null&&(j=we);let Ft=Y.isMesh&&Y.matrixWorld.determinant()<0,se=An(R,j,it,J,Y);z.setMaterial(J,Ft);let kt=it.index,ve=1;if(J.wireframe===!0){if(kt=X.getWireframeAttribute(it),kt===void 0)return;ve=2}let Ee=it.drawRange,xe=it.attributes.position,Ue=Ee.start*ve,sn=(Ee.start+Ee.count)*ve;Wt!==null&&(Ue=Math.max(Ue,Wt.start*ve),sn=Math.min(sn,(Wt.start+Wt.count)*ve)),kt!==null?(Ue=Math.max(Ue,0),sn=Math.min(sn,kt.count)):xe!=null&&(Ue=Math.max(Ue,0),sn=Math.min(sn,xe.count));let rn=sn-Ue;if(rn<0||rn===1/0)return;qt.setup(Y,J,se,it,kt);let zn,Qe=Pt;if(kt!==null&&(zn=L.get(kt),Qe=me,Qe.setIndex(zn)),Y.isMesh)J.wireframe===!0?(z.setLineWidth(J.wireframeLinewidth*Tt()),Qe.setMode(U.LINES)):Qe.setMode(U.TRIANGLES);else if(Y.isLine){let _e=J.linewidth;_e===void 0&&(_e=1),z.setLineWidth(_e*Tt()),Y.isLineSegments?Qe.setMode(U.LINES):Y.isLineLoop?Qe.setMode(U.LINE_LOOP):Qe.setMode(U.LINE_STRIP)}else Y.isPoints?Qe.setMode(U.POINTS):Y.isSprite&&Qe.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Qe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))Qe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let _e=Y._multiDrawStarts,Qn=Y._multiDrawCounts,Ne=Y._multiDrawCount,ti=kt?L.get(kt).bytesPerElement:1,ui=C.get(J).currentProgram.getUniforms();for(let fn=0;fn<Ne;fn++)ui.setValue(U,"_gl_DrawID",fn),Qe.render(_e[fn]/ti,Qn[fn])}else if(Y.isInstancedMesh)Qe.renderInstances(Ue,rn,Y.count);else if(it.isInstancedBufferGeometry){let _e=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Qn=Math.min(it.instanceCount,_e);Qe.renderInstances(Ue,rn,Qn)}else Qe.render(Ue,rn)};function wt(R,j,it){R.transparent===!0&&R.side===Hn&&R.forceSinglePass===!1?(R.side=jn,R.needsUpdate=!0,Di(R,j,it),R.side=rs,R.needsUpdate=!0,Di(R,j,it),R.side=Hn):Di(R,j,it)}this.compile=function(R,j,it=null){it===null&&(it=R),p=at.get(it),p.init(j),w.push(p),it.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==it&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(j.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let J=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Wt=Y.material;if(Wt)if(Array.isArray(Wt))for(let Ft=0;Ft<Wt.length;Ft++){let se=Wt[Ft];wt(se,it,Y),J.add(se)}else wt(Wt,it,Y),J.add(Wt)}),w.pop(),p=null,J},this.compileAsync=function(R,j,it=null){let J=this.compile(R,j,it);return new Promise(Y=>{function Wt(){if(J.forEach(function(Ft){C.get(Ft).currentProgram.isReady()&&J.delete(Ft)}),J.size===0){Y(R);return}setTimeout(Wt,10)}At.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let Je=null;function ee(R){Je&&Je(R)}function ke(){Te.stop()}function We(){Te.start()}let Te=new hp;Te.setAnimationLoop(ee),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(R){Je=R,rt.setAnimationLoop(R),R===null?Te.stop():Te.start()},rt.addEventListener("sessionstart",ke),rt.addEventListener("sessionend",We),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(j),j=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,j,V),p=at.get(R,w.length),p.init(j),w.push(p),ue.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ot.setFromProjectionMatrix(ue),te=this.localClippingEnabled,Ut=ct.init(this.clippingPlanes,te),m=gt.get(R,A.length),m.init(),A.push(m),rt.enabled===!0&&rt.isPresenting===!0){let Wt=M.xr.getDepthSensingMesh();Wt!==null&&Dn(Wt,j,-1/0,M.sortObjects)}Dn(R,j,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(bt,zt),vt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,vt&&Gt.addToRenderList(m,R),this.info.render.frame++,Ut===!0&&ct.beginShadows();let it=p.state.shadowsArray;yt.render(it,R,j),Ut===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,Y=m.transmissive;if(p.setupLights(),j.isArrayCamera){let Wt=j.cameras;if(Y.length>0)for(let Ft=0,se=Wt.length;Ft<se;Ft++){let kt=Wt[Ft];Tn(J,Y,R,kt)}vt&&Gt.render(R);for(let Ft=0,se=Wt.length;Ft<se;Ft++){let kt=Wt[Ft];Se(m,R,kt,kt.viewport)}}else Y.length>0&&Tn(J,Y,R,j),vt&&Gt.render(R),Se(m,R,j);V!==null&&(y.updateMultisampleRenderTarget(V),y.updateRenderTargetMipmap(V)),R.isScene===!0&&R.onAfterRender(M,R,j),qt.resetDefaultState(),S=-1,b=null,w.pop(),w.length>0?(p=w[w.length-1],Ut===!0&&ct.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Dn(R,j,it,J){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ot.intersectsSprite(R)){J&&le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ue);let Ft=O.update(R),se=R.material;se.visible&&m.push(R,Ft,se,it,le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ot.intersectsObject(R))){let Ft=O.update(R),se=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),le.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),le.copy(Ft.boundingSphere.center)),le.applyMatrix4(R.matrixWorld).applyMatrix4(ue)),Array.isArray(se)){let kt=Ft.groups;for(let ve=0,Ee=kt.length;ve<Ee;ve++){let xe=kt[ve],Ue=se[xe.materialIndex];Ue&&Ue.visible&&m.push(R,Ft,Ue,it,le.z,xe)}}else se.visible&&m.push(R,Ft,se,it,le.z,null)}}let Wt=R.children;for(let Ft=0,se=Wt.length;Ft<se;Ft++)Dn(Wt[Ft],j,it,J)}function Se(R,j,it,J){let Y=R.opaque,Wt=R.transmissive,Ft=R.transparent;p.setupLightsView(it),Ut===!0&&ct.setGlobalState(M.clippingPlanes,it),J&&z.viewport(D.copy(J)),Y.length>0&&Kn(Y,j,it),Wt.length>0&&Kn(Wt,j,it),Ft.length>0&&Kn(Ft,j,it),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Tn(R,j,it,J){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new yi(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?cs:Xi,minFilter:mr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let Wt=p.state.transmissionRenderTarget[J.id],Ft=J.viewport||D;Wt.setSize(Ft.z,Ft.w);let se=M.getRenderTarget();M.setRenderTarget(Wt),M.getClearColor(tt),ft=M.getClearAlpha(),ft<1&&M.setClearColor(16777215,.5),M.clear(),vt&&Gt.render(it);let kt=M.toneMapping;M.toneMapping=Ns;let ve=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Ut===!0&&ct.setGlobalState(M.clippingPlanes,J),Kn(R,it,J),y.updateMultisampleRenderTarget(Wt),y.updateRenderTargetMipmap(Wt),At.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let xe=0,Ue=j.length;xe<Ue;xe++){let sn=j[xe],rn=sn.object,zn=sn.geometry,Qe=sn.material,_e=sn.group;if(Qe.side===Hn&&rn.layers.test(J.layers)){let Qn=Qe.side;Qe.side=jn,Qe.needsUpdate=!0,Cs(rn,it,J,zn,Qe,_e),Qe.side=Qn,Qe.needsUpdate=!0,Ee=!0}}Ee===!0&&(y.updateMultisampleRenderTarget(Wt),y.updateRenderTargetMipmap(Wt))}M.setRenderTarget(se),M.setClearColor(tt,ft),ve!==void 0&&(J.viewport=ve),M.toneMapping=kt}function Kn(R,j,it){let J=j.isScene===!0?j.overrideMaterial:null;for(let Y=0,Wt=R.length;Y<Wt;Y++){let Ft=R[Y],se=Ft.object,kt=Ft.geometry,ve=J===null?Ft.material:J,Ee=Ft.group;se.layers.test(it.layers)&&Cs(se,j,it,kt,ve,Ee)}}function Cs(R,j,it,J,Y,Wt){R.onBeforeRender(M,j,it,J,Y,Wt),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(M,j,it,J,R,Wt),Y.transparent===!0&&Y.side===Hn&&Y.forceSinglePass===!1?(Y.side=jn,Y.needsUpdate=!0,M.renderBufferDirect(it,j,J,Y,R,Wt),Y.side=rs,Y.needsUpdate=!0,M.renderBufferDirect(it,j,J,Y,R,Wt),Y.side=Hn):M.renderBufferDirect(it,j,J,Y,R,Wt),R.onAfterRender(M,j,it,J,Y,Wt)}function Di(R,j,it){j.isScene!==!0&&(j=we);let J=C.get(R),Y=p.state.lights,Wt=p.state.shadowsArray,Ft=Y.state.version,se=nt.getParameters(R,Y.state,Wt,j,it),kt=nt.getProgramCacheKey(se),ve=J.programs;J.environment=R.isMeshStandardMaterial?j.environment:null,J.fog=j.fog,J.envMap=(R.isMeshStandardMaterial?P:v).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,ve===void 0&&(R.addEventListener("dispose",Me),ve=new Map,J.programs=ve);let Ee=ve.get(kt);if(Ee!==void 0){if(J.currentProgram===Ee&&J.lightsStateVersion===Ft)return ir(R,se),Ee}else se.uniforms=nt.getUniforms(R),R.onBeforeCompile(se,M),Ee=nt.acquireProgram(se,kt),ve.set(kt,Ee),J.uniforms=se.uniforms;let xe=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(xe.clippingPlanes=ct.uniform),ir(R,se),J.needsLights=Fr(R),J.lightsStateVersion=Ft,J.needsLights&&(xe.ambientLightColor.value=Y.state.ambient,xe.lightProbe.value=Y.state.probe,xe.directionalLights.value=Y.state.directional,xe.directionalLightShadows.value=Y.state.directionalShadow,xe.spotLights.value=Y.state.spot,xe.spotLightShadows.value=Y.state.spotShadow,xe.rectAreaLights.value=Y.state.rectArea,xe.ltc_1.value=Y.state.rectAreaLTC1,xe.ltc_2.value=Y.state.rectAreaLTC2,xe.pointLights.value=Y.state.point,xe.pointLightShadows.value=Y.state.pointShadow,xe.hemisphereLights.value=Y.state.hemi,xe.directionalShadowMap.value=Y.state.directionalShadowMap,xe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,xe.spotShadowMap.value=Y.state.spotShadowMap,xe.spotLightMatrix.value=Y.state.spotLightMatrix,xe.spotLightMap.value=Y.state.spotLightMap,xe.pointShadowMap.value=Y.state.pointShadowMap,xe.pointShadowMatrix.value=Y.state.pointShadowMatrix),J.currentProgram=Ee,J.uniformsList=null,Ee}function Ki(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=aa.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function ir(R,j){let it=C.get(R);it.outputColorSpace=j.outputColorSpace,it.batching=j.batching,it.batchingColor=j.batchingColor,it.instancing=j.instancing,it.instancingColor=j.instancingColor,it.instancingMorph=j.instancingMorph,it.skinning=j.skinning,it.morphTargets=j.morphTargets,it.morphNormals=j.morphNormals,it.morphColors=j.morphColors,it.morphTargetsCount=j.morphTargetsCount,it.numClippingPlanes=j.numClippingPlanes,it.numIntersection=j.numClipIntersection,it.vertexAlphas=j.vertexAlphas,it.vertexTangents=j.vertexTangents,it.toneMapping=j.toneMapping}function An(R,j,it,J,Y){j.isScene!==!0&&(j=we),y.resetTextureUnits();let Wt=j.fog,Ft=J.isMeshStandardMaterial?j.environment:null,se=V===null?M.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ya,kt=(J.isMeshStandardMaterial?P:v).get(J.envMap||Ft),ve=J.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Ee=!!it.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),xe=!!it.morphAttributes.position,Ue=!!it.morphAttributes.normal,sn=!!it.morphAttributes.color,rn=Ns;J.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(rn=M.toneMapping);let zn=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Qe=zn!==void 0?zn.length:0,_e=C.get(J),Qn=p.state.lights;if(Ut===!0&&(te===!0||R!==b)){let pn=R===b&&J.id===S;ct.setState(J,R,pn)}let Ne=!1;J.version===_e.__version?(_e.needsLights&&_e.lightsStateVersion!==Qn.state.version||_e.outputColorSpace!==se||Y.isBatchedMesh&&_e.batching===!1||!Y.isBatchedMesh&&_e.batching===!0||Y.isBatchedMesh&&_e.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&_e.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&_e.instancing===!1||!Y.isInstancedMesh&&_e.instancing===!0||Y.isSkinnedMesh&&_e.skinning===!1||!Y.isSkinnedMesh&&_e.skinning===!0||Y.isInstancedMesh&&_e.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&_e.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&_e.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&_e.instancingMorph===!1&&Y.morphTexture!==null||_e.envMap!==kt||J.fog===!0&&_e.fog!==Wt||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==ct.numPlanes||_e.numIntersection!==ct.numIntersection)||_e.vertexAlphas!==ve||_e.vertexTangents!==Ee||_e.morphTargets!==xe||_e.morphNormals!==Ue||_e.morphColors!==sn||_e.toneMapping!==rn||_e.morphTargetsCount!==Qe)&&(Ne=!0):(Ne=!0,_e.__version=J.version);let ti=_e.currentProgram;Ne===!0&&(ti=Di(J,j,Y));let ui=!1,fn=!1,Qi=!1,Ie=ti.getUniforms(),an=_e.uniforms;if(z.useProgram(ti.program)&&(ui=!0,fn=!0,Qi=!0),J.id!==S&&(S=J.id,fn=!0),ui||b!==R){z.buffers.depth.getReversed()?(Et.copy(R.projectionMatrix),Hm(Et),Vm(Et),Ie.setValue(U,"projectionMatrix",Et)):Ie.setValue(U,"projectionMatrix",R.projectionMatrix),Ie.setValue(U,"viewMatrix",R.matrixWorldInverse);let mn=Ie.map.cameraPosition;mn!==void 0&&mn.setValue(U,oe.setFromMatrixPosition(R.matrixWorld)),jt.logarithmicDepthBuffer&&Ie.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ie.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,fn=!0,Qi=!0)}if(Y.isSkinnedMesh){Ie.setOptional(U,Y,"bindMatrix"),Ie.setOptional(U,Y,"bindMatrixInverse");let pn=Y.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ie.setValue(U,"boneTexture",pn.boneTexture,y))}Y.isBatchedMesh&&(Ie.setOptional(U,Y,"batchingTexture"),Ie.setValue(U,"batchingTexture",Y._matricesTexture,y),Ie.setOptional(U,Y,"batchingIdTexture"),Ie.setValue(U,"batchingIdTexture",Y._indirectTexture,y),Ie.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ie.setValue(U,"batchingColorTexture",Y._colorsTexture,y));let ts=it.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&Qt.update(Y,it,ti),(fn||_e.receiveShadow!==Y.receiveShadow)&&(_e.receiveShadow=Y.receiveShadow,Ie.setValue(U,"receiveShadow",Y.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(an.envMap.value=kt,an.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&j.environment!==null&&(an.envMapIntensity.value=j.environmentIntensity),fn&&(Ie.setValue(U,"toneMappingExposure",M.toneMappingExposure),_e.needsLights&&Bn(an,Qi),Wt&&J.fog===!0&&lt.refreshFogUniforms(an,Wt),lt.refreshMaterialUniforms(an,J,st,pt,p.state.transmissionRenderTarget[R.id]),aa.upload(U,Ki(_e),an,y)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(aa.upload(U,Ki(_e),an,y),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ie.setValue(U,"center",Y.center),Ie.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Ie.setValue(U,"normalMatrix",Y.normalMatrix),Ie.setValue(U,"modelMatrix",Y.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let pn=J.uniformsGroups;for(let mn=0,ii=pn.length;mn<ii;mn++){let Li=pn[mn];G.update(Li,ti),G.bind(Li,ti)}}return ti}function Bn(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Fr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(R,j,it){C.get(R.texture).__webglTexture=j,C.get(R.depthTexture).__webglTexture=it;let J=C.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=it===void 0,J.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){let it=C.get(R);it.__webglFramebuffer=j,it.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,it=0){V=R,I=j,B=it;let J=!0,Y=null,Wt=!1,Ft=!1;if(R){let kt=C.get(R);if(kt.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(kt.__webglFramebuffer===void 0)y.setupRenderTarget(R);else if(kt.__hasExternalTextures)y.rebindTextures(R,C.get(R.texture).__webglTexture,C.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let xe=R.depthTexture;if(kt.__boundDepthTexture!==xe){if(xe!==null&&C.has(xe)&&(R.width!==xe.image.width||R.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(R)}}let ve=R.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(Ft=!0);let Ee=C.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ee[j])?Y=Ee[j][it]:Y=Ee[j],Wt=!0):R.samples>0&&y.useMultisampledRTT(R)===!1?Y=C.get(R).__webglMultisampledFramebuffer:Array.isArray(Ee)?Y=Ee[it]:Y=Ee,D.copy(R.viewport),Z.copy(R.scissor),N=R.scissorTest}else D.copy(Zt).multiplyScalar(st).floor(),Z.copy(ie).multiplyScalar(st).floor(),N=Ae;if(z.bindFramebuffer(U.FRAMEBUFFER,Y)&&J&&z.drawBuffers(R,Y),z.viewport(D),z.scissor(Z),z.setScissorTest(N),Wt){let kt=C.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,kt.__webglTexture,it)}else if(Ft){let kt=C.get(R.texture),ve=j||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.__webglTexture,it||0,ve)}S=-1},this.readRenderTargetPixels=function(R,j,it,J,Y,Wt,Ft){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=C.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(se=se[Ft]),se){z.bindFramebuffer(U.FRAMEBUFFER,se);try{let kt=R.texture,ve=kt.format,Ee=kt.type;if(!jt.textureFormatReadable(ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-J&&it>=0&&it<=R.height-Y&&U.readPixels(j,it,J,Y,fe.convert(ve),fe.convert(Ee),Wt)}finally{let kt=V!==null?C.get(V).__webglFramebuffer:null;z.bindFramebuffer(U.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,j,it,J,Y,Wt,Ft){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=C.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(se=se[Ft]),se){let kt=R.texture,ve=kt.format,Ee=kt.type;if(!jt.textureFormatReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-J&&it>=0&&it<=R.height-Y){z.bindFramebuffer(U.FRAMEBUFFER,se);let xe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xe),U.bufferData(U.PIXEL_PACK_BUFFER,Wt.byteLength,U.STREAM_READ),U.readPixels(j,it,J,Y,fe.convert(ve),fe.convert(Ee),0);let Ue=V!==null?C.get(V).__webglFramebuffer:null;z.bindFramebuffer(U.FRAMEBUFFER,Ue);let sn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Om(U,sn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Wt),U.deleteBuffer(xe),U.deleteSync(sn),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,it=0){R.isTexture!==!0&&(Xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);let J=Math.pow(2,-it),Y=Math.floor(R.image.width*J),Wt=Math.floor(R.image.height*J),Ft=j!==null?j.x:0,se=j!==null?j.y:0;y.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,it,0,0,Ft,se,Y,Wt),z.unbindTexture()},this.copyTextureToTexture=function(R,j,it=null,J=null,Y=0){R.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],j=arguments[2],Y=arguments[3]||0,it=null);let Wt,Ft,se,kt,ve,Ee,xe,Ue,sn,rn=R.isCompressedTexture?R.mipmaps[Y]:R.image;it!==null?(Wt=it.max.x-it.min.x,Ft=it.max.y-it.min.y,se=it.isBox3?it.max.z-it.min.z:1,kt=it.min.x,ve=it.min.y,Ee=it.isBox3?it.min.z:0):(Wt=rn.width,Ft=rn.height,se=rn.depth||1,kt=0,ve=0,Ee=0),J!==null?(xe=J.x,Ue=J.y,sn=J.z):(xe=0,Ue=0,sn=0);let zn=fe.convert(j.format),Qe=fe.convert(j.type),_e;j.isData3DTexture?(y.setTexture3D(j,0),_e=U.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(y.setTexture2DArray(j,0),_e=U.TEXTURE_2D_ARRAY):(y.setTexture2D(j,0),_e=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);let Qn=U.getParameter(U.UNPACK_ROW_LENGTH),Ne=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ti=U.getParameter(U.UNPACK_SKIP_PIXELS),ui=U.getParameter(U.UNPACK_SKIP_ROWS),fn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,rn.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rn.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kt),U.pixelStorei(U.UNPACK_SKIP_ROWS,ve),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ee);let Qi=R.isDataArrayTexture||R.isData3DTexture,Ie=j.isDataArrayTexture||j.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let an=C.get(R),ts=C.get(j),pn=C.get(an.__renderTarget),mn=C.get(ts.__renderTarget);z.bindFramebuffer(U.READ_FRAMEBUFFER,pn.__webglFramebuffer),z.bindFramebuffer(U.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let ii=0;ii<se;ii++)Qi&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,C.get(R).__webglTexture,Y,Ee+ii),R.isDepthTexture?(Ie&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,C.get(j).__webglTexture,Y,sn+ii),U.blitFramebuffer(kt,ve,Wt,Ft,xe,Ue,Wt,Ft,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ie?U.copyTexSubImage3D(_e,Y,xe,Ue,sn+ii,kt,ve,Wt,Ft):U.copyTexSubImage2D(_e,Y,xe,Ue,sn+ii,kt,ve,Wt,Ft);z.bindFramebuffer(U.READ_FRAMEBUFFER,null),z.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ie?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(_e,Y,xe,Ue,sn,Wt,Ft,se,zn,Qe,rn.data):j.isCompressedArrayTexture?U.compressedTexSubImage3D(_e,Y,xe,Ue,sn,Wt,Ft,se,zn,rn.data):U.texSubImage3D(_e,Y,xe,Ue,sn,Wt,Ft,se,zn,Qe,rn):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Y,xe,Ue,Wt,Ft,zn,Qe,rn.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Y,xe,Ue,rn.width,rn.height,zn,rn.data):U.texSubImage2D(U.TEXTURE_2D,Y,xe,Ue,Wt,Ft,zn,Qe,rn);U.pixelStorei(U.UNPACK_ROW_LENGTH,Qn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ne),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ti),U.pixelStorei(U.UNPACK_SKIP_ROWS,ui),U.pixelStorei(U.UNPACK_SKIP_IMAGES,fn),Y===0&&j.generateMipmaps&&U.generateMipmap(_e),z.unbindTexture()},this.copyTextureToTexture3D=function(R,j,it=null,J=null,Y=0){return R.isTexture!==!0&&(Xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,J=arguments[1]||null,R=arguments[2],j=arguments[3],Y=arguments[4]||0),Xa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,it,J,Y)},this.initRenderTarget=function(R){C.get(R).__webglFramebuffer===void 0&&y.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?y.setTextureCube(R,0):R.isData3DTexture?y.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?y.setTexture2DArray(R,0):y.setTexture2D(R,0),z.unbindTexture()},this.resetState=function(){I=0,B=0,V=null,z.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ms}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=je._getDrawingBufferColorSpace(t),e.unpackColorSpace=je._getUnpackColorSpace()}};var Ws=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},El=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},di=new F,eo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)di.fromBufferAttribute(this,e),di.applyMatrix4(t),this.setXYZ(e,di.x,di.y,di.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)di.fromBufferAttribute(this,e),di.applyNormalMatrix(t),this.setXYZ(e,di.x,di.y,di.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)di.fromBufferAttribute(this,e),di.transformDirection(t),this.setXYZ(e,di.x,di.y,di.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ns(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ns(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ns(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ns(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},os=class extends as{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jr,za=new F,jr=new F,Kr=new F,Qr=new Ct,Oa=new Ct,mp=new De,Zo=new F,Ha=new F,Jo=new F,Pf=new Ct,th=new Ct,If=new Ct,ws=class extends Gn{constructor(t=new os){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new xn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new El(e,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new eo(n,3,0,!1)),Jr.setAttribute("uv",new eo(n,2,3,!1))}this.geometry=Jr,this.material=t,this.center=new Ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),mp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-Kr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;jo(Zo.set(-.5,-.5,0),Kr,a,jr,s,r),jo(Ha.set(.5,-.5,0),Kr,a,jr,s,r),jo(Jo.set(.5,.5,0),Kr,a,jr,s,r),Pf.set(0,0),th.set(1,0),If.set(1,1);let o=t.ray.intersectTriangle(Zo,Ha,Jo,!1,za);if(o===null&&(jo(Ha.set(-.5,.5,0),Kr,a,jr,s,r),th.set(0,1),o=t.ray.intersectTriangle(Zo,Jo,Ha,!1,za),o===null))return;let l=t.ray.origin.distanceTo(za);l<t.near||l>t.far||e.push({distance:l,point:za.clone(),uv:_s.getInterpolation(za,Zo,Ha,Jo,Pf,th,If,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function jo(i,t,e,n,s,r){Qr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Oa.x=r*Qr.x-s*Qr.y,Oa.y=s*Qr.x+r*Qr.y):Oa.copy(Qr),i.copy(t),i.x+=Oa.x,i.y+=Oa.y,i.applyMatrix4(mp)}var vr=class extends xi{constructor(t=null,e=1,n=1,s,r,a,o,l,c=oi,h=oi,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=class extends Fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ta=new De,Df=new De,Ko=[],Lf=new Ss,ky=new De,Va=new Ht,Ga=new Vs,Yi=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ky)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ta),Lf.copy(t.boundingBox).applyMatrix4(ta),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ta),Ga.copy(t.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(Ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(n),t.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),Df.multiplyMatrices(n,ta),Va.matrixWorld=Df,Va.raycast(t,Ko);for(let a=0,o=Ko.length;a<o;a++){let l=Ko[a];l.instanceId=r,l.object=this,e.push(l)}Ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(s*this.count),s,this.count,Gu,ss));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var xr=class extends as{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sl=new F,wl=new F,Ff=new De,Wa=new Ka,Qo=new Vs,eh=new F,kf=new F,uu=class extends Gn{constructor(t=new xn,e=new xr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Sl.fromBufferAttribute(e,s-1),wl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Sl.distanceTo(wl);t.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Ff.copy(s).invert(),Wa.copy(t.ray).applyMatrix4(Ff);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),A=h.getX(x+1),w=tl(this,t,Wa,l,p,A);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=tl(this,t,Wa,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=tl(this,t,Wa,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=tl(this,t,Wa,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tl(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Sl.fromBufferAttribute(a,s),wl.fromBufferAttribute(a,r),e.distanceSqToSegment(Sl,wl,eh,kf)>n)return;eh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(eh);if(!(l<t.near||l>t.far))return{distance:l,point:kf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Uf=new F,Nf=new F,pa=class extends uu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Uf.fromBufferAttribute(e,s),Nf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uf.distanceTo(Nf);t.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xn=class extends xi{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],a=[],o=new F,l=new De;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Zn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Zn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},no=class extends Ui{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},du=class extends no{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var el=new F,nh=new Zu,ih=new Zu,sh=new Zu,yr=class extends Ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(el.subVectors(s[0],s[1]).add(s[0]),c=el);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(el.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=el),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),nh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),ih.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),sh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ih.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),sh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(nh.calc(l),ih.calc(l),sh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Uy(i,t){let e=1-i;return e*e*t}function Ny(i,t){return 2*(1-i)*i*t}function By(i,t){return i*i*t}function Za(i,t,e,n){return Uy(i,t)+Ny(i,e)+By(i,n)}function zy(i,t){let e=1-i;return e*e*e*t}function Oy(i,t){let e=1-i;return 3*e*e*i*t}function Hy(i,t){return 3*(1-i)*i*i*t}function Vy(i,t){return i*i*i*t}function Ja(i,t,e,n,s){return zy(i,t)+Oy(i,e)+Hy(i,n)+Vy(i,s)}var Tl=class extends Ui{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ja(t,s.x,r.x,a.x,o.x),Ja(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fu=class extends Ui{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ja(t,s.x,r.x,a.x,o.x),Ja(t,s.y,r.y,a.y,o.y),Ja(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends Ui{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pu=class extends Ui{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends Ui{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Za(t,s.x,r.x,a.x),Za(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mu=class extends Ui{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Za(t,s.x,r.x,a.x),Za(t,s.y,r.y,a.y),Za(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Bf(o,l.x,c.x,h.x,u.x),Bf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},gu=Object.freeze({__proto__:null,ArcCurve:du,CatmullRomCurve3:yr,CubicBezierCurve:Tl,CubicBezierCurve3:fu,EllipseCurve:no,LineCurve:Al,LineCurve3:pu,QuadraticBezierCurve:Rl,QuadraticBezierCurve3:mu,SplineCurve:Cl}),vu=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gu[s.type]().fromJSON(s))}return this}},Pl=class extends vu{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Al(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Rl(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Tl(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Cl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new no(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Il=class i extends xn{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new F,d=new Ct,f=new F,g=new F,x=new F,m=0,p=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let A=0;A<=e;A++){let w=n+A*h*s,M=Math.sin(w),$=Math.cos(w);for(let I=0;I<=t.length-1;I++){u.x=t[I].x*M,u.y=t[I].y,u.z=t[I].x*$,a.push(u.x,u.y,u.z),d.x=A/e,d.y=I/(t.length-1),o.push(d.x,d.y);let B=l[3*I+0]*M,V=l[3*I+1],S=l[3*I+0]*$;c.push(B,V,S)}}for(let A=0;A<e;A++)for(let w=0;w<t.length-1;w++){let M=w+A*t.length,$=M,I=M+t.length,B=M+t.length+1,V=M+1;r.push($,I,V),r.push(B,V,I)}this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("uv",new Le(o,2)),this.setAttribute("normal",new Le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ls=class i extends xn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new Ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class i extends xn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;A(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(f,2));function A(){let M=new F,$=new F,I=0,B=(e-t)/n;for(let V=0;V<=r;V++){let S=[],b=V/r,D=b*(e-t)+t;for(let Z=0;Z<=s;Z++){let N=Z/s,tt=N*l+o,ft=Math.sin(tt),K=Math.cos(tt);$.x=D*ft,$.y=-b*n+m,$.z=D*K,u.push($.x,$.y,$.z),M.set(ft,B,K).normalize(),d.push(M.x,M.y,M.z),f.push(N,1-b),S.push(g++)}x.push(S)}for(let V=0;V<s;V++)for(let S=0;S<r;S++){let b=x[S][V],D=x[S+1][V],Z=x[S+1][V+1],N=x[S][V+1];(t>0||S!==0)&&(h.push(b,D,N),I+=3),(e>0||S!==r-1)&&(h.push(D,Z,N),I+=3)}c.addGroup(p,I,0),p+=I}function w(M){let $=g,I=new Ct,B=new F,V=0,S=M===!0?t:e,b=M===!0?1:-1;for(let Z=1;Z<=s;Z++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let D=g;for(let Z=0;Z<=s;Z++){let tt=Z/s*l+o,ft=Math.cos(tt),K=Math.sin(tt);B.x=S*K,B.y=m*b,B.z=S*ft,u.push(B.x,B.y,B.z),d.push(0,b,0),I.x=ft*.5+.5,I.y=K*.5*b+.5,f.push(I.x,I.y),g++}for(let Z=0;Z<s;Z++){let N=$+Z,tt=D+Z;M===!0?h.push(tt,tt+1,N):h.push(tt+1,tt,N),V+=3}c.addGroup(p,V,M===!0?1:2),p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xs=class i extends kn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var nl=new F,il=new F,rh=new F,sl=new _s,ma=class extends xn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(fl*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=sl;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),sl.getNormal(rh),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let A=0;A<3;A++){let w=(A+1)%3,M=u[A],$=u[w],I=sl[h[A]],B=sl[h[w]],V=`${M}_${$}`,S=`${$}_${M}`;S in d&&d[S]?(rh.dot(d[S].normal)<=r&&(f.push(I.x,I.y,I.z),f.push(B.x,B.y,B.z)),d[S]=null):V in d||(d[V]={index0:c[A],index1:c[w],normal:rh.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];nl.fromBufferAttribute(o,x),il.fromBufferAttribute(o,m),f.push(nl.x,nl.y,nl.z),f.push(il.x,il.y,il.z)}this.setAttribute("position",new Le(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},li=class extends Pl{constructor(t){super(t),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Pl().fromJSON(s))}return this}},Gy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=gp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=Yy(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return io(r,a,e,o,l,f,0),a}};function gp(i,t,e,n,s){let r,a;if(s===r1(i,t,e,n)>0)for(r=t;r<e;r+=n)a=zf(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=zf(r,i[r],i[r+1],a);return a&&Wl(a,a.next)&&(ro(a),a=a.next),a}function _r(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wl(e,e.next)||Cn(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function io(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qy(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?$y(i,n,s,r):Wy(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ro(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xy(_r(i),t,e),io(i,t,e,n,s,r,2)):a===2&&qy(i,t,e,n,s,r):io(_r(i),t,e,n,s,r,1);break}}}function Wy(i){let t=i.prev,e=i,n=i.next;if(Cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&na(s,o,r,l,a,c,g.x,g.y)&&Cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $y(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=xu(f,g,t,e,n),A=xu(x,m,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=p&&M&&M.z<=A;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&na(o,h,l,u,c,d,w.x,w.y)&&Cn(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&na(o,h,l,u,c,d,M.x,M.y)&&Cn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&na(o,h,l,u,c,d,w.x,w.y)&&Cn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=A;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&na(o,h,l,u,c,d,M.x,M.y)&&Cn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Xy(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Wl(s,r)&&vp(s,n,n.next,r)&&so(s,r)&&so(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ro(n),ro(n.next),n=i=r),n=n.next}while(n!==i);return _r(n)}function qy(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&n1(a,o)){let l=xp(a,o);a=_r(a,a.next),l=_r(l,l.next),io(a,t,e,n,s,r,0),io(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yy(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=gp(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(e1(c));for(s.sort(Zy),r=0;r<s.length;r++)e=Jy(s[r],e);return e}function Zy(i,t){return i.x-t.x}function Jy(i,t){let e=jy(i,t);if(!e)return t;let n=xp(e,i);return _r(n,n.next),_r(e,e.next)}function jy(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&na(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),so(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ky(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Ky(i,t){return Cn(i.prev,i,t.prev)<0&&Cn(t.next,i,i.next)<0}function Qy(i,t,e,n){let s=i;do s.z===0&&(s.z=xu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t1(s)}function t1(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function xu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function e1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function na(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function n1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!i1(i,t)&&(so(i,t)&&so(t,i)&&s1(i,t)&&(Cn(i.prev,i,t.prev)||Cn(i,t.prev,t))||Wl(i,t)&&Cn(i.prev,i,i.next)>0&&Cn(t.prev,t,t.next)>0)}function Cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wl(i,t){return i.x===t.x&&i.y===t.y}function vp(i,t,e,n){let s=al(Cn(i,t,e)),r=al(Cn(i,t,n)),a=al(Cn(e,n,i)),o=al(Cn(e,n,t));return!!(s!==r&&a!==o||s===0&&rl(i,e,t)||r===0&&rl(i,n,t)||a===0&&rl(e,i,n)||o===0&&rl(e,t,n))}function rl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function al(i){return i>0?1:i<0?-1:0}function i1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function so(i,t){return Cn(i.prev,i,i.next)<0?Cn(i,t,i.next)>=0&&Cn(i,i.prev,t)>=0:Cn(i,t,i.prev)<0||Cn(i,i.next,t)<0}function s1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xp(i,t){let e=new yu(i.i,i.x,i.y),n=new yu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zf(i,t,e,n){let s=new yu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function r1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Bs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Of(t),Hf(n,t);let a=t.length;e.forEach(Of);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Hf(n,e[l]);let o=Gy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Of(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ts=class i extends xn{constructor(t=new li([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:a1,w,M=!1,$,I,B,V;p&&(w=p.getSpacedPoints(h),M=!0,d=!1,$=p.computeFrenetFrames(h,!1),I=new F,B=new F,V=new F),d||(m=0,f=0,g=0,x=0);let S=o.extractPoints(c),b=S.shape,D=S.holes;if(!Bs.isClockWise(b)){b=b.reverse();for(let vt=0,Tt=D.length;vt<Tt;vt++){let U=D[vt];Bs.isClockWise(U)&&(D[vt]=U.reverse())}}let N=Bs.triangulateShape(b,D),tt=b;for(let vt=0,Tt=D.length;vt<Tt;vt++){let U=D[vt];b=b.concat(U)}function ft(vt,Tt,U){return Tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),vt.clone().addScaledVector(Tt,U)}let K=b.length,pt=N.length;function st(vt,Tt,U){let Vt,At,jt,z=vt.x-Tt.x,et=vt.y-Tt.y,C=U.x-vt.x,y=U.y-vt.y,v=z*z+et*et,P=z*y-et*C;if(Math.abs(P)>Number.EPSILON){let L=Math.sqrt(v),X=Math.sqrt(C*C+y*y),O=Tt.x-et/L,nt=Tt.y+z/L,lt=U.x-y/X,gt=U.y+C/X,at=((lt-O)*y-(gt-nt)*C)/(z*y-et*C);Vt=O+z*at-vt.x,At=nt+et*at-vt.y;let ct=Vt*Vt+At*At;if(ct<=2)return new Ct(Vt,At);jt=Math.sqrt(ct/2)}else{let L=!1;z>Number.EPSILON?C>Number.EPSILON&&(L=!0):z<-Number.EPSILON?C<-Number.EPSILON&&(L=!0):Math.sign(et)===Math.sign(y)&&(L=!0),L?(Vt=-et,At=z,jt=Math.sqrt(v)):(Vt=z,At=et,jt=Math.sqrt(v/2))}return new Ct(Vt/jt,At/jt)}let bt=[];for(let vt=0,Tt=tt.length,U=Tt-1,Vt=vt+1;vt<Tt;vt++,U++,Vt++)U===Tt&&(U=0),Vt===Tt&&(Vt=0),bt[vt]=st(tt[vt],tt[U],tt[Vt]);let zt=[],Zt,ie=bt.concat();for(let vt=0,Tt=D.length;vt<Tt;vt++){let U=D[vt];Zt=[];for(let Vt=0,At=U.length,jt=At-1,z=Vt+1;Vt<At;Vt++,jt++,z++)jt===At&&(jt=0),z===At&&(z=0),Zt[Vt]=st(U[Vt],U[jt],U[z]);zt.push(Zt),ie=ie.concat(Zt)}for(let vt=0;vt<m;vt++){let Tt=vt/m,U=f*Math.cos(Tt*Math.PI/2),Vt=g*Math.sin(Tt*Math.PI/2)+x;for(let At=0,jt=tt.length;At<jt;At++){let z=ft(tt[At],bt[At],Vt);Et(z.x,z.y,-U)}for(let At=0,jt=D.length;At<jt;At++){let z=D[At];Zt=zt[At];for(let et=0,C=z.length;et<C;et++){let y=ft(z[et],Zt[et],Vt);Et(y.x,y.y,-U)}}}let Ae=g+x;for(let vt=0;vt<K;vt++){let Tt=d?ft(b[vt],ie[vt],Ae):b[vt];M?(B.copy($.normals[0]).multiplyScalar(Tt.x),I.copy($.binormals[0]).multiplyScalar(Tt.y),V.copy(w[0]).add(B).add(I),Et(V.x,V.y,V.z)):Et(Tt.x,Tt.y,0)}for(let vt=1;vt<=h;vt++)for(let Tt=0;Tt<K;Tt++){let U=d?ft(b[Tt],ie[Tt],Ae):b[Tt];M?(B.copy($.normals[vt]).multiplyScalar(U.x),I.copy($.binormals[vt]).multiplyScalar(U.y),V.copy(w[vt]).add(B).add(I),Et(V.x,V.y,V.z)):Et(U.x,U.y,u/h*vt)}for(let vt=m-1;vt>=0;vt--){let Tt=vt/m,U=f*Math.cos(Tt*Math.PI/2),Vt=g*Math.sin(Tt*Math.PI/2)+x;for(let At=0,jt=tt.length;At<jt;At++){let z=ft(tt[At],bt[At],Vt);Et(z.x,z.y,u+U)}for(let At=0,jt=D.length;At<jt;At++){let z=D[At];Zt=zt[At];for(let et=0,C=z.length;et<C;et++){let y=ft(z[et],Zt[et],Vt);M?Et(y.x,y.y+w[h-1].y,w[h-1].x+U):Et(y.x,y.y,u+U)}}}ot(),Ut();function ot(){let vt=s.length/3;if(d){let Tt=0,U=K*Tt;for(let Vt=0;Vt<pt;Vt++){let At=N[Vt];ue(At[2]+U,At[1]+U,At[0]+U)}Tt=h+m*2,U=K*Tt;for(let Vt=0;Vt<pt;Vt++){let At=N[Vt];ue(At[0]+U,At[1]+U,At[2]+U)}}else{for(let Tt=0;Tt<pt;Tt++){let U=N[Tt];ue(U[2],U[1],U[0])}for(let Tt=0;Tt<pt;Tt++){let U=N[Tt];ue(U[0]+K*h,U[1]+K*h,U[2]+K*h)}}n.addGroup(vt,s.length/3-vt,0)}function Ut(){let vt=s.length/3,Tt=0;te(tt,Tt),Tt+=tt.length;for(let U=0,Vt=D.length;U<Vt;U++){let At=D[U];te(At,Tt),Tt+=At.length}n.addGroup(vt,s.length/3-vt,1)}function te(vt,Tt){let U=vt.length;for(;--U>=0;){let Vt=U,At=U-1;At<0&&(At=vt.length-1);for(let jt=0,z=h+m*2;jt<z;jt++){let et=K*jt,C=K*(jt+1),y=Tt+Vt+et,v=Tt+At+et,P=Tt+At+C,L=Tt+Vt+C;oe(y,v,P,L)}}}function Et(vt,Tt,U){l.push(vt),l.push(Tt),l.push(U)}function ue(vt,Tt,U){le(vt),le(Tt),le(U);let Vt=s.length/3,At=A.generateTopUV(n,s,Vt-3,Vt-2,Vt-1);we(At[0]),we(At[1]),we(At[2])}function oe(vt,Tt,U,Vt){le(vt),le(Tt),le(Vt),le(Tt),le(U),le(Vt);let At=s.length/3,jt=A.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);we(jt[0]),we(jt[1]),we(jt[3]),we(jt[1]),we(jt[2]),we(jt[3])}function le(vt){s.push(l[vt*3+0]),s.push(l[vt*3+1]),s.push(l[vt*3+2])}function we(vt){r.push(vt.x),r.push(vt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return o1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gu[s.type]().fromJSON(s)),new i(n,t.options)}},a1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ct(r,a),new Ct(o,l),new Ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ct(a,1-l),new Ct(c,1-u),new Ct(d,1-g),new Ct(x,1-p)]:[new Ct(o,1-l),new Ct(h,1-u),new Ct(f,1-g),new Ct(m,1-p)]}};function o1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ni=class i extends xn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new F,g=new Ct;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let A=p+m,w=A,M=A+n+1,$=A+n+2,I=A+1;o.push(w,M,I),o.push(M,$,I)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},mi=class i extends xn{constructor(t=new li([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Bs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let A=g[m];Bs.isClockWise(A)===!0&&(g[m]=A.reverse())}let x=Bs.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let A=g[m];f=f.concat(A)}for(let m=0,p=f.length;m<p;m++){let A=f[m];s.push(A.x,A.y,0),r.push(0,0,1),a.push(A.x,A.y)}for(let m=0,p=x.length;m<p;m++){let A=x[m],w=A[0]+u,M=A[1]+u,$=A[2]+u;n.push(w,M,$),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return l1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function l1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Bi=class i extends xn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let A=[],w=p/n,M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let $=0;$<=e;$++){let I=$/e;u.x=-t*Math.cos(s+I*r)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(s+I*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(I+M,1-w),A.push(c++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){let w=h[p][A+1],M=h[p][A],$=h[p+1][A],I=h[p+1][A+1];(p!==0||a>0)&&f.push(w,M,I),(p!==n-1||l<Math.PI)&&f.push(M,$,I)}this.setIndex(f),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dl=class extends En{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},he=class extends as{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ll=class extends he{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Fl=class extends as{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};function ol(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function c1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ga=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_u=class extends ga{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fd,endingEnd:Fd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kd:r=t,o=2*e-n;break;case Ud:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kd:a=t,l=2*n-e;break;case Ud:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,A=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let $=0;$!==o;++$)r[$]=p*a[h+$]+A*a[c+$]+w*a[l+$]+M*a[u+$];return r}},Mu=class extends ga{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},bu=class extends ga{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ol(e,this.TimeBufferType),this.values=ol(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ol(t.times,Array),values:ol(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _u(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case pl:e=this.InterpolantFactoryMethodDiscrete;break;case Xh:e=this.InterpolantFactoryMethodLinear;break;case Tc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pl;case this.InterpolantFactoryMethodLinear:return Xh;case this.InterpolantFactoryMethodSmooth:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&c1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zi.prototype.TimeBufferType=Float32Array;Zi.prototype.ValueBufferType=Float32Array;Zi.prototype.DefaultInterpolation=Xh;var Mr=class extends Zi{constructor(t,e,n){super(t,e,n)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=pl;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends Zi{};Eu.prototype.ValueTypeName="color";var Su=class extends Zi{};Su.prototype.ValueTypeName="number";var wu=class extends ga{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qi.slerpFlat(r,0,a,c-o,a,c,l);return r}},kl=class extends Zi{InterpolantFactoryMethodLinear(t){return new wu(this.times,this.values,this.getValueSize(),t)}};kl.prototype.ValueTypeName="quaternion";kl.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Zi{constructor(t,e,n){super(t,e,n)}};br.prototype.ValueTypeName="string";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=pl;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends Zi{};Tu.prototype.ValueTypeName="vector";var Au=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},h1=new Au,Ru=class{constructor(t){this.manager=t!==void 0?t:h1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ru.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends Gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Er=class extends ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ah=new De,Vf=new F,Gf=new F,Ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vf),Gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gf),e.updateMatrixWorld(),ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Wf=new De,$a=new F,oh=new F,Cu=class extends Ul{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new un(2,1,1,1),new un(0,1,1,1),new un(3,1,1,1),new un(1,1,1,1),new un(3,0,1,1),new un(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$a.setFromMatrixPosition(t.matrixWorld),n.position.copy($a),oh.copy(n.position),oh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(oh),n.updateMatrixWorld(),s.makeTranslation(-$a.x,-$a.y,-$a.z),Wf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wf)}},Nl=class extends ao{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Pu=class extends Ul{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sr=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Pu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$f(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=$f();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function $f(){return performance.now()}var Ju="\\[\\]\\.:\\/",u1=new RegExp("["+Ju+"]","g"),ju="[^"+Ju+"]",d1="[^"+Ju.replace("\\.","")+"]",f1=/((?:WC+[\/:])*)/.source.replace("WC",ju),p1=/(WCOD+)?/.source.replace("WCOD",d1),m1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),g1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),v1=new RegExp("^"+f1+p1+m1+g1+"$"),x1=["material","materials","bones","map"],Iu=class{constructor(t,e,n){let s=n||Mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Mn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(u1,"")}static parseTrackName(t){let e=v1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mn.Composite=Iu;Mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mn.prototype.GetterByBindingType=[Mn.prototype._getValue_direct,Mn.prototype._getValue_array,Mn.prototype._getValue_arrayElement,Mn.prototype._getValue_toArray];Mn.prototype.SetterByBindingTypeAndVersioning=[[Mn.prototype._setValue_direct,Mn.prototype._setValue_direct_setNeedsUpdate,Mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_array,Mn.prototype._setValue_array_setNeedsUpdate,Mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_arrayElement,Mn.prototype._setValue_arrayElement_setNeedsUpdate,Mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_fromArray,Mn.prototype._setValue_fromArray_setNeedsUpdate,Mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);var Xf=new De,va=class{constructor(t,e,n=0,s=1/0){this.ray=new Ka(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(t,e=!0,n=[]){return Du(t,this,n,e),n.sort(qf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Du(t[s],this,n,e);return n.sort(qf),n}};function qf(i,t){return i.distance-t.distance}function Du(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Du(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lu);var ba=class extends Ws{constructor(){super();let t=new Oe;t.deleteAttribute("uv");let e=new he({side:jn}),n=new he,s=new Nl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ht(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ht(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ht(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Ht(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ht(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Ht(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ht(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Ht(t,Ma(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Ht(t,Ma(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Ht(t,Ma(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Ht(t,Ma(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Ht(t,Ma(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Ht(t,Ma(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ma(i){let t=new $e;return t.color.setScalar(i),t}var Ea={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ci=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},y1=new ua(-1,1,1,-1,0,1),Ku=class extends xn{constructor(){super(),this.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Le([0,2,0,0,2,0],2))}},_1=new Ku,qs=class{constructor(t){this._mesh=new Ht(_1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,y1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Xl=class extends Ci{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof En?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ji.clone(t.uniforms),this.material=new En({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new qs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var lo=class extends Ci{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ql=class extends Ci{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Sa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Ct);this._width=n.width,this._height=n.height,e=new yi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cs}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xl(Ea),this.copyPass.material.blending=Vn,this.clock=new Bl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lo!==void 0&&(a instanceof lo?n=!0:a instanceof ql&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wa=class extends Ci{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var co={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ct},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new De},cameraProjectionMatrixInverse:{value:new De},cameraWorldMatrix:{value:new De},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ho={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Yl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function yp(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=M1(t),n=e.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=e[a],l=2*Math.PI*o/n,c=new F(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new vr(s,t,t);return r.wrapS=Ai,r.wrapT=Ai,r.needsUpdate=!0,r}function M1(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=a++;r++,s--}return n}var uo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Qu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ct},cameraProjectionMatrixInverse:{value:new De},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Qu(i,t,e){let n=b1(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function b1(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,a=Math.pow(s/(i-1),e);n.push(new F(Math.cos(r),Math.sin(r),a))}return n}var Zl=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}noise(t,e){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,g=t-d,x=e-f,m,p;g>x?(m=1,p=0):(m=0,p=1);let A=g-m+h,w=x-p+h,M=g-1+2*h,$=x-1+2*h,I=l&255,B=c&255,V=this.perm[I+this.perm[B]]%12,S=this.perm[I+m+this.perm[B+p]]%12,b=this.perm[I+1+this.perm[B+1]]%12,D=.5-g*g-x*x;D<0?n=0:(D*=D,n=D*D*this.dot(this.grad3[V],g,x));let Z=.5-A*A-w*w;Z<0?s=0:(Z*=Z,s=Z*Z*this.dot(this.grad3[S],A,w));let N=.5-M*M-$*$;return N<0?r=0:(N*=N,r=N*N*this.dot(this.grad3[b],M,$)),70*(n+s+r)}noise3d(t,e,n){let s,r,a,o,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(n+c),f=1/6,g=(h+u+d)*f,x=h-g,m=u-g,p=d-g,A=t-x,w=e-m,M=n-p,$,I,B,V,S,b;A>=w?w>=M?($=1,I=0,B=0,V=1,S=1,b=0):A>=M?($=1,I=0,B=0,V=1,S=0,b=1):($=0,I=0,B=1,V=1,S=0,b=1):w<M?($=0,I=0,B=1,V=0,S=1,b=1):A<M?($=0,I=1,B=0,V=0,S=1,b=1):($=0,I=1,B=0,V=1,S=1,b=0);let D=A-$+f,Z=w-I+f,N=M-B+f,tt=A-V+2*f,ft=w-S+2*f,K=M-b+2*f,pt=A-1+3*f,st=w-1+3*f,bt=M-1+3*f,zt=h&255,Zt=u&255,ie=d&255,Ae=this.perm[zt+this.perm[Zt+this.perm[ie]]]%12,ot=this.perm[zt+$+this.perm[Zt+I+this.perm[ie+B]]]%12,Ut=this.perm[zt+V+this.perm[Zt+S+this.perm[ie+b]]]%12,te=this.perm[zt+1+this.perm[Zt+1+this.perm[ie+1]]]%12,Et=.6-A*A-w*w-M*M;Et<0?s=0:(Et*=Et,s=Et*Et*this.dot3(this.grad3[Ae],A,w,M));let ue=.6-D*D-Z*Z-N*N;ue<0?r=0:(ue*=ue,r=ue*ue*this.dot3(this.grad3[ot],D,Z,N));let oe=.6-tt*tt-ft*ft-K*K;oe<0?a=0:(oe*=oe,a=oe*oe*this.dot3(this.grad3[Ut],tt,ft,K));let le=.6-pt*pt-st*st-bt*bt;return le<0?o=0:(le*=le,o=le*le*this.dot3(this.grad3[te],pt,st,bt)),32*(s+r+a+o)}noise4d(t,e,n,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,g,x=(t+e+n+s)*l,m=Math.floor(t+x),p=Math.floor(e+x),A=Math.floor(n+x),w=Math.floor(s+x),M=(m+p+A+w)*c,$=m-M,I=p-M,B=A-M,V=w-M,S=t-$,b=e-I,D=n-B,Z=s-V,N=S>b?32:0,tt=S>D?16:0,ft=b>D?8:0,K=S>Z?4:0,pt=b>Z?2:0,st=D>Z?1:0,bt=N+tt+ft+K+pt+st,zt=a[bt][0]>=3?1:0,Zt=a[bt][1]>=3?1:0,ie=a[bt][2]>=3?1:0,Ae=a[bt][3]>=3?1:0,ot=a[bt][0]>=2?1:0,Ut=a[bt][1]>=2?1:0,te=a[bt][2]>=2?1:0,Et=a[bt][3]>=2?1:0,ue=a[bt][0]>=1?1:0,oe=a[bt][1]>=1?1:0,le=a[bt][2]>=1?1:0,we=a[bt][3]>=1?1:0,vt=S-zt+c,Tt=b-Zt+c,U=D-ie+c,Vt=Z-Ae+c,At=S-ot+2*c,jt=b-Ut+2*c,z=D-te+2*c,et=Z-Et+2*c,C=S-ue+3*c,y=b-oe+3*c,v=D-le+3*c,P=Z-we+3*c,L=S-1+4*c,X=b-1+4*c,O=D-1+4*c,nt=Z-1+4*c,lt=m&255,gt=p&255,at=A&255,ct=w&255,yt=o[lt+o[gt+o[at+o[ct]]]]%32,Gt=o[lt+zt+o[gt+Zt+o[at+ie+o[ct+Ae]]]]%32,Qt=o[lt+ot+o[gt+Ut+o[at+te+o[ct+Et]]]]%32,Pt=o[lt+ue+o[gt+oe+o[at+le+o[ct+we]]]]%32,me=o[lt+1+o[gt+1+o[at+1+o[ct+1]]]]%32,fe=.6-S*S-b*b-D*D-Z*Z;fe<0?h=0:(fe*=fe,h=fe*fe*this.dot4(r[yt],S,b,D,Z));let qt=.6-vt*vt-Tt*Tt-U*U-Vt*Vt;qt<0?u=0:(qt*=qt,u=qt*qt*this.dot4(r[Gt],vt,Tt,U,Vt));let G=.6-At*At-jt*jt-z*z-et*et;G<0?d=0:(G*=G,d=G*G*this.dot4(r[Qt],At,jt,z,et));let Jt=.6-C*C-y*y-v*v-P*P;Jt<0?f=0:(Jt*=Jt,f=Jt*Jt*this.dot4(r[Pt],C,y,v,P));let rt=.6-L*L-X*X-O*O-nt*nt;return rt<0?g=0:(rt*=rt,g=rt*rt*this.dot4(r[me],L,X,O,nt)),27*(h+u+d+f+g)}};var Tr=class i extends Ci{constructor(t,e,n,s,r,a,o){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=yp(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new yi(this.width,this.height,{type:cs}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new En({defines:Object.assign({},co.defines),uniforms:Ji.clone(co.uniforms),vertexShader:co.vertexShader,fragmentShader:co.fragmentShader,blending:Vn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Fl,this.normalMaterial.blending=Vn,this.pdMaterial=new En({defines:Object.assign({},uo.defines),uniforms:Ji.clone(uo.uniforms),vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new En({defines:Object.assign({},ho.defines),uniforms:Ji.clone(ho.uniforms),vertexShader:ho.vertexShader,fragmentShader:ho.fragmentShader,blending:Vn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new En({uniforms:Ji.clone(Ea.uniforms),vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ol,blendDst:xa,blendEquation:ki,blendSrcAlpha:zl,blendDstAlpha:xa,blendEquationAlpha:ki}),this.blendMaterial=new En({uniforms:Ji.clone(Yl.uniforms),vertexShader:Yl.vertexShader,fragmentShader:Yl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fu,blendSrc:Ol,blendDst:xa,blendEquation:ki,blendSrcAlpha:zl,blendDstAlpha:xa,blendEquationAlpha:ki}),this.fsQuad=new qs(null),this.originalClearColor=new pe,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new da,this.depthTexture.format=Os,this.depthTexture.type=zs,this.normalRenderTarget=new yi(this.width,this.height,{minFilter:oi,magFilter:oi,type:cs,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Qu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Vn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Vn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Vn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Vn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Vn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,r){t.getClearColor(this.originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,n,s,r){t.getClearColor(this.originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){let s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){let e=new Zl,n=t*t*4,s=new Uint8Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a,c=o;s[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,s[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new vr(s,t,t,Ti,Xi);return r.wrapS=Ai,r.wrapT=Ai,r.needsUpdate=!0,r}};Tr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var _p={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ta=class extends Ci{constructor(){super();let t=_p;this.uniforms=Ji.clone(t.uniforms),this.material=new Dl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},je.getTransfer(this._outputColorSpace)===ln&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ku?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fo=new F;function zi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;fo.copy(t),fo[n]=0,fo.normalize();let c=.5*a/(a+o),h=1-fo.angleTo(i)/l;return Math.sign(fo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var po=class extends Oe{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new F,l=new F,c=new F(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new F,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=zi(g,l,"z","y",r,n),d[p+1]=1-zi(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-zi(g,l,"z","y",r,n),d[p+1]=1-zi(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-zi(g,l,"x","z",r,t),d[p+1]=zi(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-zi(g,l,"x","z",r,t),d[p+1]=1-zi(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-zi(g,l,"x","y",r,t),d[p+1]=1-zi(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=zi(g,l,"x","y",r,t),d[p+1]=1-zi(g,l,"y","x",r,e);break}}};function mo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new xn,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Mp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=Mp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Mp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Fn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var E1=1189439;var S1=3528373,w1=16739146;function T1(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function go(i,t,e,{repeat:n=null,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new Xn(r);return s&&(a.colorSpace=bn),a.anisotropy=8,n&&(a.wrapS=a.wrapT=Ai,a.repeat.set(...n)),a}function Ys(i,{w:t=2,h:e=.5,bg:n="#12263F",fg:s="#FFFFFF",accent:r=null,font:a="DM Sans",px:o=512}={}){let l=Math.round(o*e/t),c=go(o,l,(h,u,d)=>{h.fillStyle=n,h.beginPath(),h.roundRect(0,0,u,d,d*.12),h.fill();let f=d*.18;r&&(h.fillStyle=r.bg,h.beginPath(),h.arc(d*.5,d*.5,d*.34,0,Math.PI*2),h.fill(),h.fillStyle=r.fg,h.font=`800 ${d*.42}px ${a}`,h.textAlign="center",h.textBaseline="middle",h.fillText(r.text,d*.5,d*.53),f=d),h.textAlign="left",h.textBaseline="middle",h.fillStyle=s,i.forEach((g,x)=>{let m=(g.size??.34)*d;for(h.font=`${g.weight??700} ${m}px ${a}`;h.measureText(g.text).width>u-f-d*.15&&m>8;)m*=.93,h.font=`${g.weight??700} ${m}px ${a}`;h.fillStyle=g.color??s,h.fillText(g.text,f,d*(i.length===1?.53:.3+x*.4))})});return new Ht(new pi(t,e),new $e({map:c,transparent:!0,side:rs}))}var Fe=(i,t,e,n,s,r,a,o,l=0)=>{let c=new Ht(new Oe(t,e,n),o);return c.position.set(s,r,a),c.rotation.y=l,i.add(c),c};function bp(i,{shadows:t=!0,quality:e="high"}={}){let n=new Ce;n.name="store";let s=T1(42),r={wall:new he({color:16052972,roughness:.9}),band:new he({color:E1,roughness:.6}),mintBand:new he({color:S1,roughness:.5}),shelf:new he({color:16250869,roughness:.45,metalness:.1}),back:new he({color:16777215,roughness:.75,map:go(256,256,(C,y)=>{C.fillStyle="#D9DCE0",C.fillRect(0,0,y,y),C.fillStyle="#B9BDC3";for(let v=8;v<y;v+=16)for(let P=8;P<y;P+=16)C.beginPath(),C.arc(v,P,2.2,0,7),C.fill()},{repeat:[14,4]})}),plinth:new he({color:3818064,roughness:.6}),post:new he({color:10133931,roughness:.4,metalness:.5}),edge:new he({color:16777215,roughness:.4,map:go(512,40,(C,y,v)=>{C.fillStyle="#F7F7F5",C.fillRect(0,0,y,v),C.fillStyle="#35D6B5",C.fillRect(0,v-4,y,4);for(let P=0;P<8;P++){let L=10+P*64;C.fillStyle=P%3===0?"#FFD23F":"#FFFFFF",C.fillRect(L,4,46,28),C.strokeStyle="#C9C9C9",C.strokeRect(L,4,46,28),C.fillStyle="#111",C.font="700 14px Arial",C.fillText((3+P*1.75).toFixed(2),L+6,24)}},{repeat:[7,1]})}),glass:new Ll({color:12576503,roughness:.05,transmission:0,transparent:!0,opacity:.25,metalness:0}),frame:new he({color:2831428,roughness:.5,metalness:.3}),fridgeIn:new he({color:15398143,emissive:14675967,emissiveIntensity:.35,roughness:.6}),wood:new he({color:12158554,roughness:.8}),woodLight:new he({color:14201994,roughness:.8}),counter:new he({color:16777215,roughness:.5}),belt:new he({color:2303790,roughness:.9}),screen:new he({color:1056815,emissive:2854143,emissiveIntensity:.35}),coral:new he({color:w1,roughness:.6}),light:new $e({color:16777215}),metal:new he({color:12107462,roughness:.35,metalness:.7})},a=new li(i.footprint.map(([C,y])=>new Ct(C,-y))),o=go(512,512,(C,y)=>{C.fillStyle="#ECE9E2",C.fillRect(0,0,y,y);for(let v=0;v<4;v++)for(let P=0;P<4;P++){let L=228+Math.floor(s()*10);C.fillStyle=`rgb(${L},${L-2},${L-6})`,C.fillRect(v*128+1,P*128+1,126,126)}C.strokeStyle="#D6D1C6",C.lineWidth=2;for(let v=0;v<=4;v++)C.beginPath(),C.moveTo(v*128,0),C.lineTo(v*128,y),C.stroke(),C.beginPath(),C.moveTo(0,v*128),C.lineTo(y,v*128),C.stroke()},{repeat:[1/2.4,1/2.4]}),l=new mi(a);l.rotateX(-Math.PI/2);let c=new Ht(l,new he({map:o,roughness:.35,metalness:.05}));c.receiveShadow=!0,c.name="floor",n.add(c);let h=i.zones.find(C=>C.id==="produce");if(h){let C=new mi(new li(h.poly.map(([P,L])=>new Ct(P,-L))));C.rotateX(-Math.PI/2);let y=go(256,256,(P,L)=>{for(let X=0;X<8;X++)P.fillStyle=X%2?"#C79B6E":"#BE9064",P.fillRect(0,X*32,L,32),P.fillStyle="rgba(0,0,0,0.08)",P.fillRect(0,X*32,L,2)},{repeat:[1/2,1/2]}),v=new Ht(C,new he({map:y,roughness:.7}));v.position.y=.003,v.receiveShadow=!0,v.name="floor",n.add(v)}let u=27,d=20,f=(C,y)=>{let v=u-C.position.x,P=d-C.position.z,L=Math.hypot(v,P);C.position.x+=v/L*y,C.position.z+=P/L*y,C.lookAt(u,C.position.y,d)},g=i.wallHeight??5,x=(C,y)=>[i.entrance,i.exit].find(v=>v.a[0]===C[0]&&v.a[1]===C[1]&&v.b[0]===y[0]&&v.b[1]===y[1]||v.b[0]===C[0]&&v.b[1]===C[1]&&v.a[0]===y[0]&&v.a[1]===y[1]),m=new Ce;m.name="walls",n.add(m);for(let C=0;C<i.footprint.length;C++){let y=i.footprint[C],v=i.footprint[(C+1)%i.footprint.length],P=Math.hypot(v[0]-y[0],v[1]-y[1]),L=(y[0]+v[0])/2,X=(y[1]+v[1])/2,O=-Math.atan2(v[1]-y[1],v[0]-y[0]),nt=x(y,v);if(nt){Fe(m,P,.12,.25,L,.06,X,r.frame,O),Fe(m,P,.35,.25,L,g-.6,X,r.band,O);let lt=Fe(m,P,g-.9,.04,L,(g-.9)/2+.12,X,r.glass,O);lt.renderOrder=2;let gt=Math.round(P/1.8);for(let ct=0;ct<=gt;ct++){let yt=ct/gt;Fe(m,.08,g-.4,.14,y[0]+(v[0]-y[0])*yt,(g-.4)/2,y[1]+(v[1]-y[1])*yt,r.frame,O)}let at=Ys([{text:nt.id==="ENTRANCE"?"Welcome \xB7 Entrance":"Exit \xB7 Thank you",size:.42,weight:800}],{w:3.4,h:.55,bg:nt.id==="ENTRANCE"?"#35D6B5":"#FF6B4A",fg:"#0A1628"});at.position.set(nt.door[0],3.1,nt.door[1]),f(at,.3),m.add(at)}else{let lt=Fe(m,P+.2,g,.2,L,g/2,X,r.wall,O);lt.receiveShadow=!0;let gt=Fe(m,P+.2,.55,.22,L,g-1.15,X,r.band,O);Fe(m,P+.2,.06,.23,L,g-.82,X,r.mintBand,O)}}let p=[["FRESH PRODUCE",[.15,17],Math.PI/2],["DAIRY & CHILLED",[29,.12],0],["BAKERY",[48.2,1.9],-Math.PI/4],["FROZEN",[49.88,16.5],-Math.PI/2],["BUTCHER \xB7 FISH \xB7 DELI",[2,2.1],Math.PI/4],["PHARMACY",[53.88,31],-Math.PI/2]];for(let[C,[y,v]]of p){let P=Ys([{text:C,size:.62,weight:800}],{w:C.length*.32+.8,h:.55,bg:"rgba(0,0,0,0)",fg:"#FFFFFF"});P.position.set(y,g-1.15,v),f(P,.14),m.add(P)}let A=new mi(a);A.rotateX(Math.PI/2),A.scale(1,1,-1);let w=new Ht(new mi(new li(i.footprint.map(([C,y])=>new Ct(C,-y)))).rotateX(-Math.PI/2),new he({color:15001322,roughness:.9,side:jn}));w.position.y=4.5,w.name="ceiling",w.visible=!1,n.add(w);let M=new Oe(.18,.05,2.4),$=new Yi(M,r.light,400),I=0,B=new De;for(let C of i.aisles)for(let y=7.5;y<26;y+=4.2)B.makeTranslation(C.x,3.9,y),$.setMatrixAt(I++,B);for(let C=3;C<52;C+=4.5)for(let y of[3.5,28.8,33.5])B.makeTranslation(C,3.9,y),$.setMatrixAt(I++,B);$.count=I,$.name="ceilingLights",n.add($);let V={box:{geo:new Oe(1,1,1),size:()=>[.13+s()*.07,.19+s()*.1,.3]},bag:{geo:new Oe(1,1,1),size:()=>[.17+s()*.07,.2+s()*.1,.3]},carton:{geo:new Oe(1,1,1),size:()=>[.1,.24,.1]},can:{geo:new kn(.5,.5,1,14),size:()=>[.075,.12,.075]},bottle:{geo:(()=>{let C=[],y=[[0,0],[.5,0],[.5,.62],[.42,.72],[.2,.82],[.18,1],[0,1]];for(let[P,L]of y)C.push(new Ct(P,L));let v=new Il(C,14);return v.translate(0,-.5,0),v})(),size:()=>[.08,.22+s()*.1,.08]},jar:{geo:new kn(.5,.5,1,14),size:()=>[.1,.13+s()*.03,.1]}},S=["Golden Field","Nora","Sahara Farms","Daily Fresh","Al Waha","Bella Casa","Green Leaf","Coastline","Oasis","Pure Valley","Royal Bay","Sunrise","Hilltop","Maison","Desert Rose","Blue Harbour"],b=["PASTA","RICE","CEREAL","TEA","COFFEE","BISCUITS","CHIPS","FLOUR","BEANS","SAUCE","OATS","SPICES","JUICE","WATER","SOAP","TISSUE","HONEY","NUTS","COCOA","LENTILS"],D=["#B3261E","#1D3557","#F1E3C6","#2D6A4F","#E9B949","#111418","#FFFFFF","#E76F2A","#4A90C2","#5B3A8C","#C9184A","#0B6E4F","#F4F1EA","#8C2F39","#264653","#F2C14E"],Z=document.createElement("canvas");Z.width=Z.height=2048;let N=Z.getContext("2d");for(let C=0;C<64;C++){let y=C%8,v=Math.floor(C/8),P=y*256,L=(7-v)*256,X=D[C%16],O=["#F1E3C6","#FFFFFF","#F4F1EA","#E9B949","#F2C14E"].includes(X),nt=O?"#1A1A1A":"#FFFFFF",lt=D[(C*7+3)%16];N.save(),N.beginPath(),N.rect(P,L,256,256),N.clip(),N.fillStyle=X,N.fillRect(P,L,256,256);let gt=C%5;if(N.fillStyle=lt,gt===0&&(N.beginPath(),N.arc(P+128,L+150,62,0,7),N.fill()),gt===1&&N.fillRect(P,L+150,256,44),gt===2&&(N.beginPath(),N.moveTo(P,L+210),N.bezierCurveTo(P+80,L+150,P+170,L+250,P+256,L+170),N.lineTo(P+256,L+256),N.lineTo(P,L+256),N.fill()),gt===3&&(N.beginPath(),N.ellipse(P+128,L+155,70,40,-.5,0,7),N.fill(),N.fillStyle=O?"#2D6A4F":"#FFFFFF",N.beginPath(),N.ellipse(P+150,L+140,18,9,-.5,0,7),N.fill()),gt===4)for(let ct=0;ct<4;ct++)N.fillRect(P+30+ct*52,L+130,22,80);N.fillStyle=nt,N.textAlign="center",N.font='700 26px "DM Sans", Arial, sans-serif',N.fillText(S[C%16],P+128,L+44),N.font='800 46px "DM Sans", Arial, sans-serif';let at=b[C*3%b.length];N.fillText(at,P+128,L+100,236),N.fillStyle=O?"#FFFFFF":"rgba(255,255,255,0.92)",N.beginPath(),N.roundRect(P+150,L+212,88,30,8),N.fill(),N.fillStyle="#1A1A1A",N.font='700 20px "DM Sans", Arial, sans-serif',N.fillText(["500 g","1 kg","250 g","400 g","2 L","1 L"][C%6],P+194,L+234),N.restore()}let tt=new Xn(Z);tt.colorSpace=bn,tt.anisotropy=8,tt.generateMipmaps=!0;let ft=new he({map:tt,roughness:.42,metalness:0,envMapIntensity:.7});ft.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aTile;`).replace("#include <uv_vertex>",`#include <uv_vertex>
#ifdef USE_MAP
 vec2 tuv = clamp(vMapUv, 0.01, 0.99);
 if (abs(normal.y) > 0.5) tuv = vec2(0.04, 0.96);
 vMapUv = (aTile + tuv) / 8.0;
#endif`)};let K=(C,y)=>{let v=0;for(let L of C)v=v*31+L.charCodeAt(0)>>>0;let P=(v+y*11)%64;return[P%8,Math.floor(P/8)]},pt={};Object.keys(V).forEach(C=>pt[C]=[]);let st={},bt=(C,y)=>{let v=new pe(st[C]??=["#E63946","#F4A261","#2A9D8F","#3A86FF","#E9C46A","#8AB17D","#5E60CE","#FF7F51","#06D6A0","#EF476F","#118AB2","#FFD166"][Object.keys(st).length%12]),P={};v.getHSL(P);let L=s();return L<.12?new pe().setHSL(0,0,.92):L<.18?new pe().setHSL(.6,.15,.25):new pe().setHSL((P.h+(y*37%9-4)*.035+(s()-.5)*.05+1)%1,.45+s()*.3,.38+s()*.2)},zt=new Map;for(let C of i.products)C.aisle!==void 0&&zt.set(`${C.aisle}|${C.half}|${C.side}|${C.bay}|${C.shelf}`,C);let Zt=i.gondola.shelves,ie={};function Ae(C,y,v,P,L,X,O,nt,lt){let gt=V[C],at=y+.02,ct=0,yt=lt?new pe(lt.color):null,Gt=bt(O,nt),Qt=gt.size(),Pt=2+Math.floor(s()*4),me=K(O,nt);for(;;){Pt--<=0&&(Gt=bt(O,nt+ct),Qt=gt.size(),Pt=2+Math.floor(s()*4),me=K(O,nt+ct*5+1));let[fe,qt,G]=Qt;if(at+fe>v-.02)break;pt[C].push({u:at+fe/2,y:P+qt/2,n:L-X*G/2,w:fe,h:qt,d:G,col:yt??Gt,tile:me}),C==="can"&&qt<.15&&pt[C].push({u:at+fe/2,y:P+qt*1.5+.004,n:L-X*G/2,w:fe,h:qt,d:G,col:yt??Gt,tile:me}),at+=fe+.012,ct++}}let ot=new Ce;ot.name="shelving",n.add(ot);let Ut=[r.shelf,r.back,r.plinth,r.post,r.edge];for(let C of i.gondolas){let y=C.y1-C.y0,v=(C.y0+C.y1)/2,P=C.depth,L=C.height;Fe(ot,P,.12,y,C.x,.06,v,r.plinth).castShadow=t,Fe(ot,.06,L,y,C.x,L/2,v,r.back).castShadow=t;for(let O of Zt)for(let nt of[-1,1])Fe(ot,P/2-.05,.025,y,C.x+nt*(P/4+.01),O,v,r.shelf),Fe(ot,.012,.045,y,C.x+nt*(P/2-.012),O-.005,v,r.edge);for(let O=C.y0+i.gondola.bay;O<C.y1-.1;O+=i.gondola.bay)for(let nt of[-1,1])Fe(ot,.035,L,.035,C.x+nt*.05,L/2,O,r.post);for(let O of[C.y0,C.y1])Fe(ot,P,L+.05,.04,C.x,(L+.05)/2,O,r.back);let X=C.y0<15?"N":"S";for(let O of["W","E"]){let nt=O==="W"?C.index:C.index+1,lt=i.aisles.find(me=>me.n===nt),gt,at;if(nt===0)gt="Health & organic",at="box";else if(lt)gt=lt.halves[X],nt===10&&X==="S"&&(gt="Pet food");else continue;let ct=i.products.find(me=>me.category===gt);at=ct?.shape==="fruit"?"box":ct?.shape??"box";let yt=O==="W"?"E":"W",Gt=C.x+(O==="W"?-P/2:P/2),Qt=O==="W"?-1:1,Pt=0;for(let me=C.y0+.05;me+i.gondola.bay<=C.y1+.01;me+=i.gondola.bay)Pt++,Zt.forEach((fe,qt)=>{let G=zt.get(`${nt}|${X}|${yt}|${Pt}|${qt+1}`),Jt=pt[at].length;if(Ae(at,me,me+i.gondola.bay,fe+.014,Gt-Qt*.03,Qt,gt,Pt*7+qt,null),G){let rt=pt[at].slice(Jt),_t=Math.floor(rt.length/2);for(let ce=Math.max(0,_t-1);ce<=Math.min(rt.length-1,_t+1);ce++)rt[ce].col=new pe(G.color);ie[G.id]={x:Gt-Qt*.15,y:fe+.2,z:me+i.gondola.bay/2}}})}}let te=new Ce;te.name="packs",n.add(te);let Et=new Gn;for(let[C,y]of Object.entries(pt)){if(!y.length)continue;let v=V[C].geo.clone(),P=new Float32Array(y.length*2);y.forEach((O,nt)=>{P[nt*2]=O.tile?.[0]??0,P[nt*2+1]=O.tile?.[1]??0}),v.setAttribute("aTile",new $s(P,2));let L=new Yi(v,ft,y.length),X=new pe;y.forEach((O,nt)=>{Et.position.set(O.n,O.y,O.u),Et.rotation.set(0,Math.PI/2,0),Et.scale.set(O.w,O.h,O.d),Et.updateMatrix(),L.setMatrixAt(nt,Et.matrix);let lt=.9+s()*.1;L.setColorAt(nt,O.isTarget?O.col:X.setRGB(lt,lt,lt))}),L.castShadow=!1,L.receiveShadow=!1,te.add(L)}let ue=Object.values(pt).reduce((C,y)=>C+y.length,0),oe=new Ce;oe.name="fixtures",n.add(oe);let le=[],we=[],vt=["#F6D33C","#D7263D","#F28C28","#E03A2F","#5E9C3A","#B98545","#C9A15D","#2E5E2A","#F2E35A","#E07B39","#F6B93B","#6A1B4D","#7CB342","#43A047","#6D3B1F","#2F7A3E"];for(let C of i.fixtures){let y=-(C.rot??0)*Math.PI/180,v=new Ce;v.position.set(C.x,0,C.y),v.rotation.y=y,oe.add(v);let P=C.w,L=C.d;switch(C.type){case"fridge":case"freezer":{let O=C.type==="fridge"?1:-1,nt=C.type==="fridge"?P:L,lt=C.type==="fridge"?L:P,gt=new Ce;v.add(gt),C.type==="freezer"&&(gt.rotation.y=-Math.PI/2),Fe(gt,nt,2.1,.05,0,2.1/2,-lt/2+.03,r.fridgeIn),Fe(gt,nt,.25,lt,0,2.1-.12,0,r.frame),Fe(gt,nt,.2,lt,0,.1,0,r.frame),Fe(gt,.05,2.1,lt,-nt/2,2.1/2,0,r.frame),Fe(gt,.05,2.1,lt,nt/2,2.1/2,0,r.frame);let at=Fe(gt,nt,2.1-.45,.02,0,2.1/2,lt/2,r.glass);at.renderOrder=2;for(let ct=1;ct<3;ct++)Fe(gt,.03,2.1-.45,.04,-nt/2+ct*nt/3,2.1/2,lt/2,r.frame);for(let ct of[.3,.72,1.14,1.56]){Fe(gt,nt-.1,.02,lt-.15,0,ct,0,r.shelf);for(let yt=-nt/2+.1;yt<nt/2-.1;yt+=.13){let Gt=C.type==="fridge"?["#FFFFFF","#E3F2FD","#1E88E5","#FBC02D","#43A047","#E53935"][Math.floor(s()*6)]:["#90CAF9","#FFFFFF","#E57373","#81C784","#FFB74D"][Math.floor(s()*5)];le.push({parent:gt,x:yt,y:ct+.13,z:.05,w:.1,h:.24,d:.12,c:Gt})}}break}case"chest":{Fe(v,P,.85,L,0,.42,0,r.counter);let X=Fe(v,P-.08,.02,L-.08,0,.86,0,r.glass);X.renderOrder=2,Fe(v,P-.1,.02,L-.1,0,.6,0,r.fridgeIn);for(let O=-L/2+.12;O<L/2-.1;O+=.16)for(let nt=-P/2+.12;nt<P/2-.1;nt+=.2)le.push({parent:v,x:nt,y:.66,z:O,w:.17,h:.06,d:.13,c:["#90CAF9","#FFFFFF","#E57373","#FFB74D"][Math.floor(s()*4)]});break}case"produceWall":{for(let X=0;X<3;X++){let O=Fe(v,.36,.45+X*.32,L-.05,-P/2+.2+X*.32,(.45+X*.32)/2,0,r.wood);O.castShadow=t}Fe(v,.08,2.2,L,-P/2,1.1,0,r.woodLight);for(let X=0;X<3;X++){let O=vt[(C.bay*3+X)%vt.length];for(let nt=0;nt<50;nt++)we.push({parent:v,x:-P/2+.2+X*.32+(s()-.5)*.24,y:.47+X*.32+s()*.06,z:(s()-.5)*(L-.2),r:.045+s()*.02,c:O})}break}case"produceTable":{Fe(v,P,.7,L,0,.35,0,r.wood).castShadow=t;for(let X=0;X<2;X++)for(let O=0;O<3;O++){let nt=-P/4+X*P/2,lt=-L/3+O*L/3,gt=vt[(C.bay*6+X*3+O)%vt.length];Fe(v,P/2-.08,.12,L/3-.08,nt,.76,lt,r.woodLight);for(let at=0;at<34;at++){let ct=s()*6.28,yt=s()*.28;we.push({parent:v,x:nt+Math.cos(ct)*yt,y:.86+(.28-yt)*.35+s()*.02,z:lt+Math.sin(ct)*yt*1.2,r:.045+s()*.025,c:gt})}}break}case"counter":case"bakeryCounter":case"cafeCounter":{let X=C.type!=="counter";Fe(v,P,.95,L,0,.475,0,X?r.wood:r.counter).castShadow=t;let O=Fe(v,P-.1,.35,L*.6,0,1.15,L*.1,r.glass);O.renderOrder=2;for(let nt=-P/2+.2;nt<P/2-.1;nt+=.28)le.push({parent:v,x:nt,y:1,z:L*.1,w:.24,h:.05,d:L*.45,c:C.label==="Fish"?"#F4A6A0":C.label==="Butcher"?"#C0392B":X?"#C68642":"#F0C987"});if(C.label){let nt=Ys([{text:C.label,size:.5,weight:800}],{w:1.6,h:.42,bg:"#12263F"});nt.position.set(0,2.5,-L/2-.4),v.add(nt)}break}case"breadRack":{Fe(v,P,1.8,.05,0,.9,-L/2,r.wood);for(let X of[.35,.8,1.25,1.7]){Fe(v,P,.03,L,0,X,0,r.woodLight);for(let O=-P/2+.12;O<P/2-.1;O+=.2)we.push({parent:v,x:O,y:X+.07,z:0,r:.08,c:"#C68642",sx:1.3,sy:.7})}break}case"endcap":{Fe(v,P,1.4,L,0,.7,0,r.coral).castShadow=t;for(let O of[.45,.9,1.35])for(let nt=-P/2+.12;nt<P/2-.05;nt+=.2)le.push({parent:v,x:nt,y:O+.14,z:0,w:.17,h:.26,d:L-.15,c:["#FFD166","#EF476F","#06D6A0","#118AB2"][Math.floor(s()*4)]});let X=Ys([{text:"OFFER",size:.6,weight:800}],{w:.9,h:.28,bg:"#FF6B4A"});X.position.set(0,1.62,0),v.add(X);break}case"promoIsland":{for(let O=0;O<3;O++)Fe(v,P-O*.5,.35,L-O*.35,0,.17+O*.35,0,r.coral);for(let O=0;O<40;O++)le.push({parent:v,x:(s()-.5)*(P-.4),y:1.15,z:(s()-.5)*(L-.4),w:.2,h:.26,d:.2,c:["#FFD166","#EF476F","#06D6A0","#118AB2","#FFFFFF"][Math.floor(s()*5)]});let X=Ys([{text:"Winter offers",size:.5,weight:800}],{w:1.8,h:.4,bg:"#FF6B4A"});X.position.set(0,2.2,0),v.add(X);break}case"checkout":{Fe(v,P,.9,L,0,.45,0,r.counter).castShadow=t,Fe(v,P-.25,.03,L*.55,0,.915,-L*.18,r.belt),Fe(v,.35,.25,.04,.1,1.15,L*.3,r.screen);let X=Fe(v,.05,1.3,.05,P/2-.05,1.55,L/2-.1,r.metal),O=Ys([{text:String(C.lane),size:.7,weight:800}],{w:.4,h:.4,bg:"#35D6B5",fg:"#0A1628"});O.position.set(P/2-.05,2.3,L/2-.1),O.rotation.y=0,v.add(O);break}case"selfCheckout":{Fe(v,P,.95,L,0,.475,0,r.counter),Fe(v,P*.8,.5,.05,0,1.25,-L/2+.1,r.screen);break}case"serviceDesk":{Fe(v,P,1.05,L,0,.52,0,r.band);let X=Ys([{text:"Customer service",size:.4,weight:800}],{w:2.2,h:.4,bg:"#35D6B5",fg:"#0A1628"});X.position.set(0,2.6,0),X.rotation.y=-Math.PI/2,v.add(X);break}case"pharmacyShelf":{Fe(v,P,2,L,0,1,0,r.counter);for(let X of[.4,.8,1.2,1.6])for(let O=-Math.max(P,L)/2+.1;O<Math.max(P,L)/2-.1;O+=.12)le.push({parent:v,x:P>L?O:-P/2-.02,y:X,z:P>L?L/2+.02:O,w:P>L?.1:.08,h:.16,d:P>L?.08:.1,c:["#FFFFFF","#81D4FA","#A5D6A7","#F48FB1","#CE93D8"][Math.floor(s()*5)]});break}case"cafeTable":{let X=new Ht(new kn(.4,.4,.04,20),r.woodLight);X.position.y=.74,v.add(X);let O=new Ht(new kn(.04,.04,.72,8),r.metal);O.position.y=.36,v.add(O);for(let nt=0;nt<2;nt++){let lt=new Ht(new kn(.2,.2,.45,12),r.band);lt.position.set(nt?.6:-.6,.22,0),v.add(lt)}break}case"trolleys":{for(let X=0;X<5;X++){let O=Fe(v,.55,.55,.9,-P/2+.35+X*.4,.55,0,r.metal);O.material=r.metal}break}}}n.updateMatrixWorld(!0);let Tt=new Oe(1,1,1),U=new Float32Array(le.length*2);le.forEach((C,y)=>{let v=Math.floor(s()*64);U[y*2]=v%8,U[y*2+1]=Math.floor(v/8)}),Tt.setAttribute("aTile",new $s(U,2));let Vt=new Yi(Tt,ft,le.length);le.forEach((C,y)=>{Et.position.set(C.x,C.y,C.z),Et.rotation.set(0,0,0),Et.scale.set(C.w,C.h,C.d),Et.updateMatrix();let v=new De().multiplyMatrices(C.parent.matrixWorld,Et.matrix);Vt.setMatrixAt(y,v),Vt.setColorAt(y,new pe(C.c).lerp(new pe(1,1,1),.75))}),oe.updateMatrixWorld(!0),n.add(Vt);let At=new Bi(1,10,8),jt=new he({roughness:.55}),z=new Yi(At,jt,we.length);we.forEach((C,y)=>{Et.position.set(C.x,C.y,C.z),Et.rotation.set(0,s()*6,0),Et.scale.set(C.r*(C.sx??1),C.r*(C.sy??1),C.r),Et.updateMatrix(),z.setMatrixAt(y,new De().multiplyMatrices(C.parent.matrixWorld,Et.matrix)),z.setColorAt(y,new pe(C.c))}),n.add(z);let et=new Ce;et.name="signs",n.add(et);for(let C of i.aisles)for(let[y,v]of[[6.4,"N"],[25.1,"S"],[15.75,"X"]]){let P=v==="X"?[{text:C.halves.N,size:.26},{text:C.halves.S,size:.26,color:"#9FF0DE"}]:[{text:C.halves[v],size:.3},{text:v==="N"?"Back half":"Front half",size:.2,weight:500,color:"#9FF0DE"}],L=Ys(P,{w:2,h:.62,bg:"#12263F",accent:{text:String(C.n),bg:"#35D6B5",fg:"#0A1628"}});L.position.set(C.x,3,y),L.rotation.y=0,et.add(L);let X=L.clone();X.rotation.y=Math.PI,X.position.z-=.01,et.add(X);for(let O of[-.8,.8])Fe(et,.015,.9,.015,C.x+O,3.75,y,r.post)}return{root:n,ceiling:w,info:{packs:ue+le.length,fruits:we.length,gondolas:i.gondolas.length},highlightTargets:ie}}function vo(i,t=.2,e=.38){let n=Math.ceil(i.size[0]/t),s=Math.ceil(i.size[1]/t),r=new Uint8Array(n*s),a=(c,h,u)=>{let d=!1;for(let f=0,g=u.length-1;f<u.length;g=f++){let[x,m]=u[f],[p,A]=u[g];m>h!=A>h&&c<(p-x)*(h-m)/(A-m)+x&&(d=!d)}return d},o=(c,h,u,d)=>{let f=d[0]-u[0],g=d[1]-u[1],x=f*f+g*g,m=Math.max(0,Math.min(1,((c-u[0])*f+(h-u[1])*g)/x));return Math.hypot(c-u[0]-m*f,h-u[1]-m*g)},l=[];for(let c of i.gondolas)l.push({x:c.x,y:(c.y0+c.y1)/2,w:c.depth,d:c.y1-c.y0,rot:0});for(let c of i.fixtures)l.push({x:c.x,y:c.y,w:c.type==="cafeTable"?1.8:c.w,d:c.d,rot:c.rot??0});for(let c=0;c<s;c++)for(let h=0;h<n;h++){let u=(h+.5)*t,d=(c+.5)*t;if(!a(u,d,i.footprint))continue;let f=!0;for(let g=0;g<i.footprint.length&&f;g++)o(u,d,i.footprint[g],i.footprint[(g+1)%i.footprint.length])<e&&(f=!1);for(let g of l){if(!f)break;let x=g.rot*Math.PI/180,m=u-g.x,p=d-g.y,A=m*Math.cos(x)+p*Math.sin(x),w=-m*Math.sin(x)+p*Math.cos(x);Math.abs(A)<g.w/2+e&&Math.abs(w)<g.d/2+e&&(f=!1)}r[c*n+h]=f?1:0}return{res:t,cols:n,rows:s,cells:r,free(c,h){let u=Math.floor(c/t),d=Math.floor(h/t);return u>=0&&d>=0&&u<n&&d<s&&r[d*n+u]===1}}}function xo(i,t,e){let{cols:n,rows:s,res:r}=i,a=M=>{let $=null,I=1e9,B=Math.floor(M[0]/r),V=Math.floor(M[1]/r);for(let S=-12;S<=12;S++)for(let b=-12;b<=12;b++){let D=B+b,Z=V+S;if(D<0||Z<0||D>=n||Z>=s||!i.cells[Z*n+D])continue;let N=S*S+b*b;N<I&&(I=N,$=Z*n+D)}return $},o=a(t),l=a(e);if(o===null||l===null)return null;let c=new Float32Array(n*s).fill(1/0),h=new Int32Array(n*s).fill(-1),u=new Uint8Array(n*s),d=[[0,o]];c[o]=0;let f=l%n,g=l/n|0,x=M=>Math.hypot(M%n-f,(M/n|0)-g);for(;d.length;){let M=0;for(let V=1;V<d.length;V++)d[V][0]<d[M][0]&&(M=V);let[,$]=d[M];if(d[M]=d[d.length-1],d.pop(),u[$])continue;if(u[$]=1,$===l)break;let I=$%n,B=$/n|0;for(let[V,S,b]of[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]]){let D=I+V,Z=B+S;if(D<0||Z<0||D>=n||Z>=s)continue;let N=Z*n+D;if(!i.cells[N]||u[N]||V&&S&&(!i.cells[B*n+D]||!i.cells[Z*n+I]))continue;let tt=c[$]+b;tt<c[N]&&(c[N]=tt,h[N]=$,d.push([tt+x(N),N]))}}if(!u[l])return null;let m=[];for(let M=l;M!==-1;M=h[M])m.push([(M%n+.5)*r,((M/n|0)+.5)*r]);m.reverse();let p=(M,$)=>{let I=Math.ceil(Math.hypot($[0]-M[0],$[1]-M[1])/(r*.5));for(let B=0;B<=I;B++)if(!i.free(M[0]+($[0]-M[0])*B/I,M[1]+($[1]-M[1])*B/I))return!1;return!0},A=[m[0]],w=0;for(;w<m.length-1;){let M=m.length-1;for(;M>w+1&&!p(m[w],m[M]);)M--;A.push(m[M]),w=M}return A}var Zs=3111935,yo=16739146,Ep=14476010,Sp=15903035,Un=Math.PI/180,yn=(i,t,e)=>Math.max(t,Math.min(e,i)),Js=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,A1=i=>1-Math.pow(1-i,3),Jl=(i,t)=>(t-i+540)%360-180,td=["#F2A68B","#F5CB65","#9FD39A","#8FBDEB","#BFA3E6","#EE9FBE","#8FD3C3","#EDB97F","#A9BBD0","#C6DE84"],R1={fridge:10406384,freezer:10935792,chest:10935792,produceWall:11919264,produceTable:11919264,counter:15968672,bakeryCounter:15780240,breadRack:15780240,checkout:13489116,selfCheckout:13489116,serviceDesk:12109012,endcap:16762035,promoIsland:16762035,pharmacyShelf:13944048,cafeCounter:16112538,cafeTable:16112538,trolleys:13489116},C1={fridge:1.5,freezer:1.5,chest:.7,produceWall:1.1,produceTable:.7,counter:.9,bakeryCounter:.9,breadRack:1.1,checkout:.8,selfCheckout:1,serviceDesk:.9,endcap:1.2,promoIsland:.8,pharmacyShelf:1.3,cafeCounter:.9,cafeTable:.55,trolleys:.8};async function wp(i,t,e={}){let n=!!e.mobile,s=e.quality!=="lite",r=e.tagEl,a=e.onEvent||(()=>{}),o=new fa({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__capture});o.setPixelRatio(Math.min(devicePixelRatio,s?2:1.5)),o.toneMapping=wr,o.toneMappingExposure=.9,o.shadowMap.enabled=!0,o.shadowMap.type=oo,o.shadowMap.autoUpdate=!1,i.appendChild(o.domElement);let l=o.domElement;l.style.touchAction="none",l.style.display="block";let c=new Ws;c.background=new pe(Ep);let h=1;c.environment=new Gs(o).fromScene(new ba,.04).texture;let u=new Jn(40,1,.05,400),d=[27,20],f=new Er(16777215,13617338,.9);c.add(f);let g=new Sr(16774890,1.6);g.position.set(d[0]-14,34,d[1]+10),g.target.position.set(d[0],0,d[1]),c.add(g,g.target),g.castShadow=!0,g.shadow.mapSize.set(s?4096:2048,s?4096:2048),Object.assign(g.shadow.camera,{left:-36,right:36,top:30,bottom:-30,near:1,far:90}),g.shadow.bias=-4e-4,g.shadow.normalBias=.03;let x=bp(t,{shadows:!0}),m=x.root;c.add(m),m.traverse(_=>{_.name==="floor"&&_.material.map&&(_.material.roughness=.22,_.material.envMapIntensity=1)}),x.ceiling.material.color.set(13223358);let p=new Ce;m.add(p);for(let _ of[...m.children])_!==p&&_.name!=="floor"&&_!==x.ceiling&&p.add(_);let A=m.getObjectByName("signs"),w=m.getObjectByName("ceilingLights"),M=[];A.traverse(_=>{_.isMesh&&M.push(_)}),function(k){k.updateMatrixWorld(!0);let W=new De().copy(k.matrixWorld).invert(),dt=new Map,ht=[],Nt=new Set;A.traverse(Rt=>Nt.add(Rt)),k.traverse(Rt=>{if(!Rt.isMesh||Rt.isInstancedMesh||Nt.has(Rt)||Array.isArray(Rt.material)||Rt.material.transparent)return;let xt=Rt.geometry,Xt=Object.keys(xt.attributes).sort().join(","),ne=new De().multiplyMatrices(W,Rt.matrixWorld);if(ne.determinant()<0)return;let be=Rt.material.uuid+"|"+Xt+"|"+Rt.castShadow+Rt.receiveShadow+"|"+(xt.index?"i":"n");dt.has(be)||dt.set(be,{mat:Rt.material,cast:Rt.castShadow,recv:Rt.receiveShadow,geos:[]});let qe=xt.clone();qe.applyMatrix4(ne);for(let en of Object.keys(qe.morphAttributes||{}))delete qe.morphAttributes[en];dt.get(be).geos.push(qe),ht.push(Rt)});let Bt=0;for(let Rt of dt.values()){if(Rt.geos.length<2){Rt.geos.length=0;continue}let xt=mo(Rt.geos);if(!xt)continue;let Xt=new Ht(xt,Rt.mat);Xt.castShadow=Rt.cast,Xt.receiveShadow=Rt.recv,k.add(Xt),Bt++,Rt.done=!0}let It=new Set;for(let Rt of dt.values())Rt.done&&Rt.geos.forEach(()=>{});ht.forEach(Rt=>{let xt=Rt.geometry,Xt=Object.keys(xt.attributes).sort().join(","),ne=Rt.material.uuid+"|"+Xt+"|"+Rt.castShadow+Rt.receiveShadow+"|"+(xt.index?"i":"n");dt.get(ne)?.done&&Rt.parent.remove(Rt)}),k.userData.merged=Bt}(p);let $=new Ce;c.add($);let I=new li(t.footprint.map(([_,k])=>new Ct(_,-k))),B=new he({color:16448508,roughness:.95,transparent:!0}),V=new Ht(new mi(I).rotateX(-Math.PI/2),B);V.position.y=.02,V.receiveShadow=!0,V.renderOrder=1,$.add(V);let S=[];for(let _ of t.zones){if(!_.poly)continue;let k=new he({color:new pe(_.color),roughness:.95,transparent:!0,opacity:.85,depthWrite:!1}),W=new Ht(new mi(new li(_.poly.map(([dt,ht])=>new Ct(dt,-ht)))).rotateX(-Math.PI/2),k);W.position.y=.024,W.receiveShadow=!0,W.renderOrder=1,$.add(W),S.push([k,.85])}let b=[],D=[],Z=0,N=(_,k,W)=>{let dt=_.attributes.position.count,ht=new Float32Array(dt*3),Nt=new pe(k);for(let It=0;It<dt;It++)ht[It*3]=Nt.r,ht[It*3+1]=Nt.g,ht[It*3+2]=Nt.b;_.setAttribute("color",new Fn(ht,3)),_.deleteAttribute("uv");let Bt=(_.index?_.index.count:dt)/3;D.push({from:Z,to:Z+Bt,...W}),Z+=Bt,b.push(_)};for(let _ of t.gondolas)N(new po(_.depth,1.25,_.y1-_.y0,3,.12).translate(_.x,.625,(_.y0+_.y1)/2),td[_.index%10],{kind:"gondola",g:_});t.fixtures.forEach((_,k)=>{let W=C1[_.type]??.9,dt=new po(_.w,W,_.d,2,Math.min(.08,_.w/4,_.d/4));dt.translate(0,W/2,0).rotateY(-(_.rot??0)*Un).translate(_.x,0,_.y),N(dt,R1[_.type]??15133166,{kind:"fixture",f:_,i:k})});let tt=new Ht(mo(b.map(_=>(_.index,_))),new he({vertexColors:!0,roughness:.85}));tt.castShadow=tt.receiveShadow=!0,$.add(tt);let ft=new he({color:12831960,roughness:.95}),K=t.footprint,pt=(_,k,W)=>_[0]===W.a[0]&&_[1]===W.a[1]&&k[0]===W.b[0]&&k[1]===W.b[1]||_[0]===W.b[0]&&_[1]===W.b[1]&&k[0]===W.a[0]&&k[1]===W.a[1],st=new he({color:10413782,roughness:.4,transparent:!0,opacity:.9});for(let _=0;_<K.length;_++){let k=K[_],W=K[(_+1)%K.length],dt=Math.hypot(W[0]-k[0],W[1]-k[1]),ht=pt(k,W,t.entrance)||pt(k,W,t.exit),Nt=new Ht(new Oe(dt+.25,ht?.12:.55,.25),ht?st:ft);Nt.position.set((k[0]+W[0])/2,ht?.06:.275,(k[1]+W[1])/2),Nt.rotation.y=-Math.atan2(W[1]-k[1],W[0]-k[0]),Nt.castShadow=!ht,$.add(Nt)}let bt=[];function zt(_,k,W,dt,{dark:ht=!1,px:Nt=15,kind:Bt="dept",small:It=!1}={}){let Rt=document.createElement("canvas"),xt=Rt.getContext("2d"),Xt=3;xt.font=`700 ${Nt*Xt}px "DM Sans", system-ui, sans-serif`;let ne=xt.measureText(_).width,be=(It?7:11)*Xt,qe=(Nt+(It?10:13))*Xt,en=Math.ceil(ne+be*2),On=xt.font;Rt.width=en+8,Rt.height=qe+8;let _n=Rt.getContext("2d");_n.font=On,_n.fillStyle="rgba(20,30,45,0.14)",_n.beginPath(),_n.roundRect(4,6,en,qe,qe/2),_n.fill(),_n.fillStyle=ht?"#1B2533":"#FFFFFF",_n.beginPath(),_n.roundRect(4,3,en,qe,qe/2),_n.fill(),_n.fillStyle=ht?"#FFFFFF":"#1B2533",_n.textAlign="center",_n.textBaseline="middle",_n.fillText(_,4+en/2,3+qe/2+Xt);let si=new Xn(Rt);si.colorSpace=bn,si.anisotropy=4;let qn=new ws(new os({map:si,depthTest:!1,toneMapped:!1,sizeAttenuation:!1,transparent:!0}));return qn.position.set(k,W,dt),qn.renderOrder=30,qn.userData={wPx:Rt.width/Xt,hPx:Rt.height/Xt,kind:Bt},$.add(qn),bt.push(qn),qn}for(let _ of t.aisles)zt(_.halves.N,_.x,1.6,10.4,{kind:"half"}),zt(_.halves.S,_.x,1.6,21.1,{kind:"half"}),zt(String(_.n),_.x,1.6,26.6,{dark:!0,kind:"num",small:!0,px:13});[["Fresh produce",5.5,16],["Dairy & chilled",29,2.2],["Bakery",47,5],["Frozen",47.6,16.5],["Checkouts",26,33],["Butcher \xB7 Fish \xB7 Deli",9,2.6],["Pharmacy",51.5,28.5],["Caf\xE9",49.5,35.5]].forEach(([_,k,W])=>zt(_,k,2,W,{dark:!0,kind:"dept",px:14}));let ie={dept:0,door:1,half:2,num:3};zt("Entrance",t.entrance.door[0]+1.2,.5,t.entrance.door[1]+2.2,{kind:"door",px:13}),zt("Exit",t.exit.door[0]+1,.5,t.exit.door[1]+2.5,{kind:"door",px:13}),bt.sort((_,k)=>ie[_.userData.kind]-ie[k.userData.kind]);let Ae=(()=>{let _=document.createElement("canvas");_.width=_.height=128;let k=_.getContext("2d");return k.strokeStyle="#fff",k.lineWidth=15,k.lineCap="round",k.lineJoin="round",k.beginPath(),k.moveTo(34,84),k.lineTo(64,50),k.lineTo(94,84),k.stroke(),new Xn(_)})();function ot(_,{chev:k=!1,walked:W=null,order:dt=3}={}){let ht=new En({uniforms:{uSoft:{value:0},uColor:{value:new pe(_)},uWalked:{value:new pe(W??_)},uWalkedMode:{value:W?1:0},uOpacity:{value:1},uWidth:{value:.6},uCut:{value:-1},uChev:{value:k?1:0},uTime:{value:0},uMap:{value:Ae}},vertexShader:`attribute float aSide; attribute vec2 aPerp; uniform float uWidth; varying vec2 vUv;
        void main(){ vec3 p = position + vec3(aPerp.x, 0., aPerp.y) * aSide * uWidth * 0.5; vUv = vec2(aSide * 0.5 + 0.5, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform float uSoft; uniform vec3 uColor; uniform vec3 uWalked; uniform float uWalkedMode; uniform float uOpacity; uniform float uCut; uniform float uChev; uniform float uTime; uniform sampler2D uMap; varying vec2 vUv;
        void main(){ vec3 col = uColor; float a = uOpacity;
          if (vUv.y < uCut) { if (uWalkedMode < 0.5) discard; col = uWalked; }
          if (uChev > 0.5) { float v = fract((vUv.y - uTime) / 1.2); a *= texture2D(uMap, vec2(vUv.x, v)).a; }
          if (uSoft > 0.) a *= smoothstep(0., uSoft, 0.5 - abs(vUv.x - 0.5));
          if (a < 0.01) discard; gl_FragColor = vec4(col, a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,side:Hn,toneMapped:!1});return ht.userData.order=dt,ht}function Ut(_,k){let W=Math.max(2,Math.round(k*6)),dt=[],ht=[],Nt=[],Bt=[],It=[];for(let xt=0;xt<=W;xt++){let Xt=xt/W,ne=_.getPointAt(Xt),be=_.getPointAt(Math.min(1,Xt+.002)),qe=_.getPointAt(Math.max(0,Xt-.002)),en=new Ct(be.x-qe.x,be.z-qe.z).normalize();for(let On of[-1,1])dt.push(ne.x,0,ne.z),ht.push(0,Xt*k),Nt.push(On),Bt.push(-en.y,en.x);xt<W&&It.push(xt*2,xt*2+1,xt*2+2,xt*2+1,xt*2+3,xt*2+2)}let Rt=new xn;return Rt.setAttribute("position",new Le(dt,3)),Rt.setAttribute("uv",new Le(ht,2)),Rt.setAttribute("aSide",new Le(Nt,1)),Rt.setAttribute("aPerp",new Le(Bt,2)),Rt.setIndex(It),Rt}let te=new Ce;c.add(te);let Et=(_,k,W)=>{k.side=Hn;let dt=new Ht(_,k);return dt.rotation.x=-Math.PI/2,dt.position.y=W,dt.renderOrder=6,dt},ue=(()=>{let _=document.createElement("canvas");_.width=_.height=128;let k=_.getContext("2d"),W=k.createRadialGradient(64,64,0,64,64,64);return W.addColorStop(0,"rgba(0,0,0,0.45)"),W.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=W,k.fillRect(0,0,128,128),new Xn(_)})(),oe={route:Zs,walked:10338037,me:Zs,dest:yo},le=new he({color:Zs,roughness:.35}),we=new $e({color:Zs,toneMapped:!1}),vt=new Ce;c.add(vt);let Tt=new Ce;vt.add(Tt),Tt.visible=!1;let U=null,Vt=null;{let _=new Ht(new ls(1,64),new $e({color:Sp,transparent:!0,opacity:.16,depthWrite:!1,toneMapped:!1,side:Hn}));_.rotation.x=-Math.PI/2,_.position.y=.035,_.renderOrder=5,Tt.add(_);let k=new Ht(new Ni(.97,1,64),new $e({color:Sp,transparent:!0,opacity:.7,depthWrite:!1,toneMapped:!1,side:Hn}));k.rotation.x=-Math.PI/2,k.position.y=.036,k.renderOrder=5,Tt.add(k)}let At=new Ce;vt.add(At);let jt=new $e({color:Zs,transparent:!0,opacity:.12,depthWrite:!1,toneMapped:!1}),z=new $e({color:Zs,transparent:!0,opacity:.45,depthWrite:!1,toneMapped:!1}),et=Et(new ls(.75,64),jt,.04);At.add(et);let C=Et(new Ni(.72,.75,64),z,.041);At.add(C);let y=Et(new Ni(.6,.66,64),new $e({color:Zs,transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),.042);At.add(y),At.add(Et(new ls(.45,32),new $e({map:ue,transparent:!0,depthWrite:!1}),.043));let v=new Ce;At.add(v);{let _=new li;_.moveTo(0,.42),_.lineTo(.3,-.3),_.lineTo(0,-.14),_.lineTo(-.3,-.3),_.closePath();let k=new Ts(_,{depth:.08,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:3});k.rotateX(-Math.PI/2),k.rotateY(Math.PI);let W=new Ht(k,[new he({color:16777215,roughness:.3}),le]);W.position.y=.12,v.add(W);let dt=new Ht(new mi(_).rotateX(-Math.PI/2).scale(.72,1,.72).rotateY(Math.PI),we);dt.position.set(0,.235,.01),v.add(dt)}let P=new he({color:yo,emissive:yo,emissiveIntensity:.3,roughness:.3});function L(_){let k=new Ce,W=new Ce;k.add(W);let dt=new Ht(new Bi(.2,32,24),P);dt.position.y=.38,W.add(dt);let ht=new Ht(new Xs(.14,.38,32),P);if(ht.rotation.x=Math.PI,ht.position.y=.12,W.add(ht),_){let Bt=document.createElement("canvas");Bt.width=Bt.height=64;let It=Bt.getContext("2d");It.fillStyle="#fff",It.beginPath(),It.arc(32,32,30,0,7),It.fill(),It.fillStyle="#E0502F",It.font='800 40px "DM Sans", sans-serif',It.textAlign="center",It.textBaseline="middle",It.fillText(String(_),32,35);let Rt=new Xn(Bt);Rt.colorSpace=bn;let xt=new ws(new os({map:Rt,toneMapped:!1,depthTest:!1}));xt.scale.set(.24,.24,1),xt.position.y=.38,xt.renderOrder=31,W.add(xt)}else{let Bt=new Ht(new Bi(.075,16,12),new $e({color:16777215}));Bt.position.set(0,.4,.17),W.add(Bt)}let Nt=Et(new Ni(.34,.46,48),new $e({color:oe.dest,transparent:!0,opacity:.9,toneMapped:!1,depthWrite:!1}),.045);return k.add(Nt),k.userData={inner:W,ring:Nt},c.add(k),k}let X=(()=>{let _=document.createElement("canvas");_.width=64,_.height=512;let k=_.getContext("2d"),W=k.createLinearGradient(0,0,0,512);return W.addColorStop(0,"rgba(47,123,255,0)"),W.addColorStop(.2,"rgba(47,123,255,1)"),W.addColorStop(.8,"rgba(47,123,255,1)"),W.addColorStop(1,"rgba(47,123,255,0)"),k.fillStyle=W,k.fillRect(0,0,64,512),new Xn(_)})(),O=new Ce;c.add(O);let nt=new $e({map:X,transparent:!0,opacity:.15,depthWrite:!1,toneMapped:!1}),lt=new Ht(new pi(1,1),nt);lt.rotation.x=-Math.PI/2,lt.renderOrder=2,O.add(lt);let gt=[0,1].map(()=>{let _=new Ht(new pi(1,1),new $e({color:Zs,transparent:!0,opacity:.55,toneMapped:!1,depthWrite:!1}));return _.rotation.x=-Math.PI/2,O.add(_),_});O.visible=!1;let at="";function ct(_,k){let W=t.aisles.find(It=>_>It.x0&&_<It.x1&&k>6&&k<25.5),dt=W?W.n+(k<15.75?"N":"S"):"";if(dt===at||(at=dt,O.visible=!!W,!W))return;let ht=k<15.75?[6,14.75]:[16.75,25.5],Nt=ht[1]-ht[0],Bt=W.x1-W.x0-.1;lt.scale.set(Bt,Nt,1),lt.position.set(W.x,.03,(ht[0]+ht[1])/2),[W.x0+.05,W.x1-.05].forEach((It,Rt)=>{gt[Rt].scale.set(.035,Nt-1,1),gt[Rt].position.set(It,.032,(ht[0]+ht[1])/2)})}let yt=new Ce;c.add(yt),yt.visible=!1,yt.add(new pa(new ma(new Oe(.3,.42,1.15)),new xr({color:yo})));let Gt=new Ht(new Oe(.3,.42,1.15),new $e({color:yo,transparent:!0,opacity:.16,depthWrite:!1}));yt.add(Gt);let Qt=vo(t),Pt=vo(t,.2,.15),me=(_,k)=>Pt.free(_,k),fe=[t.entrance.door[0]+1.6,t.entrance.door[1]-1.6],qt={x:fe[0],z:fe[1],yaw:45},G=[],Jt=[],rt=null,_t=_=>x.highlightTargets[_.id]??{x:_.x,y:Math.min(1.4,_.z??1),z:_.y};function ce(_,k){let W=xo(Qt,_,k);if(!W)return{r:null,L:1e9};let dt=0;for(let ht=1;ht<W.length;ht++)dt+=Math.hypot(W[ht][0]-W[ht-1][0],W[ht][1]-W[ht-1][1]);return{r:W,L:dt}}function Yt(_,k){let W=[..._],dt=[],ht=k;for(;W.length;){let Nt=0,Bt=1e9;W.forEach((Rt,xt)=>{let Xt=Math.hypot(Rt.stand[0]-ht[0],Rt.stand[1]-ht[1]);Xt<Bt&&(Bt=Xt,Nt=xt)});let It=W.splice(Nt,1)[0];dt.push(It),ht=It.stand}return dt}function Me(_,k){let W=[],dt=0,ht=(ne,be)=>Math.atan2(be[0]-ne[0],-(be[1]-ne[1]))*180/Math.PI;for(let ne=1;ne<_.length&&(dt+=Math.hypot(_[ne][0]-_[ne-1][0],_[ne][1]-_[ne-1][1]),ne!==_.length-1);ne++){let be=ht(_[ne],_[ne+1])-ht(_[ne-1],_[ne]);if(be=(be+540)%360-180,Math.abs(be)<30)continue;let qe=be>0?"right":"left",en=_[ne+1],On=t.aisles.find(_n=>en[0]>_n.x0-.3&&en[0]<_n.x1+.3&&en[1]>6&&en[1]<25.5&&Math.abs(_[ne+1][0]-_[ne][0])<1.2);W.push({at:dt,text:On?`Turn ${qe} into Aisle ${On.n}`:`Turn ${qe}`,dir:qe})}let Nt=_t(k),Bt=_[_.length-2],It=_[_.length-1],Rt=(It[0]-Bt[0])*(Nt.z-It[1])-(It[1]-Bt[1])*(Nt.x-It[0]),xt=(It[0]-Bt[0])*(Nt.x-It[0])+(It[1]-Bt[1])*(Nt.z-It[1]),Xt=Math.abs(xt)>Math.abs(Rt)&&xt>0?"ahead":Rt>0?"right":"left";return W.push({at:dt,text:Xt==="ahead"?`${k.name} is right in front of you`:`${k.name} is on your ${Xt}`,dir:"arrive",side:Xt}),W}function cn(){te.children.forEach(_=>{_.geometry.dispose()}),te.clear(),Jt.forEach(_=>c.remove(_)),Jt=[],G=[],rt=null,yt.visible=!1,r&&(r.style.display="none")}function on(_,{optimize:k=!0}={}){if(cn(),!_?.length)return null;let W=[qt.x,qt.z],dt=k&&_.length>2?Yt(_,W):_,ht=W,Nt=0;for(let It of dt){let{r:Rt,L:xt}=ce(ht,It.stand);if(!Rt)continue;Rt.length<2&&Rt.push([It.stand[0]+.01,It.stand[1]]);let Xt=new yr(Rt.map(([On,_n])=>new F(On,.05,_n)),!1,"centripetal",.2),ne=Xt.getLength(),be={casing:ot(oe.route),blue:ot(oe.route,{walked:oe.walked}),glass:ot(oe.route),chev:ot(16777215,{chev:!0})};be.casing.uniforms.uSoft.value=.5,be.blue.uniforms.uSoft.value=.16;let qe=Ut(Xt,ne),en=Object.entries(be).map(([On,_n],si)=>{let qn=new Ht(qe,_n);return qn.renderOrder=3+si,qn.position.y=.045+si*.004,qn.frustumCulled=!1,te.add(qn),qn});G.push({p:It,r:Rt,curve:Xt,len:ne,mats:be,meshes:en,man:Me(Rt,It),from:Nt}),Nt+=ne,ht=It.stand}if(!G.length)return null;Jt=G.map((It,Rt)=>{let xt=L(G.length>1?Rt+1:0);return xt.position.set(It.p.stand[0],0,It.p.stand[1]),xt});let Bt=G[0].curve.getPointAt(.04);return qt.yaw=Math.atan2(Bt.x-qt.x,-(Bt.z-qt.z))/Un,rt={legs:G,total:Nt,stops:G.map(It=>It.p)},{total:Nt,stops:rt.stops,legs:G.map(It=>({p:It.p,len:It.len}))}}let wt={tx:27,tz:21,dist:70,yaw:0,pitch:35},Je={top:0,bottom:0},ee=1,ke=1,We={k:0,target:0},Te="map";function Dn(){let _=wt.pitch*Un,k=wt.yaw*Un;u.position.set(wt.tx+wt.dist*Math.sin(_)*Math.sin(k),wt.dist*Math.cos(_),wt.tz+wt.dist*Math.sin(_)*Math.cos(k)),u.rotation.set(-(Math.PI/2-_),k,0,"YXZ"),u.updateMatrixWorld()}function Se(){let _=We.target>.5;wt.dist=yn(wt.dist,5,240),wt.pitch=yn(wt.pitch,.5,_?72:66),wt.tx=yn(wt.tx,-4,t.size[0]+4),wt.tz=yn(wt.tz,-4,t.size[1]+4),_&&wt.dist*Math.cos(wt.pitch*Un)<3.2&&(wt.dist=3.2/Math.cos(wt.pitch*Un))}let Tn=()=>ke>ee?50:40,Kn=_=>{let k=2*Math.atan(Math.tan(Tn()*Un/2)*ee/ke);return _/2/Math.tan(k/2)};function Cs(){let _=Tn()*Un,k=2*Math.atan(Math.tan(_/2)*ee/ke),W=Math.max(1,ke-Je.top-Je.bottom)/ke,dt=2*Math.atan(Math.tan(_/2)*W);return 1.04*Math.max((t.size[0]+4)*1.16/2/Math.tan(k/2),(t.size[1]+4)*.85/2/Math.tan(dt/2))}let Di=new va,Ki=new Ct,ir=new wi(new F(0,1,0),0),An=new F;function Bn(_,k,W=0){let dt=l.getBoundingClientRect();Ki.set((_-dt.left)/dt.width*2-1,-((k-dt.top)/dt.height)*2+1),Di.setFromCamera(Ki,u),ir.constant=-W;let ht=Di.ray.intersectPlane(ir,An);return ht?{x:ht.x,z:ht.z}:null}function Fr(_,k,W=22,dt=0){let ht={...wt},Nt=Je.top+W,Bt=ke-Je.bottom-W,It=W,Rt=ee-Math.max(W,dt);Object.assign(wt,k),u.fov=Tn(),u.updateProjectionMatrix();let xt=()=>{Dn();let ne=1e9,be=-1e9,qe=1e9,en=-1e9;for(let[On,_n]of _){An.set(On,0,_n).project(u);let si=(An.x*.5+.5)*ee,qn=(-An.y*.5+.5)*ke;ne=Math.min(ne,si),be=Math.max(be,si),qe=Math.min(qe,qn),en=Math.max(en,qn)}return{x0:ne,x1:be,y0:qe,y1:en}};for(let ne=0;ne<4;ne++){let be=4,qe=400;for(let Cd=0;Cd<28;Cd++){wt.dist=(be+qe)/2;let kr=xt();kr.x0>=It&&kr.x1<=Rt&&kr.y0>=Nt&&kr.y1<=Bt&&kr.x1-kr.x0<=Rt-It?qe=wt.dist:be=wt.dist}wt.dist=qe;let en=xt(),On=(en.x0+en.x1)/2,_n=(en.y0+en.y1)/2,si=l.getBoundingClientRect(),qn=si.width/ee,Rd=si.height/ke,Ec=Bn(si.left+On*qn,si.top+_n*Rd),Sc=Bn(si.left+(It+Rt)/2*qn,si.top+(Nt+Bt)/2*Rd);if(!Ec||!Sc)break;wt.tx+=Ec.x-Sc.x,wt.tz+=Ec.z-Sc.z}let Xt={tx:wt.tx,tz:wt.tz,dist:wt.dist,yaw:wt.yaw,pitch:wt.pitch};return Object.assign(wt,ht),Dn(),Xt}let R=null;function j(_,k=700){let W={...wt};_={...wt,..._},_.yaw=W.yaw+Jl(W.yaw,_.yaw),R={from:W,to:_,t0:performance.now(),ms:k}}let it=new Map,J=null,Y={x:0,z:0},Wt=0,Ft=null,se=()=>Te==="map";l.addEventListener("contextmenu",_=>_.preventDefault());let kt={yaw:0,pitch:0,zoom:1,last:0,snapping:!1,wasActive:!1},ve=new Map,Ee=null,xe=()=>Te==="run"||Te==="arrive"||Te==="leave";function Ue(_){if(Math.abs(kt.yaw)<.05&&Math.abs(kt.pitch)<.05&&Math.abs(kt.zoom-1)<.005)return _;let k=_.look,W=new F().subVectors(_.pos,k),dt=Math.hypot(W.x,W.z),ht=W.length()||1,Nt=Math.atan2(W.y,dt)+kt.pitch*Un;Nt=yn(Nt,6*Un,78*Un);let Bt=Math.atan2(W.x,W.z)+kt.yaw*Un,It=yn(ht*kt.zoom,1.2,60),Rt=ne=>new F(k.x+ne*Math.cos(Nt)*Math.sin(Bt),k.y+ne*Math.sin(Nt),k.z+ne*Math.cos(Nt)*Math.cos(Bt)),xt=ne=>{for(let be=.12;be<=1.0001;be+=.08){let qe=k.x+(ne.x-k.x)*be,en=k.y+(ne.y-k.y)*be,On=k.z+(ne.z-k.z)*be;if(en<5.2&&!me(qe,On))return!1}return!0},Xt=Rt(It);for(;It>1.2&&!xt(Xt);)It*=.88,Xt=Rt(It);return{..._,pos:Xt}}function sn(){return Math.abs(kt.yaw)>2||Math.abs(kt.pitch)>2||Math.abs(kt.zoom-1)>.05}function rn(_,k){if(!xe())kt.yaw=kt.pitch=0,kt.zoom=1;else if(!ve.size&&(kt.snapping||k-kt.last>4e3)){let dt=Math.exp(-_*3);kt.yaw*=dt,kt.pitch*=dt,kt.zoom=1+(kt.zoom-1)*dt,sn()||(kt.snapping=!1)}let W=sn();W!==kt.wasActive&&(kt.wasActive=W,a({type:"orbit",active:W}))}function zn(_){if(l.setPointerCapture(_.pointerId),ve.set(_.pointerId,{x:_.clientX,y:_.clientY}),kt.snapping=!1,kt.last=performance.now(),ve.size===2){let[k,W]=[...ve.values()];Ee={span:Math.hypot(k.x-W.x,k.y-W.y),cy:(k.y+W.y)/2,ang:Math.atan2(W.y-k.y,W.x-k.x)}}}function Qe(_){let k=ve.get(_.pointerId);if(!k)return;let W=_.clientX-k.x,dt=_.clientY-k.y;if(k.x=_.clientX,k.y=_.clientY,kt.last=performance.now(),ve.size===1)kt.yaw-=W*.35,kt.pitch+=dt*.25;else if(ve.size===2&&Ee){let[ht,Nt]=[...ve.values()],Bt=Math.hypot(ht.x-Nt.x,ht.y-Nt.y),It=(ht.y+Nt.y)/2,Rt=Math.atan2(Nt.y-ht.y,Nt.x-ht.x);Bt>10&&(kt.zoom=yn(kt.zoom*Ee.span/Bt,.4,3.5));let xt=Rt-Ee.ang;xt=Math.atan2(Math.sin(xt),Math.cos(xt)),kt.yaw-=xt/Un,kt.pitch-=(It-Ee.cy)*.25,Ee={span:Bt,cy:It,ang:Rt}}kt.pitch=yn(kt.pitch,-60,70),kt.yaw=(kt.yaw+540)%360-180}function _e(_){ve.delete(_.pointerId),ve.size<2&&(Ee=null),kt.last=performance.now()}l.addEventListener("pointerdown",_=>{if(xe()){zn(_);return}if(se()){if(l.setPointerCapture(_.pointerId),R=null,Y={x:0,z:0},it.set(_.pointerId,{x:_.clientX,y:_.clientY,sx:_.clientX,sy:_.clientY}),it.size===1)Ft={t:performance.now(),x:_.clientX,y:_.clientY,moved:!1},J=_.button===2||_.shiftKey||_.ctrlKey||_.altKey?{type:"rot",x:_.clientX,y:_.clientY}:{type:"pan",anchor:Bn(_.clientX,_.clientY),lt:performance.now()};else if(it.size===2){let[k,W]=[...it.values()];Ft&&(Ft.moved=!0),J={type:"two",mode:null,A0:Bn(k.x,k.y),B0:Bn(W.x,W.y),a0:{...k},b0:{...W},cy:(k.y+W.y)/2}}}}),l.addEventListener("pointermove",_=>{if(ve.has(_.pointerId)){Qe(_);return}let k=it.get(_.pointerId);if(!(!k||!J)){if(k.x=_.clientX,k.y=_.clientY,Ft&&Math.hypot(_.clientX-Ft.x,_.clientY-Ft.y)>6&&(Ft.moved=!0),J.type==="pan"&&it.size===1){if(!J.anchor){J.anchor=Bn(k.x,k.y);return}let W=Bn(k.x,k.y);if(!W)return;let dt=J.anchor.x-W.x,ht=J.anchor.z-W.z,Nt=performance.now(),Bt=Math.max(8,Nt-J.lt);wt.tx+=dt,wt.tz+=ht,Se(),Dn(),Y={x:dt/Bt,z:ht/Bt},J.lt=Nt}else if(J.type==="rot")wt.yaw-=(k.x-J.x)*.3,wt.pitch+=(k.y-J.y)*.25,J.x=k.x,J.y=k.y,Se(),Dn();else if(J.type==="two"&&it.size===2){let[W,dt]=[...it.values()];if(!J.mode){let ht=W.y-J.a0.y,Nt=dt.y-J.b0.y,Bt=W.x-J.a0.x,It=dt.x-J.b0.x;if(Math.max(Math.hypot(ht,Bt),Math.hypot(Nt,It))<10)return;let xt=Math.hypot(J.a0.x-J.b0.x,J.a0.y-J.b0.y),Xt=Math.hypot(W.x-dt.x,W.y-dt.y);J.mode=Math.sign(ht)===Math.sign(Nt)&&Math.abs(ht)>6&&Math.abs(Nt)>6&&Math.abs(Bt)+Math.abs(It)<Math.abs(ht)+Math.abs(Nt)&&Math.abs(Xt-xt)<30?"tilt":"pinch",J.cy=(W.y+dt.y)/2}if(J.mode==="tilt"){let ht=(W.y+dt.y)/2;wt.pitch-=(ht-J.cy)*.3,J.cy=ht,Se(),Dn();return}if(!J.A0||!J.B0)return;for(let ht=0;ht<2;ht++){let Nt=Bn(W.x,W.y),Bt=Bn(dt.x,dt.y);if(!Nt||!Bt)return;let It=Math.atan2(J.B0.z-J.A0.z,J.B0.x-J.A0.x),xt=Math.atan2(Bt.z-Nt.z,Bt.x-Nt.x)-It;xt=Math.atan2(Math.sin(xt),Math.cos(xt)),wt.yaw+=xt/Un;let Xt=Math.hypot(J.B0.x-J.A0.x,J.B0.z-J.A0.z),ne=Math.hypot(Bt.x-Nt.x,Bt.z-Nt.z);ne>.01&&(wt.dist*=Xt/ne),Se(),Dn();let be=Bn((W.x+dt.x)/2,(W.y+dt.y)/2);if(!be)return;wt.tx+=(J.A0.x+J.B0.x)/2-be.x,wt.tz+=(J.A0.z+J.B0.z)/2-be.z,Se(),Dn()}}}});let Qn=_=>{if(ve.has(_.pointerId)){_e(_);return}if(it.has(_.pointerId)){if(it.delete(_.pointerId),it.size===1){let[k]=[...it.values()];J={type:"pan",anchor:Bn(k.x,k.y),lt:performance.now()},Y={x:0,z:0};return}if(it.size===0){if(J?.type==="pan"&&performance.now()-J.lt>60&&(Y={x:0,z:0}),J=null,Ft&&!Ft.moved&&performance.now()-Ft.t<350){let k=performance.now();if(k-Wt<300){let W=Bn(_.clientX,_.clientY);W&&j({tx:W.x,tz:W.z,dist:wt.dist*.5},450),Wt=0,clearTimeout(Ne)}else{Wt=k;let W=_.clientX,dt=_.clientY;Ne=setTimeout(()=>ti(W,dt),260)}}Ft=null}}},Ne=0;l.addEventListener("pointerup",Qn),l.addEventListener("pointercancel",Qn),l.addEventListener("wheel",_=>{if(xe()){_.preventDefault(),kt.zoom=yn(kt.zoom*Math.exp(_.deltaY*.0015),.4,3.5),kt.last=performance.now();return}if(!se())return;_.preventDefault(),R=null,_.ctrlKey;let k=Bn(_.clientX,_.clientY);wt.dist*=Math.exp(_.deltaY*(_.ctrlKey?.01:.0015)),Se(),Dn();let W=Bn(_.clientX,_.clientY);k&&W&&(wt.tx+=k.x-W.x,wt.tz+=k.z-W.z,Se(),Dn())},{passive:!1});function ti(_,k){let W=null;if(We.k<.5){let dt=l.getBoundingClientRect();Ki.set((_-dt.left)/dt.width*2-1,-((k-dt.top)/dt.height)*2+1),Di.setFromCamera(Ki,u);let ht=Di.intersectObject(tt,!1)[0];if(ht){let Nt=D.find(Bt=>ht.faceIndex>=Bt.from&&ht.faceIndex<Bt.to);Nt&&(W={kind:Nt.kind,g:Nt.g,f:Nt.f,x:ht.point.x,z:ht.point.z})}}if(!W){let dt=Bn(_,k,We.k>.5?1:0);dt&&(W={kind:"floor",x:dt.x,z:dt.z})}W&&a({type:"pick",hit:W})}let ui={pos:new F,look:new F,up:new F(0,1,0),fov:40},fn=null,Qi=0,Ie=0,an=0,ts=2,pn=!1,mn=0,ii=1.35;function Li(){return{pos:u.position.clone(),look:new F(0,0,-1).applyQuaternion(u.quaternion).multiplyScalar(wt.dist||10).add(u.position),up:new F(0,1,0).applyQuaternion(u.quaternion),fov:u.fov}}function wo(){let _={...wt},k=u.position.clone(),W=u.quaternion.clone();Dn();let dt=Li();return dt.look.set(wt.tx,0,wt.tz),dt.fov=Tn(),u.position.copy(k),u.quaternion.copy(W),Object.assign(wt,_),dt}function fs(_,k){let W=_.len,dt=yn(k/W,0,1),ht=_.curve.getPointAt(dt),Nt=_.curve.getPointAt(Math.min(1,dt+.6/W)),Bt=new F(Nt.x-ht.x,0,Nt.z-ht.z);if(Bt.lengthSq()<1e-6){let xt=_.curve.getPointAt(Math.max(0,dt-.6/W));Bt.set(ht.x-xt.x,0,ht.z-xt.z)}Bt.lengthSq()<1e-6&&Bt.set(0,0,-1),Bt.normalize();let It=3.6;for(;It>.9;It-=.2){let xt=!0;for(let Xt=.4;Xt<=It;Xt+=.2)if(!me(ht.x-Bt.x*Xt,ht.z-Bt.z*Xt)){xt=!1;break}if(xt)break}let Rt=ke>ee;return{pos:new F(ht.x-Bt.x*It,2.9+(3.6-It)*.35,ht.z-Bt.z*It),look:new F(ht.x+Bt.x*4.5,.35,ht.z+Bt.z*4.5),up:new F(0,1,0),fov:Rt?62:50}}function Vi(_){let k=_t(_.p),W=_.p.stand,dt=k.x-W[0],ht=k.z-W[1],Nt=Math.hypot(dt,ht)||1,Bt=_.r,It=Bt[Bt.length-2]??W,Rt=Bt[Bt.length-1],xt=Math.hypot(Rt[0]-It[0],Rt[1]-It[1])||1;return{ht:k,st:W,ux:dt/Nt,uz:ht/Nt,wx:(Rt[0]-It[0])/xt,wz:(Rt[1]-It[1])/xt}}function To(_){let{st:k,ux:W,uz:dt,wx:ht,wz:Nt}=Vi(_),Bt=null;for(let It of[1,-1]){let Rt=-dt*It,xt=W*It,Xt=1.9;for(;Xt>.5&&!me(k[0]-W*Xt+Rt*2.6,k[1]-dt*Xt+xt*2.6);)Xt-=.15;let ne=Xt+(Rt*ht+xt*Nt)*.3;(!Bt||ne>Bt.score)&&(Bt={tx:Rt,tz:xt,across:Xt,score:ne})}return Bt}function Ao(_){let{ht:k,st:W,ux:dt,uz:ht}=Vi(_),{tx:Nt,tz:Bt,across:It}=To(_),Rt=ke>ee;return{pos:new F(W[0]-dt*It+Nt*2.6,2.05,W[1]-ht*It+Bt*2.6),look:new F(k.x-Nt*.5,Math.max(.75,k.y-.1),k.z-Bt*.5),up:new F(0,1,0),fov:Rt?70:56}}function sr(_,k,W,dt=4){let ht=new F().lerpVectors(_.pos,k.pos,W);return ht.y+=Math.sin(Math.PI*W)*dt*(1-W),{pos:ht,look:new F().lerpVectors(_.look,k.look,W),up:new F().lerpVectors(_.up,k.up,Math.min(1,W*1.4)).normalize(),fov:_.fov+(k.fov-_.fov)*W}}function rr(_){u.near=.05,u.far=400,u.position.copy(_.pos),u.up.copy(_.up),u.fov=_.fov,u.updateProjectionMatrix(),u.lookAt(_.look),ui.look.copy(_.look)}function bi(_){Te=_,Qi=performance.now(),a({type:"mode",mode:_})}function E(_,k,W=1){let dt=_.len,ht=yn(k/dt,0,1),Nt=_.curve.getPointAt(ht),Bt=_.curve.getPointAt(Math.min(1,ht+.5/dt)),It=_.curve.getPointAt(Math.max(0,ht-.5/dt));qt.x=Nt.x,qt.z=Nt.z;let Rt=Bt.x-It.x,xt=Bt.z-It.z;if(Math.hypot(Rt,xt)>.001){let Xt=Math.atan2(Rt,-xt)/Un;qt.yaw+=Jl(qt.yaw,Xt)*W}}function H(_,k){let W=_.len-k,dt=rt.total-_.from-k,ht=_.man[mn];for(;ht&&ht.dir!=="arrive"&&ht.at-k<-.5;)mn++,ht=_.man[mn];if(!ht)return;let Nt=ht.at-k,Bt,It;ht.dir==="arrive"?(Bt=W>3?`Straight on \xB7 ${Math.round(W)} m`:ht.text,It=W<3?"arrive":"straight"):(Bt=Nt>2.5?`In ${Math.round(Nt)} m, ${ht.text.charAt(0).toLowerCase()+ht.text.slice(1)}`:ht.text,It=Nt<6?ht.dir:"straight"),a({type:"guide",text:Bt,dir:It,left:Math.max(0,W),total:Math.max(0,dt),leg:Ie,legs:G.length,p:_.p})}function q(){return rt?(fn=Li(),Ie=0,an=0,mn=0,Vt&&(Vt.target=0),pn=!1,We.target=1,E(G[0],0),bi("toRun"),H(G[0],0),!0):!1}function mt(){Te!=="arrive"||Ie>=G.length-1||(yt.visible=!1,r&&(r.style.display="none"),fn=Li(),Ie++,an=0,mn=0,Vt&&(Vt.target=0),bi("leave"),H(G[Ie],0))}function Mt(_=!1){fn=Li(),yt.visible=!1,r&&(r.style.display="none"),We.target=_?1:0;let k=Kn(26);Object.assign(wt,{tx:qt.x,tz:qt.z-4,dist:k,pitch:Math.max(wt.pitch,35)}),Se(),bi("toMap")}function Lt(){if(!rt)return;let _=G[0].r[0];qt.x=_[0],qt.z=_[1],fn=Li(),Ie=0,an=0,mn=0,Vt&&(Vt.target=0),yt.visible=!1,r&&(r.style.display="none"),bi("leave"),H(G[0],0)}function $t(_){let k=_t(_.p),W=_.p.stand,dt=Math.atan2(k.x-W[0],k.z-W[1])-Math.PI/2;yt.position.set(k.x,k.y,k.z),yt.rotation.y=dt,yt.visible=!0}let Dt=performance.now(),ge=null,St=null;function re(){ge?.dispose?.(),ge=null,St=null,s&&(ge=new Sa(o),ge.addPass(new wa(c,u)),St=new Tr(c,u,ee,ke),St.updateGtaoMaterial({radius:.35,distanceExponent:1.5,thickness:1,scale:1.2,samples:12}),ge.addPass(St),ge.addPass(new Ta),ge.setSize(ee,ke))}let ye=-1,Kt=2;function Xe(_){We.k=_;let k=Math.max(.001,_),W=Math.max(.001,1-_);p.scale.y=k,p.visible=_>.003,tt.scale.y=W,tt.visible=_<.997,B.opacity=1-_,V.visible=_<.997,S.forEach(([dt,ht])=>dt.opacity=ht*(1-_)),$.visible=_<.997,$.children.forEach(dt=>{dt.isMesh&&dt!==V&&dt!==tt&&!S.some(([ht])=>ht===dt.material)&&(dt.scale.y=W)}),f.intensity=.55+.2*(1-_),g.intensity=1.45+.25*_,c.environmentIntensity=.7-.2*_,o.toneMappingExposure=(.9-.05*_)*h,Math.abs(_-ye)>1e-4&&(Kt=2,ye=_)}function gn(){let _=We.k<.4,k=ke/(2*u.position.distanceTo(An.set(wt.tx,0,wt.tz))*Math.tan(u.fov*Un/2)),W=2*Math.tan(u.fov*Un/2)/ke,dt=k>15,ht=1-We.k/.4,Nt=[];for(let Bt of bt){let It=Bt.userData,Rt=_;if(It.kind==="half"&&(Rt&&=dt),It.kind==="num"&&(Rt&&=!dt&&k>3),Rt)if(An.copy(Bt.position).project(u),An.z>1)Rt=!1;else{let xt=(An.x*.5+.5)*ee,Xt=(-An.y*.5+.5)*ke,ne=[xt-It.wPx/2-3,Xt-It.hPx/2-2,xt+It.wPx/2+3,Xt+It.hPx/2+2];Nt.some(be=>ne[0]<be[2]&&ne[2]>be[0]&&ne[1]<be[3]&&ne[3]>be[1])?Rt=!1:Nt.push(ne)}Bt.visible=Rt,Rt&&(Bt.scale.set(It.wPx*W,It.hPx*W,1),Bt.material.opacity=ht)}}let In=!0;function ei(_){if(requestAnimationFrame(ei),!In){Dt=_;return}let k=Math.min(.1,(_-Dt)/1e3);Dt=_;let W=(_-Qi)/1e3;if(rn(k,_),Te==="map"&&(Math.abs(We.k-We.target)>.001?Xe(We.k+(We.target-We.k)*(1-Math.exp(-k*3.2))):We.k!==We.target&&Xe(We.target)),Te==="map"){if(R){let xt=yn((_-R.t0)/R.ms,0,1),Xt=A1(xt);for(let ne of["tx","tz","dist","yaw","pitch"])wt[ne]=R.from[ne]+(R.to[ne]-R.from[ne])*Xt;Se(),xt>=1&&(R=null)}else if(!J&&Math.abs(Y.x)+Math.abs(Y.z)>1e-5){wt.tx+=Y.x*k*1e3,wt.tz+=Y.z*k*1e3;let xt=Math.exp(-k*5);Y.x*=xt,Y.z*=xt,Math.abs(Y.x)+Math.abs(Y.z)<2e-4&&(Y={x:0,z:0}),Se()}u.fov=Tn(),u.near=yn(wt.dist*.04,.05,6),u.far=wt.dist*3+200,u.updateProjectionMatrix(),Dn()}else if(Te==="toRun"){let xt=yn(W/2.8,0,1),Xt=Js(xt);rr(sr(fn,fs(G[0],0),Xt)),Xe(Math.max(We.k,Js(yn(xt*1.25,0,1)))),xt>=1&&bi("run")}else if(Te==="run"||Te==="leave"){let xt=G[Ie];if(Te==="leave"){let Xt=yn(W/1.4,0,1);We.k<1&&Xe(Math.min(1,We.k+k*2)),rr(sr(fn,fs(xt,0),Js(Xt),.6)),E(xt,0,.2),Xt>=1&&bi("run")}else{if(Vt){let be=Math.min(xt.len,Vt.target);an+=(be-an)*(1-Math.exp(-k*3)),be>=xt.len-.01&&xt.len-an<.08&&(an=xt.len)}else pn||(an=Math.min(xt.len,an+ii*ts*k));if(E(xt,an,Vt&&Vt.yaw!=null?0:.25),Vt&&Vt.yaw!=null&&(qt.yaw+=Jl(qt.yaw,Vt.yaw)*Math.min(1,k*8)),U){U.k=Math.min(1,U.k+k*1.1);let be=Js(U.k);qt.x+=U.x*be,qt.z+=U.z*be}let Xt=Ue(fs(xt,an)),ne=1-Math.exp(-k*(ve.size?10:4));u.position.lerp(Xt.pos,ne),ui.look.lerp(Xt.look,ne),u.up.set(0,1,0),u.fov+=(Xt.fov-u.fov)*ne,u.updateProjectionMatrix(),u.lookAt(ui.look),H(xt,an),an>=xt.len-.001&&(fn=Li(),$t(xt),bi("arrive"),a({type:"arrive",p:xt.p,leg:Ie,legs:G.length,last:Ie===G.length-1}))}xt.meshes.forEach(Xt=>Xt.material.uniforms.uCut.value=an-.3),G.forEach((Xt,ne)=>{ne<Ie&&Xt.meshes.forEach(be=>be.material.uniforms.uCut.value=1e6)})}else if(Te==="arrive"){let xt=G[Ie],Xt=yn(W/1.6,0,1);rr(sr(fn,Ue(Ao(xt)),Js(Xt),.5));let{ht:ne,st:be}=Vi(xt),qe=xt.sd??=To(xt),en=Js(yn(W/.8,0,1));qt.x=be[0]-qe.tx*.7*en,qt.z=be[1]-qe.tz*.7*en,qt.yaw+=Jl(qt.yaw,Math.atan2(ne.x-qt.x,-(ne.z-qt.z))/Un)*.12,Gt.material.opacity=.2+.18*Math.sin(_/220);let On=1+.05*Math.sin(_/220);yt.scale.set(On,On,On),r&&Xt>.55&&(An.set(ne.x,ne.y+.42,ne.z).project(u),r.style.display="block",r.style.transform=`translate(${(An.x*.5+.5)*ee}px, ${(-An.y*.5+.5)*ke}px) translate(-50%, -100%)`)}else if(Te==="toMap"){let xt=yn(W/2.2,0,1),Xt=Js(xt);rr(sr(fn,wo(),Xt,3)),We.target===0&&Xe(Math.min(We.k,1-Js(yn(xt*1.2,0,1)))),xt>=1&&(bi("map"),tn())}vt.position.set(qt.x,0,qt.z),v.rotation.y=Math.PI-qt.yaw*Un;let dt=Te==="map"||Te==="toMap"?yn(u.position.distanceTo(vt.position)*.045,1,3.4):1;At.scale.setScalar(At.scale.x+(dt-At.scale.x)*Math.min(1,k*6));let ht=_/1400%1;y.scale.setScalar(.9+ht*1.1),y.material.opacity=.5*(1-ht),ct(qt.x,qt.z),Jt.forEach((xt,Xt)=>{let ne=G[Xt],be=_t(ne.p),qe=We.k>.5,en=Te==="map"||Te==="toMap"?yn(u.position.distanceTo(xt.position)*.05,1,9):1;xt.userData.inner.position.set(qe?be.x-ne.p.stand[0]:0,(qe?2:.3)+Math.sin(_/300+Xt)*.08*en,qe?be.z-ne.p.stand[1]:0),xt.userData.inner.scale.setScalar(en),xt.userData.inner.rotation.y+=k,xt.userData.ring.scale.setScalar(Math.min(en,1.6)),xt.visible=!(Te==="arrive"&&Xt===Ie)&&!((Te==="run"||Te==="leave"||Te==="arrive")&&Xt<Ie)});let Nt=We.k,Bt=Te==="map"||Te==="toMap"?yn(u.position.distanceTo(An.set(wt.tx,0,wt.tz))*.016,.62,1.5):.62,It=_/1e3;G.forEach(xt=>{let Xt=xt.mats;Xt.casing.uniforms.uOpacity.value=.26*(1-Nt),Xt.casing.uniforms.uWidth.value=Bt*2.8,Xt.blue.uniforms.uOpacity.value=.9*(1-Nt),Xt.blue.uniforms.uWidth.value=Bt,Xt.glass.uniforms.uOpacity.value=.5*Nt,Xt.glass.uniforms.uWidth.value=Math.max(.6,Bt*.9),Xt.chev.uniforms.uOpacity.value=.95*Nt,Xt.chev.uniforms.uWidth.value=.46,Xt.chev.uniforms.uTime.value=It*.9,xt.meshes.forEach(ne=>ne.visible=ne.material.uniforms.uOpacity.value>.01)});let Rt=u.position.y<4.4;if(x.ceiling.visible=We.k>.98&&Rt,w&&(w.visible=Rt||We.k<.98),We.k>.5)for(let xt of M)xt.getWorldPosition(An),xt.visible=An.distanceTo(u.position)>3.2;gn(),Kt>0&&(o.shadowMap.needsUpdate=!0,Kt--),ge&&We.k>.5?ge.render():o.render(c,u),a({type:"frame",yaw:wt.yaw,pitch:wt.pitch})}function tn(){G.forEach(_=>_.meshes.forEach(k=>k.material.uniforms.uCut.value=-1))}function Rn(){ee=Math.max(1,i.clientWidth),ke=Math.max(1,i.clientHeight),o.setSize(ee,ke),u.aspect=ee/ke,(Je.top||Je.bottom)&&u.setViewOffset(ee,ke,0,(Je.bottom-Je.top)/2,ee,ke),u.updateProjectionMatrix(),ge?.setSize(ee,ke),St?.setSize?.(ee,ke)}return new ResizeObserver(Rn).observe(i),Rn(),re(),Xe(0),u.fov=Tn(),wt.dist=Cs(),Se(),Dn(),requestAnimationFrame(ei),{S:t,built:x,camera:u,renderer:o,user:qt,get mode(){return Te},get style(){return We.target},get rig(){return wt},setInsets(_,k){Je={top:_,bottom:k};let W=(k-_)/2;u.setViewOffset(ee,ke,0,W,ee,ke),u.updateProjectionMatrix()},setStyle(_){We.target=_?1:0,_&&j({pitch:Math.max(wt.pitch,50),dist:Math.min(wt.dist,Kn(60))},900)},set2D(_){j({pitch:_?.5:45},650)},northUp(){j({yaw:0},500)},zoom(_){j({dist:wt.dist*_},350)},overview(_){let k=Fr(t.footprint,{tx:27,tz:20,dist:100,yaw:0,pitch:35},14);_?(Object.assign(wt,k),Se(),Dn()):j(k,900)},recenter(){j({tx:qt.x,tz:qt.z-3,dist:Kn(22),pitch:45},800)},focusPoint(_,k,W=24){j({tx:_,tz:k,dist:Kn(W),pitch:Math.max(35,wt.pitch)},800)},fitRoute(){if(!rt)return;let _=[[qt.x,qt.z]];rt.legs.forEach(k=>k.r.forEach(W=>_.push(W))),j(Fr(_,{tx:wt.tx,tz:wt.tz,dist:60,yaw:0,pitch:32},34,72),900)},setActive(_){In=_,_&&(Dt=performance.now(),Rn())},exitNow(){Te="map",We.target=0,Xe(0),yt.visible=!1,r&&(r.style.display="none"),tn()},recenterRun(){kt.snapping=!0},setTheme(_){Object.assign(oe,_),[jt,z,y.material,le,we].forEach(k=>k.color.set(oe.me)),P.color.set(oe.dest),P.emissive.set(oe.dest),Jt.forEach(k=>k.userData.ring.material.color.set(oe.dest)),G.forEach(k=>{["casing","blue","glass"].forEach(W=>k.mats[W].uniforms.uColor.value.set(oe.route)),k.mats.blue.uniforms.uWalked.value.set(oe.walked)})},setNight(_){h=1,c.background.set(_?1185826:Ep),o.toneMappingExposure=.9*h,Xe(We.k),Kt=2},setConfidence(_){Tt.visible=!!_,_&&Tt.scale.set(_,1,_)},driftOff(_=4){if(Te!=="run"||!rt)return!1;let k=G[Ie],W=k.curve.getTangentAt(yn(an/k.len,0,1));return U={x:-W.z*_,z:W.x*_,k:0},pn=!0,!0},rerouteHere(){if(!rt)return null;let _=rt.stops.slice(Ie);U=null,pn=!1,yt.visible=!1,Te="map";let k=on(_,{optimize:!1});return k&&q(),k},setManual(_){Vt=_?{target:0,yaw:null}:null},stepBy(_){!Vt||Te!=="run"||!rt||(Vt.target=Math.min(G[Ie].len,Math.max(Vt.target,an)+_))},nextTurn(){if(!Vt||Te!=="run"||!rt)return;let _=G[Ie],k=_.man.find(W=>W.dir!=="arrive"&&W.at>Math.max(an,Vt.target)+1);Vt.target=k?Math.min(_.len,k.at+1.5):_.len},setWalkYaw(_){Vt&&(Vt.yaw=_)},get routeYaw(){if(!rt||!G[Ie])return qt.yaw;let _=G[Ie],k=_.curve.getTangentAt(yn(an/_.len,0,1));return Math.atan2(k.x,-k.z)/Un},get legIndex(){return Ie},get paused(){return pn},setRoute:on,clearRoute:cn,startRun:q,nextLeg:mt,toMap:Mt,replay:Lt,pause(_){return pn=_??!pn,pn},setSpeed(_){ts=_},setUser(_,k,W){qt.x=_,qt.z=k,W!==void 0&&(qt.yaw=W)},resetUser(){qt.x=fe[0],qt.z=fe[1],qt.yaw=45},setQuality(_){s=_!=="lite",o.setPixelRatio(Math.min(devicePixelRatio,s?2:1.5)),Rn(),re()},get quality(){return s?"high":"lite"},project(_,k,W){return An.set(_,k,W).project(u),{x:(An.x*.5+.5)*ee,y:(-An.y*.5+.5)*ke,vis:An.z<1}}}}var id=i=>new li(i.map(([t,e])=>new Ct(t,-e))),Tp=i=>new mi(id(i)).rotateX(-Math.PI/2),ed=i=>{let t=0,e=0;return i.forEach(n=>{t+=n[0],e+=n[1]}),[t/i.length,e/i.length]};function jl(i,{srgb:t=!0,aniso:e=8}={}){let n=new Xn(i);return t&&(n.colorSpace=bn),n.anisotropy=e,n}var Ap=i=>{let t=new pe(i),e={};return t.getHSL(e),new pe().setHSL(e.h,Math.min(1,e.s*1.35+.08),e.l*.78)};function js(i,t,e,n=0,s=0){i.beginPath(),t.forEach(([r,a],o)=>o?i.lineTo((r-n)*e,(a-s)*e):i.moveTo((r-n)*e,(a-s)*e)),i.closePath()}function P1(i){let[e,n]=i.site,s=document.createElement("canvas");s.width=Math.round(e*6),s.height=Math.round(n*6);let r=s.getContext("2d");r.fillStyle="#DCE6D3",r.fillRect(0,0,s.width,s.height);for(let o=0;o<900;o++)r.fillStyle=`rgba(120,150,100,${.03+Math.random()*.05})`,r.beginPath(),r.arc(Math.random()*s.width,Math.random()*s.height,2+Math.random()*6,0,7),r.fill();let a=i.parking;r.save(),r.lineJoin="round",r.strokeStyle="#E9E6DF",r.lineWidth=14*6,js(r,i.footprint,6),r.stroke(),r.restore();for(let o of a.zones)r.fillStyle="#B9BFC7",r.beginPath(),r.roundRect(o.x0*6,o.y0*6,(o.x1-o.x0)*6,(o.y1-o.y0)*6,4*6),r.fill();for(let o of a.roads)r.strokeStyle=o.main?"#8C95A1":"#B3B9C2",r.lineWidth=o.w*6,r.lineJoin="round",r.lineCap="square",r.beginPath(),o.pts.forEach(([l,c],h)=>h?r.lineTo(l*6,c*6):r.moveTo(l*6,c*6)),r.stroke();for(let o of a.roads)r.strokeStyle=o.main?"#F4F4F4":"rgba(255,255,255,.8)",r.lineWidth=.18*6,r.setLineDash([2.5*6,2.5*6]),r.beginPath(),o.pts.forEach(([l,c],h)=>h?r.lineTo(l*6,c*6):r.moveTo(l*6,c*6)),r.stroke();r.setLineDash([]);for(let o of a.spots){let l=o.x*6,c=o.y*6,h=o.w*6,u=o.d*6;o.type!=="standard"&&(r.fillStyle=o.type==="accessible"?"rgba(47,123,255,.55)":o.type==="ev"?"rgba(22,164,135,.55)":"rgba(242,169,59,.55)",r.fillRect(l,c,h,u)),r.strokeStyle="#F7F7F7",r.lineWidth=.12*6,r.strokeRect(l,c,h,u),o.type!=="standard"&&(r.fillStyle="#fff",r.font=`800 ${1.1*6}px "DM Sans", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(o.type==="ev"?"EV":o.type==="accessible"?"\u267F":"F",l+h/2,c+u/2))}r.font=`800 ${7*6}px "DM Sans", sans-serif`,r.textAlign="center",r.textBaseline="middle";for(let o of a.zones){let l=(o.x0+o.x1)/2,h=o.x1-o.x0<40?[[l,60],[l,140]]:[[o.x0+40,246],[o.x1-40,246]];for(let[u,d]of h)r.fillStyle="rgba(255,255,255,.75)",r.fillText(o.id,u*6,d*6)}for(let o of a.extras)if(o.type==="crossing"){let[[l,c],[h,u]]=o.pts,d=Math.hypot(h-l,u-c),f=Math.atan2(u-c,h-l);r.save(),r.translate(l*6,c*6),r.rotate(f),r.fillStyle="#FFFFFF";for(let g=0;g<d;g+=1)r.fillRect(g*6,-2*6,.5*6,4*6);r.restore()}for(let o of a.extras)o.type==="dropoff"&&(r.fillStyle="#F2DE9C",r.beginPath(),r.roundRect(o.x*6,o.y*6,o.w*6,o.d*6,2*6),r.fill(),r.fillStyle="#7A5A12",r.font=`800 ${2.4*6}px "DM Sans", sans-serif`,r.fillText("DROP-OFF \xB7 TAXI",(o.x+o.w/2)*6,(o.y+o.d/2)*6));return s}function I1(i,t){let n=document.createElement("canvas");n.width=Math.round((t.x1-t.x0)*8),n.height=Math.round((t.y1-t.y0)*8);let s=n.getContext("2d"),r=(h,u)=>{js(s,h,8,t.x0,t.y0),s.fillStyle=u,s.fill()};r(i.footprint,"#D9D5CB");let a=[i.streetOuter,...i.passages.map(h=>h.poly),...i.entPass.map(h=>h.poly)];s.save(),s.beginPath();for(let h of a)h.forEach(([u,d],f)=>f?s.lineTo((u-t.x0)*8,(d-t.y0)*8):s.moveTo((u-t.x0)*8,(d-t.y0)*8)),s.closePath();s.fillStyle="#F4F2EC",s.fill("nonzero"),s.restore(),r(i.island,"#D9D5CB");for(let h of i.passages)r(h.poly,"#F4F2EC");let o=i.areas.find(h=>h.type==="foodcourt");r(o.poly,"#F3E9D8"),r(i.court,"#EFE6D4"),s.save(),js(s,i.footprint,8,t.x0,t.y0),s.clip(),s.strokeStyle="rgba(160,150,130,.16)",s.lineWidth=1;for(let h=Math.ceil(t.x0/1.5)*1.5;h<t.x1;h+=1.5)s.beginPath(),s.moveTo((h-t.x0)*8,0),s.lineTo((h-t.x0)*8,n.height),s.stroke();for(let h=Math.ceil(t.y0/1.5)*1.5;h<t.y1;h+=1.5)s.beginPath(),s.moveTo(0,(h-t.y0)*8),s.lineTo(n.width,(h-t.y0)*8),s.stroke();s.restore(),s.save(),js(s,i.court,8,t.x0,t.y0),s.clip(),s.strokeStyle="rgba(176,150,105,.35)",s.lineWidth=2;for(let h=0;h<6;h++){let[u,d]=[134,100];s.beginPath(),s.ellipse((u-t.x0)*8,(d-t.y0)*8,(7+h*3)*8,(6+h*2.4)*8,0,0,7),s.stroke()}s.restore();let l=i.market;js(s,l.footprint,8,t.x0,t.y0),s.fillStyle="#FBFAF6",s.fill(),s.fillStyle="#CFC9BC";for(let h of l.gondolas){let u=Math.min(h.a[0],h.b[0]),d=Math.max(h.a[0],h.b[0]),f=Math.min(h.a[1],h.b[1]),g=Math.max(h.a[1],h.b[1]);s.fillRect((u-t.x0)*8,(f-t.y0)*8,(d-u)*8,(g-f)*8)}let c={fridge:"#BCD6F0",freezer:"#BFE2EE",chest:"#BFE2EE",produceWall:"#C3E2B6",produceTable:"#CDE6BE",counter:"#F0C6C2",bakeryCounter:"#EFD5B2",breadRack:"#E4C9A2",checkout:"#CED4DC",selfCheckout:"#CED4DC"};for(let h of l.fixtures){let u=c[h.type];u&&(s.save(),s.translate((h.c[0]-t.x0)*8,(h.c[1]-t.y0)*8),s.rotate(-(h.rot||0)*Math.PI/180),s.fillStyle=u,s.fillRect(-h.w/2*8,-h.d/2*8,h.w*8,h.d*8),s.restore())}return n}function D1(){let i=document.createElement("canvas");i.width=256,i.height=256;let t=i.getContext("2d");t.fillStyle="#FFFFFF",t.fillRect(0,0,256,256);let e=t.createLinearGradient(0,70,0,256);e.addColorStop(0,"#9FB0C2"),e.addColorStop(1,"#C9D4DF"),t.fillStyle=e,t.fillRect(6,72,244,184),t.fillStyle="rgba(255,255,255,.35)",t.beginPath(),t.moveTo(30,256),t.lineTo(110,72),t.lineTo(140,72),t.lineTo(60,256),t.fill(),t.fillStyle="#EDEDED";for(let s of[0,126,250])t.fillRect(s,72,6,184);t.fillRect(0,66,256,8);let n=jl(i);return n.wrapS=n.wrapT=Ai,n}function nd(i,t,e){let n=document.createElement("canvas");n.width=e?768:512,n.height=112;let s=n.getContext("2d");s.fillStyle="#16202E",s.fillRect(0,0,n.width,n.height),s.fillStyle=t,s.fillRect(0,n.height-12,n.width,12);let r=52;for(s.font=`800 ${r}px "DM Sans", sans-serif`;s.measureText(i).width>n.width-40&&r>20;)r-=2,s.font=`800 ${r}px "DM Sans", sans-serif`;return s.fillStyle="#FFFFFF",s.textAlign="center",s.textBaseline="middle",s.fillText(i,n.width/2,n.height/2-4),jl(n,{aniso:4})}function Rp(i,{shadows:t=!0}={}){let e=new Ce;e.name="mall";let[n,s]=i.site,r=new Ht(new pi(n+400,s+400).rotateX(-Math.PI/2),new he({color:14016715,roughness:1}));r.position.set(n/2,-.02,s/2),r.receiveShadow=!0,e.add(r);let a=new he({map:jl(P1(i)),roughness:.95});a.map.anisotropy=8;let o=new Ht(new pi(n,s).rotateX(-Math.PI/2),a);o.position.set(n/2,0,s/2),o.receiveShadow=!0,o.name="site",e.add(o);let l=1e9,c=-1e9,h=1e9,u=-1e9;i.footprint.forEach(([z,et])=>{l=Math.min(l,z),c=Math.max(c,z),h=Math.min(h,et),u=Math.max(u,et)});let d={x0:l-1,y0:h-1,x1:c+1,y1:u+1},f=Tp(i.footprint);{let z=f.attributes.position,et=new Float32Array(z.count*2);for(let C=0;C<z.count;C++)et[C*2]=(z.getX(C)-d.x0)/(d.x1-d.x0),et[C*2+1]=1-(z.getZ(C)-d.y0)/(d.y1-d.y0);f.setAttribute("uv",new Fn(et,2))}let g=new he({map:jl(I1(i,d)),roughness:.35,envMapIntensity:.6}),x=new Ht(f,g);x.position.y=.02,x.receiveShadow=!0,x.name="floor",e.add(x);let m=new Ce;m.name="tall",e.add(m);let p=D1(),A={},w={},M=z=>w[z]??=new he({color:Ap(z),roughness:.85}),$=(z,et)=>{let C=z+et;if(!A[C]){let y=p.clone();y.needsUpdate=!0,y.repeat.set(1/4.2,1/et),A[C]=new he({color:Ap(z).lerp(new pe("#FFFFFF"),.12),map:y,roughness:.55})}return A[C]},I=[],B=new Ce;B.name="signs",e.add(B);for(let z of i.units){if(z.supermarket)continue;let et=z.anchor?6.2:4.4,C=i.categories[z.cat].color,y=new Ts(id(z.poly),{depth:et,bevelEnabled:!1}).rotateX(-Math.PI/2),v=new Ht(y,[M(C),$(C,et)]);v.castShadow=t,v.receiveShadow=!0,v.userData.unit=z,m.add(v),I.push(v);let[P,L]=ed(z.poly),[X,O]=z.door,nt=Math.hypot(X-P,O-L)||1,lt=(X-P)/nt,gt=(O-L)/nt,at=z.anchor?12:Math.min(7,Math.max(4.2,L1(z)*.85)),ct=new Ht(new pi(at,at/(z.anchor?768/112:512/112)),new $e({map:nd(z.name,C,z.anchor),toneMapped:!1}));ct.position.set(X+lt*.06,et-.75,O+gt*.06),ct.lookAt(X+lt*5,et-.75,O+gt*5),B.add(ct)}for(let z of i.facilities){let C=new Ts(id(z.poly),{depth:4.4,bevelEnabled:!1}).rotateX(-Math.PI/2),y=new Ht(C,[M("#C9D8EC"),$("#DCE6F2",4.4)]);y.castShadow=t,y.receiveShadow=!0,y.userData.fac=z,m.add(y),I.push(y);let[v,P]=ed(z.poly),[L,X]=z.door,O=Math.hypot(L-v,X-P)||1,nt=(L-v)/O,lt=(X-P)/O,gt=new Ht(new pi(4.6,1),new $e({map:nd(z.name,"#2F7BFF",!1),toneMapped:!1}));gt.position.set(L+nt*.06,4.4-.75,X+lt*.06),gt.lookAt(L+nt*5,4.4-.75,X+lt*5),B.add(gt)}let V=i.units.find(z=>z.supermarket),S=V.rect,b=new he({color:15328732,roughness:.85}),D=(z,et,C,y,v,P,L=b,X=m)=>{let O=Math.hypot(C-z,y-et);if(O<.05)return null;let nt=new Ht(new Oe(O,v,P),L);return nt.position.set((z+C)/2,v/2,(et+y)/2),nt.rotation.y=-Math.atan2(y-et,C-z),nt.castShadow=t,nt.receiveShadow=!0,X.add(nt),nt},Z=new he({color:8366296,roughness:.15,metalness:.2,transparent:!0,opacity:.6});D(S.x0,S.y0,S.x1,S.y0,4.4,.4),D(S.x0,S.y1,S.x1,S.y1,4.4,.4),D(S.x0,S.y0,S.x0,S.y1,4.4,.4),D(S.x1,S.y0,S.x1,S.y1,3.2,.15,Z);{let z=new Ht(new pi(18,2.625),new $e({map:nd("Wayzy Demo Market","#35D6B5",!0),toneMapped:!1}));z.position.set(S.x1+.3,3.9,(S.y0+S.y1)/2),z.lookAt(S.x1+10,3.9,(S.y0+S.y1)/2),B.add(z)}{let z=[];for(let C of i.market.gondolas){let y=Math.min(C.a[0],C.b[0]),v=Math.max(C.a[0],C.b[0]),P=Math.min(C.a[1],C.b[1]),L=Math.max(C.a[1],C.b[1]);z.push(new Oe(v-y,1.8,L-P).translate((y+v)/2,.9,(P+L)/2))}let et=new Ht(mo(z),new he({color:14472904,roughness:.8}));et.castShadow=t,m.add(et)}let N=new Ht(new Oe(S.x1-S.x0,4.4,S.y1-S.y0),new $e({visible:!1}));N.position.set((S.x0+S.x1)/2,2.2,(S.y0+S.y1)/2),N.userData.unit=V,m.add(N),I.push(N);let tt=new he({color:11129584,roughness:.1,metalness:.1,transparent:!0,opacity:.38}),ft=new he({color:15591387,roughness:.9}),K=i.footprint;for(let z=0;z<K.length;z++){let et=K[z],C=K[(z+1)%K.length],y=Math.hypot(C[0]-et[0],C[1]-et[1]);if(y<.01)continue;let v=(C[0]-et[0])/y,P=(C[1]-et[1])/y,L=[];for(let nt of i.entrances){let lt=(nt.a[0]-et[0])*v+(nt.a[1]-et[1])*P,gt=(nt.b[0]-et[0])*v+(nt.b[1]-et[1])*P,at=Math.abs((nt.a[0]-et[0])*P-(nt.a[1]-et[1])*v),ct=Math.abs((nt.b[0]-et[0])*P-(nt.b[1]-et[1])*v);at<2&&ct<2?L.push([Math.max(0,Math.min(lt,gt)),Math.min(y,Math.max(lt,gt))]):at<2&&lt>=-.5&&lt<=y+.5?L.push([Math.max(0,lt-.2),y]):ct<2&&gt>=-.5&&gt<=y+.5&&L.push([0,Math.min(y,gt+.2)])}L=L.filter(([nt,lt])=>lt>nt).sort((nt,lt)=>nt[0]-lt[0]);let X=0,O=(nt,lt,gt)=>{if(lt-nt<.02)return;let at=et[0]+v*nt,ct=et[1]+P*nt,yt=et[0]+v*lt,Gt=et[1]+P*lt;if(gt){let Qt=D(at,ct,yt,Gt,3.4,.12,tt);Qt&&(Qt.castShadow=!1),D(at,ct,yt,Gt,1.2,.5,ft).position.y=6.5-.6}else D(at,ct,yt,Gt,6.5,.5,ft)};for(let[nt,lt]of L)O(X,nt,!1),O(nt,lt,!0),X=lt;O(X,y,!1)}let pt=new Ce;pt.name="furniture",m.add(pt);let st=new kn(.9,.75,.7,20).translate(0,.35,0),bt=new Bi(1.25,14,10).translate(0,1.9,0),zt=new kn(.1,.14,1.4,8).translate(0,1,0),Zt=new he({color:15130578,roughness:.8}),ie=new he({color:7316314,roughness:.9}),Ae=new he({color:8018492}),ot=(z,et,C,y=!0)=>{let v=new Yi(z,et,C.length),P=new De;return C.forEach(([L,X,O=1,nt=0],lt)=>{P.compose(new F(L,0,X),new qi().setFromEuler(new Ri(0,nt,0)),new F(O,O,O)),v.setMatrixAt(lt,P)}),v.castShadow=y&&t,v.receiveShadow=!0,v},Ut=[...i.planters,[176,95],[182,105],[188,95]];pt.add(ot(st,Zt,Ut),ot(bt,ie,Ut),ot(zt,Ae,Ut));for(let z of i.kiosks)if(z.type==="kiosk"){let et=i.categories[z.cat].color,C=new Ce,y=new Ht(new Oe(2.4,1.1,1.4).translate(0,.55,0),new he({color:et,roughness:.5})),v=new Ht(new Oe(2.8,.18,1.8).translate(0,2.4,0),new he({color:16777215,roughness:.4})),P=new Ht(new Oe(.12,1.3,.12).translate(0,1.75,0),Zt);C.add(y,v,P),C.position.set(z.x,0,z.y),C.children.forEach(L=>{L.castShadow=t}),pt.add(C)}else{let et=z.type==="atm"?3111935:z.type==="info"?1483911:6188160,C=new Ht(new Oe(1.2,1.9,.8).translate(0,.95,0),new he({color:et,roughness:.4}));C.position.set(z.x,0,z.y),C.castShadow=t,pt.add(C)}for(let z of i.areas){if(z.type==="fountain"){let et=new Ht(new kn(z.r,z.r+.2,.6,40).translate(0,.3,0),new he({color:15196629,roughness:.6})),C=new Ht(new kn(z.r-.3,z.r-.3,.05,40).translate(0,.55,0),new he({color:8373990,roughness:.1,metalness:.2})),y=new Ht(new kn(.25,.6,2.4,16).translate(0,1.6,0),new he({color:13626103,transparent:!0,opacity:.7})),v=new Ce;v.add(et,C,y),v.position.set(z.x,0,z.y),pt.add(v)}if(z.type==="carousel"){let et=new Ce;et.add(new Ht(new kn(z.r,z.r,.3,32).translate(0,.15,0),new he({color:15979130}))),et.add(new Ht(new Xs(z.r+.3,1.4,32).translate(0,3.2,0),new he({color:14700591}))),et.add(new Ht(new kn(.15,.15,2.6,10).translate(0,1.4,0),Zt));for(let C=0;C<6;C++){let y=new Ht(new Oe(.4,.7,1),new he({color:[7324400,16777215,11832560][C%3]}));y.position.set(Math.cos(C)*z.r*.7,1,Math.sin(C)*z.r*.7),et.add(y)}et.position.set(z.x,0,z.y),et.traverse(C=>C.castShadow=t),pt.add(et)}if(z.type==="stage"){let et=new Ht(new Oe(z.w,.6,z.d).translate(0,.3,0),new he({color:9402562,roughness:.6}));et.position.set(z.x,0,z.y),et.castShadow=t,pt.add(et)}if(z.type==="play"){let[et,C]=ed(z.poly),y=new Ce,v=new Ht(Tp(z.poly).translate(-et,0,-C),new he({color:16771466}));v.position.y=.04,y.add(v),[[-2,-1,16747115],[2,-2,7324400],[0,2,8246143],[3,2,11832560]].forEach(([P,L,X])=>{let O=new Ht(new Oe(1.6,1.2,1.6).translate(0,.6,0),new he({color:X,roughness:.6}));O.position.set(P,0,L),O.castShadow=t,y.add(O)}),y.position.set(et,0,C),pt.add(y)}}{let z=new kn(.75,.75,.06,18).translate(0,.76,0),et=new kn(.08,.12,.74,8).translate(0,.37,0),C=new kn(.26,.26,.45,12).translate(0,.22,0),y=i.seats.map(([P,L])=>[P,L]),v=[];i.seats.forEach(([P,L])=>{for(let[X,O]of[[1.15,0],[-1.15,0],[0,1.15],[0,-1.15]])v.push([P+X,L+O])}),pt.add(ot(z,new he({color:16777215,roughness:.4}),y),ot(et,Zt,y,!1),ot(C,new he({color:15903035,roughness:.6}),v,!1))}{let z=new Oe(2.6,.45,.6).translate(0,.45,0),et=[];for(let C=120;C<200;C+=9)et.push([C,91.5]),et.push([C+4,108.5]);pt.add(ot(z,new he({color:13216126,roughness:.7}),et))}let te=new Ce;te.name="outdoor",e.add(te);let Et=[15922165,9279397,13225686,15132907,7240590,12733002,5210048,3818064,14538181,7246208],ue=i.parking.spots.filter(z=>z.taken),oe=new Oe(1.8,.75,4.3).translate(0,.55,0),le=new Oe(1.6,.6,2.2).translate(0,1.2,-.15),we=new Yi(oe,new he({roughness:.35,metalness:.3}),ue.length),vt=new Yi(le,new he({color:2765632,roughness:.15,metalness:.5}),ue.length),Tt=new De,U=new qi,Vt=new F,At=new F(1,1,1);ue.forEach((z,et)=>{U.setFromEuler(new Ri(0,z.rot===90?Math.PI/2:0,0)),Vt.set(z.x+z.w/2,0,z.y+z.d/2),Tt.compose(Vt,U,At),we.setMatrixAt(et,Tt),vt.setMatrixAt(et,Tt),we.setColorAt(et,new pe(Et[et*7%Et.length]))}),we.castShadow=vt.castShadow=t,te.add(we,vt);let jt=[];for(let z=6;z<n;z+=12)jt.push([z,296,1.2]);for(let z=30;z<200;z+=14)jt.push([39,z,.9]),jt.push([290,z,.9]);te.add(ot(zt,Ae,jt),ot(bt,new he({color:6198352,roughness:.9}),jt));for(let z of i.parking.extras)if(z.type==="bus"){let et=new Ce;et.add(new Ht(new Oe(6,.15,2).translate(0,2.6,0),new he({color:1189439}))),et.add(new Ht(new Oe(6,2.5,.08).translate(0,1.3,-.9),tt)),et.position.set(z.x,0,z.y),te.add(et)}return{root:e,tall:m,signs:B,unitMeshes:I,carsIM:we,cars:ue,floor:x,site:o}}function L1(i){let t=0;for(let e=0;e<i.poly.length;e++){let n=i.poly[e],s=i.poly[(e+1)%i.poly.length],r=Math.hypot(s[0]-n[0],s[1]-n[1]);if(r<.01)continue;let a=((i.door[0]-n[0])*(s[0]-n[0])+(i.door[1]-n[1])*(s[1]-n[1]))/(r*r),o=n[0]+(s[0]-n[0])*a,l=n[1]+(s[1]-n[1])*a;a>=-.05&&a<=1.05&&Math.hypot(o-i.door[0],l-i.door[1])<.6&&(t=Math.max(t,r))}return t||8}function Cp(i,t=.5){let[e,n]=i.site,s=Math.ceil(e/t),r=Math.ceil(n/t),a=1/t,o=document.createElement("canvas");o.width=s,o.height=r;let l=o.getContext("2d"),c=(d,f)=>{js(l,d,a),l.fillStyle=f,l.fill()};l.fillStyle="#fff",l.fillRect(0,0,s,r),c(i.footprint,"#000"),c(i.streetOuter,"#fff"),c(i.island,"#000"),c(i.court,"#fff");for(let d of[...i.passages,...i.entPass])c(d.poly,"#fff");c(i.areas.find(d=>d.type==="foodcourt").poly,"#fff");for(let d of i.units)d.food&&c(d.poly,"#000");l.lineWidth=1.4,l.strokeStyle="#000";for(let d of[i.footprint,i.island])js(l,d,a),l.stroke();for(let d of i.units)d.supermarket||(js(l,d.poly,a),l.stroke());l.lineWidth=6,l.strokeStyle="#fff",l.lineCap="round";for(let d of i.entrances){if(["NW","SW","MKT"].includes(d.id))continue;let[f,g]=d.door,x=d.b[0]-d.a[0],m=d.b[1]-d.a[1],p=Math.hypot(x,m),A=-m/p,w=x/p;l.beginPath(),l.moveTo((f-A*4)*a,(g-w*4)*a),l.lineTo((f+A*4)*a,(g+w*4)*a),l.stroke()}for(let d of i.entPass)c(d.poly,"#fff");l.fillStyle="#000";for(let d of i.kiosks)l.beginPath(),l.arc(d.x*a,d.y*a,(d.type==="kiosk"?1.8:1)*a,0,7),l.fill();for(let[d,f]of i.planters)l.beginPath(),l.arc(d*a,f*a,1.2*a,0,7),l.fill();for(let d of i.areas)d.r&&d.type!=="rotunda"&&(l.beginPath(),l.arc(d.x*a,d.y*a,(d.r+.6)*a,0,7),l.fill()),d.type==="stage"&&l.fillRect((d.x-d.w/2-.5)*a,(d.y-d.d/2-.5)*a,(d.w+1)*a,(d.d+1)*a),d.type==="play"&&c(d.poly,"#000");let h=l.getImageData(0,0,s,r).data,u=new Uint8Array(s*r);for(let d=0;d<s*r;d++)u[d]=h[d*4]>128?1:0;return{res:t,cols:s,rows:r,cells:u,free(d,f){let g=Math.floor(d/t),x=Math.floor(f/t);return g>=0&&x>=0&&g<s&&x<r&&u[x*s+g]===1}}}function Pp(i,t,e){let{cols:n,rows:s,res:r,cells:a}=i,o=b=>{let D=Math.floor(b[0]/r),Z=Math.floor(b[1]/r);for(let N=0;N<=16;N++){let tt=null,ft=1e9;for(let K=-N;K<=N;K++)for(let pt=-N;pt<=N;pt++){if(Math.max(Math.abs(K),Math.abs(pt))!==N)continue;let st=D+pt,bt=Z+K;if(st<0||bt<0||st>=n||bt>=s||!a[bt*n+st])continue;let zt=K*K+pt*pt;zt<ft&&(ft=zt,tt=bt*n+st)}if(tt!==null)return tt}return null},l=o(t),c=o(e);if(l===null||c===null)return null;let h=n*s,u=new Float32Array(h).fill(1/0),d=new Int32Array(h).fill(-1),f=new Uint8Array(h),g=c%n,x=c/n|0,m=b=>{let D=Math.abs(b%n-g),Z=Math.abs((b/n|0)-x);return Math.max(D,Z)+.414*Math.min(D,Z)},p=[],A=[],w=(b,D)=>{p.push(b),A.push(D);let Z=p.length-1;for(;Z>0;){let N=Z-1>>1;if(p[N]<=p[Z])break;[p[N],p[Z]]=[p[Z],p[N]],[A[N],A[Z]]=[A[Z],A[N]],Z=N}},M=()=>{let b=A[0],D=p.pop(),Z=A.pop();if(p.length){p[0]=D,A[0]=Z;let N=0;for(;;){let tt=2*N+1,ft=tt+1,K=N;if(tt<p.length&&p[tt]<p[K]&&(K=tt),ft<p.length&&p[ft]<p[K]&&(K=ft),K===N)break;[p[K],p[N]]=[p[N],p[K]],[A[K],A[N]]=[A[N],A[K]],N=K}}return b};u[l]=0,w(m(l),l);let $=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;p.length;){let b=M();if(f[b])continue;if(f[b]=1,b===c)break;let D=b%n,Z=b/n|0;for(let[N,tt,ft]of $){let K=D+N,pt=Z+tt;if(K<0||pt<0||K>=n||pt>=s)continue;let st=pt*n+K;if(!a[st]||f[st]||N&&tt&&(!a[Z*n+K]||!a[pt*n+D]))continue;let bt=u[b]+ft;bt<u[st]&&(u[st]=bt,d[st]=b,w(bt+m(st),st))}}if(!f[c])return null;let I=[];for(let b=c;b!==-1;b=d[b])I.push([(b%n+.5)*r,((b/n|0)+.5)*r]);I.reverse();let B=(b,D)=>{let Z=Math.ceil(Math.hypot(D[0]-b[0],D[1]-b[1])/(r*.5));for(let N=0;N<=Z;N++)if(!i.free(b[0]+(D[0]-b[0])*N/Z,b[1]+(D[1]-b[1])*N/Z))return!1;return!0},V=[I[0]],S=0;for(;S<I.length-1;){let b=Math.min(I.length-1,S+400);for(;b>S+1&&!B(I[S],I[b]);)b--;V.push(I[b]),S=b}return V}var Ar=3111935,_o=16739146,Ip=14476010,Dp=15903035,Nn=Math.PI/180,Sn=(i,t,e)=>Math.max(t,Math.min(e,i)),Rr=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,F1=i=>1-Math.pow(1-i,3),Kl=(i,t)=>(t-i+540)%360-180;async function Lp(i,t,e={}){let n=(E,H,q)=>{let mt=!1;for(let Mt=0,Lt=q.length-1;Mt<q.length;Lt=Mt++){let[$t,Dt]=q[Mt],[ge,St]=q[Lt];Dt>H!=St>H&&E<(ge-$t)*(H-Dt)/(St-Dt)+$t&&(mt=!mt)}return mt},s=E=>{let H=0,q=0;return E.forEach(mt=>{H+=mt[0],q+=mt[1]}),[H/E.length,q/E.length]},r=!!e.mobile,a=e.quality!=="lite",o=e.tagEl,l=e.onEvent||(()=>{}),c=new fa({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__capture});c.setPixelRatio(Math.min(devicePixelRatio,a?2:1.5)),c.toneMapping=wr,c.toneMappingExposure=.9,c.shadowMap.enabled=!0,c.shadowMap.type=oo,c.shadowMap.autoUpdate=!1,i.appendChild(c.domElement);let h=c.domElement;h.style.touchAction="none",h.style.display="block";let u=new Ws;u.background=new pe(Ip);let d=1;u.environment=new Gs(c).fromScene(new ba,.04).texture;let f=new Jn(40,1,.05,900),g=[180,150],x=new Er(16777215,13617338,.9);u.add(x);let m=new Sr(16774890,1.6);m.position.set(g[0]-70,160,g[1]+60),m.target.position.set(g[0],0,g[1]),u.add(m,m.target),m.castShadow=!0,m.shadow.mapSize.set(a?4096:2048,a?4096:2048),Object.assign(m.shadow.camera,{left:-170,right:170,top:150,bottom:-150,near:10,far:420}),m.shadow.bias=-6e-4,m.shadow.normalBias=.08;let p=Rp(t,{shadows:!0});u.add(p.root);let A=p.tall,w=p.signs,M=new Ce;u.add(M);let $=[];function I(E,H,q,mt,{dark:Mt=!1,px:Lt=15,kind:$t="dept",small:Dt=!1,color:ge=null}={}){let St=document.createElement("canvas"),re=St.getContext("2d"),ye=3;re.font=`700 ${Lt*ye}px "DM Sans", system-ui, sans-serif`;let Kt=re.measureText(E).width,Xe=(Dt?7:11)*ye,gn=(Lt+(Dt?10:13))*ye,In=Math.ceil(Kt+Xe*2),ei=re.font;St.width=In+8,St.height=gn+8;let tn=St.getContext("2d");tn.font=ei,tn.fillStyle="rgba(20,30,45,0.14)",tn.beginPath(),tn.roundRect(4,6,In,gn,gn/2),tn.fill(),tn.fillStyle=ge||(Mt?"#1B2533":"#FFFFFF"),tn.beginPath(),tn.roundRect(4,3,In,gn,gn/2),tn.fill(),tn.fillStyle=Mt||ge?"#FFFFFF":"#1B2533",tn.textAlign="center",tn.textBaseline="middle",tn.fillText(E,4+In/2,3+gn/2+ye);let Rn=new Xn(St);Rn.colorSpace=bn,Rn.anisotropy=4;let _=new ws(new os({map:Rn,depthTest:!1,toneMapped:!1,sizeAttenuation:!1,transparent:!0}));return _.position.set(H,q,mt),_.renderOrder=30,_.userData={wPx:St.width/ye,hPx:St.height/ye,kind:$t},M.add(_),$.push(_),_}for(let E of t.units){let[H,q]=E.supermarket?[(E.rect.x0+E.rect.x1)/2,(E.rect.y0+E.rect.y1)/2]:s(E.poly);E.anchor?I(E.name,H,6.5,q,{dark:!0,kind:"dept",px:14}):I(E.name,H,4.8,q,{kind:"half",px:13,small:!0})}for(let E of t.facilities){let[H,q]=s(E.poly);I(E.name,H,4.8,q,{kind:"half",px:12,small:!0,color:"#2F7BFF"})}{let E=t.areas.find(mt=>mt.type==="foodcourt"),[H,q]=s(E.poly);I("Food court",H-6,3,q,{dark:!0,kind:"dept",px:14})}I("Grand court",150,2,100,{dark:!0,kind:"dept",px:13});for(let E of t.entrances)I(E.name.replace("Supermarket outside door","Supermarket door"),E.door[0],1,E.door[1],{kind:"door",px:12,color:"#16A487"});for(let E of t.parking.zones)I(E.name,(E.x0+E.x1)/2,1,E.id==="A"||E.id==="D"?E.y0+6:E.y0+4,{kind:"zone",px:15,color:E.color});let B={dept:0,zone:0,door:1,half:2,num:3};$.sort((E,H)=>B[E.userData.kind]-B[H.userData.kind]);let V=new Ce;V.visible=!1,u.add(V);{let E=new Ht(new Oe(1.8,.75,4.3).translate(0,.55,0),new he({color:3111935,roughness:.3,metalness:.3})),H=new Ht(new Oe(1.6,.6,2.2).translate(0,1.2,-.15),new he({color:1778995,roughness:.15,metalness:.5}));E.castShadow=H.castShadow=!0,V.add(E,H);let q=document.createElement("canvas");q.width=256,q.height=96;let mt=q.getContext("2d");mt.fillStyle="#2F7BFF",mt.beginPath(),mt.roundRect(4,4,248,76,38),mt.fill(),mt.beginPath(),mt.moveTo(116,78),mt.lineTo(128,94),mt.lineTo(140,78),mt.fill(),mt.fillStyle="#fff",mt.font='800 40px "DM Sans", sans-serif',mt.textAlign="center",mt.textBaseline="middle",mt.fillText("My car",128,44);let Mt=new Xn(q);Mt.colorSpace=bn;let Lt=new ws(new os({map:Mt,depthTest:!1,toneMapped:!1,sizeAttenuation:!1}));Lt.position.y=3.2,Lt.renderOrder=32,Lt.userData.px=[128,48],V.add(Lt),V.userData.tag=Lt}let S=null,b=(()=>{let E=document.createElement("canvas");E.width=E.height=128;let H=E.getContext("2d");return H.strokeStyle="#fff",H.lineWidth=15,H.lineCap="round",H.lineJoin="round",H.beginPath(),H.moveTo(34,84),H.lineTo(64,50),H.lineTo(94,84),H.stroke(),new Xn(E)})();function D(E,{chev:H=!1,walked:q=null,order:mt=3}={}){let Mt=new En({uniforms:{uSoft:{value:0},uColor:{value:new pe(E)},uWalked:{value:new pe(q??E)},uWalkedMode:{value:q?1:0},uOpacity:{value:1},uWidth:{value:.6},uCut:{value:-1},uChev:{value:H?1:0},uTime:{value:0},uMap:{value:b}},vertexShader:`attribute float aSide; attribute vec2 aPerp; uniform float uWidth; varying vec2 vUv;
        void main(){ vec3 p = position + vec3(aPerp.x, 0., aPerp.y) * aSide * uWidth * 0.5; vUv = vec2(aSide * 0.5 + 0.5, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform float uSoft; uniform vec3 uColor; uniform vec3 uWalked; uniform float uWalkedMode; uniform float uOpacity; uniform float uCut; uniform float uChev; uniform float uTime; uniform sampler2D uMap; varying vec2 vUv;
        void main(){ vec3 col = uColor; float a = uOpacity;
          if (vUv.y < uCut) { if (uWalkedMode < 0.5) discard; col = uWalked; }
          if (uChev > 0.5) { float v = fract((vUv.y - uTime) / 1.2); a *= texture2D(uMap, vec2(vUv.x, v)).a; }
          if (uSoft > 0.) a *= smoothstep(0., uSoft, 0.5 - abs(vUv.x - 0.5));
          if (a < 0.01) discard; gl_FragColor = vec4(col, a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,side:Hn,toneMapped:!1});return Mt.userData.order=mt,Mt}function Z(E,H){let q=Math.max(2,Math.round(H*6)),mt=[],Mt=[],Lt=[],$t=[],Dt=[];for(let St=0;St<=q;St++){let re=St/q,ye=E.getPointAt(re),Kt=E.getPointAt(Math.min(1,re+.002)),Xe=E.getPointAt(Math.max(0,re-.002)),gn=new Ct(Kt.x-Xe.x,Kt.z-Xe.z).normalize();for(let In of[-1,1])mt.push(ye.x,0,ye.z),Mt.push(0,re*H),Lt.push(In),$t.push(-gn.y,gn.x);St<q&&Dt.push(St*2,St*2+1,St*2+2,St*2+1,St*2+3,St*2+2)}let ge=new xn;return ge.setAttribute("position",new Le(mt,3)),ge.setAttribute("uv",new Le(Mt,2)),ge.setAttribute("aSide",new Le(Lt,1)),ge.setAttribute("aPerp",new Le($t,2)),ge.setIndex(Dt),ge}let N=new Ce;u.add(N);let tt=(E,H,q)=>{H.side=Hn;let mt=new Ht(E,H);return mt.rotation.x=-Math.PI/2,mt.position.y=q,mt.renderOrder=6,mt},ft=(()=>{let E=document.createElement("canvas");E.width=E.height=128;let H=E.getContext("2d"),q=H.createRadialGradient(64,64,0,64,64,64);return q.addColorStop(0,"rgba(0,0,0,0.45)"),q.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=q,H.fillRect(0,0,128,128),new Xn(E)})(),K={route:Ar,walked:10338037,me:Ar,dest:_o},pt=new he({color:Ar,roughness:.35}),st=new $e({color:Ar,toneMapped:!1}),bt=new Ce;u.add(bt);let zt=new Ce;bt.add(zt),zt.visible=!1;let Zt=null,ie=null;{let E=new Ht(new ls(1,64),new $e({color:Dp,transparent:!0,opacity:.16,depthWrite:!1,toneMapped:!1,side:Hn}));E.rotation.x=-Math.PI/2,E.position.y=.035,E.renderOrder=5,zt.add(E);let H=new Ht(new Ni(.97,1,64),new $e({color:Dp,transparent:!0,opacity:.7,depthWrite:!1,toneMapped:!1,side:Hn}));H.rotation.x=-Math.PI/2,H.position.y=.036,H.renderOrder=5,zt.add(H)}let Ae=new Ce;bt.add(Ae);let ot=new $e({color:Ar,transparent:!0,opacity:.12,depthWrite:!1,toneMapped:!1}),Ut=new $e({color:Ar,transparent:!0,opacity:.45,depthWrite:!1,toneMapped:!1}),te=tt(new ls(.75,64),ot,.04);Ae.add(te);let Et=tt(new Ni(.72,.75,64),Ut,.041);Ae.add(Et);let ue=tt(new Ni(.6,.66,64),new $e({color:Ar,transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),.042);Ae.add(ue),Ae.add(tt(new ls(.45,32),new $e({map:ft,transparent:!0,depthWrite:!1}),.043));let oe=new Ce;Ae.add(oe);{let E=new li;E.moveTo(0,.42),E.lineTo(.3,-.3),E.lineTo(0,-.14),E.lineTo(-.3,-.3),E.closePath();let H=new Ts(E,{depth:.08,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:3});H.rotateX(-Math.PI/2),H.rotateY(Math.PI);let q=new Ht(H,[new he({color:16777215,roughness:.3}),pt]);q.position.y=.12,oe.add(q);let mt=new Ht(new mi(E).rotateX(-Math.PI/2).scale(.72,1,.72).rotateY(Math.PI),st);mt.position.set(0,.235,.01),oe.add(mt)}let le=new he({color:_o,emissive:_o,emissiveIntensity:.3,roughness:.3});function we(E){let H=new Ce,q=new Ce;H.add(q);let mt=new Ht(new Bi(.2,32,24),le);mt.position.y=.38,q.add(mt);let Mt=new Ht(new Xs(.14,.38,32),le);if(Mt.rotation.x=Math.PI,Mt.position.y=.12,q.add(Mt),E){let $t=document.createElement("canvas");$t.width=$t.height=64;let Dt=$t.getContext("2d");Dt.fillStyle="#fff",Dt.beginPath(),Dt.arc(32,32,30,0,7),Dt.fill(),Dt.fillStyle="#E0502F",Dt.font='800 40px "DM Sans", sans-serif',Dt.textAlign="center",Dt.textBaseline="middle",Dt.fillText(String(E),32,35);let ge=new Xn($t);ge.colorSpace=bn;let St=new ws(new os({map:ge,toneMapped:!1,depthTest:!1}));St.scale.set(.24,.24,1),St.position.y=.38,St.renderOrder=31,q.add(St)}else{let $t=new Ht(new Bi(.075,16,12),new $e({color:16777215}));$t.position.set(0,.4,.17),q.add($t)}let Lt=tt(new Ni(.34,.46,48),new $e({color:K.dest,transparent:!0,opacity:.9,toneMapped:!1,depthWrite:!1}),.045);return H.add(Lt),H.userData={inner:q,ring:Lt},u.add(H),H}function vt(){}let Tt=new Ce;u.add(Tt),Tt.visible=!1,Tt.add(new pa(new ma(new Oe(.3,.42,1.15)),new xr({color:_o})));let U=new Ht(new Oe(.3,.42,1.15),new $e({color:_o,transparent:!0,opacity:.16,depthWrite:!1}));Tt.add(U);let Vt=Cp(t),At=(E,H)=>Vt.free(E,H),jt=[160,178],z={x:jt[0],z:jt[1],yaw:0},et=[],C=[],y=null,v=E=>E.target??{x:E.door?.[0]??E.stand[0],y:E.kind==="car"?1.2:2.2,z:E.door?.[1]??E.stand[1]};function P(E,H){let q=Pp(Vt,E,H);if(!q)return{r:null,L:1e9};let mt=0;for(let Mt=1;Mt<q.length;Mt++)mt+=Math.hypot(q[Mt][0]-q[Mt-1][0],q[Mt][1]-q[Mt-1][1]);return{r:q,L:mt}}function L(E,H){let q=[...E],mt=[],Mt=H;for(;q.length;){let Lt=0,$t=1e9;q.forEach((ge,St)=>{let re=Math.hypot(ge.stand[0]-Mt[0],ge.stand[1]-Mt[1]);re<$t&&($t=re,Lt=St)});let Dt=q.splice(Lt,1)[0];mt.push(Dt),Mt=Dt.stand}return mt}let X=(E,H)=>n(E,H,t.footprint);function O(E,H,q){let mt=null,Mt=13;for(let Lt of t.units){if(Lt===q||Lt.food)continue;let $t=Math.hypot(Lt.door[0]-E,Lt.door[1]-H);$t<Mt&&(Mt=$t,mt=Lt)}return mt}function nt(E,H){let q=[],mt=0,Mt=(Kt,Xe)=>Math.atan2(Xe[0]-Kt[0],-(Xe[1]-Kt[1]))*180/Math.PI;for(let Kt=1;Kt<E.length;Kt++){let Xe=Math.hypot(E[Kt][0]-E[Kt-1][0],E[Kt][1]-E[Kt-1][1]),gn=X(E[Kt-1][0],E[Kt-1][1]),In=X(E[Kt][0],E[Kt][1]);if(gn!==In){let k=.5,W=null,dt=1e9;for(let ht=0;ht<=20;ht++){let Nt=ht/20,Bt=E[Kt-1][0]+(E[Kt][0]-E[Kt-1][0])*Nt,It=E[Kt-1][1]+(E[Kt][1]-E[Kt-1][1])*Nt;for(let Rt of t.entrances){let xt=Math.hypot(Rt.door[0]-Bt,Rt.door[1]-It);xt<dt&&(dt=xt,W=Rt,k=Nt)}}q.push({at:mt+Xe*k,text:In?`Go in through the ${W.name}`:`Go out through the ${W.name}`,dir:"straight"})}if(mt+=Xe,Kt===E.length-1)break;let ei=Mt(E[Kt],E[Kt+1])-Mt(E[Kt-1],E[Kt]);if(ei=(ei+540)%360-180,Math.abs(ei)<32)continue;let tn=ei>0?"right":"left",Rn=X(E[Kt][0],E[Kt][1])?O(E[Kt][0],E[Kt][1],H.unit):null,_=X(E[Kt][0],E[Kt][1])?null:t.parking.zones.find(k=>E[Kt][0]>=k.x0&&E[Kt][0]<=k.x1&&E[Kt][1]>=k.y0&&E[Kt][1]<=k.y1);q.push({at:mt,text:Rn?`Turn ${tn} at ${Rn.name}`:_?`Turn ${tn} in ${_.name}`:`Turn ${tn}`,dir:tn})}q.sort((Kt,Xe)=>Kt.at-Xe.at);let Lt=v(H),$t=E[E.length-2]??E[0],Dt=E[E.length-1],ge=(Dt[0]-$t[0])*(Lt.z-Dt[1])-(Dt[1]-$t[1])*(Lt.x-Dt[0]),St=(Dt[0]-$t[0])*(Lt.x-Dt[0])+(Dt[1]-$t[1])*(Lt.z-Dt[1]),re=Math.abs(St)>Math.abs(ge)&&St>0?"ahead":ge>0?"right":"left",ye=H.kind==="car"?"Your car":H.name;return q.push({at:mt,text:re==="ahead"?`${ye} is right in front of you`:`${ye} is on your ${re}`,dir:"arrive",side:re}),q}function lt(){N.children.forEach(E=>{E.geometry.dispose()}),N.clear(),C.forEach(E=>u.remove(E)),C=[],et=[],y=null,Tt.visible=!1,o&&(o.style.display="none")}function gt(E,{optimize:H=!0}={}){if(lt(),!E?.length)return null;let q=[z.x,z.z],mt=H&&E.length>2?L(E,q):E,Mt=q,Lt=0;for(let Dt of mt){let{r:ge,L:St}=P(Mt,Dt.stand);if(!ge)continue;ge.length<2&&ge.push([Dt.stand[0]+.01,Dt.stand[1]]);let re=new yr(ge.map(([In,ei])=>new F(In,.05,ei)),!1,"centripetal",.2),ye=re.getLength(),Kt={casing:D(K.route),blue:D(K.route,{walked:K.walked}),glass:D(K.route),chev:D(16777215,{chev:!0})};Kt.casing.uniforms.uSoft.value=.5,Kt.blue.uniforms.uSoft.value=.16;let Xe=Z(re,ye),gn=Object.entries(Kt).map(([In,ei],tn)=>{let Rn=new Ht(Xe,ei);return Rn.renderOrder=3+tn,Rn.position.y=.045+tn*.004,Rn.frustumCulled=!1,N.add(Rn),Rn});et.push({p:Dt,r:ge,curve:re,len:ye,mats:Kt,meshes:gn,man:nt(ge,Dt),from:Lt}),Lt+=ye,Mt=Dt.stand}if(!et.length)return null;C=et.map((Dt,ge)=>{let St=we(et.length>1?ge+1:0);return St.position.set(Dt.p.stand[0],0,Dt.p.stand[1]),St});let $t=et[0].curve.getPointAt(.04);return z.yaw=Math.atan2($t.x-z.x,-($t.z-z.z))/Nn,y={legs:et,total:Lt,stops:et.map(Dt=>Dt.p)},{total:Lt,stops:y.stops,legs:et.map(Dt=>({p:Dt.p,len:Dt.len}))}}let at={tx:165,tz:105,dist:260,yaw:0,pitch:35},ct={top:0,bottom:0},yt=1,Gt=1,Qt={k:0,target:0},Pt="map";function me(){let E=at.pitch*Nn,H=at.yaw*Nn;f.position.set(at.tx+at.dist*Math.sin(E)*Math.sin(H),at.dist*Math.cos(E),at.tz+at.dist*Math.sin(E)*Math.cos(H)),f.rotation.set(-(Math.PI/2-E),H,0,"YXZ"),f.updateMatrixWorld()}function fe(){let E=Qt.target>.5;at.dist=Sn(at.dist,6,520),at.pitch=Sn(at.pitch,.5,E?72:66),at.tx=Sn(at.tx,-10,t.site[0]+10),at.tz=Sn(at.tz,-10,t.site[1]+10),E&&at.dist*Math.cos(at.pitch*Nn)<7.5&&(at.dist=7.5/Math.cos(at.pitch*Nn))}let qt=()=>Gt>yt?50:40,G=E=>{let H=2*Math.atan(Math.tan(qt()*Nn/2)*yt/Gt);return E/2/Math.tan(H/2)};function Jt(){let E=qt()*Nn,H=2*Math.atan(Math.tan(E/2)*yt/Gt),q=Math.max(1,Gt-ct.top-ct.bottom)/Gt,mt=2*Math.atan(Math.tan(E/2)*q);return 1.04*Math.max(240/2/Math.tan(H/2),170*.85/2/Math.tan(mt/2))}let rt=new va,_t=new Ct,ce=new wi(new F(0,1,0),0),Yt=new F;function Me(E,H,q=0){let mt=h.getBoundingClientRect();_t.set((E-mt.left)/mt.width*2-1,-((H-mt.top)/mt.height)*2+1),rt.setFromCamera(_t,f),ce.constant=-q;let Mt=rt.ray.intersectPlane(ce,Yt);return Mt?{x:Mt.x,z:Mt.z}:null}function cn(E,H,q=22,mt=0){let Mt={...at},Lt=ct.top+q,$t=Gt-ct.bottom-q,Dt=q,ge=yt-Math.max(q,mt);Object.assign(at,H),f.fov=qt(),f.updateProjectionMatrix();let St=()=>{me();let ye=1e9,Kt=-1e9,Xe=1e9,gn=-1e9;for(let[In,ei]of E){Yt.set(In,0,ei).project(f);let tn=(Yt.x*.5+.5)*yt,Rn=(-Yt.y*.5+.5)*Gt;ye=Math.min(ye,tn),Kt=Math.max(Kt,tn),Xe=Math.min(Xe,Rn),gn=Math.max(gn,Rn)}return{x0:ye,x1:Kt,y0:Xe,y1:gn}};for(let ye=0;ye<4;ye++){let Kt=4,Xe=400;for(let dt=0;dt<28;dt++){at.dist=(Kt+Xe)/2;let ht=St();ht.x0>=Dt&&ht.x1<=ge&&ht.y0>=Lt&&ht.y1<=$t&&ht.x1-ht.x0<=ge-Dt?Xe=at.dist:Kt=at.dist}at.dist=Xe;let gn=St(),In=(gn.x0+gn.x1)/2,ei=(gn.y0+gn.y1)/2,tn=h.getBoundingClientRect(),Rn=tn.width/yt,_=tn.height/Gt,k=Me(tn.left+In*Rn,tn.top+ei*_),W=Me(tn.left+(Dt+ge)/2*Rn,tn.top+(Lt+$t)/2*_);if(!k||!W)break;at.tx+=k.x-W.x,at.tz+=k.z-W.z}let re={tx:at.tx,tz:at.tz,dist:at.dist,yaw:at.yaw,pitch:at.pitch};return Object.assign(at,Mt),me(),re}let on=null;function wt(E,H=700){let q={...at};E={...at,...E},E.yaw=q.yaw+Kl(q.yaw,E.yaw),on={from:q,to:E,t0:performance.now(),ms:H}}let Je=new Map,ee=null,ke={x:0,z:0},We=0,Te=null,Dn=()=>Pt==="map";h.addEventListener("contextmenu",E=>E.preventDefault());let Se={yaw:0,pitch:0,zoom:1,last:0,snapping:!1,wasActive:!1},Tn=new Map,Kn=null,Cs=()=>Pt==="run"||Pt==="arrive"||Pt==="leave";function Di(E){if(Math.abs(Se.yaw)<.05&&Math.abs(Se.pitch)<.05&&Math.abs(Se.zoom-1)<.005)return E;let H=E.look,q=new F().subVectors(E.pos,H),mt=Math.hypot(q.x,q.z),Mt=q.length()||1,Lt=Math.atan2(q.y,mt)+Se.pitch*Nn;Lt=Sn(Lt,6*Nn,78*Nn);let $t=Math.atan2(q.x,q.z)+Se.yaw*Nn,Dt=Sn(Mt*Se.zoom,1.2,60),ge=ye=>new F(H.x+ye*Math.cos(Lt)*Math.sin($t),H.y+ye*Math.sin(Lt),H.z+ye*Math.cos(Lt)*Math.cos($t)),St=ye=>{for(let Kt=.12;Kt<=1.0001;Kt+=.08){let Xe=H.x+(ye.x-H.x)*Kt,gn=H.y+(ye.y-H.y)*Kt,In=H.z+(ye.z-H.z)*Kt;if(gn<5.2&&!At(Xe,In))return!1}return!0},re=ge(Dt);for(;Dt>1.2&&!St(re);)Dt*=.88,re=ge(Dt);return{...E,pos:re}}function Ki(){return Math.abs(Se.yaw)>2||Math.abs(Se.pitch)>2||Math.abs(Se.zoom-1)>.05}function ir(E,H){if(!Cs())Se.yaw=Se.pitch=0,Se.zoom=1;else if(!Tn.size&&(Se.snapping||H-Se.last>4e3)){let mt=Math.exp(-E*3);Se.yaw*=mt,Se.pitch*=mt,Se.zoom=1+(Se.zoom-1)*mt,Ki()||(Se.snapping=!1)}let q=Ki();q!==Se.wasActive&&(Se.wasActive=q,l({type:"orbit",active:q}))}function An(E){if(h.setPointerCapture(E.pointerId),Tn.set(E.pointerId,{x:E.clientX,y:E.clientY}),Se.snapping=!1,Se.last=performance.now(),Tn.size===2){let[H,q]=[...Tn.values()];Kn={span:Math.hypot(H.x-q.x,H.y-q.y),cy:(H.y+q.y)/2,ang:Math.atan2(q.y-H.y,q.x-H.x)}}}function Bn(E){let H=Tn.get(E.pointerId);if(!H)return;let q=E.clientX-H.x,mt=E.clientY-H.y;if(H.x=E.clientX,H.y=E.clientY,Se.last=performance.now(),Tn.size===1)Se.yaw-=q*.35,Se.pitch+=mt*.25;else if(Tn.size===2&&Kn){let[Mt,Lt]=[...Tn.values()],$t=Math.hypot(Mt.x-Lt.x,Mt.y-Lt.y),Dt=(Mt.y+Lt.y)/2,ge=Math.atan2(Lt.y-Mt.y,Lt.x-Mt.x);$t>10&&(Se.zoom=Sn(Se.zoom*Kn.span/$t,.4,3.5));let St=ge-Kn.ang;St=Math.atan2(Math.sin(St),Math.cos(St)),Se.yaw-=St/Nn,Se.pitch-=(Dt-Kn.cy)*.25,Kn={span:$t,cy:Dt,ang:ge}}Se.pitch=Sn(Se.pitch,-60,70),Se.yaw=(Se.yaw+540)%360-180}function Fr(E){Tn.delete(E.pointerId),Tn.size<2&&(Kn=null),Se.last=performance.now()}h.addEventListener("pointerdown",E=>{if(Cs()){An(E);return}if(Dn()){if(h.setPointerCapture(E.pointerId),on=null,ke={x:0,z:0},Je.set(E.pointerId,{x:E.clientX,y:E.clientY,sx:E.clientX,sy:E.clientY}),Je.size===1)Te={t:performance.now(),x:E.clientX,y:E.clientY,moved:!1},ee=E.button===2||E.shiftKey||E.ctrlKey||E.altKey?{type:"rot",x:E.clientX,y:E.clientY}:{type:"pan",anchor:Me(E.clientX,E.clientY),lt:performance.now()};else if(Je.size===2){let[H,q]=[...Je.values()];Te&&(Te.moved=!0),ee={type:"two",mode:null,A0:Me(H.x,H.y),B0:Me(q.x,q.y),a0:{...H},b0:{...q},cy:(H.y+q.y)/2}}}}),h.addEventListener("pointermove",E=>{if(Tn.has(E.pointerId)){Bn(E);return}let H=Je.get(E.pointerId);if(!(!H||!ee)){if(H.x=E.clientX,H.y=E.clientY,Te&&Math.hypot(E.clientX-Te.x,E.clientY-Te.y)>6&&(Te.moved=!0),ee.type==="pan"&&Je.size===1){if(!ee.anchor){ee.anchor=Me(H.x,H.y);return}let q=Me(H.x,H.y);if(!q)return;let mt=ee.anchor.x-q.x,Mt=ee.anchor.z-q.z,Lt=performance.now(),$t=Math.max(8,Lt-ee.lt);at.tx+=mt,at.tz+=Mt,fe(),me(),ke={x:mt/$t,z:Mt/$t},ee.lt=Lt}else if(ee.type==="rot")at.yaw-=(H.x-ee.x)*.3,at.pitch+=(H.y-ee.y)*.25,ee.x=H.x,ee.y=H.y,fe(),me();else if(ee.type==="two"&&Je.size===2){let[q,mt]=[...Je.values()];if(!ee.mode){let Mt=q.y-ee.a0.y,Lt=mt.y-ee.b0.y,$t=q.x-ee.a0.x,Dt=mt.x-ee.b0.x;if(Math.max(Math.hypot(Mt,$t),Math.hypot(Lt,Dt))<10)return;let St=Math.hypot(ee.a0.x-ee.b0.x,ee.a0.y-ee.b0.y),re=Math.hypot(q.x-mt.x,q.y-mt.y);ee.mode=Math.sign(Mt)===Math.sign(Lt)&&Math.abs(Mt)>6&&Math.abs(Lt)>6&&Math.abs($t)+Math.abs(Dt)<Math.abs(Mt)+Math.abs(Lt)&&Math.abs(re-St)<30?"tilt":"pinch",ee.cy=(q.y+mt.y)/2}if(ee.mode==="tilt"){let Mt=(q.y+mt.y)/2;at.pitch-=(Mt-ee.cy)*.3,ee.cy=Mt,fe(),me();return}if(!ee.A0||!ee.B0)return;for(let Mt=0;Mt<2;Mt++){let Lt=Me(q.x,q.y),$t=Me(mt.x,mt.y);if(!Lt||!$t)return;let Dt=Math.atan2(ee.B0.z-ee.A0.z,ee.B0.x-ee.A0.x),St=Math.atan2($t.z-Lt.z,$t.x-Lt.x)-Dt;St=Math.atan2(Math.sin(St),Math.cos(St)),at.yaw+=St/Nn;let re=Math.hypot(ee.B0.x-ee.A0.x,ee.B0.z-ee.A0.z),ye=Math.hypot($t.x-Lt.x,$t.z-Lt.z);ye>.01&&(at.dist*=re/ye),fe(),me();let Kt=Me((q.x+mt.x)/2,(q.y+mt.y)/2);if(!Kt)return;at.tx+=(ee.A0.x+ee.B0.x)/2-Kt.x,at.tz+=(ee.A0.z+ee.B0.z)/2-Kt.z,fe(),me()}}}});let R=E=>{if(Tn.has(E.pointerId)){Fr(E);return}if(Je.has(E.pointerId)){if(Je.delete(E.pointerId),Je.size===1){let[H]=[...Je.values()];ee={type:"pan",anchor:Me(H.x,H.y),lt:performance.now()},ke={x:0,z:0};return}if(Je.size===0){if(ee?.type==="pan"&&performance.now()-ee.lt>60&&(ke={x:0,z:0}),ee=null,Te&&!Te.moved&&performance.now()-Te.t<350){let H=performance.now();if(H-We<300){let q=Me(E.clientX,E.clientY);q&&wt({tx:q.x,tz:q.z,dist:at.dist*.5},450),We=0,clearTimeout(j)}else{We=H;let q=E.clientX,mt=E.clientY;j=setTimeout(()=>it(q,mt),260)}}Te=null}}},j=0;h.addEventListener("pointerup",R),h.addEventListener("pointercancel",R),h.addEventListener("wheel",E=>{if(Cs()){E.preventDefault(),Se.zoom=Sn(Se.zoom*Math.exp(E.deltaY*.0015),.4,3.5),Se.last=performance.now();return}if(!Dn())return;E.preventDefault(),on=null,E.ctrlKey;let H=Me(E.clientX,E.clientY);at.dist*=Math.exp(E.deltaY*(E.ctrlKey?.01:.0015)),fe(),me();let q=Me(E.clientX,E.clientY);H&&q&&(at.tx+=H.x-q.x,at.tz+=H.z-q.z,fe(),me())},{passive:!1});function it(E,H){let q=h.getBoundingClientRect();_t.set((E-q.left)/q.width*2-1,-((H-q.top)/q.height)*2+1),rt.setFromCamera(_t,f);let mt=null,Mt=rt.intersectObjects(p.unitMeshes,!1)[0];if(Mt&&(mt=Mt.object.userData.unit?{kind:"unit",u:Mt.object.userData.unit}:{kind:"fac",f:Mt.object.userData.fac}),!mt){let Lt=Me(E,H,0);if(Lt){let $t=t.parking.spots.find(Dt=>Lt.x>=Dt.x&&Lt.x<=Dt.x+Dt.w&&Lt.z>=Dt.y&&Lt.z<=Dt.y+Dt.d);mt=$t?{kind:"spot",spot:$t,x:Lt.x,z:Lt.z}:{kind:"floor",x:Lt.x,z:Lt.z,inside:X(Lt.x,Lt.z)}}}mt&&l({type:"pick",hit:mt})}let J={pos:new F,look:new F,up:new F(0,1,0),fov:40},Y=null,Wt=0,Ft=0,se=0,kt=2,ve=!1,Ee=0,xe=1.35;function Ue(){return{pos:f.position.clone(),look:new F(0,0,-1).applyQuaternion(f.quaternion).multiplyScalar(at.dist||10).add(f.position),up:new F(0,1,0).applyQuaternion(f.quaternion),fov:f.fov}}function sn(){let E={...at},H=f.position.clone(),q=f.quaternion.clone();me();let mt=Ue();return mt.look.set(at.tx,0,at.tz),mt.fov=qt(),f.position.copy(H),f.quaternion.copy(q),Object.assign(at,E),mt}function rn(E,H){let q=E.len,mt=Sn(H/q,0,1),Mt=E.curve.getPointAt(mt),Lt=E.curve.getPointAt(Math.min(1,mt+.6/q)),$t=new F(Lt.x-Mt.x,0,Lt.z-Mt.z);if($t.lengthSq()<1e-6){let St=E.curve.getPointAt(Math.max(0,mt-.6/q));$t.set(Mt.x-St.x,0,Mt.z-St.z)}$t.lengthSq()<1e-6&&$t.set(0,0,-1),$t.normalize();let Dt=3.6;for(;Dt>.9;Dt-=.2){let St=!0;for(let re=.4;re<=Dt;re+=.2)if(!At(Mt.x-$t.x*re,Mt.z-$t.z*re)){St=!1;break}if(St)break}let ge=Gt>yt;return{pos:new F(Mt.x-$t.x*Dt,2.9+(3.6-Dt)*.35,Mt.z-$t.z*Dt),look:new F(Mt.x+$t.x*4.5,.35,Mt.z+$t.z*4.5),up:new F(0,1,0),fov:ge?62:50}}function zn(E){let H=v(E.p),q=E.r[E.r.length-1],mt=H.x-q[0],Mt=H.z-q[1],Lt=Math.hypot(mt,Mt);if(Lt<.3){let $t=E.r[E.r.length-2]??q;mt=q[0]-$t[0],Mt=q[1]-$t[1],Lt=Math.hypot(mt,Mt)||1}return{ht:H,st:q,ux:mt/Lt,uz:Mt/Lt}}function Qe(E){let{ht:H,st:q,ux:mt,uz:Mt}=zn(E),Lt=Gt>yt,$t=E.p.kind==="car",Dt=$t?8:7.5;for(;Dt>2&&!At(q[0]-mt*Dt,q[1]-Mt*Dt);)Dt-=.5;let ge=-Mt*1.6,St=mt*1.6;return{pos:new F(q[0]-mt*Dt+ge,$t?4.6:3.8,q[1]-Mt*Dt+St),look:new F(H.x,$t?.8:2.6,H.z),up:new F(0,1,0),fov:Lt?66:54}}function _e(E,H,q,mt=4){let Mt=new F().lerpVectors(E.pos,H.pos,q);return Mt.y+=Math.sin(Math.PI*q)*mt*(1-q),{pos:Mt,look:new F().lerpVectors(E.look,H.look,q),up:new F().lerpVectors(E.up,H.up,Math.min(1,q*1.4)).normalize(),fov:E.fov+(H.fov-E.fov)*q}}function Qn(E){f.near=.1,f.far=900,f.position.copy(E.pos),f.up.copy(E.up),f.fov=E.fov,f.updateProjectionMatrix(),f.lookAt(E.look),J.look.copy(E.look)}function Ne(E){Pt=E,Wt=performance.now(),l({type:"mode",mode:E})}function ti(E,H,q=1){let mt=E.len,Mt=Sn(H/mt,0,1),Lt=E.curve.getPointAt(Mt),$t=E.curve.getPointAt(Math.min(1,Mt+.5/mt)),Dt=E.curve.getPointAt(Math.max(0,Mt-.5/mt));z.x=Lt.x,z.z=Lt.z;let ge=$t.x-Dt.x,St=$t.z-Dt.z;if(Math.hypot(ge,St)>.001){let re=Math.atan2(ge,-St)/Nn;z.yaw+=Kl(z.yaw,re)*q}}function ui(E,H){let q=E.len-H,mt=y.total-E.from-H,Mt=E.man[Ee];for(;Mt&&Mt.dir!=="arrive"&&Mt.at-H<-.5;)Ee++,Mt=E.man[Ee];if(!Mt)return;let Lt=Mt.at-H,$t,Dt;Mt.dir==="arrive"?($t=q>3?`Straight on \xB7 ${Math.round(q)} m`:Mt.text,Dt=q<3?"arrive":"straight"):($t=Lt>2.5?`In ${Math.round(Lt)} m, ${Mt.text.charAt(0).toLowerCase()+Mt.text.slice(1)}`:Mt.text,Dt=Lt<6?Mt.dir:"straight"),l({type:"guide",text:$t,dir:Dt,left:Math.max(0,q),total:Math.max(0,mt),leg:Ft,legs:et.length,p:E.p})}function fn(){return y?(Y=Ue(),Ft=0,se=0,Ee=0,ie&&(ie.target=0),ve=!1,Qt.target=1,ti(et[0],0),Ne("toRun"),ui(et[0],0),!0):!1}function Qi(){Pt!=="arrive"||Ft>=et.length-1||(Tt.visible=!1,o&&(o.style.display="none"),Y=Ue(),Ft++,se=0,Ee=0,ie&&(ie.target=0),Ne("leave"),ui(et[Ft],0))}function Ie(E=!1){Y=Ue(),Tt.visible=!1,o&&(o.style.display="none"),Qt.target=E?1:0;let H=G(80);Object.assign(at,{tx:z.x,tz:z.z-4,dist:H,pitch:Math.max(at.pitch,35)}),fe(),Ne("toMap")}function an(){if(!y)return;let E=et[0].r[0];z.x=E[0],z.z=E[1],Y=Ue(),Ft=0,se=0,Ee=0,ie&&(ie.target=0),Tt.visible=!1,o&&(o.style.display="none"),Ne("leave"),ui(et[0],0)}function ts(E){let H=v(E.p),q=E.p.stand,mt=Math.atan2(H.x-q[0],H.z-q[1])-Math.PI/2}let pn=performance.now(),mn=null,ii=null;function Li(){mn?.dispose?.(),mn=null,ii=null,a&&(mn=new Sa(c),mn.addPass(new wa(u,f)),ii=new Tr(u,f,yt,Gt),ii.updateGtaoMaterial({radius:.35,distanceExponent:1.5,thickness:1,scale:1.2,samples:12}),mn.addPass(ii),mn.addPass(new Ta),mn.setSize(yt,Gt))}let wo=-1,fs=2;function Vi(E){Qt.k=E;let H=.22+.78*E;A.scale.y=H,w.scale.y=H,w.visible=E>.55,M.visible=E<.997,Math.abs(E-wo)>1e-4&&(fs=2,wo=E)}function To(){let E=Qt.k<.4,H=Gt/(2*f.position.distanceTo(Yt.set(at.tx,0,at.tz))*Math.tan(f.fov*Nn/2)),q=2*Math.tan(f.fov*Nn/2)/Gt,mt=H>5.5,Mt=1-Qt.k/.4,Lt=[];for(let $t of $){let Dt=$t.userData,ge=E;if(Dt.kind==="half"&&(ge&&=mt),Dt.kind==="num"&&(ge&&=!mt&&H>3),ge)if(Yt.copy($t.position).project(f),Yt.z>1)ge=!1;else{let St=(Yt.x*.5+.5)*yt,re=(-Yt.y*.5+.5)*Gt,ye=[St-Dt.wPx/2-3,re-Dt.hPx/2-2,St+Dt.wPx/2+3,re+Dt.hPx/2+2];Lt.some(Kt=>ye[0]<Kt[2]&&ye[2]>Kt[0]&&ye[1]<Kt[3]&&ye[3]>Kt[1])?ge=!1:Lt.push(ye)}$t.visible=ge,ge&&($t.scale.set(Dt.wPx*q,Dt.hPx*q,1),$t.material.opacity=Mt)}}let Ao=!0;function sr(E){if(requestAnimationFrame(sr),!Ao){pn=E;return}let H=Math.min(.1,(E-pn)/1e3);pn=E;let q=(E-Wt)/1e3;if(ir(H,E),Pt==="map"&&(Math.abs(Qt.k-Qt.target)>.001?Vi(Qt.k+(Qt.target-Qt.k)*(1-Math.exp(-H*3.2))):Qt.k!==Qt.target&&Vi(Qt.target)),Pt==="map"){if(on){let St=Sn((E-on.t0)/on.ms,0,1),re=F1(St);for(let ye of["tx","tz","dist","yaw","pitch"])at[ye]=on.from[ye]+(on.to[ye]-on.from[ye])*re;fe(),St>=1&&(on=null)}else if(!ee&&Math.abs(ke.x)+Math.abs(ke.z)>1e-5){at.tx+=ke.x*H*1e3,at.tz+=ke.z*H*1e3;let St=Math.exp(-H*5);ke.x*=St,ke.z*=St,Math.abs(ke.x)+Math.abs(ke.z)<2e-4&&(ke={x:0,z:0}),fe()}f.fov=qt(),f.near=Sn(at.dist*.04,.05,8),f.far=at.dist*3+700,f.updateProjectionMatrix(),me()}else if(Pt==="toRun"){let St=Sn(q/2.8,0,1),re=Rr(St);Qn(_e(Y,rn(et[0],0),re)),Vi(Math.max(Qt.k,Rr(Sn(St*1.25,0,1)))),St>=1&&Ne("run")}else if(Pt==="run"||Pt==="leave"){let St=et[Ft];if(Pt==="leave"){let re=Sn(q/1.4,0,1);Qt.k<1&&Vi(Math.min(1,Qt.k+H*2)),Qn(_e(Y,rn(St,0),Rr(re),.6)),ti(St,0,.2),re>=1&&Ne("run")}else{if(ie){let Kt=Math.min(St.len,ie.target);se+=(Kt-se)*(1-Math.exp(-H*3)),Kt>=St.len-.01&&St.len-se<.08&&(se=St.len)}else ve||(se=Math.min(St.len,se+xe*kt*H));if(ti(St,se,ie&&ie.yaw!=null?0:.25),ie&&ie.yaw!=null&&(z.yaw+=Kl(z.yaw,ie.yaw)*Math.min(1,H*8)),Zt){Zt.k=Math.min(1,Zt.k+H*1.1);let Kt=Rr(Zt.k);z.x+=Zt.x*Kt,z.z+=Zt.z*Kt}let re=Di(rn(St,se)),ye=1-Math.exp(-H*(Tn.size?10:4));f.position.lerp(re.pos,ye),J.look.lerp(re.look,ye),f.up.set(0,1,0),f.fov+=(re.fov-f.fov)*ye,f.updateProjectionMatrix(),f.lookAt(J.look),ui(St,se),se>=St.len-.001&&(Y=Ue(),ts(St),Ne("arrive"),l({type:"arrive",p:St.p,leg:Ft,legs:et.length,last:Ft===et.length-1}))}St.meshes.forEach(re=>re.material.uniforms.uCut.value=se-.3),et.forEach((re,ye)=>{ye<Ft&&re.meshes.forEach(Kt=>Kt.material.uniforms.uCut.value=1e6)})}else if(Pt==="arrive"){let St=et[Ft],re=Sn(q/1.6,0,1);Qn(_e(Y,Di(Qe(St)),Rr(re),.5));let{ht:ye,st:Kt}=zn(St);z.x=Kt[0],z.z=Kt[1],z.yaw+=Kl(z.yaw,Math.atan2(ye.x-z.x,-(ye.z-z.z))/Nn)*.12,o&&re>.55&&(Yt.set(ye.x,ye.y+(St.p.kind==="car"?1.6:2.4),ye.z).project(f),o.style.display="block",o.style.transform=`translate(${(Yt.x*.5+.5)*yt}px, ${(-Yt.y*.5+.5)*Gt}px) translate(-50%, -100%)`)}else if(Pt==="toMap"){let St=Sn(q/2.2,0,1),re=Rr(St);Qn(_e(Y,sn(),re,3)),Qt.target===0&&Vi(Math.min(Qt.k,1-Rr(Sn(St*1.2,0,1)))),St>=1&&(Ne("map"),rr())}bt.position.set(z.x,0,z.z),oe.rotation.y=Math.PI-z.yaw*Nn;let mt=Pt==="map"||Pt==="toMap"?Sn(f.position.distanceTo(bt.position)*.035,1,7):1;Ae.scale.setScalar(Ae.scale.x+(mt-Ae.scale.x)*Math.min(1,H*6));let Mt=E/1400%1;ue.scale.setScalar(.9+Mt*1.1),ue.material.opacity=.5*(1-Mt),z.x,z.z,C.forEach((St,re)=>{let ye=et[re],Kt=!1,Xe=Pt==="map"||Pt==="toMap"?Sn(f.position.distanceTo(St.position)*.05,1,9):1;St.userData.inner.position.set(0,.3+Math.sin(E/300+re)*.08*Xe,0),St.userData.inner.scale.setScalar(Xe),St.userData.inner.rotation.y+=H,St.userData.ring.scale.setScalar(Math.min(Xe,1.6)),St.visible=!(Pt==="arrive"&&re===Ft)&&!((Pt==="run"||Pt==="leave"||Pt==="arrive")&&re<Ft)});let Lt=Qt.k,$t=Pt==="map"||Pt==="toMap"?Sn(f.position.distanceTo(Yt.set(at.tx,0,at.tz))*.016,.62,1.5):.62,Dt=E/1e3;et.forEach(St=>{let re=St.mats;re.casing.uniforms.uOpacity.value=.26*(1-Lt),re.casing.uniforms.uWidth.value=$t*2.8,re.blue.uniforms.uOpacity.value=.9*(1-Lt),re.blue.uniforms.uWidth.value=$t,re.glass.uniforms.uOpacity.value=.5*Lt,re.glass.uniforms.uWidth.value=Math.max(.6,$t*.9),re.chev.uniforms.uOpacity.value=.95*Lt,re.chev.uniforms.uWidth.value=.46,re.chev.uniforms.uTime.value=Dt*.9,St.meshes.forEach(ye=>ye.visible=ye.material.uniforms.uOpacity.value>.01)});let ge=f.position.y<4.4;if(V.visible){let St=V.userData.tag,re=2*Math.tan(f.fov*Nn/2)/Gt;St.scale.set(86*re,32*re,1)}To(),fs>0&&(c.shadowMap.needsUpdate=!0,fs--),mn&&Qt.k>.5?mn.render():c.render(u,f),l({type:"frame",yaw:at.yaw,pitch:at.pitch})}function rr(){et.forEach(E=>E.meshes.forEach(H=>H.material.uniforms.uCut.value=-1))}function bi(){yt=Math.max(1,i.clientWidth),Gt=Math.max(1,i.clientHeight),c.setSize(yt,Gt),f.aspect=yt/Gt,(ct.top||ct.bottom)&&f.setViewOffset(yt,Gt,0,(ct.bottom-ct.top)/2,yt,Gt),f.updateProjectionMatrix(),mn?.setSize(yt,Gt),ii?.setSize?.(yt,Gt)}return new ResizeObserver(bi).observe(i),bi(),Li(),Vi(0),f.fov=qt(),at.dist=Jt(),fe(),me(),requestAnimationFrame(sr),{M:t,built:p,camera:f,renderer:c,user:z,get mode(){return Pt},get style(){return Qt.target},get rig(){return at},setInsets(E,H){ct={top:E,bottom:H};let q=(H-E)/2;f.setViewOffset(yt,Gt,0,q,yt,Gt),f.updateProjectionMatrix()},setStyle(E){Qt.target=E?1:0,E&&wt({pitch:Math.max(at.pitch,50)},900)},set2D(E){wt({pitch:E?.5:45},650)},northUp(){wt({yaw:0},500)},zoom(E){wt({dist:at.dist*E},350)},overview(E){let H=cn(t.footprint,{tx:165,tz:105,dist:200,yaw:0,pitch:38},14);E?(Object.assign(at,H),fe(),me()):wt(H,900)},recenter(){wt({tx:z.x,tz:z.z-6,dist:G(55),pitch:45},800)},focusPoint(E,H,q=24){wt({tx:E,tz:H,dist:G(q),pitch:Math.max(35,at.pitch)},800)},fitRoute(){if(!y)return;let E=[[z.x,z.z]];y.legs.forEach(H=>H.r.forEach(q=>E.push(q))),wt(cn(E,{tx:at.tx,tz:at.tz,dist:60,yaw:0,pitch:32},34,72),900)},setActive(E){Ao=E,E&&(pn=performance.now(),bi())},exitNow(){Pt="map",Qt.target=0,Vi(0),Tt.visible=!1,o&&(o.style.display="none"),rr()},recenterRun(){Se.snapping=!0},setTheme(E){Object.assign(K,E),[ot,Ut,ue.material,pt,st].forEach(H=>H.color.set(K.me)),le.color.set(K.dest),le.emissive.set(K.dest),C.forEach(H=>H.userData.ring.material.color.set(K.dest)),et.forEach(H=>{["casing","blue","glass"].forEach(q=>H.mats[q].uniforms.uColor.value.set(K.route)),H.mats.blue.uniforms.uWalked.value.set(K.walked)})},setNight(E){d=1,u.background.set(E?1185826:Ip),c.toneMappingExposure=.9*d,fs=2},setConfidence(E){zt.visible=!!E,E&&zt.scale.set(E,1,E)},driftOff(E=4){if(Pt!=="run"||!y)return!1;let H=et[Ft],q=H.curve.getTangentAt(Sn(se/H.len,0,1));return Zt={x:-q.z*E,z:q.x*E,k:0},ve=!0,!0},rerouteHere(){if(!y)return null;let E=y.stops.slice(Ft);Zt=null,ve=!1,Tt.visible=!1,Pt="map";let H=gt(E,{optimize:!1});return H&&fn(),H},setManual(E){ie=E?{target:0,yaw:null}:null},stepBy(E){!ie||Pt!=="run"||!y||(ie.target=Math.min(et[Ft].len,Math.max(ie.target,se)+E))},nextTurn(){if(!ie||Pt!=="run"||!y)return;let E=et[Ft],H=E.man.find(q=>q.dir!=="arrive"&&q.at>Math.max(se,ie.target)+1);ie.target=H?Math.min(E.len,H.at+1.5):E.len},setWalkYaw(E){ie&&(ie.yaw=E)},get routeYaw(){if(!y||!et[Ft])return z.yaw;let E=et[Ft],H=E.curve.getTangentAt(Sn(se/E.len,0,1));return Math.atan2(H.x,-H.z)/Nn},get legIndex(){return Ft},get paused(){return ve},setRoute:gt,clearRoute:lt,startRun:fn,nextLeg:Qi,toMap:Ie,replay:an,pause(E){return ve=E??!ve,ve},setSpeed(E){kt=E},setUser(E,H,q){z.x=E,z.z=H,q!==void 0&&(z.yaw=q)},resetUser(){z.x=jt[0],z.z=jt[1],z.yaw=0},siteView(){wt(cn([[0,0],[t.site[0],0],[t.site[0],t.site[1]],[0,t.site[1]]],{tx:180,tz:150,dist:300,yaw:0,pitch:30},10),900)},setMyCar(E){if(S=E,V.visible=!!E,E){V.position.set(E.x+E.w/2,0,E.y+E.d/2),V.rotation.y=E.rot===90?Math.PI/2:0;let H=p.cars.indexOf(E);if(p.carsIM.count=p.cars.length,H>=0){let q=new De().makeScale(0,0,0);p.carsIM.setMatrixAt(H,q),p.carsIM.instanceMatrix.needsUpdate=!0}fs=2}},inside:(E,H)=>X(E,H),grid:Vt,setQuality(E){a=E!=="lite",c.setPixelRatio(Math.min(devicePixelRatio,a?2:1.5)),bi(),Li()},get quality(){return a?"high":"lite"},project(E,H,q){return Yt.set(E,H,q).project(f),{x:(Yt.x*.5+.5)*yt,y:(-Yt.y*.5+.5)*Gt,vis:Yt.z<1}}}}var k1={back:'<path d="M15 5l-7 7 7 7"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',scan:'<path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2"/><path d="M8 8v8M11 8v8M14 8v8M17 8v8" stroke-width="1.6"/>',compass:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l2.2 5.5h-4.4z" fill="#FF6B4A" stroke="none"/><path d="M12 17.5l-2.2-5.5h4.4z" fill="currentColor" stroke="none" opacity=".35"/>',cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',map:'<path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',plus:'<path d="M12 5v14M5 12h14"/>',expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',shrink:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',minus:'<path d="M5 12h14"/>',locate:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7.5"/>',play:'<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 1113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',home:'<path d="M4 10.5L12 4l8 6.5V19a1 1 0 01-1 1h-4.5v-6h-5v6H5a1 1 0 01-1-1z"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" stroke-width="1.8"/>',cart:'<path d="M3 4h2.2l2.3 11h10.2l2.1-8H6.4"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',user:'<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/>',tag:'<path d="M3.5 12.5V4.5a1 1 0 011-1h8l8 8-9 9z"/><circle cx="8" cy="8" r="1.6"/>',help:'<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.5a2.4 2.4 0 114 1.8c-.9.6-1.7 1.1-1.7 2.2M12 16.6v.4"/>',run:'<path d="M5 12h11M12 6l6 6-6 6"/>',store:'<path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 005.3 0 2.7 2.7 0 005.4 0 2.7 2.7 0 005.3 0"/><path d="M10 20v-5h4v5"/>',chev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.4 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6v.4"/>',out:'<path d="M14 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4M10 8l-4 4 4 4M6 12h10"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10.5 21l2-6.5 2.5 2.5V21M8 11.5l2.5-4 3 .5 2 3.5 2.5 1M12.5 14.5l-1-4"/>',shelf:'<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M4 9h16M4 14.5h16M8 5.5v2M11 5.5v2M8 11v2M14 11v2M9 16.5v2M15 16.5v2"/>',speaker:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.3 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.3-3.5-8.5s1-6 3.5-8.5z"/>',text:'<path d="M4 7V5h11v2M9.5 5v14M7.5 19h4M14 12v-1h6v1M17 11v8M15.8 19h2.4"/>',access:'<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8l7 1.5L19 8M12 9.5v4.5l-3 6.5M12 14l3 6.5"/>',sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',door:'<path d="M5 21V4.5A1.5 1.5 0 016.5 3h11A1.5 1.5 0 0119 4.5V21M3 21h18"/><circle cx="15" cy="12.5" r="1"/>',coffee:'<path d="M5 9h11v5a5 5 0 01-5 5H10a5 5 0 01-5-5zM16 10.5h1.5a2.5 2.5 0 010 5H16M8 3.5v2.5M11.5 3.5v2.5"/>',pill:'<rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.8 8.9l4.4 6.2"/>',desk:'<path d="M3 10h18M5 10v10M19 10v10M8 10V6h8v4"/>',trolley:'<path d="M3 4h2.2l2.3 11h10.2l2.1-8H6.4"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',receipt:'<path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',google:"",apple:"",replay:'<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>',next:'<path d="M5 12h12M13 7l5 5-5 5"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',star:'<path d="M12 3.8l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16.4l-5.1 2.8 1.1-5.6-4.2-3.9 5.7-.7z"/>'};function Q(i,t=22,e="currentColor",n=2){return i==="google"?`<svg width="${t}" height="${t}" viewBox="0 0 24 24"><path d="M21.6 12.2c0-.7-.1-1.3-.2-1.9H12v3.7h5.4a4.6 4.6 0 01-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" fill="#4285F4"/><path d="M12 22c2.7 0 5-.9 6.6-2.5l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0012 22z" fill="#34A853"/><path d="M6.4 13.9a6 6 0 010-3.8V7.5H3.1a10 10 0 000 9z" fill="#FBBC05"/><path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 003.1 7.5l3.3 2.6C7.2 7.8 9.4 6 12 6z" fill="#EA4335"/></svg>`:i==="apple"?`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="#111"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7a4.5 4.5 0 00-3.5-1.9c-1.5-.2-2.9.9-3.7.9s-1.9-.9-3.2-.8A4.7 4.7 0 004.1 9.5c-1.7 2.9-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8 2.1-1.2 2.9-2.4a10 10 0 001.3-2.7 4.2 4.2 0 01-2.4-3.9zM14 5.5A4.2 4.2 0 0015 2.5a4.4 4.4 0 00-2.9 1.5 4 4 0 00-1 2.9A3.6 3.6 0 0014 5.5z"/></svg>`:`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" style="stroke:${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${k1[i]||""}</svg>`}var U1=0;function Mo(i=40){let t="lg"+ ++U1;return`<svg width="${i}" height="${i}" viewBox="0 0 48 48"><defs><linearGradient id="${t}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#35D6B5"/><stop offset="1" stop-color="#2F7BFF"/></linearGradient></defs><path d="M24 6l13 32-13-7-13 7z" fill="url(#${t})"/><path d="M24 6l13 32-13-7z" fill="#1D62DB" opacity=".25"/></svg>`}var N1=[[/banana/i,"#F4D03F"],[/apple/i,"#D7263D"],[/orange|mandarin/i,"#F28C28"],[/tomato/i,"#E03A2F"],[/cucumber|lettuce|spinach|broccoli|herb|parsley|mint/i,"#4E9A3A"],[/potato|onion/i,"#C49A5A"],[/lemon/i,"#F2E35A"],[/grape/i,"#6A1B4D"],[/avocado/i,"#3E6B2A"],[/carrot/i,"#F08A24"],[/date/i,"#6D3B1F"],[/strawberr/i,"#E0314B"],[/mango/i,"#F6B93B"],[/pepper|capsicum/i,"#D93A2B"],[/watermelon/i,"#3E8E41"]];function Aa(i,t){let e=parseInt(i.slice(1),16),n=e>>16,s=e>>8&255,r=e&255;return t<0?(n*=1+t,s*=1+t,r*=1+t):(n+=(255-n)*t,s+=(255-s)*t,r+=(255-r)*t),`rgb(${n|0},${s|0},${r|0})`}var sd=new Map;function Fp(i){if(i.shape==="fruit"){let t=N1.find(([e])=>e.test(i.name));return t?t[1]:"#7CB342"}return i.color||"#2F7BFF"}function rd(i){return Aa(Fp(i),.84)}function ad(i){if(sd.has(i.id))return sd.get(i.id);let t=200,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=Fp(i),r=Aa(s,-.25),a=Aa(s,.35),o=i.name.split(" ")[0].slice(0,9);n.save(),n.fillStyle="rgba(0,0,0,0.12)",n.beginPath(),n.ellipse(100,182,58,9,0,0,7),n.fill(),n.restore();let l=(u,d,f,g,x=8)=>{n.fillStyle="#fff",n.beginPath(),n.roundRect(u,d,f,g,x),n.fill(),n.fillStyle=r,n.font=`800 ${Math.min(22,f/4.4)}px "DM Sans", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(o,u+f/2,d+g/2+1)},c=(u,d,f,g)=>{let x=n.createLinearGradient(u,0,u+f,0);x.addColorStop(0,"rgba(255,255,255,0.0)"),x.addColorStop(.18,"rgba(255,255,255,0.28)"),x.addColorStop(.32,"rgba(255,255,255,0.0)"),x.addColorStop(1,"rgba(0,0,0,0.10)"),n.fillStyle=x,n.fillRect(u,d,f,g)};switch(i.shape){case"box":{n.fillStyle=r,n.beginPath(),n.moveTo(52,34),n.lineTo(140,34),n.lineTo(156,22),n.lineTo(156,160),n.lineTo(140,174),n.lineTo(140,34),n.fill(),n.fillStyle=s,n.beginPath(),n.roundRect(48,32,94,142,6),n.fill(),c(48,32,94,142),n.fillStyle=a,n.fillRect(48,140,94,10),l(58,70,74,40),n.fillStyle="#fff",n.globalAlpha=.85,n.beginPath(),n.arc(95,135,0,0,7),n.fill(),n.globalAlpha=1;break}case"bag":{n.fillStyle=s,n.beginPath(),n.moveTo(52,40),n.quadraticCurveTo(100,26,148,40),n.lineTo(156,164),n.quadraticCurveTo(100,182,44,164),n.closePath(),n.fill(),n.fillStyle=r,n.fillRect(52,36,96,10),c(44,36,112,140),l(64,84,72,38);break}case"bottle":{n.fillStyle=r,n.fillRect(88,14,24,18),n.fillStyle=s,n.beginPath(),n.moveTo(90,32),n.lineTo(110,32),n.quadraticCurveTo(112,52,132,62),n.lineTo(132,170),n.quadraticCurveTo(100,178,68,170),n.lineTo(68,62),n.quadraticCurveTo(88,52,90,32),n.fill(),c(68,32,64,142),l(72,96,56,40,6);break}case"jar":{n.fillStyle=r,n.beginPath(),n.roundRect(64,30,72,22,5),n.fill(),n.fillStyle=s,n.beginPath(),n.roundRect(58,50,84,124,18),n.fill(),c(58,50,84,124),l(64,92,72,40);break}case"can":{n.fillStyle=s,n.fillRect(62,46,76,120),n.fillStyle=r,n.beginPath(),n.ellipse(100,166,38,9,0,0,Math.PI),n.fill(),n.fillStyle="#C9CED6",n.beginPath(),n.ellipse(100,46,38,9,0,0,7),n.fill(),n.fillStyle="#AEB5BF",n.beginPath(),n.ellipse(100,46,30,6,0,0,7),n.fill(),c(62,46,76,120),l(66,88,68,36,6);break}case"carton":{n.fillStyle=r,n.beginPath(),n.moveTo(66,52),n.lineTo(100,22),n.lineTo(134,52),n.fill(),n.fillStyle="#fff",n.fillRect(96,16,8,10),n.fillStyle=s,n.fillRect(66,52,68,122),n.fillStyle="#fff",n.fillRect(66,52,68,50),n.fillStyle=s,n.beginPath(),n.arc(100,80,15,0,7),n.fill(),c(66,52,68,122),n.fillStyle="#fff",n.font='800 17px "DM Sans", sans-serif',n.textAlign="center",n.fillText(o,100,140);break}case"fruit":{[[72,120],[128,120],[100,84]].forEach(([d,f],g)=>{let x=n.createRadialGradient(d-10,f-12,4,d,f,34);x.addColorStop(0,Aa(s,.4)),x.addColorStop(1,Aa(s,-.15)),n.fillStyle=x,n.beginPath(),/banana/i.test(i.name)?n.ellipse(d,f,44,30*.55,-.5+g*.3,0,7):n.arc(d,f,30,0,7),n.fill(),n.fillStyle="#3E7B2A",n.beginPath(),n.ellipse(d+6,f-30+2,9,4,-.6,0,7),n.fill()});break}case"bread":{n.fillStyle="#D29A5A",n.beginPath(),n.roundRect(42,70,116,86,40),n.fill(),n.fillStyle="#E8B878",n.beginPath(),n.roundRect(48,64,104,66,34),n.fill(),n.strokeStyle="#B77B3B",n.lineWidth=5,n.lineCap="round";for(let u of[72,98,124])n.beginPath(),n.moveTo(u,80),n.lineTo(u+12,104),n.stroke();break}case"counter":default:{n.fillStyle="#EEF1F5",n.beginPath(),n.roundRect(38,104,124,58,14),n.fill(),n.fillStyle=s,n.beginPath(),n.ellipse(100,112,48,26,0,0,7),n.fill(),n.fillStyle=Aa(s,.3),n.beginPath(),n.ellipse(88,104,20,8,-.3,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.roundRect(64,140,72,16,5),n.fill();break}}let h=e.toDataURL("image/png");return sd.set(i.id,h),h}var As=i=>"AED "+i.toFixed(2),Ot=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);var T=i=>document.getElementById(i),bd=T("stage"),gc=matchMedia("(pointer: coarse)").matches||/Android|iPhone|iPad/.test(navigator.userAgent);function Bp(){let i=!gc&&innerWidth>700&&innerHeight>560;document.body.classList.toggle("framed",i),bd.style.transform=i?`scale(${Math.min(1,(innerHeight-40)/864,(innerWidth-40)/410)})`:""}addEventListener("resize",Bp);Bp();var vn={get(i,t){try{let e=localStorage.getItem("wayzy_"+i);return e?JSON.parse(e):t}catch{return t}},set(i,t){try{localStorage.setItem("wayzy_"+i,JSON.stringify(t))}catch{}}},ut={user:vn.get("user",null),list:vn.get("list",null),trolley:vn.get("trolley",[]),recent:vn.get("recent",["Shoes","Toilets","Milk","Coffee"]),runs:vn.get("runs",0),car:vn.get("car",null),carTime:vn.get("carTime",""),venue:vn.get("venue","mall"),startAt:vn.get("startAt","main"),fav:vn.get("fav",[]),venuePicked:vn.get("venuePicked",!1),adm:vn.get("adm",null),set:vn.get("settings",{hq:!gc,speed:2,big:!1,stepFree:!1,notify:!0})},nn=()=>{vn.set("user",ut.user),vn.set("list",ut.list),vn.set("trolley",ut.trolley),vn.set("recent",ut.recent),vn.set("settings",ut.set),vn.set("runs",ut.runs),vn.set("car",ut.car),vn.set("carTime",ut.carTime),vn.set("venue",ut.venue),vn.set("startAt",ut.startAt),vn.set("fav",ut.fav),vn.set("venuePicked",ut.venuePicked),vn.set("adm",ut.adm)},Be,vi={},Ed,ae=null,Re=null,Ca={harbour:{name:"Harbour",css:{"--blue":"#2F7BFF","--blue-d":"#1D62DB","--blue-l":"#EAF2FF","--mint":"#35D6B5","--mint-d":"#16A487","--mint-l":"#E4F8F3","--coral":"#FF6B4A","--coral-d":"#E0502F","--coral-l":"#FFEDE8","--ink":"#1B2533","--bg":"#F3F5F8","--accent":"#35D6B5","--on-accent":"#0B2A24","--hero":"#1D62DB","--hero2":"#16A487"},map:{route:3111935,walked:10338037,me:3111935,dest:16739146}},forest:{name:"Forest",css:{"--blue":"#1A5A45","--blue-d":"#0F3D2E","--blue-l":"#E6F0EA","--mint":"#8CCB3C","--mint-d":"#2F8A4E","--mint-l":"#E8F3E3","--coral":"#E8643C","--coral-d":"#C94E2A","--coral-l":"#FBEAE3","--ink":"#14231D","--bg":"#F3F2EC","--accent":"#BDEB43","--on-accent":"#12301F","--hero":"#164B3A","--hero2":"#0F3D2E"},map:{route:2069606,walked:11130047,me:1461050,dest:15230012}},dusk:{name:"Navy",css:{"--blue":"#22305A","--blue-d":"#151E3A","--blue-l":"#ECEEF6","--mint":"#3CC2A6","--mint-d":"#1C8F79","--mint-l":"#E2F4EF","--coral":"#F47721","--coral-d":"#D25F0F","--coral-l":"#FEEDE0","--ink":"#161D2B","--bg":"#F4F3EF","--accent":"#F47721","--on-accent":"#FFFFFF","--hero":"#22305A","--hero2":"#151E3A"},map:{route:4482784,walked:11780850,me:2240602,dest:16021281}}},B1={"--ink":"#1B2533","--sub":"#5E6C80","--mute":"#8A97A8","--line":"#E5E9EF","--bg":"#F3F5F8","--card":"#FFFFFF","--glass":"rgba(255,255,255,.96)","--mapbg":"#DCE2EA","--handle":"#D4DAE3","--chev":"#B4BDC9","--amber-l":"#FFF4DC"},z1={"--ink":"#E8EDF4","--sub":"#A7B1BF","--mute":"#7E8999","--line":"#2A3340","--bg":"#0F141B","--card":"#19212B","--glass":"rgba(25,33,43,.95)","--mapbg":"#121822","--handle":"#3A4452","--chev":"#5E6977","--amber-l":"#33290F","--mint-l":"#132B25","--coral-l":"#35201A"},Sd={harbour:{css:{"--blue":"#4C8DFF","--blue-d":"#8FB8FF","--blue-l":"#1B2A44","--mint-d":"#2CC3A0","--hero":"#16325E","--hero2":"#0F3B35"},map:{route:6069247,walked:3824268,me:6989567,dest:16743004}},forest:{css:{"--blue":"#2C8A63","--blue-d":"#9AD7BA","--blue-l":"#17302A","--mint-d":"#6DBF5A","--hero":"#103528","--hero2":"#0A241B"},map:{route:4045446,walked:2776135,me:6280099,dest:16742994}},dusk:{css:{"--blue":"#5A74D8","--blue-d":"#B0C0F5","--blue-l":"#1E2643","--mint-d":"#3CC2A6","--hero":"#1A2445","--hero2":"#0F162C"},map:{route:8098800,walked:3885176,me:9677045,dest:16026172}}},zp=matchMedia("(prefers-color-scheme: dark)"),vc=()=>ut.set.appearance==="dark"||ut.set.appearance==="auto"&&zp.matches;zp.addEventListener?.("change",()=>{ut.set.appearance==="auto"&&bo(ut.set.theme)});var Pa=i=>getComputedStyle(document.documentElement).getPropertyValue(i).trim()||"#2F7BFF",Op=()=>(vc()?Sd:Ca)[ut.set.theme||"harbour"].map;function bo(i){let t=Ca[i]||Ca.harbour;ut.set.theme=Ca[i]?i:"harbour";let e=vc(),n=Sd[ut.set.theme],s={...B1,...t.css,...e?{...z1,...n.css}:{}};for(let[r,a]of Object.entries(s))document.documentElement.style.setProperty(r,a);document.body.classList.toggle("dark",e),document.querySelector("meta[name=theme-color]")?.setAttribute("content",s["--bg"]);for(let r of Object.values(wn))r?.setTheme(Op()),r?.setNight(e)}var Pe=(i,t=2200)=>{let e=T("toast");e.textContent=i,e.classList.add("show"),clearTimeout(Pe.t),Pe.t=setTimeout(()=>e.classList.remove("show"),t)},sc=[],ni=null,O1=[["home","Home","home"],["store","Map","map"],["list","List","list"],["trolley","Trolley","cart"],["account","Account","user"]],H1=new Set(["home","store","list","trolley","account"]);function He(i,{dir:t="fwd",reset:e=!1,arg:n}={}){let s=ni;s&&s!==i&&T("s-"+s).classList.remove("on","enter","enterBack","fade"),e?sc.length=0:t==="fwd"&&s&&s!==i&&sc.push(s),ni=i;let r=T("s-"+i);(Ze[i]||(()=>{}))(n),r.classList.add("on",t==="back"?"enterBack":t==="fade"?"fade":"enter"),i!=="store"&&document.body.classList.remove("mapfull"),T("tabs").classList.toggle("on",H1.has(i)&&!(i==="store"&&(ae&&ae.mode!=="map"||document.body.classList.contains("mapfull")))),[...T("tabs").children].forEach(a=>a.classList.toggle("on",a.dataset.t===i)),ae&&ae.setActive(i==="store"),i==="store"&&requestAnimationFrame(Hi)}function Hp(){let i=sc.pop()||"home";He(i,{dir:"back"})}T("tabs").innerHTML=O1.map(([i,t,e])=>`<button data-t="${i}">${Q(e,24)}<span>${t}</span><i class="dotn" id="badge-${i}"></i></button>`).join("");T("tabs").onclick=i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset.t;e!==ni&&He(e,{reset:!0,dir:"fade"})};function Ir(){let i=ut.trolley.reduce((s,r)=>s+r.qty,0),t=(ut.list||[]).filter(s=>!s.done).length,e=T("badge-trolley"),n=T("badge-list");e.textContent=i,e.style.display=i?"flex":"none",n.textContent=t,n.style.display=t?"flex":"none"}document.addEventListener("click",i=>{i.target.closest("[data-back]")&&Hp()});var Ze={},V1=()=>{let i=new Date().getHours();return i<12?"Good morning":i<17?"Good afternoon":"Good evening"},Vp=()=>(ut.user?.name||"Guest").split(" ")[0],Gp=()=>(ut.user?.name||"Guest").split(" ").map(i=>i[0]).join("").slice(0,2).toUpperCase(),Pi=(i,t="",e=0)=>`<div class="pimg ${t}" style="background:${rd(i)}${e?`;width:${e}px;height:${e}px;flex:none`:""}"><img src="${ad(i)}" alt=""></div>`,G1=i=>["","bottom shelf","lower shelf","middle shelf","eye level","top shelf"][i]||"",ji={};function W1(i,t){let e=xo(Ed,i,t.stand);if(!e)return null;let n=0;for(let s=1;s<e.length;s++)n+=Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]);return n}var $1=()=>ae&&ae===wn.market?[ae.user.x,ae.user.z]:Be.entrance.door,tc=i=>ji[i.id]??i.price;function er(i){return ji[i.id]?`${As(ji[i.id])}<span class="was">${i.price.toFixed(2)}</span>`:As(i.price)}function xc(i){ut.list||=[],ut.list.some(t=>t.id===i.id)?Pe("Already on your list"):(ut.list.push({id:i.id,done:!1}),nn(),Ir(),Pe(`Added to your list \xB7 ${i.name}`))}function Wp(i,t=1){let e=ut.trolley.find(s=>s.id===i.id);e?e.qty+=t:ut.trolley.push({id:i.id,qty:t});let n=(ut.list||[]).find(s=>s.id===i.id);n&&(n.done=!0),nn(),Ir(),Pe(`In your trolley \xB7 ${i.name}`)}var X1=["Spaghetti 500 g","Fresh Milk Full Fat 2 L","Basmati Rice 5 kg","Croissants 4 pk","Vanilla Ice Cream 2 L","Bananas per kg","Hazelnut Spread 400 g","Dishwasher Tablets 40 pk","Arabic Bread 6 pk","Black Tea 100 bags"],cd=()=>X1.map(i=>Be.products.find(t=>t.name===i)).filter(Boolean),rc=[{k:"Fresh produce",label:"Fresh",col:"#9FD39A",at:[5.5,16],f:i=>i.zone==="produce"},{k:"Dairy",label:"Dairy",col:"#8FBDEB",at:[29,3],f:i=>i.zone==="dairy"},{k:"Bakery",label:"Bakery",col:"#F0C990",at:[46,5],f:i=>i.zone==="bakery"},{k:"Frozen",label:"Frozen",col:"#A6DDF0",at:[47.5,15],f:i=>i.zone==="frozen"},{k:"Pasta",label:"Pasta & rice",col:"#F5CB65",at:[17.5,11],f:i=>[2,3].includes(i.aisle)},{k:"Breakfast",label:"Breakfast",col:"#F2A68B",at:[14.1,11],f:i=>i.aisle===1},{k:"Drinks",label:"Drinks",col:"#8FD3C3",at:[38,16],f:i=>i.aisle===8||/Tea|Hot choc/.test(i.category)},{k:"Snacks",label:"Snacks",col:"#EE9FBE",at:[31.3,16],f:i=>i.aisle===6},{k:"Household",label:"Household",col:"#A9BBD0",at:[41.4,16],f:i=>i.aisle===9},{k:"Deli",label:"Butcher & deli",col:"#F3A9A0",at:[8,3],f:i=>i.zone==="deli"},{k:"Pharmacy",label:"Pharmacy",col:"#D4C4F0",at:[51.5,29],f:i=>i.zone==="pharmacy"}];(async function(){T("logoMark").innerHTML=Mo(40),He("splash",{dir:"fade",reset:!0});let t=performance.now();try{await document.fonts.load('800 20px "DM Sans"')}catch{}bo(ut.set.theme||"harbour"),[Be,Re]=await Promise.all([fetch("./store.json").then(e=>e.json()),fetch("./mall.json").then(e=>e.json())]),Be.products.forEach(e=>vi[e.id]=e),ut.adm?.renamed&&Re.units.forEach(e=>{ut.adm.renamed[e.id]&&(e.name=ut.adm.renamed[e.id])}),Ed=vo(Be),Be.products.filter((e,n)=>n%17===3||n%23===7).slice(0,12).forEach((e,n)=>ji[e.id]=Math.round(e.price*(.7+n%3*.08)*4)/4),ut.list||(ut.list=["Spaghetti 500 g","Fresh Milk Full Fat 2 L","Bananas per kg","Croissants 4 pk"].map(e=>Be.products.find(n=>n.name===e)).filter(Boolean).map(e=>({id:e.id,done:!1}))),ut.set.big&&document.body.classList.add("bigtext"),Ir(),await new Promise(e=>setTimeout(e,Math.max(0,1500-(performance.now()-t)))),He(ut.user?ut.venuePicked?"home":"stores":"welcome",{dir:"fade",reset:!0}),window.__app={get sensors(){return Ye},applyTheme:bo,setView:bc,simOffRoute:om,setApprox:Dr,qrCheckpoint:rm,get venue(){return Ge},get routeInfo(){return dn},show:He,get eng(){return ae},engines:wn,S:Be,P:vi,st:ut,MALL:Re,setVenue:Mi,pickTarget:Pn,shopT:hi,carT:Ia,saveCar:fc,spotById:nr,setSheet:Ke,startRun:hs,openProduct:e=>dc(Be.products.find(n=>n.name.startsWith(e))),shop:e=>Pn(hi(Re.units.find(n=>n.name.startsWith(e))))},window.READY=!0})().catch(i=>{document.body.insertAdjacentHTML("beforeend",`<div style="position:fixed;inset:auto 16px 16px;background:#fff;padding:12px;border-radius:12px;font:14px sans-serif;z-index:9999">Could not start: ${Ot(i?.message||i)}</div>`),console.error(i)});Ze.welcome=()=>{T("s-welcome").innerHTML=`<div class="wlTop"><div class="wlMark">${Mo(54)}</div><div class="wlName">Wayzy</div><div class="wlTag">Find your way. Enjoy your day.</div>
    <div class="wlArt" id="wlArt"></div>
    <ul class="wlPts"><li>${Q("search",18,"#fff")}Find shops, facilities and products</li><li>${Q("walk",18,"#fff")}See the route to the shop, aisle or shelf</li><li>${Q("cart",18,"#fff")}Remember where you parked</li></ul></div>
  <div class="wlBottom"><button class="btn accent full" id="wlStart">Get started</button><button class="btn full wlGuest" id="wlGuest">Continue as guest</button>
    <div class="wlNote">Demo \xB7 simulated venues and sample data \xB7 working name and colours</div><button class="wlOp" id="wlOp">Venue operator? See the demo tools \u2192</button></div>`,$p(T("wlArt")),T("wlStart").onclick=()=>{Ks="up",He("signin")},T("wlGuest").onclick=()=>{ut.user={name:"Guest",id:"guest"},nn(),ac()},T("wlOp").onclick=()=>He("admin")};function ac(){He(ut.venuePicked?"home":"stores",{reset:!0,dir:"fade"})}var Ks="in",hd=null;Ze.signin=()=>{T("s-signin").innerHTML=`
  <div class="scroll" style="padding-bottom:30px">
    <div class="signTop">
      <div style="display:flex;align-items:center;gap:12px"><button class="iconbtn" id="signBack" style="box-shadow:none;background:var(--bg)">${Q("back")}</button><div class="logo" style="font-size:24px;color:var(--ink)"><div class="logoMark" style="width:40px;height:40px;border-radius:13px;background:var(--blue-l);box-shadow:none">${Mo(26)}</div>Wayzy</div></div>
      <div class="signArt" id="signArt"></div>
      <h1>${Ks==="in"?"Welcome back":"Create your account"}</h1>
      <div class="muted big">${Ks==="in"?"Sign in to keep your list, saved places and parking.":"Save your list, places and parking across visits. You can also explore as a guest."}</div>
      <div class="seg"><button data-m="in" class="${Ks==="in"?"on":""}">Sign in</button><button data-m="up" class="${Ks==="up"?"on":""}">Create account</button></div>
      ${Ks==="up"?`<label class="field">${Q("user",20,"var(--mute)")}<input id="fName" placeholder="Full name" autocomplete="name"></label>`:""}
      <label class="field">${Q("mail",20,"var(--mute)")}<input id="fId" placeholder="Email or mobile number" autocomplete="email" inputmode="email"></label>
      <button class="btn primary full" id="signGo">Continue</button>
      <div class="or">or</div>
      <div class="social"><button class="btn line" id="gBtn">${Q("google",20)} Google</button><button class="btn line" id="aBtn">${Q("apple",20)} Apple</button></div>
      <button class="btn full" id="guestBtn" style="margin-top:8px;color:var(--blue-d)">Continue as guest</button>
      <div style="text-align:center;margin-top:10px"><span class="badge-demo">DEMO \xB7 no real account is created</span></div>
    </div>
  </div>`,$p(T("signArt")),T("signBack").onclick=()=>He("welcome",{reset:!0,dir:"back"}),T("s-signin").querySelectorAll(".seg button").forEach(t=>t.onclick=()=>{Ks=t.dataset.m,Ze.signin()}),T("signGo").onclick=()=>{let t=T("fId").value.trim(),e=Ks==="up"?T("fName").value.trim()||"Guest":null;if(!t){Pe("Type an email or mobile number (anything works in the demo)"),T("fId").focus();return}hd={name:e||(t.includes("@")?t.split("@")[0].replace(/[._]/g," ").replace(/\b\w/g,n=>n.toUpperCase()):"Guest"),id:t},He("otp")};let i=t=>{ut.user={name:"Guest",id:t+" (demo)"},nn(),Pe(`Signed in with ${t} (demo)`),ac()};T("gBtn").onclick=()=>i("Google"),T("aBtn").onclick=()=>i("Apple"),T("guestBtn").onclick=()=>{ut.user={name:"Guest",id:"guest"},nn(),ac()}};function $p(i){let t=document.createElement("canvas"),e=390,n=200,s=Math.min(2,devicePixelRatio);t.width=e*s,t.height=n*s,t.style.width="100%",t.style.height="100%",i.appendChild(t);let r=t.getContext("2d");r.scale(s,s);let a=6.2,o=28,l=-40;r.fillStyle="#F3F6FA",r.fillRect(0,0,e,n);let c=x=>o+x*a,h=x=>l+x*a*.62+40;r.fillStyle="#fff",r.beginPath(),Be.footprint.forEach(([x,m],p)=>p?r.lineTo(c(x),h(m)):r.moveTo(c(x),h(m))),r.closePath(),r.fill(),r.strokeStyle="#D4DBE5",r.lineWidth=2,r.stroke(),Be.gondolas.forEach(x=>{r.fillStyle=td[x.index%10],r.beginPath(),r.roundRect(c(x.x-.6),h(x.y0),1.2*a,(x.y1-x.y0)*a*.62,3),r.fill()});let u=xo(Ed,Be.entrance.door,Be.products.find(x=>x.name.startsWith("Spaghetti")).stand);r.strokeStyle="#fff",r.lineWidth=8,r.lineCap="round",r.lineJoin="round",r.beginPath(),u.forEach(([x,m],p)=>p?r.lineTo(c(x),h(m)):r.moveTo(c(x),h(m))),r.stroke(),r.strokeStyle=Pa("--blue"),r.lineWidth=4.5,r.stroke();let d=u[u.length-1];r.fillStyle=Pa("--coral"),r.beginPath(),r.arc(c(d[0]),h(d[1])-9,7,0,7),r.fill(),r.beginPath(),r.moveTo(c(d[0])-5,h(d[1])-5),r.lineTo(c(d[0]),h(d[1])+3),r.lineTo(c(d[0])+5,h(d[1])-5),r.fill();let f=u[0];r.save(),r.translate(c(f[0]),h(f[1])),r.fillStyle="rgba(47,123,255,.18)",r.beginPath(),r.arc(0,0,14,0,7),r.fill(),r.rotate(.7),r.fillStyle=Pa("--blue"),r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(0,-9),r.lineTo(7,7),r.lineTo(0,3),r.lineTo(-7,7),r.closePath(),r.fill(),r.stroke(),r.restore();let g=r.createLinearGradient(0,n-40,0,n);g.addColorStop(0,"rgba(255,255,255,0)"),g.addColorStop(1,"#fff"),r.fillStyle=g,r.fillRect(0,n-40,e,40)}Ze.otp=()=>{T("s-otp").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><h1></h1></div>
  <div class="pad" style="padding-top:10px"><h1 style="font-size:28px;margin:0 0 8px;letter-spacing:-.5px">Enter the code</h1>
  <div class="muted big">We sent a 4-digit code to <b style="color:var(--ink)">${Ot(hd?.id||"")}</b></div>
  <div class="otp">${[0,1,2,3].map(e=>`<input inputmode="numeric" maxlength="1" data-i="${e}">`).join("")}</div>
  <div style="text-align:center;margin-bottom:22px"><button style="color:var(--blue);font-weight:700" id="demoCode">Use demo code 2580</button></div>
  <button class="btn primary full" id="otpGo">Verify and continue</button>
  <div style="text-align:center;margin-top:14px"><span class="badge-demo">DEMO \xB7 any 4 digits work, nothing is sent</span></div></div>`;let i=[...T("s-otp").querySelectorAll(".otp input")];i.forEach((e,n)=>{e.oninput=()=>{e.value=e.value.replace(/\D/g,"").slice(-1),e.value&&i[n+1]&&i[n+1].focus(),i.every(s=>s.value)&&setTimeout(t,200)},e.onkeydown=s=>{s.key==="Backspace"&&!e.value&&i[n-1]&&i[n-1].focus()}});let t=()=>{ut.user=hd||{name:"Guest",id:"guest"},nn(),ac(),Pe(`Welcome, ${Vp()}`)};T("demoCode").onclick=()=>{"2580".split("").forEach((e,n)=>i[n].value=e),setTimeout(t,300)},T("otpGo").onclick=()=>{if(!i.every(e=>e.value)){Pe("Type any 4 digits, or use the demo code");return}t()},setTimeout(()=>i[0].focus(),350)};Ze.home=()=>{let i=Object.keys(ji).map(r=>vi[r]),t=ud(),e=(ut.list||[]).filter(r=>vi[r.id]),n=e.filter(r=>r.done).length,s=Ge==="market";T("s-home").innerHTML=`<div class="scroll">
    <div class="homeHead"><div class="avatar">${Gp()}</div><div style="flex:1"><div class="muted" style="font-size:13px;font-weight:600">${V1()}</div><div style="font-size:21px;font-weight:800;letter-spacing:-.3px">Where to, ${Ot(Vp())}?</div></div><button class="iconbtn" id="hBell" aria-label="Notifications">${Q("bell")}</button></div>
    <button class="search" id="hSearch">${Q("search",20,"var(--mute)")} Shops, food, toilets or products\u2026</button>
    <button class="card storeCard" id="hStore" style="width:calc(100% - 36px);text-align:left"><div class="storeThumb"><img src="${s?"hero_store.jpg":"hero_mall.jpg"}" alt="" style="object-fit:cover;transform:scale(1.5)"></div><div style="flex:1;min-width:0"><div class="vType">${s?"Supermarket":"Mall"} \xB7 your venue</div><div style="font-size:17px;font-weight:800;margin:2px 0">${s?"Wayzy Demo Market":"Wayzy Demo Mall"}</div><div style="font-size:13px" class="muted"><span class="open">Open</span> \xB7 until 11 pm \xB7 ${s?"inside the mall":"48 shops \xB7 1 floor"}</div></div><span style="color:var(--blue);font-weight:700;font-size:13px">Change</span></button>
    <div class="hero" id="hHero" style="height:150px"><img src="${s?"hero_store.jpg":"hero_mall.jpg"}" alt=""><div class="ov"><b>Open the map</b><span>2D, 2.5D or 3D \xB7 routes \xB7 parking</span><button class="btn primary">${Q("map",18,"#fff")} Open map</button></div></div>
    <div class="h2">Shortcuts</div>
    <div class="tiles">
      ${[["find","Find a shop or product","search","var(--blue-l)","var(--blue)"],["park",ut.car?"Find my car":"Save parking","cart","var(--blue-l)","var(--blue-d)"],["saved","Saved places","heart","var(--coral-l)","var(--coral-d)"],["help","Toilets & help","help","var(--amber-l)","#9A6A0E"],["offers","Offers","tag","var(--bg)","var(--sub)"],["sim","Try a demo route","walk","var(--mint-l)","var(--mint-d)"]].map(([r,a,o,l,c])=>`<button class="tile" data-k="${r}"><div class="ic" style="background:${l}">${Q(o,24,c)}</div>${a}</button>`).join("")}
    </div>
    ${e.length?`<button class="card" id="hList" style="margin:16px 18px 0;padding:14px 16px;width:calc(100% - 36px);text-align:left;display:block"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1"><b style="font-size:16px">Shopping list</b><div class="muted" style="font-size:13px;margin-top:2px">${n} of ${e.length} picked \xB7 ${e.length-n?"plan the best order":"all done"}</div></div><span class="btn primary sm">${Q("map",16,"#fff")} Route</span></div><div class="progBar"><i style="width:${Math.round(100*n/Math.max(1,e.length))}%"></i></div></button>`:""}
    ${t.length?`<div class="h2">Nearby offers <span class="spons">Sponsored \xB7 sample</span></div>
    <div class="rows">${t.slice(0,2).map(r=>{let a=yc(r.shop);return`<button class="row" data-promo="${r.id}">${a?Lr(hi(a),44):""}<div class="t"><div class="n">${Ot(r.title)}</div><div class="l">${Ot(r.shop)} \xB7 ${a?Ot(Fa(a)):""}</div></div>${Q("chev",18,"var(--chev)")}</button>`}).join("")}</div>`:""}
    <div class="h2">Supermarket offers<a id="hOff">See all</a></div>
    <div class="hscroll">${i.slice(0,6).map(r=>Yp(r)).join("")}</div>
    <div style="text-align:center;margin:18px 0 6px"><span class="badge-demo">DEMO \xB7 simulated venues \xB7 sample products and prices</span></div>
  </div>`,T("hStore").onclick=()=>He("stores"),T("hSearch").onclick=()=>He("search"),T("hBell").onclick=()=>Pe("No notifications \xB7 demo"),T("hHero").onclick=()=>He("store",{reset:!0,dir:"fade"}),T("hOff").onclick=()=>He("offers"),T("hList")&&(T("hList").onclick=()=>Jp()),T("s-home").querySelectorAll("[data-promo]").forEach(r=>r.onclick=()=>qp(r.dataset.promo)),T("s-home").querySelectorAll(".tile").forEach(r=>r.onclick=()=>({find:()=>He("search"),saved:()=>He("saved"),offers:()=>He("offers"),sim:()=>{He("store",{reset:!0,dir:"fade"}),Ke("pick")},park:()=>{Ge!=="mall"&&Mi("mall",{silent:!0}),He("store",{reset:!0,dir:"fade"}),Ke("parking")},help:()=>He("help")})[r.dataset.k]()),Zp(T("s-home"))};var oc=(i,t)=>ut.fav.some(e=>e.k===i&&e.id===t);function Xp(i,t,e){return oc(i,t)?(ut.fav=ut.fav.filter(n=>!(n.k===i&&n.id===t)),Pe("Removed from saved places")):(ut.fav.push({k:i,id:t}),Pe(`Saved \xB7 ${e}`)),nn(),oc(i,t)}var yc=i=>Re.units.find(t=>t.name===i),q1=[{id:"pr1",shop:"Moda House",title:"Weekend style edit \xB7 20% off selected",status:"live",views:1240,taps:86},{id:"pr2",shop:"Volt Electronics",title:"Headphones from AED 99",status:"live",views:980,taps:61},{id:"pr3",shop:"Toy Galaxy",title:"Build-a-robot workshop, Saturday",status:"review",views:0,taps:0},{id:"pr4",shop:"Peak Sports Arena",title:"Running shoes \xB7 buy 1 get 1 half price",status:"paused",views:410,taps:22}],_c=()=>ut.adm||={promos:JSON.parse(JSON.stringify(q1)),hidden:[],renamed:{}},ud=()=>_c().promos.filter(i=>i.status==="live"&&yc(i.shop));function qp(i){let t=_c().promos.find(n=>n.id===i),e=t&&yc(t.shop);e&&Pn(hi(e))}Ze.saved=()=>{let i=ut.car?nr(ut.car):null,t=ds[ut.startAt]||ds.main,e=ut.fav.filter(s=>s.k==="shop").map(s=>Re.units.find(r=>r.id===s.id)).filter(Boolean),n=ut.fav.filter(s=>s.k==="prod").map(s=>vi[s.id]).filter(Boolean);T("s-saved").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><h1>Saved places</h1></div>
  <div class="scroll">
    <div class="sect">Parking & entrance</div>
    <div class="rows">
      <button class="row" id="svCar"><div class="pimg" style="width:44px;height:44px;background:var(--blue)">${Q("cart",22,"#fff")}</div><div class="t"><div class="n">${i?"My car \xB7 "+Ot(i.id):"My parking spot"}</div><div class="l">${i?"Zone "+i.zone+" \xB7 saved "+Ot(ut.carTime||"today"):"Not saved yet \xB7 tap to save it"}</div></div>${Q("chev",18,"var(--chev)")}</button>
      <button class="row" id="svEnt"><div class="pimg" style="width:44px;height:44px;background:var(--mint-l)">${Q("door",22,"var(--mint-d)")}</div><div class="t"><div class="n">Where I came in</div><div class="l">${Ot(t.name)} \xB7 your way back out</div></div>${Q("chev",18,"var(--chev)")}</button>
    </div>
    <div class="sect">Shops</div>
    ${e.length?`<div class="rows">${e.map(s=>{let r=hi(s);return`<button class="row" data-u="${s.id}">${Lr(r,44)}<div class="t"><div class="n">${Ot(s.name)}</div><div class="l">${Ot(r.category)} \xB7 ${Ot(r.label)}</div></div>${Q("chev",18,"var(--chev)")}</button>`}).join("")}</div>`:'<div class="pad muted" style="font-size:13.5px">Tap the heart on any shop to keep it here.</div>'}
    <div class="sect">Products</div>
    ${n.length?`<div class="rows">${n.map(ec).join("")}</div>`:'<div class="pad muted" style="font-size:13.5px">Tap the heart on a product page to keep it here.</div>'}
  </div>`,T("svCar").onclick=()=>{He("store",{reset:!0,dir:"fade"}),i?Pn(Ia(i)):(Ge!=="mall"&&Mi("mall",{silent:!0}),Ke("parking"))},T("svEnt").onclick=()=>Pn({id:"ent",kind:"fac",name:t.name,stand:t.at,door:t.at,label:"Where you came in",category:"Entrance",color:"#DCE6F2"}),T("s-saved").querySelectorAll("[data-u]").forEach(s=>s.onclick=()=>Pn(hi(Re.units.find(r=>r.id===s.dataset.u)))),fd(T("s-saved"))};function Yp(i){return`<div class="pcardS" data-pid="${i.id}" style="position:relative">${Pi(i)}${ji[i.id]?`<span class="sale">-${Math.round(100-ji[i.id]/i.price*100)}%</span>`:""}<div class="n">${Ot(i.name)}</div><div class="l">${Ot(i.aisle?"Aisle "+i.aisle:i.label)}</div><div class="pr"><span>${er(i)}</span><button class="plus" data-add="${i.id}">${Q("plus",18,"#fff",2.6)}</button></div></div>`}function Zp(i){i.querySelectorAll("[data-pid]").forEach(t=>t.onclick=e=>{let n=e.target.closest("[data-add]");if(n){e.stopPropagation(),xc(vi[n.dataset.add]);return}He("product",{arg:vi[t.dataset.pid]})})}var od=[{n:"Wayzy Demo Mall",type:"mall",s:"48 shops \xB7 food court \xB7 supermarket \xB7 car park",d:"0.4 km",v:"mall",demo:!0},{n:"Wayzy Demo Market",type:"market",s:"Supermarket inside Wayzy Demo Mall \xB7 10 aisles",d:"0.4 km",v:"market",demo:!0},{n:"Harbour Point Mall",type:"mall",s:"Sample listing",d:"3.1 km"},{n:"Harbour Fresh Market",type:"market",s:"Sample listing",d:"2.1 km"},{n:"Oasis Family Grocer",type:"market",s:"Sample listing",d:"3.8 km"},{n:"Palm Court Centre",type:"mall",s:"Sample listing",d:"5.2 km"}],lc="all",cc="";Ze.stores=()=>{T("s-stores").innerHTML=`<div class="hdr">${sc.length?`<button class="iconbtn" data-back>${Q("back")}</button>`:""}<h1>Choose a venue</h1></div>
  <div class="scroll"><label class="field" style="margin:4px 18px 0">${Q("search",20,"var(--mute)")}<input id="vq" placeholder="Search malls and supermarkets" value="${Ot(cc)}" autocomplete="off"></label>
  <div class="seg" style="margin:12px 18px 0">${[["all","All"],["mall","Malls"],["market","Supermarkets"]].map(([i,t])=>`<button data-f="${i}" class="${lc===i?"on":""}">${t}</button>`).join("")}</div>
  <div id="vList"></div></div>`,T("vq").oninput=i=>{cc=i.target.value.trim().toLowerCase(),ld()},T("s-stores").querySelectorAll("[data-f]").forEach(i=>i.onclick=()=>{lc=i.dataset.f,T("s-stores").querySelectorAll("[data-f]").forEach(t=>t.classList.toggle("on",t===i)),ld()}),ld()};function ld(){let i=od.filter(s=>(lc==="all"||s.type===lc)&&(!cc||(s.n+" "+s.s).toLowerCase().includes(cc))),t=s=>{let r=od.indexOf(s),a=s.type==="mall";return`<button class="card vCard ${s.demo?"":"off"}" data-i="${r}"><div class="vIc" style="background:${s.demo?a?"var(--blue-l)":"var(--mint-l)":"var(--bg)"}">${Q(a?"store":"cart",26,s.demo?a?"var(--blue)":"var(--mint-d)":"var(--mute)")}</div>
      <div style="flex:1;min-width:0"><div class="vType">${a?"Mall":"Supermarket"} \xB7 ${s.d}</div><div style="font-weight:800;font-size:16px;margin-top:1px">${Ot(s.n)}</div><div class="muted" style="font-size:12.5px;margin-top:2px">${Ot(s.s)}</div>
      <div style="margin-top:6px">${s.demo?`<span class="pillOk">${Q("map",13,"var(--mint-d)",2.4)} Demo map \xB7 2D \xB7 2.5D \xB7 3D</span>`:'<span class="pillS" style="background:var(--bg);color:var(--sub)">Sample \xB7 no map yet</span>'}</div></div>
      ${s.demo&&s.v===Ge&&ut.venuePicked?`<div style="width:26px;height:26px;border-radius:13px;background:var(--blue);display:grid;place-items:center">${Q("check",16,"#fff",3)}</div>`:Q("chev",20,"var(--chev)")}</button>`},e=i.filter(s=>s.demo),n=i.filter(s=>!s.demo);T("vList").innerHTML=(i.length?"":'<div class="empty"><b>No venues match</b><div style="margin-top:6px">Try "mall" or "market"</div></div>')+(e.length?`<div class="sect">With a demo map</div>${e.map(t).join("")}`:"")+(n.length?`<div class="sect">Sample places \xB7 map not built</div>${n.map(t).join("")}`:"")+'<div class="pad muted" style="font-size:12.5px;margin:6px 0 10px">All venues are made up for this demo. Only Wayzy Demo Mall and the supermarket inside it have indoor maps.</div>',T("vList").querySelectorAll(".vCard").forEach(s=>s.onclick=()=>{let r=od[+s.dataset.i];if(!r.demo){Pe("Sample listing \xB7 this demo has no map for it");return}ut.venuePicked=!0,nn(),Mi(r.v,{silent:!0}),Pe(`${r.n} selected`),He("home",{reset:!0,dir:"fade"})})}var Eo="open";Ze.search=i=>{Eo=i||"open",T("s-search").innerHTML=`<div class="sHead"><button class="iconbtn" style="box-shadow:none;background:var(--bg)" data-back>${Q("back")}</button><label class="field">${Q("search",20,"var(--mute)")}<input id="sq" placeholder="${Eo==="add"?"Add an item to your list":"Search shops, food and products"}" autocomplete="off"></label></div>
  <div class="scroll" id="sRes"></div>`;let t=T("sq");t.oninput=()=>dd(t.value),dd(""),setTimeout(()=>t.focus(),300)};function dd(i){i=i.trim().toLowerCase();let t=T("sRes");if(!i)t.innerHTML=`<div class="h2">Recent</div><div class="recent">${ut.recent.map(e=>`<button data-r="${Ot(e)}">${Q("clock",16,"var(--mute)")}${Ot(e)}</button>`).join("")}</div>
    <div class="h2">Browse by department</div><div class="catGrid">${rc.map(e=>`<button class="catBtn" data-c="${e.k}"><i style="background:${e.col}"></i>${e.label}</button>`).join("")}</div>
    <div class="h2">Popular</div><div class="rows">${cd().map(ec).join("")}</div>`;else{let e=i.split(/\s+/),n=Be.products.filter(o=>e.every(l=>(o.name+" "+o.category).toLowerCase().includes(l))),s=Eo==="add"?[]:[...Re.units.filter(o=>!_c().hidden.includes(o.id)).map(hi),...Re.facilities.map(Mc)].filter(o=>e.every(l=>(o.name+" "+o.category).toLowerCase().includes(l))),r=wn.mall?.user||{x:ds.main.at[0],z:ds.main.at[1]},a=o=>Math.round(Math.hypot(o.stand[0]-r.x,o.stand[1]-r.z)*1.3/5)*5;s.sort((o,l)=>a(o)-a(l)),t.innerHTML=n.length||s.length?`${s.length?`<div class="h2" style="margin-top:14px">Shops and places in the mall</div><div class="rows">${s.slice(0,20).map(o=>`<button class="row" data-sid="${Ot(o.id)}">${Lr(o,52)}<div class="t"><div class="n">${Ot(o.name)}</div><div class="l">${Ot(o.category)} \xB7 ${Ot(o.label)}</div></div><div style="font-size:12.5px;font-weight:700;color:var(--sub);white-space:nowrap">~${a(o)} m</div></button>`).join("")}</div>`:""}${n.length?`<div class="h2" style="margin-top:14px">In Wayzy Demo Market \xB7 ${n.length}</div><div class="rows">${n.slice(0,60).map(ec).join("")}</div>`:""}`:`<div class="empty"><div class="big">${Q("search",36,"var(--blue)")}</div><b>Nothing found</b><div style="margin-top:6px">Try "shoes", "toilets", "milk" or "coffee"</div></div>`,t.querySelectorAll("[data-sid]").forEach(o=>o.onclick=()=>{let l=s.find(c=>c.id===o.dataset.sid);ut.recent=[i,...ut.recent.filter(c=>c.toLowerCase()!==i.toLowerCase())].slice(0,6),nn(),Pn(l)})}t.querySelectorAll("[data-r]").forEach(e=>e.onclick=()=>{T("sq").value=e.dataset.r,dd(e.dataset.r)}),t.querySelectorAll("[data-c]").forEach(e=>e.onclick=()=>{let n=rc.find(r=>r.k===e.dataset.c),s=Be.products.filter(n.f);t.innerHTML=`<div class="h2" style="margin-top:14px">${n.label}<a id="cOnMap">Show on map</a></div><div class="rows">${s.map(ec).join("")}</div>`,fd(t),T("cOnMap").onclick=()=>{Mi("market",{silent:!0}),He("store",{reset:!0,dir:"fade"}),setTimeout(()=>em(n),100)}}),fd(t)}function ec(i){return`<button class="row" data-pid="${i.id}">${Pi(i)}<div class="t"><div class="n">${Ot(i.name)}</div><div class="l">${Ot(i.label)} \xB7 in stock (sample)</div></div><div class="p">${er(i)}</div>${Eo==="add"?`<span class="plus" style="margin-left:4px">${Q("plus",18,"#fff",2.6)}</span>`:""}</button>`}function fd(i){i.querySelectorAll(".row[data-pid]").forEach(t=>t.onclick=()=>{let e=vi[t.dataset.pid],n=T("sq")?.value.trim();if(n&&ni==="search"&&(ut.recent=[n,...ut.recent.filter(s=>s.toLowerCase()!==n.toLowerCase())].slice(0,6),nn()),ni==="search"&&Eo==="add"){xc(e);return}if(ni==="search"){He("product",{arg:e});return}He("product",{arg:e})})}var kp=null;Ze.product=i=>{kp=i=i||kp;let t=W1($1(),i)??0,e=Math.max(1,Math.round(t/1.35/60)),n=i.aisle?`Aisle ${i.aisle}${i.half?" \xB7 "+(i.half==="N"?"back half":"front half"):""}`:i.label;T("s-product").innerHTML=`<div class="scroll" style="padding-bottom:0;display:flex;flex-direction:column;background:var(--card)">
    <div class="ppHero" style="background:${rd(i)}"><div class="ppTop"><button class="iconbtn" data-back>${Q("back")}</button><button class="iconbtn" id="ppFav">${Q("heart")}</button></div><img src="${ad(i)}" alt="">${ji[i.id]?`<span class="sale" style="top:auto;bottom:40px;left:20px;font-size:13px;padding:5px 9px">Offer -${Math.round(100-ji[i.id]/i.price*100)}%</span>`:""}</div>
    <div class="ppBody">
      <div style="font-size:12px;font-weight:700;color:var(--blue);text-transform:uppercase;letter-spacing:.5px">${Ot(i.category)}</div>
      <h2>${Ot(i.name)}</h2>
      <div class="price">${er(i)}</div>
      <div class="where"><div class="wi">${Q("pin",24,"var(--coral)")}</div><div style="flex:1"><div style="font-weight:800">${Ot(n)}</div><div class="muted" style="font-size:13px;margin-top:2px">${i.shelf?`Shelf ${i.shelf} \xB7 ${G1(i.shelf)} \xB7 `:""}${Math.round(t)} m \xB7 about ${e} min walk</div></div></div>
      <div class="facts"><div><b>${i.bay?"Bay "+i.bay:"\u2014"}</b>Section</div><div><b>${i.shelf?"Shelf "+i.shelf:"Counter"}</b>Height</div><div><b>In stock</b>Sample</div></div>
      <div class="muted" style="font-size:12px;margin-top:12px">Barcode ${i.ean} \xB7 demo data</div>
    </div></div>
    <div class="ppBar"><button class="btn ghost" id="ppList" style="padding:0 14px">${Q("list",20)}</button><button class="btn line" id="ppMap" style="flex:1">${Q("map",20)} Map</button><button class="btn primary" id="ppRun" style="flex:1.4">${Q("walk",20,"#fff")} Simulate run</button></div>`;let s=()=>Q("heart",22,oc("prod",i.id)?"var(--coral)":"currentColor");T("ppFav").innerHTML=s(),T("ppFav").onclick=()=>{Xp("prod",i.id,i.name),T("ppFav").innerHTML=s()},T("ppList").onclick=()=>xc(i),T("ppMap").onclick=()=>dc(i),T("ppRun").onclick=()=>dc(i,!0)};Ze.list=()=>{let i=(ut.list||[]).map(s=>({...s,p:vi[s.id]})).filter(s=>s.p),t=i.filter(s=>!s.done),e=i.reduce((s,r)=>s+tc(r.p),0);T("s-list").innerHTML=`<div class="hdr"><h1>Shopping list</h1><button class="iconbtn" id="lAdd">${Q("plus")}</button></div>
  <div class="scroll">${i.length?`<div class="pad muted" style="margin:0 0 10px;font-size:14px">${t.length} to get \xB7 about ${As(e)}</div>
  <div class="rows">${i.map(s=>`<div class="row ${s.done?"done":""}" data-id="${s.id}"><button class="chk ${s.done?"on":""}" data-chk="${s.id}">${s.done?Q("check",16,"#fff",3):""}</button>${Pi(s.p)}<div class="t" data-open="${s.id}"><div class="n">${Ot(s.p.name)}</div><div class="l">${Ot(s.p.label)}</div></div><button data-del="${s.id}" style="padding:6px">${Q("x",18,"#A3AEBD")}</button></div>`).join("")}</div>
  <div class="pad" style="margin-top:12px;display:flex;gap:10px"><button class="btn line sm" id="lClear">Clear ticked</button><button class="btn line sm" id="lAdd2">${Q("plus",18)} Add item</button></div>
  <div style="height:90px"></div>`:`<div class="empty"><div class="big">${Q("list",36,"var(--blue)")}</div><b>Your list is empty</b><div style="margin:6px 0 16px">Add items and Wayzy plans the shortest walk through the store.</div><button class="btn primary" id="lAdd3">Add items</button></div>`}</div>
  ${t.length?`<div class="sumbar"><div style="flex:1"><div style="font-weight:800">${t.length} stop${t.length>1?"s":""}</div><div class="muted" style="font-size:12.5px">Best order through the store</div></div><button class="btn primary sm" id="lPlan" style="height:46px">${Q("map",18,"#fff")} Plan my route</button></div>`:""}`;let n=T("s-list");n.querySelectorAll("[data-chk]").forEach(s=>s.onclick=()=>{let r=ut.list.find(a=>a.id===s.dataset.chk);r.done=!r.done,nn(),Ir(),Ze.list()}),n.querySelectorAll("[data-del]").forEach(s=>s.onclick=()=>{ut.list=ut.list.filter(r=>r.id!==s.dataset.del),nn(),Ir(),Ze.list()}),n.querySelectorAll("[data-open]").forEach(s=>s.onclick=()=>He("product",{arg:vi[s.dataset.open]})),[T("lAdd"),T("lAdd2"),T("lAdd3")].forEach(s=>s&&(s.onclick=()=>He("search",{arg:"add"}))),T("lClear")&&(T("lClear").onclick=()=>{ut.list=ut.list.filter(s=>!s.done),nn(),Ir(),Ze.list()}),T("lPlan")&&(T("lPlan").onclick=Jp)};function Jp(){let i=(ut.list||[]).filter(t=>!t.done).map(t=>vi[t.id]).filter(Boolean);if(!i.length){Pe("Nothing left on your list");return}Ge!=="market"&&Mi("market",{silent:!0}),ni!=="store"&&He("store",{reset:!0,dir:"fade"}),gi(t=>{let e=t.setRoute(i,{optimize:!0});e&&(dn=e,Ke("route"),t.fitRoute())},"market")}Ze.trolley=()=>{let i=ut.trolley.map(s=>({...s,p:vi[s.id]})).filter(s=>s.p),t=i.reduce((s,r)=>s+tc(r.p)*r.qty,0),e=i.reduce((s,r)=>s+r.qty,0);T("s-trolley").innerHTML=`<div class="hdr"><h1>Trolley</h1><button class="iconbtn" id="tScan">${Q("scan")}</button></div>
  <div class="scroll">${i.length?`<div class="rows">${i.map(s=>`<div class="row">${Pi(s.p)}<div class="t"><div class="n">${Ot(s.p.name)}</div><div class="l">${As(tc(s.p))} each</div></div><div class="qty"><button data-q="${s.id}" data-d="-1">${Q("minus",16)}</button>${s.qty}<button data-q="${s.id}" data-d="1">${Q("plus",16)}</button></div></div>`).join("")}</div>
  <div class="card" style="margin:14px 18px;padding:16px"><div style="display:flex;justify-content:space-between;font-size:14px" class="muted"><span>${e} item${e>1?"s":""}</span><span>${As(t)}</span></div><div style="display:flex;justify-content:space-between;font-size:14px;margin-top:6px" class="muted"><span>Offers saved</span><span>${As(i.reduce((s,r)=>s+(r.p.price-tc(r.p))*r.qty,0))}</span></div><div style="display:flex;justify-content:space-between;font-size:19px;font-weight:800;margin-top:10px"><span>Total</span><span>${As(t)}</span></div></div>
  <div class="pad"><button class="btn primary full" id="tPay">${Q("receipt",20,"#fff")} Show at checkout</button><div style="text-align:center;margin-top:10px"><span class="badge-demo">DEMO \xB7 no payment is taken</span></div></div>`:`<div class="empty"><div class="big">${Q("cart",36,"var(--blue)")}</div><b>Your trolley is empty</b><div style="margin:6px 0 16px">Scan items as you shop, or add them when you reach the shelf.</div><button class="btn primary" id="tScan2">${Q("scan",20,"#fff")} Scan a product</button></div>`}</div>`,T("s-trolley").querySelectorAll("[data-q]").forEach(s=>s.onclick=()=>{let r=ut.trolley.find(a=>a.id===s.dataset.q);r.qty+=+s.dataset.d,r.qty<=0&&(ut.trolley=ut.trolley.filter(a=>a!==r)),nn(),Ir(),Ze.trolley()}),[T("tScan"),T("tScan2")].forEach(s=>s&&(s.onclick=()=>He("scan"))),T("tPay")&&(T("tPay").onclick=()=>Y1(t,e))};function Y1(i,t){let e=document.createElement("div");e.style.cssText="position:absolute;inset:0;background:rgba(15,22,33,.55);z-index:800;display:flex;align-items:flex-end;animation:fadeIn .2s";let n="",s=10;for(let r=0;r<46;r++){let a=1+(r*7+3)%3;r%2===0&&(n+=`<rect x="${s}" y="0" width="${a*2}" height="70" fill="#1B2533"/>`),s+=a*2+1}e.innerHTML=`<div style="background:var(--card);border-radius:26px 26px 0 0;width:100%;padding:22px 20px calc(26px + var(--safe-b));animation:up .3s"><div style="font-size:21px;font-weight:800">Show this at the checkout</div><div class="muted" style="margin:4px 0 16px">${t} items \xB7 ${As(i)}</div>
  <div style="background:var(--bg);border-radius:18px;padding:16px;text-align:center"><svg width="100%" height="70" viewBox="0 0 ${s+10} 70" preserveAspectRatio="none">${n}</svg><div style="font-weight:800;letter-spacing:3px;margin-top:8px">WZ-DEMO-${String(1e3+Math.floor(i*7)%9e3)}</div></div>
  <div style="text-align:center;margin:12px 0 14px"><span class="badge-demo">DEMO \xB7 not a real payment code</span></div><button class="btn primary full" id="coDone">Done</button></div>`,bd.appendChild(e),e.onclick=r=>{(r.target===e||r.target.id==="coDone")&&e.remove()}}var pd=null;Ze.scan=()=>{T("s-scan").innerHTML=`<div class="scanArt"></div><video id="scanVideo" playsinline muted></video><div class="scanFrame"><div class="scanLine"></div></div>
  <div class="scanTop"><button class="iconbtn" id="scBack">${Q("back",22,"#fff")}</button><span style="font-weight:700">Scan a barcode</span><span style="width:42px"></span></div>
  <div class="scanHint" id="scHint">Point the camera at a product barcode</div>
  <div class="scanBottom"><div class="scanResult" id="scRes"></div><button class="btn primary full" id="scDemo" style="margin-top:10px">${Q("sparkle",20,"#fff")} Demo scan</button><div style="text-align:center;margin-top:10px;color:#AFC0D4;font-size:12px">The demo store has sample barcodes. "Demo scan" picks a product.</div></div>`,T("scBack").onclick=()=>{md(),Hp()},T("scDemo").onclick=()=>{let i=Be.products.filter(e=>e.aisle||e.zone),t=i[Math.floor(Math.random()*i.length)];Z1(t)},navigator.mediaDevices?.getUserMedia&&navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}}).then(i=>{pd=i;let t=T("scanVideo");if(!t){md();return}t.srcObject=i,t.play().catch(()=>{})}).catch(()=>{let i=T("scHint");i&&(i.textContent="Camera not available here \xB7 use Demo scan")})};function md(){pd?.getTracks().forEach(i=>i.stop()),pd=null}function Z1(i){navigator.vibrate&&navigator.vibrate(40);let t=T("scRes");t.classList.add("on"),t.innerHTML=`<div style="display:flex;gap:12px;align-items:center">${Pi(i,"",60)}<div style="flex:1;min-width:0"><div style="font-weight:800">${Ot(i.name)}</div><div class="muted" style="font-size:13px">${Ot(i.label)}</div></div><div style="font-weight:800">${er(i)}</div></div>
  <div class="btnrow" style="margin-top:12px"><button class="btn ghost sm" id="scWhere">${Q("pin",18)} Where is it</button><button class="btn primary sm" id="scAdd">${Q("cart",18,"#fff")} Add to trolley</button></div>`,T("scAdd").onclick=()=>{Wp(i),t.classList.remove("on")},T("scWhere").onclick=()=>{md(),dc(i)}}Ze.offers=()=>{let i=Object.keys(ji).map(t=>vi[t]);T("s-offers").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><h1>Offers</h1></div>
  <div class="scroll">${ud().length?`<div class="h2" style="margin-top:4px">In the mall <span class="spons">Sponsored \xB7 sample</span></div><div class="rows" style="margin-bottom:6px">${ud().map(t=>{let e=yc(t.shop);return`<button class="row" data-promo="${t.id}">${Lr(hi(e),44)}<div class="t"><div class="n">${Ot(t.title)}</div><div class="l">${Ot(t.shop)} \xB7 ${Ot(Fa(e))}</div></div>${Q("chev",18,"var(--chev)")}</button>`}).join("")}</div>`:""}
  <div class="h2">In Wayzy Demo Market</div><div class="pad muted" style="margin-bottom:12px;font-size:13.5px">Sample supermarket offers this week.</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 18px">${i.map(t=>Yp(t).replace('class="pcardS"','class="pcardS" style="width:auto;position:relative"')).join("")}</div></div>`,Zp(T("s-offers")),T("s-offers").querySelectorAll("[data-promo]").forEach(t=>t.onclick=()=>qp(t.dataset.promo))};var J1=[{t:"Checkout",s:"Staffed lanes",ic:"receipt",bg:"var(--blue-l)",fg:"var(--blue)",find:()=>Be.fixtures.find(i=>i.type==="checkout"&&i.lane===3)||Be.fixtures.find(i=>i.type==="checkout")},{t:"Self-checkout",s:"Quick pay",ic:"scan",bg:"#F1EBFF",fg:"#7B4DDB",find:()=>Be.fixtures.find(i=>i.type==="selfCheckout")},{t:"Customer service",s:"Ask a staff member",ic:"desk",bg:"#FFF4D6",fg:"#B07A10",find:()=>Be.fixtures.find(i=>i.type==="serviceDesk")},{t:"Pharmacy",s:"Health & care",ic:"pill",bg:"#F3EEFF",fg:"#7B4DDB",find:()=>Be.fixtures.find(i=>i.type==="pharmacyShelf")},{t:"Caf\xE9",s:"Coffee & snacks",ic:"coffee",bg:"#FFF1E0",fg:"#C76A12",find:()=>Be.fixtures.find(i=>i.type==="cafeCounter")},{t:"Trolleys",s:"Near the entrance",ic:"trolley",bg:"var(--mint-l)",fg:"var(--mint-d)",find:()=>Be.fixtures.find(i=>i.type==="trolleys")},{t:"Butcher & fish",s:"Fresh counter",ic:"store",bg:"var(--coral-l)",fg:"var(--coral-d)",find:()=>Be.fixtures.find(i=>i.type==="counter")},{t:"Exit",s:"Way out",ic:"door",bg:"#EEF1F5",fg:"#5E6C80",find:()=>({x:Be.exit.door[0],y:Be.exit.door[1],exit:!0})}];function j1(i){let t=i.find();return t?{id:"place-"+i.t,name:i.t,place:!0,x:t.x,y:t.y,z:1,stand:[t.x,t.y],label:i.s,category:"Place"}:null}Ze.help=()=>{let i=Ge==="mall",t=s=>Re.facilities.filter(r=>r.type===s).map(Mc),e=[{t:"Toilets",s:"2 in the mall",ic:"help",bg:"var(--blue-l)",fg:"var(--blue)",go:()=>t("toilets")},{t:"Prayer rooms",s:"North street",ic:"heart",bg:"var(--mint-l)",fg:"var(--mint-d)",go:()=>t("prayer")},{t:"Baby care",s:"South street",ic:"heart",bg:"#FDE3EC",fg:"#D9457A",go:()=>t("baby")},{t:"First aid",s:"South street",ic:"plus",bg:"#FCE1E1",fg:"var(--danger)",go:()=>t("firstaid")},{t:"Customer service",s:"Ask a staff member",ic:"desk",bg:"#FFF4D6",fg:"#B07A10",go:()=>t("service")},{t:"ATM",s:"Cash machines",ic:"receipt",bg:"#EEF1F5",fg:"#5E6C80",go:()=>Re.kiosks.filter(s=>s.type==="atm").map((s,r)=>({id:"atm"+r,kind:"fac",name:"ATM",stand:[s.x,s.y],door:[s.x,s.y],label:Fa({door:[s.x,s.y]}),category:"Service",color:"#DCE6F2"}))},{t:"My car",s:ut.car?"Zone "+nr(ut.car)?.zone+" \xB7 "+ut.car:"Save your spot",ic:"cart",bg:"#E8F1FF",fg:"var(--blue-d)",car:!0},{t:"Exits",s:"Main, North, East",ic:"door",bg:"#EEF1F5",fg:"#5E6C80",go:()=>Re.entrances.filter(s=>["MAIN","NORTH","EAST"].includes(s.id)).map(s=>({id:s.id,kind:"fac",name:s.name,stand:s.door,door:s.door,label:"Way out",category:"Exit",color:"#DCE6F2"}))}],n=i?e:J1;T("s-help").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><h1>Find help</h1></div>
  <div class="scroll"><div class="pad muted" style="margin-bottom:12px">Pick a place and Wayzy walks you there${i?" in the mall":""}.</div>
  <div class="helpGrid">${n.map((s,r)=>`<button class="helpBtn" data-i="${r}"><div class="ic" style="background:${s.bg}">${Q(s.ic,22,s.fg)}</div>${s.t}<span>${s.s}</span></button>`).join("")}</div>
  <div class="card" style="margin:16px 18px;padding:16px;display:flex;gap:12px;align-items:center"><div class="ic" style="width:42px;height:42px;border-radius:14px;background:var(--mint-l);display:grid;place-items:center">${Q("bell",22,"var(--mint-d)")}</div><div style="flex:1"><b>Call a staff member</b><div class="muted" style="font-size:13px">Someone comes to where you are</div></div><button class="btn mint sm" id="callStaff">Call</button></div></div>`,T("s-help").querySelectorAll(".helpBtn").forEach(s=>s.onclick=()=>{let r=n[+s.dataset.i];if(!i){let l=j1(r);l&&Da(l);return}if(r.car){He("store",{reset:!0,dir:"fade"}),ut.car?Pn(Ia(nr(ut.car))):Ke("parking");return}let a=r.go();if(a.length===1){Pn(a[0]);return}let o=wn.mall?.user||{x:160,z:178};a.sort((l,c)=>Math.hypot(l.stand[0]-o.x,l.stand[1]-o.z)-Math.hypot(c.stand[0]-o.x,c.stand[1]-o.z)),Pn(a[0])}),T("callStaff").onclick=()=>Pe("Demo \xB7 a staff member would be notified")};Ze.account=()=>{let i=ut.set;T("s-account").innerHTML=`<div class="hdr"><h1>Account</h1></div>
  <div class="scroll">
    <div class="card prof"><div class="avatar">${Gp()}</div><div style="flex:1;min-width:0"><div style="font-size:19px;font-weight:800">${Ot(ut.user?.name||"Guest")}</div><div class="muted" style="font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${Ot(ut.user?.id==="guest"?"Guest account":ut.user?.id||"")}</div></div><span class="badge-demo">DEMO</span></div>
    <div style="display:flex;gap:10px;margin:12px 18px 0">${[[ut.runs,"Simulated runs"],[(ut.list||[]).length,"List items"],[ut.trolley.reduce((e,n)=>e+n.qty,0),"In trolley"]].map(([e,n])=>`<div class="card" style="flex:1;padding:12px 14px"><div style="font-size:20px;font-weight:800">${e}</div><div class="muted" style="font-size:12px;font-weight:600">${n}</div></div>`).join("")}</div>
    <div class="h2">Places</div>
    <div class="rows">
      <button class="set" id="setSaved"><div class="si" style="background:var(--coral-l)">${Q("heart",20,"var(--coral-d)")}</div>Saved places<span class="v">${ut.fav.length+(ut.car?1:0)}</span></button>
      <button class="set" id="setStores"><div class="si" style="background:var(--blue-l)">${Q("store",20,"var(--blue)")}</div>Venue<span class="v">${Ge==="market"?"Demo Market":"Demo Mall"}</span></button>
    </div>
    <div class="h2">Colours <span class="spons">Still being decided</span></div>
    <div class="rows"><div class="swatches">${Object.entries(Ca).map(([e,n])=>`<button class="swatch ${ut.set.theme===e?"on":""}" data-theme="${e}"><div class="sw3"><i style="background:${n.css["--hero"]}"></i><i style="background:${n.css["--accent"]}"></i><i style="background:#${(vc()?Sd[e]:n).map.route.toString(16).padStart(6,"0")}"></i></div>${n.name}</button>`).join("")}</div></div>
    <div class="h2" style="margin-top:14px">Appearance</div>
    <div class="rows"><div class="modeSeg" style="padding-top:14px">${[["light","Light"],["dark","Dark"],["auto","Match phone"]].map(([e,n])=>`<button data-ap="${e}" class="${(ut.set.appearance||"light")===e?"on":""}">${n}</button>`).join("")}</div></div>
    <div class="h2">Map & navigation</div>
    <div class="rows">
      <button class="set" data-sw="hq"><div class="si" style="background:var(--blue-l)">${Q("cube",20,"var(--blue)")}</div>High quality 3D<span class="sw ${i.hq?"on":""}"></span></button>
      <button class="set" id="setSpeed"><div class="si" style="background:var(--mint-l)">${Q("walk",20,"var(--mint-d)")}</div>Simulation speed<span class="v">${i.speed}\xD7</span></button>
      <button class="set" id="setStep"><div class="si" style="background:var(--mint-l)">${Q("walk",20,"var(--mint-d)")}</div>Step length for real walk<span class="v">${(i.stepLen||.7).toFixed(1)} m</span></button>
      <button class="set" data-sw="stepFree"><div class="si" style="background:#FFF4D6">${Q("access",20,"#B07A10")}</div>Step-free, wide routes<span class="sw ${i.stepFree?"on":""}"></span></button>
      <button class="set" id="setReset"><div class="si" style="background:var(--bg)">${Q("locate",20,"#5E6C80")}</div>Start runs from the entrance<span class="v">Reset</span></button>
    </div>
    <div class="h2">App</div>
    <div class="rows">
      <button class="set" data-sw="big"><div class="si" style="background:#F1EBFF">${Q("text",20,"#7B4DDB")}</div>Larger text<span class="sw ${i.big?"on":""}"></span></button>
      <button class="set" id="setLang"><div class="si" style="background:var(--bg)">${Q("globe",20,"#5E6C80")}</div>Language<span class="v">English</span></button>
      <button class="set" data-sw="notify"><div class="si" style="background:var(--coral-l)">${Q("bell",20,"var(--coral-d)")}</div>Offer alerts<span class="sw ${i.notify?"on":""}"></span></button>
    </div>
    <div class="h2">About</div>
    <div class="rows">
      <button class="set" id="setOps"><div class="si" style="background:var(--bg)">${Q("gear",20,"var(--sub)")}</div>Venue operator tools<span class="v">Demo</span></button>
      <button class="set" id="setAbout"><div class="si" style="background:var(--bg)">${Q("info",20,"#5E6C80")}</div>About this demo${Q("chev",18,"var(--chev)")}</button>
      <button class="set" id="setOut" style="color:#D9452A"><div class="si" style="background:var(--coral-l)">${Q("out",20,"var(--danger)")}</div>Sign out</button>
    </div>
    <div style="text-align:center;margin:16px 0" class="muted"><span style="font-size:12px">Wayzy Demo v2 \xB7 concept \xB7 sample data</span></div>
  </div>`;let t=T("s-account");t.querySelectorAll("[data-sw]").forEach(e=>e.onclick=()=>{let n=e.dataset.sw;ut.set[n]=!ut.set[n],nn(),e.querySelector(".sw").classList.toggle("on",ut.set[n]),n==="hq"&&ae&&ae.setQuality(ut.set.hq?"high":"lite"),n==="big"&&document.body.classList.toggle("bigtext",ut.set.big),n==="stepFree"&&Pe(ut.set.stepFree?"Step-free routes on \xB7 this demo floor has no stairs, so every route is already step-free":"Step-free routes off")}),T("setStep").onclick=()=>{let e=ut.set.stepLen||.7;ut.set.stepLen=e>=.8?.6:Math.round((e+.1)*10)/10,nn(),Ze.account()},T("setSpeed").onclick=()=>{ut.set.speed=ut.set.speed===1?2:ut.set.speed===2?4:1,nn(),Ze.account()},T("setReset").onclick=()=>{ae?.resetUser(),Pe("Runs now start from the entrance")},T("setLang").onclick=()=>Pe("Arabic is coming soon"),T("setStores").onclick=()=>He("stores"),T("setSaved").onclick=()=>He("saved"),T("setOps").onclick=()=>He("admin"),t.querySelectorAll("[data-ap]").forEach(e=>e.onclick=()=>{ut.set.appearance=e.dataset.ap,nn(),bo(ut.set.theme),Ze.account(),Pe(e.dataset.ap==="dark"?"Dark mode on":e.dataset.ap==="light"?"Light mode on":"Follows your phone's light or dark setting")}),t.querySelectorAll("[data-theme]").forEach(e=>e.onclick=()=>{bo(e.dataset.theme),nn(),Ze.account(),Pe(`${Ca[e.dataset.theme].name} colours \xB7 working palette`)}),T("setAbout").onclick=()=>He("about"),T("setOut").onclick=()=>{ut.user=null,nn(),He("welcome",{reset:!0,dir:"fade"})}};Ze.about=()=>{T("s-about").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><h1>About this demo</h1></div>
  <div class="scroll pad about"><div class="logo" style="font-size:26px;margin:6px 0 4px"><div class="logoMark" style="width:44px;height:44px;border-radius:14px;background:var(--blue-l);box-shadow:none">${Mo(28)}</div>Wayzy</div>
  <p>Wayzy Demo v2 is a concept demo. It shows how a visitor finds a shop, a facility or a product, sees it on a 2D, 2.5D or 3D indoor map, and follows a route to it.</p>
  <p><b style="color:var(--ink)">What is simulated.</b> Wayzy Demo Mall and Wayzy Demo Market are made up. Shops, products, prices, stock, offers, sponsored promotions and barcodes are sample data. Sign-in, payments, staff calls and the operator numbers are not real.</p>
  <p><b style="color:var(--ink)">Position and navigation.</b> There is no live indoor positioning. Your start position is set by you (a start point or a simulated QR checkpoint). "Simulated run" animates the walk. "Real walk" moves the arrow along the route with your phone's step counter and compass, at demo accuracy, and only on a normal web link: where the phone blocks its sensors (for example inside the Claude app), you tap "Next turn" at each turn instead. The off-route and weak-signal situations are simulations.</p>
  <p><b style="color:var(--ink)">Not in this demo yet.</b> Live indoor positioning (matching you to a real building), floor detection, multi-floor routes (stairs, lifts, escalators), real camera barcode reading and real inventory. These need real venue data and testing on phones.</p>
  <p>The name, logo and colours are working choices. Account \u2192 Colours switches between three palettes.</p></div>`};var Cr="overview",hc=null;Ze.admin=()=>{let i=_c(),t=[["overview","Overview"],["map","Map"],["listings","Listings"],["promos","Promotions"],["insights","Insights"]];T("s-admin").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><div style="flex:1;min-width:0"><div class="vType">Operator tools \xB7 demo</div><div style="font-size:20px;font-weight:800;letter-spacing:-.3px">Wayzy Demo Mall</div></div><span class="badge-demo">Sample data</span></div>
  <div class="adTabs">${t.map(([o,l])=>`<button data-at="${o}" class="${Cr===o?"on":""}">${l}</button>`).join("")}</div>
  <div class="scroll" id="adBody" style="padding-bottom:30px"></div>`,T("s-admin").querySelectorAll("[data-at]").forEach(o=>o.onclick=()=>{Cr=o.dataset.at,Ze.admin()});let e=T("adBody"),n=Re.units.filter(o=>!o.supermarket),s=i.promos.filter(o=>o.status==="live").length,r=i.promos.filter(o=>o.status==="review"),a=o=>i.renamed[o.id]||o.name;if(Cr==="overview")e.innerHTML=`<div class="kpis">${[[Re.units.length,"Units \xB7 shops, food, stores"],[Re.facilities.length,"Facilities"],[Re.parking.spots.length.toLocaleString(),"Parking spots"],[s,"Promotions live"]].map(([o,l])=>`<div class="kpi"><b>${o}</b><span>${l}</span></div>`).join("")}</div>
    <div class="adCard"><h4>Needs attention</h4>
      <button class="adRow" id="adRev">${Q("tag",20,"#9A6A0E")}<div class="t">${r.length} promotion${r.length===1?"":"s"} waiting for review<div>Check the wording before it shows to shoppers</div></div><span class="st review">Review</span></button>
      <button class="adRow" id="adLoc">${Q("pin",20,"var(--coral-d)")}<div class="t">2 product locations to check<div>Wayzy Demo Market \xB7 aisles 3 and 7 (sample)</div></div><span class="st review">Check</span></button></div>
    <div class="adCard"><h4>Status</h4>
      <div class="adRow">${Q("check",20,"var(--mint-d)",2.6)}<div class="t">Map published to the demo app<div>Ground floor \xB7 1 floor</div></div><span class="st live">Live</span></div>
      <div class="adRow">${Q("locate",20,"var(--sub)")}<div class="t">Indoor positioning<div>Not live \xB7 the demo uses simulated positions</div></div><span class="st paused">Not set up</span></div>
      <div class="adRow">${Q("scan",20,"var(--sub)")}<div class="t">QR checkpoints<div>Planned \xB7 3 entrances suggested</div></div><span class="st paused">Planned</span></div></div>
    <div class="pad muted" style="font-size:12.5px;margin-top:12px">These tools show what a venue team could manage. Nothing here is connected to a real venue, and the figures are made up.</div>`,T("adRev").onclick=()=>{Cr="promos",Ze.admin()},T("adLoc").onclick=()=>Pe("Demo \xB7 would open the shelf editor for those products");else if(Cr==="map"){let o=hc&&Re.units.find(l=>l.id===hc);e.innerHTML=`<div class="pad muted" style="font-size:13px;margin-bottom:8px">Tap a shop to edit its details. Floor: Ground (G).</div><div class="adMap"><canvas id="adCv"></canvas></div>
    ${o?`<div class="adCard"><h4>${Ot(a(o))}</h4><div class="adEdit"><label class="field">${Q("store",18,"var(--mute)")}<input id="adName" value="${Ot(a(o))}"></label>
      <select id="adCat">${Object.entries(Re.categories).map(([l,c])=>`<option value="${l}" ${o.cat===l?"selected":""}>${Ot(c.name)}</option>`).join("")}</select>
      <div class="btnrow"><button class="btn primary sm" id="adSave">Save \xB7 demo only</button><button class="btn line sm" id="adOpen">See in shopper app</button></div></div></div>`:`<div class="adCard"><div class="adRow">${Q("info",20,"var(--sub)")}<div class="t">No shop selected<div>Changes are kept on this device only</div></div></div></div>`}`,K1(T("adCv")),o&&(T("adSave").onclick=()=>{i.renamed[o.id]=T("adName").value.trim()||o.name,o.name=i.renamed[o.id],o.cat=T("adCat").value,nn(),Pe("Saved \xB7 search and lists now use the new name (map labels update on reload)"),Ze.admin()},T("adOpen").onclick=()=>Pn(hi(o)))}else if(Cr==="listings"){e.innerHTML=`<label class="field" style="margin:0 18px">${Q("search",20,"var(--mute)")}<input id="adQ" placeholder="Find a shop"></label><div class="adCard" id="adList"></div>`;let o=l=>{T("adList").innerHTML=n.filter(c=>!l||a(c).toLowerCase().includes(l)).map(c=>{let h=i.hidden.includes(c.id);return`<div class="adRow"><div class="t"><b style="font-size:14px">${Ot(a(c))}</b><div>${Ot(Re.categories[c.cat].name)} \xB7 ${Ot(Fa(c))}</div></div><button class="st ${h?"paused":"live"}" data-h="${c.id}">${h?"Hidden":"Listed"}</button></div>`}).join("")||'<div class="adRow">No shops match</div>',T("adList").querySelectorAll("[data-h]").forEach(c=>c.onclick=()=>{let h=c.dataset.h;i.hidden=i.hidden.includes(h)?i.hidden.filter(u=>u!==h):[...i.hidden,h],nn(),o(T("adQ").value.trim().toLowerCase())})};T("adQ").oninput=l=>o(l.target.value.trim().toLowerCase()),o("")}else if(Cr==="promos")e.innerHTML=`<div class="pad muted" style="font-size:13px">Paid placements show to shoppers as <span class="spons">Sponsored</span>, only while live.</div>
    <div class="adCard">${i.promos.map(o=>`<div class="adRow"><div class="t"><b style="font-size:14px">${Ot(o.title)}</b><div>${Ot(o.shop)} \xB7 ${o.views.toLocaleString()} views \xB7 ${o.taps} route taps (sample)</div></div>${o.status==="review"?`<button class="btn mint sm" style="height:32px;font-size:12.5px" data-ap="${o.id}">Approve</button>`:`<button class="st ${o.status}" data-tg="${o.id}">${o.status==="live"?"Live":"Paused"}</button>`}</div>`).join("")}</div>
    <div class="adCard"><h4>New promotion</h4><div class="adEdit"><select id="npShop">${n.slice().sort((o,l)=>a(o).localeCompare(a(l))).map(o=>`<option>${Ot(a(o))}</option>`).join("")}</select><label class="field"><input id="npTitle" placeholder="Short offer line, e.g. 10% off today"></label><button class="btn primary sm" id="npGo">Send for review</button></div></div>`,e.querySelectorAll("[data-ap]").forEach(o=>o.onclick=()=>{i.promos.find(l=>l.id===o.dataset.ap).status="live",nn(),Pe("Approved \xB7 now shows as Sponsored in the shopper app"),Ze.admin()}),e.querySelectorAll("[data-tg]").forEach(o=>o.onclick=()=>{let l=i.promos.find(c=>c.id===o.dataset.tg);l.status=l.status==="live"?"paused":"live",nn(),Ze.admin()}),T("npGo").onclick=()=>{let o=T("npTitle").value.trim();if(!o){Pe("Write the offer line first");return}i.promos.push({id:"pr"+Date.now(),shop:T("npShop").value,title:o,status:"review",views:0,taps:0}),nn(),Pe("Sent for review"),Ze.admin()};else{let o=[["10",14],["12",31],["14",38],["16",46],["18",62],["20",71],["22",33]],l=[["toilets",182],["Wayzy Demo Market",140],["shoes",96],["prayer room",88],["my car",74],["coffee",61]],c=(h,u)=>{let d=Math.max(...h.map(f=>f[1]));return h.map(([f,g])=>`<div class="bar" title="${Ot(f)}: ${g} ${u} (sample)"><span>${Ot(f)}</span><i style="width:${Math.max(4,150*g/d)}px"></i><em>${g}</em></div>`).join("")};e.innerHTML=`<div class="adCard" style="margin-top:0;background:var(--amber-l);border-color:#F2C877"><div class="adRow" style="border:0">${Q("info",20,"#8A5A0B")}<div class="t" style="color:#6B4A0C;font-weight:700">Made-up numbers to show the layout<div style="color:#8A5A0B">There are no real visitors behind this demo</div></div></div></div>
    <div class="adCard"><h4>Searches by time of day</h4><div class="muted" style="font-size:12px;padding:0 14px 6px">Searches started, per hour (sample)</div>${c(o.map(([h,u])=>[h+":00",u]),"searches")}<div style="height:8px"></div></div>
    <div class="adCard"><h4>Top searches</h4><div class="muted" style="font-size:12px;padding:0 14px 6px">This week (sample)</div>${c(l,"searches")}<div style="height:8px"></div></div>
    <details class="adCard" style="padding:0 14px 10px"><summary style="padding:12px 0;font-weight:800;cursor:pointer">Show as a table</summary><table style="width:100%;font-size:13px;border-collapse:collapse">${l.map(([h,u])=>`<tr><td style="padding:4px 0">${Ot(h)}</td><td style="text-align:right">${u}</td></tr>`).join("")}</table></details>`}};function K1(i){let t=i.parentElement.clientWidth||354,e=Re.footprint.map(x=>x[0]),n=Re.footprint.map(x=>x[1]),s=Math.min(...e)-4,r=Math.max(...e)+4,a=Math.min(...n)-4,o=Math.max(...n)+4,l=t/(r-s),c=Math.round((o-a)*l),h=Math.min(2,devicePixelRatio||1);i.width=t*h,i.height=c*h,i.style.height=c+"px";let u=i.getContext("2d");u.scale(h,h);let d=x=>(x-s)*l,f=x=>(x-a)*l,g=(x,m,p)=>{u.beginPath(),x.forEach(([A,w],M)=>M?u.lineTo(d(A),f(w)):u.moveTo(d(A),f(w))),u.closePath(),m&&(u.fillStyle=m,u.fill()),p&&(u.strokeStyle=p,u.stroke())};u.fillStyle="#F6F7F9",u.fillRect(0,0,t,c),g(Re.footprint,"#E9ECF1","#C5CCD6"),Re.streetOuter&&g(Re.streetOuter,"#FFFFFF"),Re.island&&g(Re.island,"#E9ECF1"),u.lineWidth=1;for(let x of Re.units){let m=x.id===hc;g(x.poly,Re.categories[x.cat].color,m?Pa("--ink"):"rgba(0,0,0,.18)"),m&&(u.lineWidth=2.5,g(x.poly,null,Pa("--ink")),u.lineWidth=1)}for(let x of Re.facilities)g(x.poly,"#DCE6F2","rgba(0,0,0,.18)");for(let x of Re.entrances)u.fillStyle=Pa("--mint-d"),u.beginPath(),u.arc(d(x.door[0]),f(x.door[1]),4,0,7),u.fill();i.onclick=x=>{let m=i.getBoundingClientRect(),p=(x.clientX-m.left)/l+s,A=(x.clientY-m.top)/l+a,w=Re.units.find(M=>pc(p,A,M.poly));w&&(hc=w.id,Ze.admin())}}var Oi="browse",Ii=null,us=null,dn=null,Rs=ut.set.speed,uc=null,wn={mall:null,market:null},Ql={},jp={mall:[],market:[]},Ge=ut.venue==="market"?"market":"mall",Q1={straight:0,right:90,left:-90};function t_(i){return i==="arrive"?Q("pin",30,"#fff",2.4):`<div style="transform:rotate(${Q1[i]??0}deg)"><svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 20V6M6.5 11.5L12 6l5.5 5.5" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>`}function gi(i,t=Ge){wn[t]?i(wn[t]):(jp[t].push(i),(ni==="store"||t===Ge)&&wd(t))}var Kp=[{k:"super",label:"Supermarket",col:"#B9C6E8"},{k:"food",label:"Food court",col:"#F9C08F",cats:["food"]},{k:"parking",label:"Parking",col:"var(--blue)"},{k:"fashion",label:"Fashion",col:"#F4B6C8",cats:["fashion","shoes"]},{k:"electronics",label:"Electronics",col:"#A9C8F2",cats:["electronics"]},{k:"kids",label:"Kids & fun",col:"#F7DF8A",cats:["kids","fun"]},{k:"beauty",label:"Beauty & gold",col:"#D6BDF0",cats:["beauty","jewel"]},{k:"sports",label:"Sports",col:"#AEDDB0",cats:["sports"]},{k:"home",label:"Home & gifts",col:"#D9CDB8",cats:["home","anchor"]},{k:"health",label:"Health",col:"#B8E3DA",cats:["health"]},{k:"services",label:"Toilets & services",col:"#C9D2DE"}],Fa=i=>{if(i.supermarket)return"West mall street";if(i.food)return"Food court \xB7 east end";let[t,e]=i.door;return i.anchor?t>200?"East end of the mall":"West corner of the mall":e<=63?"North mall street":e>=137?"South mall street":e<=76?"North mall street \xB7 island":e>=124?"South mall street \xB7 island":t<=93?"West mall street":"Around the Grand court"},hi=i=>({id:i.id,kind:i.supermarket?"super":"shop",name:i.name,unit:i,stand:i.door,door:i.door,target:i.supermarket?{x:i.rect.x1,y:3.2,z:(i.rect.y0+i.rect.y1)/2+4}:void 0,label:Fa(i),category:i.sub||Re.categories[i.cat].name,color:Re.categories[i.cat].color}),Mc=i=>({id:"F"+i.name+i.door.join(),kind:"fac",name:i.name,stand:i.door,door:i.door,label:Fa({door:i.door}),category:"Facility",color:"#DCE6F2",fac:i}),nr=i=>Re.parking.spots.find(t=>t.id===i),Ia=i=>({id:"car",kind:"car",name:"My car",stand:[i.x+i.w/2,i.y+i.d/2],target:{x:i.x+i.w/2,y:1.2,z:i.y+i.d/2},label:`Zone ${i.zone} \xB7 spot ${i.id}`,category:"Parking",color:"var(--blue)",spot:i}),e_=i=>({id:"spot"+i.id,kind:"spot",name:`Spot ${i.id}`,stand:[i.x+i.w/2,i.y+i.d/2],target:{x:i.x+i.w/2,y:.5,z:i.y+i.d/2},label:`Zone ${i.zone} \xB7 parking`,category:"Parking",color:"var(--blue)",spot:i}),Qp=()=>Re.units.find(i=>i.supermarket),n_=i=>({...hi(Qp()),kind:"mktFor",product:i,name:"Wayzy Demo Market",label:`${i.name} is inside \xB7 ${i.aisle?"Aisle "+i.aisle:i.label}`}),ds={main:{name:"Main entrance",at:[160,178],yaw:0},north:{name:"North entrance",at:[143,36],yaw:180},east:{name:"East entrance",at:[268,100],yaw:270}},Lr=(i,t=52)=>`<div class="pimg" style="width:${t}px;height:${t}px;flex:none;background:${i.color||"var(--blue-l)"};font-weight:800;font-size:${Math.round(t*.42)}px;color:#1B2533">${i.kind==="car"||i.kind==="spot"?Q("cart",t*.5,"#fff"):i.kind==="fac"?Q("help",t*.5,"var(--blue)"):Ot(i.name[0])}</div>`;Ze.store=()=>{Ze.store.init||i_(),tm(),wd(Ge),ut.set.coach||gi(()=>setTimeout(()=>{ni==="store"&&!ut.set.coach&&ae?.mode==="map"&&am()},800));for(let i of["mall","market"])wn[i]?.setActive(i===Ge)};function i_(){Ze.store.init=!0,T("mapBack").innerHTML=Q("back"),T("mapScan").innerHTML=Q("scan"),T("mapBack").onclick=()=>{if(Oi!=="browse"){Qs();return}He("home",{reset:!0,dir:"fade"})},T("mapQ").onclick=()=>He("search"),T("mapScan").onclick=()=>He("scan"),T("chips").onclick=e=>{let n=e.target.closest(".chip");if(n){if(n.dataset.c==="__mall"){Mi("mall");return}Ge==="mall"?s_(Kp.find(s=>s.k===n.dataset.c)):em(rc.find(s=>s.k===n.dataset.c))}},T("fCompass").innerHTML=Q("compass",26),T("fIn").innerHTML=Q("plus"),T("fOut").innerHTML=Q("minus"),T("fLocate").innerHTML=Q("locate"),T("fCompass").onclick=()=>{ae?.northUp(),Pe("North up")},T("viewSeg").onclick=e=>{let n=e.target.closest("[data-v]");n&&bc(n.dataset.v)},T("floorPill").onclick=()=>Ke("floor"),T("demoTag").onclick=()=>Ke("loc"),T("approx").onclick=e=>{e.target.closest("button")&&Ke("loc")},T("fIn").onclick=()=>ae?.zoom(.6),T("fOut").onclick=()=>ae?.zoom(1.6),T("fLocate").onclick=()=>{ae?.recenter(),_i&&Pe(`Your position is approximate \xB7 \xB1${Td()} m`)},T("rDemo").innerHTML=Q("sparkle",20),T("rDemo").onclick=()=>mc(),T("wEnd").innerHTML=Q("x",20,"var(--danger)",2.6),T("wEnd").onclick=()=>tr(),T("wNext").onclick=()=>ae?.nextTurn(),T("wAlign").onclick=()=>{ci&&(ci.h0=Ye.heading,ci.y0=ae.routeYaw,Pe("Re-aligned \xB7 hold the phone facing the way you walk"))},T("wLost").onclick=()=>{nc="loc",tr(),Pe("Set where you are, then start the walk again",3200)},T("rPause").innerHTML=Q("pause",20),T("rEnd").innerHTML=Q("x",20,"var(--danger)",2.6),T("rPause").onclick=()=>{let e=ae.pause();T("rPause").innerHTML=Q(e?"play":"pause",20)},T("rSpeed").onclick=()=>{Rs=Rs===1?2:Rs===2?4:1,ae.setSpeed(Rs),T("rSpeed").textContent=Rs+"\xD7"},T("rEnd").onclick=()=>tr(),T("rRecenter").innerHTML=`${Q("locate",18,"#fff")} Re-centre`,T("rRecenter").onclick=()=>ae?.recenterRun();let i=T("handle"),t=null;i.onpointerdown=e=>{t=e.clientY;try{i.setPointerCapture(e.pointerId)}catch{}},i.onpointerup=e=>{if(t==null)return;let n=e.clientY-t,s=T("sheet");if(t=null,Math.abs(n)<8){Ra(Pr==="mini"?"full":"mini");return}n>0?s.classList.contains("tall")?(s.classList.remove("tall"),setTimeout(Hi,360)):Pr==="full"?Ra("mini"):Md(!0):Pr==="mini"?Ra("full"):(s.classList.add("tall"),setTimeout(Hi,360))},i.onpointercancel=()=>t=null,T("sheet").addEventListener("click",e=>{Pr==="mini"&&!e.target.closest("#handle")&&(e.stopPropagation(),e.preventDefault(),Ra("full"))},!0);for(let e of["viewMall","view3d"]){let n=T(e),s=null,r=0,a=!1;n.addEventListener("pointerdown",l=>{s=l.clientX,r=l.clientY,a=!1},!0),n.addEventListener("pointermove",l=>{s==null||a||Math.hypot(l.clientX-s,l.clientY-r)>12&&(a=!0,ae?.mode==="map"&&Pr==="full"&&!T("sheet").classList.contains("hide")&&!T("coach").classList.contains("on")&&Ra("mini",!0))},!0);let o=()=>{s=null,_d&&(_d=!1,Hi())};n.addEventListener("pointerup",o,!0),n.addEventListener("pointercancel",o,!0)}T("fFull").innerHTML=Q("expand"),T("fFull").onclick=()=>Md(!document.body.classList.contains("mapfull"))}function tm(){T("mapQ").innerHTML=`${Q("search",20,"var(--mute)")}<span>${Ge==="mall"?"Search shops, food, products":"Search in Wayzy Demo Market"}</span>`,T("chips").innerHTML=Ge==="mall"?Kp.map(i=>`<button class="chip" data-c="${i.k}"><i style="background:${i.col}"></i>${i.label}</button>`).join(""):`<button class="chip on" data-c="__mall">${Q("back",16,"#fff")} Mall</button>`+rc.map(i=>`<button class="chip" data-c="${i.k}"><i style="background:${i.col}"></i>${i.label}</button>`).join(""),T("view3d").style.display=Ge==="market"?"":"none",T("viewMall").style.display=Ge==="mall"?"":"none",Ad(),(Oi==="browse"||!T("sheetBody").innerHTML)&&Ke("browse")}async function wd(i){if(wn[i]||Ql[i])return;Ql[i]=!0;let t=T("loading3d"),e=T("loadBar");t.style.display="",t.style.opacity=1,T("loadTxt").textContent=i==="mall"?"Building the 3D mall and car park\u2026":"Building the 3D supermarket\u2026",e.style.width="25%",await new Promise(n=>setTimeout(n,60)),e.style.width="55%",await new Promise(n=>requestAnimationFrame(()=>setTimeout(n,30)));try{let n={mobile:gc,quality:ut.set.hq?"high":"lite",tagEl:T("tag"),onEvent:r=>o_(r,i)},s=i==="mall"?await Lp(T("viewMall"),Re,n):await wp(T("view3d"),Be,n);if(wn[i]=s,s.setSpeed(Rs),s.setTheme(Op()),s.setNight(vc()),_i&&s.setConfidence(i==="mall"?6:2.5),e.style.width="100%",i==="mall"&&ut.car){let r=nr(ut.car);r&&s.setMyCar(r)}if(i==="mall"){let r=ds[ut.startAt]||ds.main;s.setUser(r.at[0],r.at[1],r.yaw)}s.setActive(i===Ge&&ni==="store"),i===Ge&&(ae=s,Ke(Oi),Hi(),s.overview(!0),bc(So,!0)),setTimeout(()=>{Object.keys(Ql).every(r=>!Ql[r]||wn[r])&&(t.style.opacity=0,setTimeout(()=>t.style.display="none",400))},250),jp[i].splice(0).forEach(r=>r(s))}catch(n){T("loadTxt").textContent="Could not start the 3D map on this device: "+(n?.message||n),console.error(n)}}function gd(){T("arriveCard").classList.remove("on"),T("runbar").classList.remove("on"),T("guide").classList.remove("on"),T("mapTop").style.display="",T("fabs").style.opacity=1,T("fabs").style.pointerEvents="",T("sheet").classList.remove("hide"),T("tabs").classList.toggle("on",ni==="store")}function Mi(i,{silent:t=!1}={}){if(i===Ge&&wn[i]){ae=wn[i];return}wn[Ge]&&wn[Ge].mode!=="map"&&(wn[Ge].exitNow(),gd()),wn[Ge]?.clearRoute(),Ge=i,ut.venue=i,nn();for(let e of["mall","market"])wn[e]?.setActive(e===i&&ni==="store");ae=wn[i]||null,Ii=null,us=null,dn=null,Oi="browse",tm(),Ke("browse"),wd(i),ae&&(requestAnimationFrame(Hi),bc(So,!0)),t||Pe(i==="mall"?"Wayzy Demo Mall":"Inside Wayzy Demo Market \xB7 aisle map")}function Hi(){if(!ae)return;let i=T("mapTop").offsetHeight+8,t=T("sheet"),e=ae.mode!=="map",n=T("arriveCard").classList.contains("on"),s=document.body.classList.contains("mapfull"),r=s?0:T("tabs").offsetHeight,a=e?n?T("arriveCard").offsetHeight+10:ci?190:110:t.classList.contains("hide")||s?0:t.classList.contains("shrunk")?70+r-10:t.offsetHeight+r-10;ae.setInsets(e?n?60:70:i,a),T("demoTag").style.bottom=(e?120:a+10)+"px",T("coach").classList.contains("on")&&(T("coach").style.bottom=a+10+"px")}function em(i){[...T("chips").children].forEach(t=>t.classList.toggle("on",t.dataset.c===i.k||t.dataset.c==="__mall")),us={title:i.label,sub:"Department",items:Be.products.filter(i.f),at:i.at},Ke("place"),gi(t=>t.focusPoint(i.at[0],i.at[1],22),"market")}function s_(i){if([...T("chips").children].forEach(s=>s.classList.toggle("on",s.dataset.c===i.k)),i.k==="super"){Pn(hi(Qp()));return}if(i.k==="parking"){Ke("parking"),gi(s=>s.siteView(),"mall");return}let t;i.k==="services"?t=Re.facilities.map(Mc):t=Re.units.filter(s=>i.cats.includes(s.cat)&&!s.supermarket).map(hi),us={title:i.label,sub:`${t.length} places in the mall`,mallItems:t},Ke("place");let e=t.map(s=>s.door[0]),n=t.map(s=>s.door[1]);e.length&&gi(s=>s.focusPoint((Math.min(...e)+Math.max(...e))/2,(Math.min(...n)+Math.max(...n))/2,Math.max(60,Math.max(...e)-Math.min(...e)+30)),"mall")}function Qs(){Ii=null,us=null,dn=null,uc=null,ae?.clearRoute(),[...T("chips").children].forEach(i=>i.classList.toggle("on",i.dataset.c==="__mall")),Ke("browse")}function Pn(i){Ge!=="mall"&&Mi("mall",{silent:!0}),ni!=="store"&&He("store",{reset:!0,dir:"fade"}),gi(t=>{Ii=i,dn=t.setRoute([i],{optimize:!1}),Ke("target"),dn?t.fitRoute():Pe("No walking route found")},"mall")}function dc(i,t=!1){if(Ge==="mall"){Pn(n_(i)),t&&gi(()=>setTimeout(hs,900),"mall");return}Da(i,t)}function Da(i,t=!1){Ge!=="market"&&Mi("market",{silent:!0}),ni!=="store"&&He("store",{reset:!0,dir:"fade"}),gi(e=>{Ii=i,dn=e.setRoute([i],{optimize:!1}),Ke("product"),dn&&e.fitRoute(),t&&setTimeout(hs,900)},"market")}function Ke(i){(i==="loc"||i==="floor")&&Oi!=="loc"&&Oi!=="floor"&&(vd=Oi),Oi=i;let t=T("sheetBody");T("sheet").classList.remove("hide","tall","shrunk"),Pr="full",document.body.classList.contains("mapfull")&&(document.body.classList.remove("mapfull"),T("fFull").innerHTML=Q("expand"),T("fFull").classList.remove("on"),T("tabs").classList.toggle("on",ni==="store"&&(!ae||ae.mode==="map")));let e=ae?Up(ae.user.x,ae.user.z):Ge==="mall"?"the Main entrance":"the entrance",n=ut.car?nr(ut.car):null;if(i==="browse"&&Ge==="mall"){let s=["Wayzy Demo Market","Moda House","FunZone","Toy Galaxy","Volt Electronics","Perfume Souq","Peak Sports Arena"].map(r=>Re.units.find(a=>a.name===r)).filter(Boolean).map(hi);t.innerHTML=`<h3>Wayzy Demo Mall</h3><div class="loc">${Q("locate",16,"var(--blue)")} You are at ${Ot(e)} \xB7 <button id="shWhere" style="color:var(--blue);font-weight:700">Change</button></div>
    <div class="qchips">${s.map(r=>`<button class="qchip" data-tid="${r.id}"><div class="pimg" style="width:30px;height:30px;background:${r.color};font-weight:800;font-size:13px">${Ot(r.name[0])}</div>${Ot(r.name)}</button>`).join("")}</div>
    <button class="card" id="shCar" style="width:100%;margin-top:10px;padding:10px 12px;display:flex;align-items:center;gap:12px;text-align:left;box-shadow:none;background:var(--blue-l)"><div class="pimg" style="width:38px;height:38px;background:var(--blue)">${Q("cart",20,"#fff")}</div><div style="flex:1"><b style="font-size:14.5px">${n?"My car \xB7 "+Ot(n.id):"Save my parking spot"}</b><div class="muted" style="font-size:12.5px">${n?"Zone "+n.zone+" \xB7 tap for directions":"So Wayzy can walk you back to your car"}</div></div>${Q("chev",18,"var(--blue)")}</button>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><span class="muted" style="font-size:12px">Tap any shop for the route</span><button id="shCoach" style="font-size:12.5px;font-weight:700;color:var(--blue)">How to move the map</button></div>`,T("shCoach").onclick=am,T("shCar").onclick=()=>Ke("parking"),T("shWhere").onclick=()=>Ke("where"),t.querySelectorAll("[data-tid]").forEach(r=>r.onclick=()=>{let a=Re.units.find(o=>o.id===r.dataset.tid);Pn(hi(a))})}else if(i==="browse")t.innerHTML=`<h3>Wayzy Demo Market</h3><div class="loc">${Q("locate",16,"var(--blue)")} You are at ${e} \xB7 inside Wayzy Demo Mall</div>
    <div class="qchips">${cd().map(s=>`<button class="qchip" data-pid="${s.id}">${Pi(s,"",30)}${Ot(s.name.replace(/ \d.*$/,""))}</button>`).join("")}</div>
    <div class="btnrow" style="margin-top:10px"><button class="btn line sm" id="shMall">${Q("back",18)} Back to the mall map</button></div>`,T("shMall").onclick=()=>Mi("mall");else if(i==="where")t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3>Where are you starting?</h3><div class="muted" style="font-size:13.5px">Runs start from here.</div>
    <div class="rows" style="margin:12px 0 0;box-shadow:none;border:1px solid var(--line)">${Object.entries(ds).map(([s,r])=>`<button class="row" data-st="${s}">${Q("door",22,"var(--mint-d)")}<div class="t"><div class="n">${r.name}</div></div></button>`).join("")}${n?`<button class="row" data-st="car">${Q("cart",22,"var(--blue)")}<div class="t"><div class="n">At my car</div><div class="l">${Ot(n.id)} \xB7 Zone ${n.zone}</div></div></button>`:""}</div>`,T("shClose").onclick=()=>Ke("browse"),t.querySelectorAll("[data-st]").forEach(s=>s.onclick=()=>{let r=s.dataset.st;gi(a=>{if(r==="car")a.setUser(n.x+n.w/2+(n.rot===90?3.5:0),n.y+n.d/2+(n.rot===90?0:3.5),0);else{let o=ds[r];a.setUser(o.at[0],o.at[1],o.yaw),ut.startAt=r,nn()}a.recenter(),Dr(!1),Ke("browse")},"mall")});else if(i==="parking")n?(t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><div class="pc"><div class="pimg" style="width:64px;height:64px;background:var(--blue)">${Q("cart",30,"#fff")}</div><div style="flex:1;min-width:0;padding-right:30px"><div class="cat">My car</div><div class="name">Zone ${n.zone} \xB7 spot ${Ot(n.id)}</div><div class="loc">${Q("clock",15,"var(--mute)")} Saved ${Ot(ut.carTime||"today")}</div></div></div>
      <div class="btnrow" style="margin-top:14px"><button class="btn ghost" id="shFind">${Q("map",20)} Find my car</button><button class="btn primary" id="shCarRun">${Q("walk",20,"#fff")} Simulate run</button></div>
      <div style="display:flex;justify-content:center;gap:24px;margin-top:10px;font-size:13.5px;font-weight:700;color:var(--blue-d)"><button id="shChange">Change spot</button><button id="shClear" style="color:#D9452A">Remove</button></div>`,T("shFind").onclick=()=>Pn(Ia(n)),T("shCarRun").onclick=()=>{Pn(Ia(n)),gi(()=>setTimeout(hs,900),"mall")},T("shChange").onclick=()=>{ut.car=null,nn(),wn.mall?.setMyCar(null),Ke("parking")},T("shClear").onclick=()=>{ut.car=null,nn(),wn.mall?.setMyCar(null),Pe("Parking spot removed"),Ke("browse")}):(t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3>Save my parking spot</h3><div class="muted" style="font-size:13.5px">Pick your zone, then tap your spot on the map. Wayzy will walk you back to it later.</div>
      <div class="qchips">${Re.parking.zones.map(s=>{let r=Re.parking.spots.filter(a=>a.zone===s.id&&!a.taken).length;return`<button class="qchip" data-z="${s.id}"><div class="pimg" style="width:30px;height:30px;background:${s.color};color:#fff;font-weight:800">${s.id}</div>Zone ${s.id} \xB7 ${r} free</button>`}).join("")}</div>
      <div class="btnrow" style="margin-top:12px"><button class="btn line sm" id="shDemoSpot">${Q("sparkle",18)} Use a demo spot</button></div>`,t.querySelectorAll("[data-z]").forEach(s=>s.onclick=()=>{let r=Re.parking.zones.find(a=>a.id===s.dataset.z);uc=r.id,gi(a=>a.focusPoint((r.x0+r.x1)/2,(r.y0+r.y1)/2,46),"mall"),Pe(`Now tap your spot in Zone ${r.id}`)}),T("shDemoSpot").onclick=()=>{let s=Re.parking.spots.find(r=>r.zone==="B"&&r.taken&&r.y===222&&r.x>120)||Re.parking.spots[100];fc(s)}),T("shClose").onclick=()=>{uc=null,Ke("browse")};else if(i==="spot"&&us?.spot){let s=us.spot,r={standard:"Standard",accessible:"Accessible",ev:"EV charging",family:"Family"}[s.type];t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><div class="pc"><div class="pimg" style="width:64px;height:64px;background:var(--blue);color:#fff;font-weight:800;font-size:22px">${s.zone}</div><div style="flex:1;min-width:0;padding-right:30px"><div class="cat">Parking \xB7 Zone ${s.zone}</div><div class="name">Spot ${Ot(s.id)}</div><div class="loc">${r} \xB7 ${s.taken?"taken":"free"} (sample)</div></div></div>
    <div class="btnrow" style="margin-top:14px"><button class="btn primary" id="shSave">${Q("check",20,"#fff")} This is my spot</button><button class="btn ghost" id="shWalk">${Q("walk",20)} Walk here</button></div>`,T("shClose").onclick=Qs,T("shSave").onclick=()=>fc(s),T("shWalk").onclick=()=>Pn(e_(s))}else if(i==="target"&&Ii){let s=Ii,r=dn?.total??0,a=Math.max(1,Math.round(r/1.35/60)),o=s.kind==="mktFor"?`<div class="pc">${Pi(s.product,"",64)}<div style="flex:1;min-width:0;padding-right:30px"><div class="cat">Inside the supermarket</div><div class="name">${Ot(s.product.name)}</div><div class="loc">${Q("pin",15,"var(--coral)")} Wayzy Demo Market \xB7 ${Ot(s.product.aisle?"Aisle "+s.product.aisle:s.product.label)}</div></div></div>`:`<div class="pc">${Lr(s,64)}<div style="flex:1;min-width:0;padding-right:30px"><div class="cat">${Ot(s.category)}</div><div class="name">${Ot(s.name)}</div><div class="loc">${Q("pin",15,"var(--coral)")} ${Ot(s.label)}</div></div></div>`;t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button>${s.unit&&!s.unit.supermarket?`<button class="favBtn" id="shFav" aria-label="Save">${Q("heart",18,oc("shop",s.unit.id)?"var(--coral)":"currentColor")}</button>`:""}${o}
    <div class="stats"><div class="stat"><b>${Math.round(r)} m</b><span>walk</span></div><div class="stat"><b>${a} min</b><span>at normal pace</span></div><div class="stat"><b>${s.kind==="car"||s.kind==="spot"?"Outside":"Open"}</b><span>${s.kind==="car"||s.kind==="spot"?"car park":"10 am \u2013 11 pm"}</span></div></div>
    <div class="muted" style="font-size:12px;margin:-6px 0 10px;display:flex;align-items:center;gap:6px">${Q("access",15,"var(--sub)")} Ground floor \xB7 step-free \xB7 ${_i?"from your approximate position":"from "+Ot(e)}</div>
    <div class="btnrow">${s.kind==="super"?`<button class="btn ghost" id="shEnter">${Q("store",20)} Aisle map</button>`:""}${s.kind==="mktFor"?`<button class="btn ghost" id="shEnter" style="flex:0 0 52px;padding:0">${Q("store",22)}</button>`:""}<button class="btn line" id="shReal" style="padding:0 14px">${Q("walk",20)} Real walk</button><button class="btn primary" id="shRun" style="padding:0 14px">${Q("sparkle",20,"#fff")} Simulated run</button></div>`,T("shRun").onclick=hs,T("shClose").onclick=Qs,T("shFav")&&(T("shFav").onclick=()=>{let l=Xp("shop",s.unit.id,s.name);T("shFav").innerHTML=Q("heart",18,l?"var(--coral)":"currentColor")}),T("shEnter")&&(T("shEnter").onclick=()=>s.kind==="mktFor"?Da(s.product):Mi("market"))}else if(i==="product"&&Ii){let s=Ii,r=dn?.total??0,a=Math.max(1,Math.round(r/1.35/60));t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button>
    <div class="pc">${s.place?`<div class="pimg" style="width:76px;height:76px;background:var(--blue-l);display:grid;place-items:center">${Q("pin",34,"var(--blue)")}</div>`:Pi(s)}<div style="flex:1;min-width:0;padding-right:30px"><div class="cat">${Ot(s.place?"Place":s.category)}</div><div class="name">${Ot(s.name)}</div><div class="loc">${Q("pin",15,"var(--coral)")} ${Ot(s.label)}</div></div></div>
    <div class="stats"><div class="stat"><b>${Math.round(r)} m</b><span>walk</span></div><div class="stat"><b>${a} min</b><span>at normal pace</span></div><div class="stat"><b>${s.place?"\u2014":er(s)}</b><span>${s.place?"open now":"price"}</span></div></div>
    <div class="btnrow">${s.place?"":`<button class="btn ghost" id="shList" style="flex:0 0 52px;padding:0">${Q("list",22)}</button>`}<button class="btn line" id="shReal" style="padding:0 14px">${Q("walk",20)} Real walk</button><button class="btn primary" id="shRun" style="padding:0 14px">${Q("sparkle",20,"#fff")} Simulated run</button></div>`,T("shRun").onclick=hs,T("shList")&&(T("shList").onclick=()=>xc(s)),T("shClose").onclick=Qs}else if(i==="pick")t.innerHTML=`<h3>Simulate a run</h3><div class="muted" style="font-size:14px">Pick a place. We'll draw the route, then walk you there in 3D.</div>
    <div class="qchips">${(Ge==="mall"?[...["Toy Galaxy","Moda House","FunZone","Volt Electronics","Wayzy Demo Market"].map(s=>Re.units.find(r=>r.name===s)).filter(Boolean).map(s=>`<button class="qchip" data-tgo="${s.id}"><div class="pimg" style="width:30px;height:30px;background:${Re.categories[s.cat].color};font-weight:800">${Ot(s.name[0])}</div>${Ot(s.name)}</button>`),ut.car?`<button class="qchip" data-car="1"><div class="pimg" style="width:30px;height:30px;background:var(--blue)">${Q("cart",16,"#fff")}</div>My car</button>`:""]:cd().map(s=>`<button class="qchip" data-pid="${s.id}" data-go="1">${Pi(s,"",30)}${Ot(s.name.replace(/ \d.*$/,""))}</button>`)).join("")}</div>`,t.querySelectorAll("[data-tgo]").forEach(s=>s.onclick=()=>{Pn(hi(Re.units.find(r=>r.id===s.dataset.tgo))),gi(()=>setTimeout(hs,900),"mall")}),t.querySelectorAll("[data-car]").forEach(s=>s.onclick=()=>{Pn(Ia(nr(ut.car))),gi(()=>setTimeout(hs,900),"mall")});else if(i==="route"&&dn){let s=dn.total,r=Math.max(1,Math.round(s/1.35/60));t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3>Your list route</h3><div class="loc">${Q("walk",16,"var(--blue)")} ${dn.stops.length} stops \xB7 ${Math.round(s)} m \xB7 about ${r} min</div>
    <div class="miniList">${dn.stops.map((a,o)=>`<button class="mini" data-pid="${a.id}" style="position:relative">${Pi(a)}<span style="position:absolute;top:6px;left:6px;width:22px;height:22px;border-radius:11px;background:var(--coral);color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center">${o+1}</span><div class="n">${Ot(a.name)}</div><div class="p">${a.aisle?"Aisle "+a.aisle:Ot(a.label.split(" \xB7 ")[0])}</div></button>`).join("")}</div>
    <div class="btnrow" style="margin-top:12px"><button class="btn line" id="shReal" style="padding:0 14px">${Q("walk",20)} Real walk</button><button class="btn primary" id="shRun" style="padding:0 14px">${Q("sparkle",20,"#fff")} Simulated run</button></div>`,T("shRun").onclick=hs,T("shClose").onclick=Qs}else if(i==="place"&&us){let s=us;if(s.mallItems)t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3 style="padding-right:40px">${Ot(s.title)}</h3><div class="loc">${Ot(s.sub)}</div>
      <div class="rows" style="margin:10px 0 0;box-shadow:none;border:1px solid var(--line)">${s.mallItems.slice(0,30).map(r=>`<button class="row" data-mt="${Ot(r.id)}">${Lr(r,40)}<div class="t"><div class="n">${Ot(r.name)}</div><div class="l">${Ot(r.label)}</div></div>${Q("chev",18,"var(--chev)")}</button>`).join("")}</div>`,t.querySelectorAll("[data-mt]").forEach(r=>r.onclick=()=>Pn(s.mallItems.find(a=>a.id===r.dataset.mt)));else{let r=s.items.slice(0,14);t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3 style="padding-right:40px">${Ot(s.title)}</h3><div class="loc">${Ot(s.sub)}${s.items.length?` \xB7 ${s.items.length} products`:""}</div>
      ${r.length?`<div class="miniList">${r.map(a=>`<button class="mini" data-pid="${a.id}">${Pi(a)}<div class="n">${Ot(a.name)}</div><div class="p">${er(a)}</div></button>`).join("")}</div>`:""}
      ${s.at?`<div class="btnrow" style="margin-top:12px"><button class="btn ghost" id="shGo">${Q("walk",20)} Take me here</button></div>`:""}`,T("shGo")&&(T("shGo").onclick=()=>{let a={id:"place-x",name:s.title,place:!0,x:s.at[0],y:s.at[1],z:1,stand:s.at,label:s.sub};Ii=a,dn=ae.setRoute([a],{optimize:!1}),dn?(Ke("product"),ae.fitRoute()):Pe("No walking route to that spot")})}T("shClose").onclick=Qs}else if(i==="loc")t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3>Your position</h3>
    <div style="margin-top:6px">${_i?`<span class="pillWarn">Approximate \xB7 \xB1${Td()} m \xB7 simulated</span>`:`<span class="pillOk">${Q("check",13,"var(--mint-d)",3)} Set at ${Ot(e)}</span>`}</div>
    <div class="infoRow">${Q("info",20,"var(--sub)")}<div><b>This demo does not track your phone.</b> Your position comes from the start point you pick or a QR checkpoint (simulated here). Live sensor positioning is still being tested and is not part of this demo.</div></div>
    <div class="btnrow" style="margin-top:12px"><button class="btn primary" id="shQr" style="padding:0 12px">${Q("scan",20,"#fff")} Scan QR</button><button class="btn line" id="shStart" style="padding:0 12px">${Q("door",20)} Start point</button></div>
    <div class="rows" style="margin:12px 0 0;box-shadow:none;border:1px solid var(--line)"><button class="set" id="shWeak"><div class="si" style="background:var(--amber-l)">${Q("locate",20,"#9A6A0E")}</div><div style="flex:1;text-align:left"><div>Simulate a weak signal</div><div class="muted" style="font-size:12px;font-weight:600">See how an uncertain position is shown</div></div><span class="sw ${_i?"on":""}"></span></button><button class="set" id="shRe"><div class="si" style="background:var(--blue-l)">${Q("locate",20,"var(--blue)")}</div>Re-centre the map on me</button></div>`,T("shClose").onclick=yd,T("shQr").onclick=rm,T("shRe").onclick=()=>ae?.recenter(),T("shStart").onclick=()=>{if(Ge==="mall"){Ke("where");return}gi(s=>{s.resetUser(),s.recenter()}),Dr(!1),Pe("Start set at the entrance"),Ke("loc")},T("shWeak").onclick=()=>{Dr(!_i),Ke("loc"),_i&&ae?.recenter()};else if(i==="floor")t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3>Floors</h3>
    <div class="rows" style="margin:10px 0 0;box-shadow:none;border:1px solid var(--line)"><div class="set"><div class="si" style="background:var(--ink);color:var(--card);font-weight:800">G</div>Ground floor<span class="v">You are here</span></div></div>
    <div class="infoRow">${Q("info",20,"var(--sub)")}<div><b>This demo venue has one floor,</b> so every route here is step-free. Routes across floors by stairs, escalator or lift, with a step-free option, are planned but not built in this demo.</div></div>`,T("shClose").onclick=yd;else if(i==="done"){let s=Ii,r=s?s.name:nm?.name||"your stop";t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button>${La?`<div class="ok">${Q("check",18,"var(--mint-d)",3)} Run finished</div>`:""}<h3>${La?s?.kind==="car"?"You are at your car":"You are at "+Ot(r):"Run stopped \xB7 you are near "+Ot(Up(ae.user.x,ae.user.z))}</h3><div class="muted" style="font-size:13.5px">The next route starts from here.</div>
    <div class="btnrow" style="margin-top:14px"><button class="btn line" id="shEnt">${Q("locate",20)} From entrance</button><button class="btn primary" id="shAgain">${Q("replay",20,"#fff")} Run again</button></div>`,T("shClose").onclick=Qs,T("shEnt").onclick=()=>{ae.resetUser(),Qs(),ae.overview()},T("shAgain").onclick=()=>{if(!dn)return;let a=dn.stops;ae.resetUser(),dn=ae.setRoute(a,{optimize:a.length>2}),hs()}}t.querySelectorAll("[data-pid]").forEach(s=>s.onclick=()=>{let r=vi[s.dataset.pid];if(s.dataset.go){Da(r,!0);return}if(Oi==="route"){ae.focusPoint(r.stand[0],r.stand[1],14);return}Da(r)}),T("shReal")&&(T("shReal").onclick=h_),requestAnimationFrame(Hi)}function fc(i){ut.car=i.id;let t=new Date;ut.carTime=`today ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`,nn(),uc=null,gi(e=>e.setMyCar(i),"mall"),Pe(`Saved \xB7 Zone ${i.zone} \xB7 spot ${i.id}`),Ke("parking")}function Up(i,t){if(Ge==="mall"||ae&&ae===wn.mall){for(let[o,l]of Object.entries(ds))if(Math.hypot(i-l.at[0],t-l.at[1])<6)return"the "+l.name;let s=ut.car?nr(ut.car):null;if(s&&Math.hypot(i-s.x-s.w/2,t-s.y-s.d/2)<6)return"your car";if(!pc(i,t,Re.footprint)){let o=Re.parking.zones.find(l=>i>=l.x0&&i<=l.x1&&t>=l.y0&&t<=l.y1);return o?`the car park \xB7 ${o.name}`:"outside the mall"}let r=null,a=1e9;for(let o of Re.units){let l=Math.hypot(o.door[0]-i,o.door[1]-t);l<a&&(a=l,r=o)}return r?r.name:"the mall"}if(Math.hypot(i-Be.entrance.door[0],t-Be.entrance.door[1])<3)return"the entrance";let e=Be.aisles.find(s=>i>s.x0-.2&&i<s.x1+.2&&t>6&&t<25.5);if(e)return`Aisle ${e.n} \xB7 ${t<15.75?e.halves.N:e.halves.S}`;let n=Be.zones.find(s=>s.poly&&pc(i,t,s.poly));return n?n.name:"the store"}function pc(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[a,o]=e[s],[l,c]=e[r];o>t!=c>t&&i<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}var r_={fridge:"Fridges",freezer:"Freezers",chest:"Chest freezer",produceWall:"Produce wall",produceTable:"Produce table",counter:"Fresh counter",bakeryCounter:"Bakery counter",breadRack:"Bread rack",checkout:"Checkout",selfCheckout:"Self-checkout",serviceDesk:"Customer service",endcap:"Promo end",promoIsland:"Offers island",pharmacyShelf:"Pharmacy shelf",cafeCounter:"Caf\xE9 counter",cafeTable:"Caf\xE9 seating",trolleys:"Trolleys"};function a_(i){if(i.kind==="gondola"){let n=i.g,s=Be.products.filter(h=>h.aisle&&Math.abs(h.x-n.x)<.8&&h.y>=n.y0-.2&&h.y<=n.y1+.2),r=Be.aisles.find(h=>Math.abs(h.x1-(n.x-.6))<.3),a=Be.aisles.find(h=>Math.abs(h.x0-(n.x+.6))<.3),o=n.y1<16?"N":"S",l=[r,a].filter(Boolean).map(h=>`${h.halves[o]} (Aisle ${h.n})`),c=[n.x+(a?.6+.7:-1.3),Math.min(n.y1-1,Math.max(n.y0+1,i.z))];return{title:l.join(" \xB7 ")||"Shelf unit",sub:"Shelf unit \xB7 both sides",items:s,at:c}}if(i.kind==="fixture"){let n=i.f,s=Be.zones.find(l=>l.id===n.zone),r=Be.products.filter(l=>l.zone&&l.zone===n.zone&&Math.hypot(l.x-n.x,l.y-n.y)<Math.max(n.w,n.d)/2+1.5);!r.length&&n.zone&&(r=Be.products.filter(l=>l.zone===n.zone));let a=n.label||r_[n.type]||"Fixture",o=n.lane?` ${n.lane}`:"";return{title:a+o,sub:s?s.name:n.promo?"This week's offers":"Store service",items:n.promo?Object.keys(ji).map(l=>vi[l]).slice(0,8):r,at:[n.x,n.y]}}let t=Be.aisles.find(n=>i.x>n.x0&&i.x<n.x1&&i.z>6&&i.z<25.5);if(t){let n=i.z<15.75?"N":"S";return{title:`Aisle ${t.n} \xB7 ${t.halves[n]}`,sub:n==="N"?"Back half of the aisle":"Front half of the aisle",items:Be.products.filter(s=>s.aisle===t.n&&s.half===n),at:[t.x,i.z]}}let e=Be.zones.find(n=>n.poly&&pc(i.x,i.z,n.poly));return e?{title:e.name,sub:"Department",items:Be.products.filter(n=>n.zone===e.id),at:[i.x,i.z]}:null}function o_(i,t){if(t===Ge){if(i.type==="frame"){let e=T("fCompass").firstChild;if(e&&(e.style.transform=`rotate(${i.yaw}deg)`),ae&&ae.mode==="map"&&performance.now()>im){let n=ae.style?"3d":i.pitch<8?"2d":"25d";n!==So&&(So=n,ut.set.view=n,sm(n))}return}if(i.type==="pick"){if(ae.mode!=="map"||Oi==="route")return;if(t==="mall"){let n=i.hit;if(n.kind==="unit"){if(n.u.supermarket&&Oi==="target"&&Ii?.kind==="super"){Mi("market");return}Pn(hi(n.u));return}if(n.kind==="fac"){Pn(Mc(n.f));return}if(n.kind==="spot"){ae.clearRoute(),Ii=null,us={spot:n.spot},Ke("spot");return}return}let e=a_(i.hit);if(!e)return;us=e,ae.clearRoute(),Ii=null,Ke("place");return}if(i.type==="orbit"){T("rRecenter").classList.toggle("on",i.active),ic();return}if(i.type==="mode")return d_(i.mode);if(i.type==="guide"){if(xd)return;let e=i.text;T("gt").textContent!==e&&(T("gt").textContent=e),T("ga").dataset.d!==i.dir&&(T("ga").dataset.d=i.dir,T("ga").innerHTML=t_(i.dir)),T("guide").classList.toggle("arrive",i.dir==="arrive");let n=(_i?"\u2248 Approximate position \xB7 ":"")+(i.dir==="arrive"&&i.left<1?i.p.label:`${Math.round(i.left)} m to ${i.p.name}`);T("gs").textContent!==n&&(T("gs").textContent=n),T("rLeft").textContent=`${Math.round(i.total)} m left`,T("wLeft").textContent=T("rLeft").textContent,T("rSub").textContent=i.legs>1?`Stop ${i.leg+1} of ${i.legs} \xB7 ${i.p.name}`:`${i.p.name} \xB7 ${i.p.label}`,T("wSub").textContent=T("rSub").textContent,T("prog").style.width=100*(1-i.total/Math.max(1,dn?.total||1))+"%";return}if(i.type==="arrive"){let e=i.p;nm=e,T("runbar").classList.remove("on");let n=t==="mall",s=T("arriveCard"),r=T("tag");if(n){r.innerHTML=e.kind==="mktFor"?`<b>Wayzy Demo Market</b><span>${Ot(e.product.name)} is inside</span>`:e.kind==="car"?`<b>My car</b><span>${Ot(e.label)}</span>`:`<b>${Ot(e.name)}</b><span>${Ot(e.category||"")}</span>`;let a=e.kind==="mktFor"?`<button class="btn primary" id="aIn">${Q("store",20,"#fff")} Continue inside</button>`:e.kind==="super"?`<button class="btn primary" id="aIn">${Q("store",20,"#fff")} Open aisle map</button>`:e.kind==="spot"?`<button class="btn primary" id="aSave">${Q("check",20,"#fff")} Save as my spot</button>`:`<button class="btn primary" id="aDone">${Q("map",20,"#fff")} Back to map</button>`;s.innerHTML=`<div class="ok">${Q("check",18,"var(--mint-d)",3)} ${e.kind==="car"?"You found your car":"You've arrived"}</div>
      <div style="display:flex;gap:12px;align-items:center">${e.kind==="mktFor"?Pi(e.product,"",56):Lr(e,56)}<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:16px">${Ot(e.kind==="mktFor"?"Wayzy Demo Market":e.name)}</div><div class="muted" style="font-size:13px">${Ot(e.kind==="mktFor"?`Next: ${e.product.name} \xB7 ${e.product.aisle?"Aisle "+e.product.aisle:e.product.label}`:e.label)}</div></div></div>
      <div class="btnrow" style="margin-top:14px">${a}</div>
      <div style="display:flex;justify-content:center;gap:22px;margin-top:10px;font-size:13.5px;font-weight:700;color:var(--blue-d)"><button id="aReplay">Replay</button>${e.kind==="mktFor"||e.kind==="super"||e.kind==="spot"?'<button id="aDone2">Back to map</button>':""}</div>`,s.classList.add("on"),requestAnimationFrame(Hi),ic(),T("aIn")&&(T("aIn").onclick=()=>{let o=e.product;gd(),ae.exitNow(),ae.clearRoute(),o?Da(o,!0):Mi("market")}),T("aSave")&&(T("aSave").onclick=()=>{tr(!0),fc(e.spot)}),T("aDone")&&(T("aDone").onclick=()=>tr(!0)),T("aDone2")&&(T("aDone2").onclick=()=>tr(!0)),T("aReplay").onclick=()=>{s.classList.remove("on"),T("runbar").classList.add("on"),ae.replay()},ut.runs++,nn();return}r.innerHTML=e.place?`<b>${Ot(e.name)}</b><span>${Ot(e.label)}</span>`:`<b>${Ot(e.name)}</b><span>${er(e).replace('class="was"','class="was" style="color:#AFC0D4"')}</span><em>${e.shelf?"Shelf "+e.shelf+" \xB7 bay "+e.bay:Ot(e.label)}</em>`,s.innerHTML=`<div class="ok">${Q("check",18,"var(--mint-d)",3)} You've arrived${i.legs>1?` \xB7 stop ${i.leg+1} of ${i.legs}`:""}</div>
    <div style="display:flex;gap:12px;align-items:center">${e.place?`<div class="pimg" style="width:56px;height:56px;background:var(--blue-l)">${Q("pin",26,"var(--blue)")}</div>`:Pi(e,"",56)}<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:16px">${Ot(e.name)}</div><div class="muted" style="font-size:13px">${Ot(e.label)}</div></div>${e.place?"":`<div style="font-weight:800">${er(e)}</div>`}</div>
    <div class="btnrow" style="margin-top:14px">${e.place?"":`<button class="btn ghost" id="aTrolley">${Q("cart",20)} Add</button>`}${i.last?`<button class="btn primary" id="aDone">${Q("map",20,"#fff")} Back to map</button>`:`<button class="btn primary" id="aNext">Next stop ${Q("next",20,"#fff")}</button>`}</div>
    <div style="display:flex;justify-content:center;gap:22px;margin-top:10px;font-size:13.5px;font-weight:700;color:var(--blue-d)"><button id="aReplay">Replay</button>${i.last?'<button id="aMall">Back to the mall</button>':'<button id="aEnd">End run</button>'}</div>`,s.classList.add("on"),requestAnimationFrame(Hi),ic(),T("aTrolley")&&(T("aTrolley").onclick=()=>{Wp(e),T("aTrolley").innerHTML=Q("check",20)+" Added"}),T("aNext")&&(T("aNext").onclick=()=>{s.classList.remove("on"),T("runbar").classList.add("on"),ae.nextLeg()}),T("aDone")&&(T("aDone").onclick=()=>tr(!0)),T("aEnd")&&(T("aEnd").onclick=()=>tr(!0)),T("aMall")&&(T("aMall").onclick=()=>{gd(),ae.exitNow(),ae.clearRoute(),Mi("mall")}),T("aReplay").onclick=()=>{s.classList.remove("on"),T("runbar").classList.add("on"),ae.replay()},i.last&&(ut.runs++,nn())}}}var La=!1,nm=null;function hs(){if(!ae||!dn){Pe("Pick a place first");return}ae.mode==="map"&&(La=!1,Rs=ut.set.speed*(Ge==="mall"?2:1),ae.setSpeed(Rs),T("rSpeed").textContent=Rs+"\xD7",T("rPause").innerHTML=Q("pause",20),ae.startRun())}function tr(i=!1){La=i,T("arriveCard").classList.remove("on"),T("runbar").classList.remove("on"),ae.toMap(!1)}var So=ut.set.view||"25d",im=0,vd="browse",_i=!1,xd=!1;function bc(i,t=!1){So=i,ut.set.view=i,nn(),sm(i),im=performance.now()+1100;let e=ae;!e||e.mode!=="map"||(i==="2d"?(e.setStyle(!1),e.set2D(!0)):i==="25d"?(e.setStyle(!1),e.set2D(!1)):e.setStyle(!0),t||Pe(i==="2d"?"2D \xB7 top-down plan":i==="25d"?"2.5D \xB7 tilted plan with low walls":Ge==="mall"?"3D \xB7 full-height shops and signs":"3D \xB7 realistic shelves"))}function sm(i){T("viewSeg").querySelectorAll("[data-v]").forEach(t=>{t.classList.toggle("on",t.dataset.v===i),t.setAttribute("aria-pressed",String(t.dataset.v===i))})}var Td=()=>Ge==="mall"?6:2.5;function Ad(){let i=T("demoTag");i.classList.toggle("approx",_i),i.innerHTML=_i?`<i></i>Location approximate \xB7 \xB1${Td()} m <b class="fix">Fix</b>`:"<i></i>Demo position <em>\xB7 not live tracking</em>"}function Dr(i){_i=i;for(let[t,e]of Object.entries(wn))e?.setConfidence(i?t==="mall"?6:2.5:0);Ad()}function yd(){Ke(dn&&["target","product","route"].includes(vd)?vd:"browse")}function rm(){let i=document.createElement("div");i.style.cssText="position:absolute;inset:0;background:rgba(10,18,30,.78);z-index:850;display:grid;place-items:center;color:#fff;text-align:center;animation:fadeIn .2s";let t="";for(let e=0;e<49;e++)((e*37+(e>>3)*11)%5<2||[0,1,7,8,5,6,12,13,35,36,42,43].includes(e))&&(t+=`<rect x="${e%7*14}" y="${Math.floor(e/7)*14}" width="14" height="14" fill="#fff"/>`);i.innerHTML=`<div><div style="width:190px;height:190px;border-radius:24px;border:3px solid rgba(255,255,255,.85);margin:0 auto 16px;position:relative;overflow:hidden;display:grid;place-items:center"><svg width="98" height="98" viewBox="0 0 98 98" opacity=".9">${t}</svg><div class="scanLine"></div></div><b style="font-size:17px">Reading a venue checkpoint\u2026</b><div style="opacity:.8;font-size:13px;margin-top:4px">Simulated \xB7 no camera is used</div></div>`,bd.appendChild(i),setTimeout(()=>{i.remove();let e=ae;if(!e)return;let n=Ge==="mall"?Object.values(ds):[{name:"the entrance",at:null}],s=n[0],r=1e9;for(let a of n){if(!a.at)continue;let o=Math.hypot(a.at[0]-e.user.x,a.at[1]-e.user.z);o<r&&(r=o,s=a)}s.at?e.setUser(s.at[0],s.at[1],s.yaw):e.resetUser(),Dr(!1),e.recenter(),dn&&(dn=e.setRoute(dn.stops,{optimize:dn.stops.length>2})),yd(),Pe(`Checkpoint read \xB7 you are at ${s.name} (simulated)`)},1500)}var l_={drag:'<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',pinch:'<path d="M4 4l6 6M20 20l-6-6M4 4h5M4 4v5M20 20h-5M20 20v-5"/>',rotate:'<path d="M20 12a8 8 0 11-2.6-5.9M20 4v5h-5"/>',tilt:'<path d="M3 16l9 4 9-4M12 4l9 4-9 4-9-4z"/>'},c_=i=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" style="stroke:var(--blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${l_[i]}</svg>`;function am(){let i=T("coach"),t=gc?[["drag","Drag with one finger","Move around"],["pinch","Pinch","Zoom in and out"],["rotate","Twist with two fingers","Rotate \xB7 tap the compass for north up"],["tilt","Slide two fingers up or down","Tilt the view (2.5D and 3D)"]]:[["drag","Drag","Move around"],["pinch","Scroll or + / \u2212","Zoom in and out"],["rotate","Right-drag or Shift-drag","Rotate and tilt \xB7 compass = north up"],["tilt","2D \xB7 2.5D \xB7 3D","Switch the view, top left"]];i.innerHTML=`<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px"><b style="font-size:17px">Moving the map</b><span class="badge-demo">Tip</span></div>
    ${t.map(([e,n,s])=>`<div class="cr"><div class="gi">${c_(e)}</div><div><b>${n}</b><span>${s}</span></div></div>`).join("")}
    <button class="btn primary full" id="coachOk" style="margin-top:8px;height:46px">Got it</button>`,i.style.bottom=T("sheet").offsetHeight+T("tabs").offsetHeight-64+"px",i.classList.add("on"),T("coachOk").onclick=()=>{i.classList.remove("on"),ut.set.coach=!0,nn()}}function mc(i){let t=T("demoMenu"),e=i??!t.classList.contains("on");t.classList.toggle("on",e),e&&(t.innerHTML=`<div class="dh">Try a situation \xB7 simulated</div><button id="dmOff">${Q("walk",20,"var(--coral-d)")} Go off the route</button><button id="dmWeak">${Q("locate",20,"#9A6A0E")} ${_i?"Get a good signal back":"Weak position signal"}</button>`,T("dmOff").onclick=()=>{mc(!1),om()},T("dmWeak").onclick=()=>{mc(!1),Dr(!_i),Pe(_i?"Position approximate \xB7 the amber circle shows where you might be":"Good signal again")})}function om(){if(!ae||ae.mode!=="run"){Pe("Start a run first");return}ae.driftOff(Ge==="mall"?3:1.6)&&(xd=!0,T("guide").classList.add("warn"),T("gt").textContent="You seem to be off the route",T("gs").textContent="Finding a new way from where you are\u2026",T("ga").dataset.d="warn",T("ga").innerHTML=Q("replay",28,"#fff",2.4),setTimeout(()=>{let i=ae.rerouteHere();xd=!1,T("guide").classList.remove("warn"),T("ga").dataset.d="",i&&(dn=i,Pe(`New route \xB7 ${Math.round(i.total)} m to go`))},2300))}var ci=null,nc=null,Ye={steps:0,heading:null,got:!1,lp:null,base:null,up:!1,last:0,onStep:null,onHead:null,motion(i){let t=i.accelerationIncludingGravity;if(!t||t.x==null)return;Ye.got=!0;let e=Math.hypot(t.x,t.y,t.z),n=performance.now();Ye.lp=Ye.lp==null?e:Ye.lp*.75+e*.25,Ye.base=Ye.base==null?e:Ye.base*.985+e*.015;let s=Ye.lp-Ye.base;!Ye.up&&s>1.1&&n-Ye.last>300?(Ye.up=!0,Ye.last=n,Ye.steps++,Ye.onStep?.()):Ye.up&&s<.3&&(Ye.up=!1)},orient(i){let t=null;i.webkitCompassHeading!=null&&!isNaN(i.webkitCompassHeading)?t=i.webkitCompassHeading:i.alpha!=null&&(t=(360-i.alpha)%360),t!=null&&(Ye.heading=t,Ye.onHead?.(t))},start(){if(!window.isSecureContext||typeof DeviceMotionEvent>"u")return Promise.resolve("This browser can't read the motion sensors here.");let i=[];try{typeof DeviceMotionEvent.requestPermission=="function"&&i.push(DeviceMotionEvent.requestPermission()),typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"&&i.push(DeviceOrientationEvent.requestPermission().catch(()=>"denied"))}catch{return Promise.resolve("Motion access is blocked on this page.")}return Promise.all(i).then(t=>t[0]==="denied"?"Motion access was not allowed. To try again, close and reopen the page and tap Allow.":(Object.assign(Ye,{steps:0,got:!1,lp:null,base:null,up:!1,heading:null}),addEventListener("devicemotion",Ye.motion),addEventListener("ondeviceorientationabsolute"in window?"deviceorientationabsolute":"deviceorientation",Ye.orient),new Promise(e=>setTimeout(()=>{Ye.got?e(!0):(Ye.stop(),e("No motion data from this device or page."))},1600)))).catch(()=>"Motion access is blocked on this page.")},stop(){removeEventListener("devicemotion",Ye.motion),removeEventListener("deviceorientationabsolute",Ye.orient),removeEventListener("deviceorientation",Ye.orient)}};function h_(){if(!ae||!dn){Pe("Pick a place first");return}if(ae.mode!=="map"||ci)return;let i=ae,t=Ye.start();ci={mode:"starting"},Pe("Starting real walk\u2026",1400),t.then(e=>{ci={mode:e===!0?"sensor":"tap",h0:null,y0:null},document.body.classList.add("walking"),La=!1,Dr(!1),i.setManual(!0),i.startRun(),Ye.onStep=()=>{i.stepBy(ut.set.stepLen||.7),Np()},Ye.onHead=n=>{ci?.mode!=="sensor"||i.mode!=="run"||(ci.h0==null&&(ci.h0=n,ci.y0=i.routeYaw),i.setWalkYaw(ci.y0+(n-ci.h0)))},Np(),e!==!0?Pe(e+" Using tap-as-you-walk instead.",4500):Pe("Hold the phone flat in front of you, facing the way you walk",3600)})}function Np(){let i=ci;!i||i.mode==="starting"||(T("wStat").innerHTML=i.mode==="sensor"?`${Q("walk",16,"var(--mint-d)")}<span><b style="color:var(--ink)">${Ye.steps} steps</b> \xB7 compass ${Ye.heading!=null?"on":"off"} \xB7 ${(ut.set.stepLen||.7).toFixed(1)} m a step \xB7 demo accuracy</span>`:`${Q("info",16,"var(--sub)")}<span>Tap mode \xB7 your phone isn't being tracked. Tap <b style="color:var(--ink)">Next turn</b> each time you reach a turn.</span>`,T("wAlign").style.display=i.mode==="sensor"?"":"none",T("wNext").textContent=i.mode==="sensor"?"I'm at the turn":"Next turn")}function u_(){if(ci){ci=null,Ye.stop(),Ye.onStep=Ye.onHead=null,document.body.classList.remove("walking");for(let i of Object.values(wn))i?.setManual(!1)}}var Pr="full",_d=!1;function Ra(i,t=!1){Pr=i,T("sheet").classList.toggle("shrunk",i==="mini"),i==="mini"&&T("sheet").classList.remove("tall"),t?_d=!0:setTimeout(Hi,340)}function Md(i){document.body.classList.toggle("mapfull",i),T("fFull").innerHTML=Q(i?"shrink":"expand"),T("fFull").setAttribute("aria-label",i?"Exit full-screen map":"Full-screen map"),T("fFull").classList.toggle("on",i),T("tabs").classList.toggle("on",!i&&ni==="store"&&(!ae||ae.mode==="map")),i?setTimeout(Hi,340):(T("sheet").classList.remove("hide"),Ra("full")),i&&Pe("Full-screen map \xB7 tap the same button to bring everything back")}function ic(){let i=T("arriveCard");T("rRecenter").style.bottom=i.classList.contains("on")?i.offsetHeight+28+"px":""}function d_(i){let t=i!=="map";if(t&&document.body.classList.contains("mapfull")&&Md(!1),t||T("rRecenter").classList.remove("on"),ic(),i==="toRun"&&!ut.lookTip&&(ut.lookTip=!0,setTimeout(()=>Pe("Tip: drag to look around \xB7 pinch to zoom \xB7 it snaps back by itself",3600),2600)),T("mapTop").style.display=t?"none":"",T("fabs").style.opacity=t?0:1,T("fabs").style.pointerEvents=t?"none":"",T("mapCtl").style.opacity=t?0:1,T("mapCtl").style.pointerEvents=t?"none":"",T("demoTag").style.display=t?"none":"",T("coach").classList.remove("on"),(!t||i==="toMap")&&mc(!1),Ad(),T("sheet").classList.toggle("hide",t),T("tabs").classList.toggle("on",!t&&ni==="store"),T("guide").classList.toggle("on",i==="run"||i==="toRun"||i==="arrive"||i==="leave"),i==="toRun"&&(T("runbar").classList.add("on"),T("arriveCard").classList.remove("on")),i==="toMap"&&(T("guide").classList.remove("on"),T("runbar").classList.remove("on"),T("arriveCard").classList.remove("on")),i==="map")if(u_(),nc){let e=nc;nc=null,Ke(e)}else(La||["route","product","target"].includes(Oi))&&(ae.clearRoute(),Ke("done"));requestAnimationFrame(Hi)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
