(()=>{var Ru="170";var jp=0,Ed=1,Kp=2;var Hf=1,ro=2,vs=3,ss=0,ti=1,Hn=2,Vn=0,ia=1,Sd=2,wd=3,Td=4,Cu=5,Ui=100,Qp=101,tm=102,em=103,nm=104,xa=200,im=201,sm=202,rm=203,ih=204,sh=205,kl=206,am=207,Ul=208,om=209,lm=210,cm=211,hm=212,um=213,dm=214,rh=0,ah=1,oh=2,oa=3,lh=4,ch=5,hh=6,uh=7,Vf=0,fm=1,pm=2,ks=0,Pu=1,Iu=2,Du=3,Sr=4,mm=5,Lu=6,Fu=7;var Gf=300,la=301,ca=302,dh=303,fh=304,Nl=306,Ci=1e3,fr=1001,ph=1002,ai=1003,gm=1004;var So=1005;var ns=1006,_c=1007;var pr=1008;var Xi=1009,Wf=1010,$f=1011,Za=1012,ku=1013,mr=1014,is=1015,ls=1016,Uu=1017,Nu=1018,Ns=1020,Xf=35902,qf=1021,Yf=1022,Ri=1023,Zf=1024,Jf=1025,sa=1026,zs=1027,zu=1028,Bu=1029,jf=1030,Ou=1031;var Hu=1033,sl=33776,rl=33777,al=33778,ol=33779,mh=35840,gh=35841,vh=35842,xh=35843,yh=36196,_h=37492,Mh=37496,bh=37808,Eh=37809,Sh=37810,wh=37811,Th=37812,Ah=37813,Rh=37814,Ch=37815,Ph=37816,Ih=37817,Dh=37818,Lh=37819,Fh=37820,kh=37821,ll=36492,Uh=36494,Nh=36495,Kf=36283,zh=36284,Bh=36285,Oh=36286;var hl=2300,Hh=2301,Mc=2302,Ad=2400,Rd=2401,Cd=2402;var vm=3200,xm=3201;var Vu=0,ym=1,Fs="",Mn="srgb",ya="srgb-linear",zl="linear",ln="srgb";var Ur=7680;var Pd=519,_m=512,Mm=513,bm=514,Qf=515,Em=516,Sm=517,wm=518,Tm=519,Vh=35044;var Id="300 es",ys=2e3,ul=2001,Bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cl=Math.PI/180,Gh=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]).toLowerCase()}function Kn(i,t,e){return Math.max(t,Math.min(e,i))}function Am(i,t){return(i%t+t)%t}function bc(i,t,e){return(1-e)*i+e*t}function es(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],A=s[1],w=s[4],_=s[7],W=s[2],D=s[5],N=s[8];return r[0]=a*x+o*A+l*W,r[3]=a*m+o*w+l*D,r[6]=a*p+o*_+l*N,r[1]=c*x+h*A+d*W,r[4]=c*m+h*w+d*D,r[7]=c*p+h*_+d*N,r[2]=u*x+f*A+g*W,r[5]=u*m+f*w+g*D,r[8]=u*p+f*_+g*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new ze;function tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rm(){let i=dl("canvas");return i.style.display="block",i}var Dd={};function Wa(i){i in Dd||(Dd[i]=!0,console.warn(i))}function Cm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Pm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Im(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ke={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ln&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ln&&(i.r=ra(i.r),i.g=ra(i.g),i.b=ra(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fs?zl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ld=[.64,.33,.3,.6,.15,.06],Fd=[.2126,.7152,.0722],kd=[.3127,.329],Ud=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[ya]:{primaries:Ld,whitePoint:kd,transfer:zl,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:Fd,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:Ld,whitePoint:kd,transfer:ln,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:Fd,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}});var Nr,Wh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Nr===void 0&&(Nr=dl("canvas")),Nr.width=t.width,Nr.height=t.height;let n=Nr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Nr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ms(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dm=0,fl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lm=0,_i=class i extends Bs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fr,s=fr,r=ns,a=pr,o=Ri,l=Xi,c=i.DEFAULT_ANISOTROPY,h=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=_s(),this.name="",this.source=new fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case fr:t.x=t.x<0?0:1;break;case ph:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case fr:t.y=t.y<0?0:1;break;case ph:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=Gf;_i.DEFAULT_ANISOTROPY=1;var un=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,_=(f+1)/2,W=(p+1)/2,D=(h+u)/4,N=(d+x)/4,G=(g+m)/4;return w>_&&w>W?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=D/n,r=N/n):_>W?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=D/s,r=G/s):W<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),n=N/r,s=G/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(d-x)/A,this.z=(u-h)/A,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$h=class extends Bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new un(0,0,t,e),this.scissorTest=!1,this.viewport=new un(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ns,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new _i(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends $h{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pl=class extends _i{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xh=class extends _i{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-o,p=l*u+c*f+h*g+d*x,A=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let W=Math.sqrt(w),D=Math.atan2(W,p*A);m=Math.sin(m*D)/W,o=Math.sin(o*D)/W}let _=o*A;if(l=l*m+u*_,c=c*m+f*_,h=h*m+g*_,d=d*m+x*_,m===1-o){let W=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=W,c*=W,h*=W,d*=W}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new k,zd=new qi,bs=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gi):Gi.fromBufferAttribute(r,a),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(La),To.subVectors(this.max,La),zr.subVectors(t.a,La),Br.subVectors(t.b,La),Or.subVectors(t.c,La),Rs.subVectors(Br,zr),Cs.subVectors(Or,Br),rr.subVectors(zr,Or);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-rr.z,rr.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,rr.z,0,-rr.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-rr.y,rr.x,0];return!Tc(e,zr,Br,Or,To)||(e=[1,0,0,0,1,0,0,0,1],!Tc(e,zr,Br,Or,To))?!1:(Ao.crossVectors(Rs,Cs),e=[Ao.x,Ao.y,Ao.z],Tc(e,zr,Br,Or,To))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ds=[new k,new k,new k,new k,new k,new k,new k,new k],Gi=new k,wo=new bs,zr=new k,Br=new k,Or=new k,Rs=new k,Cs=new k,rr=new k,La=new k,To=new k,Ao=new k,ar=new k;function Tc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ar.fromArray(i,r);let o=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fm=new bs,Fa=new k,Ac=new k,Os=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fa.subVectors(t,this.center);let e=Fa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fa.copy(t.center).add(Ac)),this.expandByPoint(Fa.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fs=new k,Rc=new k,Ro=new k,Ps=new k,Cc=new k,Co=new k,Pc=new k,Ja=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rc.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Ps.copy(this.origin).sub(Rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ro),o=Ps.dot(this.direction),l=-Ps.dot(Ro),c=Ps.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rc).addScaledVector(Ro,u),f}intersectSphere(t,e){fs.subVectors(t.center,this.origin);let n=fs.dot(this.direction),s=fs.dot(fs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,n,s,r){Cc.subVectors(e,t),Co.subVectors(n,t),Pc.crossVectors(Cc,Co);let a=this.direction.dot(Pc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ps.subVectors(this.origin,t);let l=o*this.direction.dot(Co.crossVectors(Ps,Co));if(l<0)return null;let c=o*this.direction.dot(Cc.cross(Ps));if(c<0||l+c>a)return null;let h=-o*Ps.dot(Pc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hr.setFromMatrixColumn(t,0).length(),r=1/Hr.setFromMatrixColumn(t,1).length(),a=1/Hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(km,t,Um)}lookAt(t,e,n){let s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Is.crossVectors(n,wi),Is.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Is.crossVectors(n,wi)),Is.normalize(),Po.crossVectors(wi,Is),s[0]=Is.x,s[4]=Po.x,s[8]=wi.x,s[1]=Is.y,s[5]=Po.y,s[9]=wi.y,s[2]=Is.z,s[6]=Po.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],A=n[3],w=n[7],_=n[11],W=n[15],D=s[0],N=s[4],G=s[8],S=s[12],b=s[1],F=s[5],Y=s[9],z=s[13],it=s[2],at=s[6],tt=s[10],pt=s[14],rt=s[3],yt=s[7],Gt=s[11],Lt=s[15];return r[0]=a*D+o*b+l*it+c*rt,r[4]=a*N+o*F+l*at+c*yt,r[8]=a*G+o*Y+l*tt+c*Gt,r[12]=a*S+o*z+l*pt+c*Lt,r[1]=h*D+d*b+u*it+f*rt,r[5]=h*N+d*F+u*at+f*yt,r[9]=h*G+d*Y+u*tt+f*Gt,r[13]=h*S+d*z+u*pt+f*Lt,r[2]=g*D+x*b+m*it+p*rt,r[6]=g*N+x*F+m*at+p*yt,r[10]=g*G+x*Y+m*tt+p*Gt,r[14]=g*S+x*z+m*pt+p*Lt,r[3]=A*D+w*b+_*it+W*rt,r[7]=A*N+w*F+_*at+W*yt,r[11]=A*G+w*Y+_*tt+W*Gt,r[15]=A*S+w*z+_*pt+W*Lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*f-n*l*f)+x*(+e*l*f-e*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*d+e*o*u+s*a*d-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],A=d*m*c-x*u*c+x*l*f-o*m*f-d*l*p+o*u*p,w=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,_=h*x*c-g*d*c+g*o*f-a*x*f-h*o*p+a*d*p,W=g*d*l-h*x*l-g*o*u+a*x*u+h*o*m-a*d*m,D=e*A+n*w+s*_+r*W;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return t[0]=A*N,t[1]=(x*u*r-d*m*r-x*s*f+n*m*f+d*s*p-n*u*p)*N,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*N,t[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*f-n*l*f)*N,t[4]=w*N,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*N,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*N,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*f+e*l*f)*N,t[8]=_*N,t[9]=(g*d*r-h*x*r-g*n*f+e*x*f+h*n*p-e*d*p)*N,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*N,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*f-e*o*f)*N,t[12]=W*N,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*N,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*N,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*u+e*o*u)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,x=a*h,m=a*d,p=o*d,A=l*c,w=l*h,_=l*d,W=n.x,D=n.y,N=n.z;return s[0]=(1-(x+p))*W,s[1]=(f+_)*W,s[2]=(g-w)*W,s[3]=0,s[4]=(f-_)*D,s[5]=(1-(u+p))*D,s[6]=(m+A)*D,s[7]=0,s[8]=(g+w)*N,s[9]=(m-A)*N,s[10]=(1-(u+x))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hr.set(s[0],s[1],s[2]).length(),a=Hr.set(s[4],s[5],s[6]).length(),o=Hr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wi.copy(this);let c=1/r,h=1/a,d=1/o;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=d,Wi.elements[9]*=d,Wi.elements[10]*=d,e.setFromRotationMatrix(Wi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ys){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,g;if(o===ys)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ul)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ys){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*c,f=(n+s)*h,g,x;if(o===ys)g=(a+r)*d,x=-2*d;else if(o===ul)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hr=new k,Wi=new De,km=new k(0,0,0),Um=new k(1,1,1),Is=new k,Po=new k,wi=new k,Bd=new De,Od=new qi,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Od.setFromEuler(this),this.setFromQuaternion(Od,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ja=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nm=0,Hd=new k,Vr=new qi,ps=new De,Io=new k,ka=new k,zm=new k,Bm=new qi,Vd=new k(1,0,0),Gd=new k(0,1,0),Wd=new k(0,0,1),$d={type:"added"},Om={type:"removed"},Gr={type:"childadded",child:null},Ic={type:"childremoved",child:null},Gn=class i extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Pi,n=new qi,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ze}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.premultiply(Vr),this}rotateX(t){return this.rotateOnAxis(Vd,t)}rotateY(t){return this.rotateOnAxis(Gd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vd,t)}translateY(t){return this.translateOnAxis(Gd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(ka,Io,this.up):ps.lookAt(Io,ka,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(ps),this.quaternion.premultiply(Vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($d),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Om),Ic.child=t,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($d),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Gn.DEFAULT_UP=new k(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=new k,ms=new k,Dc=new k,gs=new k,Wr=new k,$r=new k,Xd=new k,Lc=new k,Fc=new k,kc=new k,Uc=new un,Nc=new un,zc=new un,xs=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$i.subVectors(s,e),ms.subVectors(n,e),Dc.subVectors(t,e);let a=$i.dot($i),o=$i.dot(ms),l=$i.dot(Dc),c=ms.dot(ms),h=ms.dot(Dc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(a,gs.y),l.addScaledVector(o,gs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Uc.setScalar(0),Nc.setScalar(0),zc.setScalar(0),Uc.fromBufferAttribute(t,e),Nc.fromBufferAttribute(t,n),zc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Nc,r.y),a.addScaledVector(zc,r.z),a}static isFrontFacing(t,e,n,s){return $i.subVectors(n,e),ms.subVectors(t,e),$i.cross(ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),$i.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Wr.subVectors(s,n),$r.subVectors(r,n),Lc.subVectors(t,n);let l=Wr.dot(Lc),c=$r.dot(Lc);if(l<=0&&c<=0)return e.copy(n);Fc.subVectors(t,s);let h=Wr.dot(Fc),d=$r.dot(Fc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Wr,a);kc.subVectors(t,r);let f=Wr.dot(kc),g=$r.dot(kc);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector($r,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Xd.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Xd,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(Wr,a).addScaledVector($r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ke.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ke.workingColorSpace){if(t=Am(t,1),e=Kn(e,0,1),n=Kn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Bc(a,r,t+1/3),this.g=Bc(a,r,t),this.b=Bc(a,r,t-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=ep[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Ke.fromWorkingColorSpace(ri.copy(this),t),Math.round(Kn(ri.r*255,0,255))*65536+Math.round(Kn(ri.g*255,0,255))*256+Math.round(Kn(ri.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ke.workingColorSpace){Ke.fromWorkingColorSpace(ri.copy(this),e);let n=ri.r,s=ri.g,r=ri.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=Mn){Ke.fromWorkingColorSpace(ri.copy(this),t);let e=ri.r,n=ri.g,s=ri.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(Do);let n=bc(Ds.h,Do.h,e),s=bc(Ds.s,Do.s,e),r=bc(Ds.l,Do.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new de;de.NAMES=ep;var Hm=0,rs=class extends Bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=_s(),this.name="",this.blending=ia,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ia&&(n.blending=this.blending),this.side!==ss&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ih&&(n.blendSrc=this.blendSrc),this.blendDst!==sh&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ge=class extends rs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Dn=new k,Lo=new At,Ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=is,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix3(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=es(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=es(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=es(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=es(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vh&&(t.usage=this.usage),t}};var ml=class extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gl=class extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vm=0,ki=new De,Oc=new Gn,Xr=new k,Ti=new bs,Ua=new bs,jn=new k,mn=class i extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tp(t)?gl:ml)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,e,n){return ki.makeTranslation(t,e,n),this.applyMatrix4(ki),this}scale(t,e,n){return ki.makeScale(t,e,n),this.applyMatrix4(ki),this}lookAt(t){return Oc.lookAt(t),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(jn.addVectors(this.boundingBox.min,Ti.min),this.boundingBox.expandByPoint(jn),jn.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(jn)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(jn.addVectors(Ti.min,Ua.min),Ti.expandByPoint(jn),jn.addVectors(Ti.max,Ua.max),Ti.expandByPoint(jn)):(Ti.expandByPoint(Ua.min),Ti.expandByPoint(Ua.max))}Ti.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jn.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(t,c),jn.add(Xr)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let G=0;G<n.count;G++)o[G]=new k,l[G]=new k;let c=new k,h=new k,d=new k,u=new At,f=new At,g=new At,x=new k,m=new k;function p(G,S,b){c.fromBufferAttribute(n,G),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),u.fromBufferAttribute(r,G),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let F=1/(f.x*g.y-g.x*f.y);isFinite(F)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(F),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(F),o[G].add(x),o[S].add(x),o[b].add(x),l[G].add(m),l[S].add(m),l[b].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let G=0,S=A.length;G<S;++G){let b=A[G],F=b.start,Y=b.count;for(let z=F,it=F+Y;z<it;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let w=new k,_=new k,W=new k,D=new k;function N(G){W.fromBufferAttribute(s,G),D.copy(W);let S=o[G];w.copy(S),w.sub(W.multiplyScalar(W.dot(S))).normalize(),_.crossVectors(D,S);let F=_.dot(l[G])<0?-1:1;a.setXYZW(G,w.x,w.y,w.z,F)}for(let G=0,S=A.length;G<S;++G){let b=A[G],F=b.start,Y=b.count;for(let z=F,it=F+Y;z<it;z+=3)N(t.getX(z+0)),N(t.getX(z+1)),N(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Ln(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qd=new De,or=new Ja,Fo=new Os,Yd=new k,ko=new k,Uo=new k,No=new k,Hc=new k,zo=new k,Zd=new k,Bo=new k,Vt=class extends Gn{constructor(t=new mn,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Hc.fromBufferAttribute(d,t),a?zo.addScaledVector(Hc,h):zo.addScaledVector(Hc.sub(e),h))}e.add(zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(Fo.containsPoint(or.origin)===!1&&(or.intersectSphere(Fo,Yd)===null||or.origin.distanceToSquared(Yd)>(t.far-t.near)**2))&&(qd.copy(r).invert(),or.copy(t.ray).applyMatrix4(qd),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],A=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=A,W=w;_<W;_+=3){let D=o.getX(_),N=o.getX(_+1),G=o.getX(_+2);s=Oo(this,p,t,n,c,h,d,D,N,G),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let A=o.getX(m),w=o.getX(m+1),_=o.getX(m+2);s=Oo(this,a,t,n,c,h,d,A,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],A=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=A,W=w;_<W;_+=3){let D=_,N=_+1,G=_+2;s=Oo(this,p,t,n,c,h,d,D,N,G),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let A=m,w=m+1,_=m+2;s=Oo(this,a,t,n,c,h,d,A,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Gm(i,t,e,n,s,r,a,o){let l;if(t.side===ti?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ss,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:i}}function Oo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ko),i.getVertexPosition(l,Uo),i.getVertexPosition(c,No);let h=Gm(i,t,e,n,ko,Uo,No,Zd);if(h){let d=new k;xs.getBarycoord(Zd,ko,Uo,No,d),s&&(h.uv=xs.getInterpolatedAttribute(s,o,l,c,d,new At)),r&&(h.uv1=xs.getInterpolatedAttribute(r,o,l,c,d,new At)),a&&(h.normal=xs.getInterpolatedAttribute(a,o,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};xs.getNormal(ko,Uo,No,u.normal),h.face=u,h.barycoord=d}return h}var Be=class i extends mn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function g(x,m,p,A,w,_,W,D,N,G,S){let b=_/N,F=W/G,Y=_/2,z=W/2,it=D/2,at=N+1,tt=G+1,pt=0,rt=0,yt=new k;for(let Gt=0;Gt<tt;Gt++){let Lt=Gt*F-z;for(let ve=0;ve<at;ve++){let Ce=ve*b-Y;yt[x]=Ce*A,yt[m]=Lt*w,yt[p]=it,c.push(yt.x,yt.y,yt.z),yt[x]=0,yt[m]=0,yt[p]=D>0?1:-1,h.push(yt.x,yt.y,yt.z),d.push(ve/N),d.push(1-Gt/G),pt+=1}}for(let Gt=0;Gt<G;Gt++)for(let Lt=0;Lt<N;Lt++){let ve=u+Lt+at*Gt,Ce=u+Lt+at*(Gt+1),ht=u+(Lt+1)+at*(Gt+1),Ut=u+(Lt+1)+at*Gt;l.push(ve,Ce,Ut),l.push(Ce,ht,Ut),rt+=6}o.addGroup(f,rt,S),f+=rt,u+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ha(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pi(i){let t={};for(let e=0;e<i.length;e++){let n=ha(i[e]);for(let s in n)t[s]=n[s]}return t}function Wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function np(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ke.workingColorSpace}var Ji={clone:ha,merge:pi},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends rs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ha(t.uniforms),this.uniformsGroups=Wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vl=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ys}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new k,Jd=new At,jd=new At,Qn=class extends vl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gh*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,Jd,jd),e.subVectors(jd,Jd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qr=-90,Yr=1,qh=class extends Gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(qr,Yr,t,e);s.layers=this.layers,this.add(s);let r=new Qn(qr,Yr,t,e);r.layers=this.layers,this.add(r);let a=new Qn(qr,Yr,t,e);a.layers=this.layers,this.add(a);let o=new Qn(qr,Yr,t,e);o.layers=this.layers,this.add(o);let l=new Qn(qr,Yr,t,e);l.layers=this.layers,this.add(l);let c=new Qn(qr,Yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ys)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ul)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xl=class extends _i{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:la,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yh=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ns}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:ha(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:Vn});r.uniforms.tEquirect.value=e;let a=new Vt(s,r),o=e.minFilter;return e.minFilter===pr&&(e.minFilter=ns),new qh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vc=new k,qm=new k,Ym=new ze,Ai=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vc.subVectors(n,e).cross(qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Vc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ym.getNormalMatrix(t),s=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},lr=new Os,Ho=new k,Ka=class{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ys){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],A=s[13],w=s[14],_=s[15];if(n[0].setComponents(l-r,u-c,m-f,_-p).normalize(),n[1].setComponents(l+r,u+c,m+f,_+p).normalize(),n[2].setComponents(l+a,u+h,m+g,_+A).normalize(),n[3].setComponents(l-a,u-h,m-g,_-A).normalize(),n[4].setComponents(l-o,u-d,m-x,_-w).normalize(),e===ys)n[5].setComponents(l+o,u+d,m+x,_+w).normalize();else if(e===ul)n[5].setComponents(o,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){return lr.center.set(0,0,0),lr.radius=.7071067811865476,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ho.x=s.normal.x>0?t.max.x:t.min.x,Ho.y=s.normal.y>0?t.max.y:t.min.y,Ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ip(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var mi=class i extends mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let A=p*u-a;for(let w=0;w<c;w++){let _=w*d-r;g.push(_,-A,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<o;A++){let w=A+c*p,_=A+c*(p+1),W=A+1+c*(p+1),D=A+1+c*p;f.push(w,_,D),f.push(_,W,D)}this.setIndex(f),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,_0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`struct PhysicalMaterial {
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
}`,Z0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`#include <common>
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
}`,nv=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define LAMBERT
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
}`,fv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,xv=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,_v=`#define STANDARD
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
}`,Mv=`#define TOON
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
}`,bv=`#define TOON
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,Av=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Jm,alphahash_pars_fragment:jm,alphamap_fragment:Km,alphamap_pars_fragment:Qm,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:a0,beginnormal_vertex:o0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:v0,color_vertex:x0,common:y0,cube_uv_reflection_fragment:_0,defaultnormal_vertex:M0,displacementmap_pars_vertex:b0,displacementmap_vertex:E0,emissivemap_fragment:S0,emissivemap_pars_fragment:w0,colorspace_fragment:T0,colorspace_pars_fragment:A0,envmap_fragment:R0,envmap_common_pars_fragment:C0,envmap_pars_fragment:P0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:V0,envmap_vertex:D0,fog_vertex:L0,fog_pars_vertex:F0,fog_fragment:k0,fog_pars_fragment:U0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:z0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:O0,lights_pars_begin:H0,lights_toon_fragment:G0,lights_toon_pars_fragment:W0,lights_phong_fragment:$0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:j0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:eg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:ag,metalnessmap_pars_fragment:og,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:dg,normal_fragment_begin:fg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:vg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:bg,opaque_fragment:Eg,packing:Sg,premultiplied_alpha_fragment:wg,project_vertex:Tg,dithering_fragment:Ag,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Pg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Dg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Fg,skinbase_vertex:kg,skinning_pars_vertex:Ug,skinning_vertex:Ng,skinnormal_vertex:zg,specularmap_fragment:Bg,specularmap_pars_fragment:Og,tonemapping_fragment:Hg,tonemapping_pars_fragment:Vg,transmission_fragment:Gg,transmission_pars_fragment:Wg,uv_pars_fragment:$g,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Yg,background_vert:Zg,background_frag:Jg,backgroundCube_vert:jg,backgroundCube_frag:Kg,cube_vert:Qg,cube_frag:tv,depth_vert:ev,depth_frag:nv,distanceRGBA_vert:iv,distanceRGBA_frag:sv,equirect_vert:rv,equirect_frag:av,linedashed_vert:ov,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:dv,meshmatcap_vert:fv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:vv,meshphong_frag:xv,meshphysical_vert:yv,meshphysical_frag:_v,meshtoon_vert:Mv,meshtoon_frag:bv,points_vert:Ev,points_frag:Sv,shadow_vert:wv,shadow_frag:Tv,sprite_vert:Av,sprite_frag:Rv},he={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ts={basic:{uniforms:pi([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:pi([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new de(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:pi([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:pi([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:pi([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new de(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:pi([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:pi([he.points,he.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:pi([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:pi([he.common,he.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:pi([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:pi([he.sprite,he.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:pi([he.common,he.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:pi([he.lights,he.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ts.physical={uniforms:pi([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Vo={r:0,b:0,g:0},cr=new Pi,Cv=new De;function Pv(i,t,e,n,s,r,a){let o=new de(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(A){let w=A.isScene===!0?A.background:null;return w&&w.isTexture&&(w=(A.backgroundBlurriness>0?e:t).get(w)),w}function x(A){let w=!1,_=g(A);_===null?p(o,l):_&&_.isColor&&(p(_,1),w=!0);let W=i.xr.getEnvironmentBlendMode();W==="additive"?n.buffers.color.setClear(0,0,0,1,a):W==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,w){let _=g(w);_&&(_.isCubeTexture||_.mapping===Nl)?(h===void 0&&(h=new Vt(new Be(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:ha(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(W,D,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cr.copy(w.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(cr)),h.material.toneMapped=Ke.getTransfer(_.colorSpace)!==ln,(d!==_||u!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Vt(new mi(2,2),new bn({name:"BackgroundMaterial",uniforms:ha(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(_.colorSpace)!==ln,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,w){A.getRGB(Vo,np(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(o,l)},render:x,addToRenderList:m}}function Iv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(b,F,Y,z,it){let at=!1,tt=d(z,Y,F);r!==tt&&(r=tt,c(r.object)),at=f(b,z,Y,it),at&&g(b,z,Y,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,_(b,F,Y,z),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,F,Y){let z=Y.wireframe===!0,it=n[b.id];it===void 0&&(it={},n[b.id]=it);let at=it[F.id];at===void 0&&(at={},it[F.id]=at);let tt=at[z];return tt===void 0&&(tt=u(l()),at[z]=tt),tt}function u(b){let F=[],Y=[],z=[];for(let it=0;it<e;it++)F[it]=0,Y[it]=0,z[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Y,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,F,Y,z){let it=r.attributes,at=F.attributes,tt=0,pt=Y.getAttributes();for(let rt in pt)if(pt[rt].location>=0){let Gt=it[rt],Lt=at[rt];if(Lt===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(Lt=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(Lt=b.instanceColor)),Gt===void 0||Gt.attribute!==Lt||Lt&&Gt.data!==Lt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==z}function g(b,F,Y,z){let it={},at=F.attributes,tt=0,pt=Y.getAttributes();for(let rt in pt)if(pt[rt].location>=0){let Gt=at[rt];Gt===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(Gt=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(Gt=b.instanceColor));let Lt={};Lt.attribute=Gt,Gt&&Gt.data&&(Lt.data=Gt.data),it[rt]=Lt,tt++}r.attributes=it,r.attributesNum=tt,r.index=z}function x(){let b=r.newAttributes;for(let F=0,Y=b.length;F<Y;F++)b[F]=0}function m(b){p(b,0)}function p(b,F){let Y=r.newAttributes,z=r.enabledAttributes,it=r.attributeDivisors;Y[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),it[b]!==F&&(i.vertexAttribDivisor(b,F),it[b]=F)}function A(){let b=r.newAttributes,F=r.enabledAttributes;for(let Y=0,z=F.length;Y<z;Y++)F[Y]!==b[Y]&&(i.disableVertexAttribArray(Y),F[Y]=0)}function w(b,F,Y,z,it,at,tt){tt===!0?i.vertexAttribIPointer(b,F,Y,it,at):i.vertexAttribPointer(b,F,Y,z,it,at)}function _(b,F,Y,z){x();let it=z.attributes,at=Y.getAttributes(),tt=F.defaultAttributeValues;for(let pt in at){let rt=at[pt];if(rt.location>=0){let yt=it[pt];if(yt===void 0&&(pt==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),pt==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),yt!==void 0){let Gt=yt.normalized,Lt=yt.itemSize,ve=t.get(yt);if(ve===void 0)continue;let Ce=ve.buffer,ht=ve.type,Ut=ve.bytesPerElement,ne=ht===i.INT||ht===i.UNSIGNED_INT||yt.gpuType===ku;if(yt.isInterleavedBufferAttribute){let Et=yt.data,Qt=Et.stride,fe=yt.offset;if(Et.isInstancedInterleavedBuffer){for(let ce=0;ce<rt.locationSize;ce++)p(rt.location+ce,Et.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let ce=0;ce<rt.locationSize;ce++)m(rt.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let ce=0;ce<rt.locationSize;ce++)w(rt.location+ce,Lt/rt.locationSize,ht,Gt,Qt*Ut,(fe+Lt/rt.locationSize*ce)*Ut,ne)}else{if(yt.isInstancedBufferAttribute){for(let Et=0;Et<rt.locationSize;Et++)p(rt.location+Et,yt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Et=0;Et<rt.locationSize;Et++)m(rt.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let Et=0;Et<rt.locationSize;Et++)w(rt.location+Et,Lt/rt.locationSize,ht,Gt,Lt*Ut,Lt/rt.locationSize*Et*Ut,ne)}}else if(tt!==void 0){let Gt=tt[pt];if(Gt!==void 0)switch(Gt.length){case 2:i.vertexAttrib2fv(rt.location,Gt);break;case 3:i.vertexAttrib3fv(rt.location,Gt);break;case 4:i.vertexAttrib4fv(rt.location,Gt);break;default:i.vertexAttrib1fv(rt.location,Gt)}}}}A()}function W(){G();for(let b in n){let F=n[b];for(let Y in F){let z=F[Y];for(let it in z)h(z[it].object),delete z[it];delete F[Y]}delete n[b]}}function D(b){if(n[b.id]===void 0)return;let F=n[b.id];for(let Y in F){let z=F[Y];for(let it in z)h(z[it].object),delete z[it];delete F[Y]}delete n[b.id]}function N(b){for(let F in n){let Y=n[F];if(Y[b.id]===void 0)continue;let z=Y[b.id];for(let it in z)h(z[it].object),delete z[it];delete Y[b.id]}}function G(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:S,dispose:W,releaseStatesOfGeometry:D,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function Dv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Lv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==Ri&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){let G=N===ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Xi&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==is&&!G)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),W=g>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:W,maxSamples:D}}function Fv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ai,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let A=r?0:n,w=A*4,_=p.clippingState||null;l.value=_,_=h(g,u,w,f);for(let W=0;W!==w;++W)_[W]=e[W];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,A=u.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,_=f;w!==x;++w,_+=4)a.copy(d[w]).applyMatrix4(A,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function kv(i){let t=new WeakMap;function e(a,o){return o===dh?a.mapping=la:o===fh&&(a.mapping=ca),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dh||o===fh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Yh(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ua=class extends vl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ea=4,Kd=[.125,.215,.35,.446,.526,.582],dr=20,Gc=new ua,Qd=new de,Wc=null,$c=0,Xc=0,qc=!1,ur=(1+Math.sqrt(5))/2,Zr=1/ur,tf=[new k(-ur,Zr,0),new k(ur,Zr,0),new k(-Zr,0,ur),new k(Zr,0,ur),new k(0,ur,-Zr),new k(0,ur,Zr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Hs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Wc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wc,$c,Xc),this._renderer.xr.enabled=qc,t.scissorTest=!1,Go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===la||t.mapping===ca?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ns,minFilter:ns,generateMipmaps:!1,type:ls,format:Ri,colorSpace:ya,depthBuffer:!1},s=ef(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ef(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uv(r)),this._blurMaterial=Nv(r,t,e)}return s}_compileMaterial(t){let e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,Gc)}_sceneToCubeUV(t,e,n,s){let o=new Qn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Qd),h.toneMapping=ks,h.autoClear=!1;let f=new Ge({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),g=new Vt(new Be,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Qd),x=!0);for(let p=0;p<6;p++){let A=p%3;A===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):A===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let w=this._cubeSize;Go(s,A*w,p>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===la||t.mapping===ca;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Vt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Go(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Gc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=tf[(s-r-1)%tf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Vt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*dr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):dr;m>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${dr}`);let p=[],A=0;for(let N=0;N<dr;++N){let G=N/x,S=Math.exp(-G*G/2);p.push(S),N===0?A+=S:N<m&&(A+=2*S)}for(let N=0;N<p.length;N++)p[N]=p[N]/A;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:w}=this;u.dTheta.value=g,u.mipInt.value=w-n;let _=this._sizeLods[s],W=3*_*(s>w-ea?s-w+ea:0),D=4*(this._cubeSize-_);Go(e,W,D,3*_,2*_),l.setRenderTarget(e),l.render(d,Gc)}};function Uv(i){let t=[],e=[],n=[],s=i,r=i-ea+1+Kd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ea?l=Kd[a-i+ea-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,A=new Float32Array(x*g*f),w=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let D=0;D<f;D++){let N=D%3*2/3-1,G=D>2?0:-1,S=[N,G,0,N+2/3,G,0,N+2/3,G+1,0,N,G,0,N+2/3,G+1,0,N,G+1,0];A.set(S,x*g*D),w.set(u,m*g*D);let b=[D,D,D,D,D,D];_.set(b,p*g*D)}let W=new mn;W.setAttribute("position",new Ln(A,x)),W.setAttribute("uv",new Ln(w,m)),W.setAttribute("faceIndex",new Ln(_,p)),t.push(W),s>ea&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ef(i,t,e){let n=new Mi(i,t,e);return n.texture.mapping=Nl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Nv(i,t,e){let n=new Float32Array(dr),s=new k(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function nf(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function sf(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Gu(){return`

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
	`}function zv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===dh||l===fh,h=l===la||l===ca;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Hs(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Hs(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Bv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ov(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let A=f.array;x=f.version;for(let w=0,_=A.length;w<_;w+=3){let W=A[w+0],D=A[w+1],N=A[w+2];u.push(W,D,D,N,N,W)}}else if(g!==void 0){let A=g.array;x=g.version;for(let w=0,_=A.length/3-1;w<_;w+=3){let W=w+0,D=w+1,N=w+2;u.push(W,D,D,N,N,W)}}else return;let m=new(tp(u)?gl:ml)(u,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Hv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,g);let p=0;for(let A=0;A<g;A++)p+=f[A]*x[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Vv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gv(i,t,e){let n=new WeakMap,s=new un;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let S=function(){N.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let _=o.attributes.position.count*w,W=1;_>t.maxTextureSize&&(W=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let D=new Float32Array(_*W*4*d),N=new pl(D,_,W,d);N.type=is,N.needsUpdate=!0;let G=w*4;for(let b=0;b<d;b++){let F=m[b],Y=p[b],z=A[b],it=_*W*4*b;for(let at=0;at<F.count;at++){let tt=at*G;f===!0&&(s.fromBufferAttribute(F,at),D[it+tt+0]=s.x,D[it+tt+1]=s.y,D[it+tt+2]=s.z,D[it+tt+3]=0),g===!0&&(s.fromBufferAttribute(Y,at),D[it+tt+4]=s.x,D[it+tt+5]=s.y,D[it+tt+6]=s.z,D[it+tt+7]=0),x===!0&&(s.fromBufferAttribute(z,at),D[it+tt+8]=s.x,D[it+tt+9]=s.y,D[it+tt+10]=s.z,D[it+tt+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:N,size:new At(_,W)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Wv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var da=class extends _i{constructor(t,e,n,s,r,a,o,l,c,h=sa){if(h!==sa&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===sa&&(n=mr),n===void 0&&h===zs&&(n=Ns),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ai,this.minFilter=l!==void 0?l:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sp=new _i,rf=new da(1,1),rp=new pl,ap=new Xh,op=new xl,af=[],of=[],lf=new Float32Array(16),cf=new Float32Array(9),hf=new Float32Array(4);function _a(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=of[t];e===void 0&&(e=new Int32Array(t),of[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $v(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2fv(this.addr,t),$n(e,t)}}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Wn(e,t))return;i.uniform3fv(this.addr,t),$n(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4fv(this.addr,t),$n(e,t)}}function Zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$n(e,t)}else{if(Wn(e,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),$n(e,n)}}function Jv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$n(e,t)}else{if(Wn(e,n))return;cf.set(n),i.uniformMatrix3fv(this.addr,!1,cf),$n(e,n)}}function jv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$n(e,t)}else{if(Wn(e,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),$n(e,n)}}function Kv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2iv(this.addr,t),$n(e,t)}}function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3iv(this.addr,t),$n(e,t)}}function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4iv(this.addr,t),$n(e,t)}}function nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;i.uniform2uiv(this.addr,t),$n(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;i.uniform3uiv(this.addr,t),$n(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;i.uniform4uiv(this.addr,t),$n(e,t)}}function ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rf.compareFunction=Qf,r=rf):r=sp,e.setTexture2D(t||r,s)}function ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ap,s)}function lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||op,s)}function cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rp,s)}function hx(i){switch(i){case 5126:return $v;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return Zv;case 35675:return Jv;case 35676:return jv;case 5124:case 35670:return Kv;case 35667:case 35671:return Qv;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function ux(i,t){i.uniform1fv(this.addr,t)}function dx(i,t){let e=_a(t,this.size,2);i.uniform2fv(this.addr,e)}function fx(i,t){let e=_a(t,this.size,3);i.uniform3fv(this.addr,e)}function px(i,t){let e=_a(t,this.size,4);i.uniform4fv(this.addr,e)}function mx(i,t){let e=_a(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gx(i,t){let e=_a(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vx(i,t){let e=_a(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xx(i,t){i.uniform1iv(this.addr,t)}function yx(i,t){i.uniform2iv(this.addr,t)}function _x(i,t){i.uniform3iv(this.addr,t)}function Mx(i,t){i.uniform4iv(this.addr,t)}function bx(i,t){i.uniform1uiv(this.addr,t)}function Ex(i,t){i.uniform2uiv(this.addr,t)}function Sx(i,t){i.uniform3uiv(this.addr,t)}function wx(i,t){i.uniform4uiv(this.addr,t)}function Tx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||sp,r[a])}function Ax(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ap,r[a])}function Rx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||op,r[a])}function Cx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Wn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rp,r[a])}function Px(i){switch(i){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return vx;case 5124:case 35670:return xx;case 35667:case 35671:return yx;case 35668:case 35672:return _x;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return Ex;case 36295:return Sx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}var Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hx(e.type)}},Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Px(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function uf(i,t){i.seq.push(t),i.map[t.id]=t}function Ix(i,t,e){let n=i.name,s=n.length;for(Yc.lastIndex=0;;){let r=Yc.exec(n),a=Yc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uf(e,c===void 0?new Zh(o,i,t):new Jh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new jh(o),uf(e,d)),e=d}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ix(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function df(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Dx=37297,Lx=0;function Fx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ff=new ze;function kx(i){Ke._getMatrix(ff,Ke.workingColorSpace,i);let t=`mat3( ${ff.elements.map(e=>e.toFixed(4))} )`;switch(Ke.getTransfer(i)){case zl:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fx(i.getShaderSource(t),a)}else return s}function Ux(i,t){let e=kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Nx(i,t){let e;switch(t){case Pu:e="Linear";break;case Iu:e="Reinhard";break;case Du:e="Cineon";break;case Sr:e="ACESFilmic";break;case Lu:e="AgX";break;case Fu:e="Neutral";break;case mm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wo=new k;function zx(){Ke.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),t=Wo.y.toFixed(4),e=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function Ox(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function $a(i){return i!==""}function mf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(i){return i.replace(Vx,Wx)}var Gx=new Map;function Wx(i,t){let e=He[t];if(e===void 0){let n=Gx.get(t);if(n!==void 0)e=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Kh(e)}var $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace($x,Xx)}function Xx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function qx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ro?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vs&&(t="SHADOWMAP_TYPE_VSM"),t}function Yx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case la:case ca:t="ENVMAP_TYPE_CUBE";break;case Nl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ca:t="ENVMAP_MODE_REFRACTION";break}return t}function Jx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vf:t="ENVMAP_BLENDING_MULTIPLY";break;case fm:t="ENVMAP_BLENDING_MIX";break;case pm:t="ENVMAP_BLENDING_ADD";break}return t}function jx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Kx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=qx(e),c=Yx(e),h=Zx(e),d=Jx(e),u=jx(e),f=Bx(e),g=Ox(r),x=s.createProgram(),m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($a).join(`
`),p.length>0&&(p+=`
`)):(m=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ks?"#define TONE_MAPPING":"",e.toneMapping!==ks?He.tonemapping_pars_fragment:"",e.toneMapping!==ks?Nx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Ux("linearToOutputTexel",e.outputColorSpace),zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($a).join(`
`)),a=Kh(a),a=mf(a,e),a=gf(a,e),o=Kh(o),o=mf(o,e),o=gf(o,e),a=vf(a),o=vf(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=A+m+a,_=A+p+o,W=df(s,s.VERTEX_SHADER,w),D=df(s,s.FRAGMENT_SHADER,_);s.attachShader(x,W),s.attachShader(x,D),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function N(F){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(W).trim(),it=s.getShaderInfoLog(D).trim(),at=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,W,D);else{let pt=pf(s,W,"vertex"),rt=pf(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Y+`
`+pt+`
`+rt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(z===""||it==="")&&(tt=!1);tt&&(F.diagnostics={runnable:at,programLog:Y,vertexShader:{log:z,prefix:m},fragmentShader:{log:it,prefix:p}})}s.deleteShader(W),s.deleteShader(D),G=new aa(s,x),S=Hx(s,x)}let G;this.getUniforms=function(){return G===void 0&&N(this),G};let S;this.getAttributes=function(){return S===void 0&&N(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Dx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=W,this.fragmentShader=D,this}var Qx=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tu(t),e.set(t,n)),n}},tu=class{constructor(t){this.id=Qx++,this.code=t,this.usedTimes=0}};function ty(i,t,e,n,s,r,a){let o=new ja,l=new Qh,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,F,Y,z){let it=Y.fog,at=z.geometry,tt=S.isMeshStandardMaterial?Y.environment:null,pt=(S.isMeshStandardMaterial?e:t).get(S.envMap||tt),rt=pt&&pt.mapping===Nl?pt.image.height:null,yt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let Gt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Lt=Gt!==void 0?Gt.length:0,ve=0;at.morphAttributes.position!==void 0&&(ve=1),at.morphAttributes.normal!==void 0&&(ve=2),at.morphAttributes.color!==void 0&&(ve=3);let Ce,ht,Ut,ne;if(yt){let Se=ts[yt];Ce=Se.vertexShader,ht=Se.fragmentShader}else Ce=S.vertexShader,ht=S.fragmentShader,l.update(S),Ut=l.getVertexShaderID(S),ne=l.getFragmentShaderID(S);let Et=i.getRenderTarget(),Qt=i.state.buffers.depth.getReversed(),fe=z.isInstancedMesh===!0,ce=z.isBatchedMesh===!0,be=!!S.map,ft=!!S.matcap,Ct=!!pt,I=!!S.aoMap,ie=!!S.lightMap,Pt=!!S.bumpMap,xt=!!S.normalMap,V=!!S.displacementMap,lt=!!S.emissiveMap,T=!!S.metalnessMap,y=!!S.roughnessMap,v=S.anisotropy>0,P=S.clearcoat>0,L=S.dispersion>0,$=S.iridescence>0,B=S.sheen>0,et=S.transmission>0,ut=v&&!!S.anisotropyMap,Z=P&&!!S.clearcoatMap,Kt=P&&!!S.clearcoatNormalMap,nt=P&&!!S.clearcoatRoughnessMap,St=$&&!!S.iridescenceMap,Zt=$&&!!S.iridescenceThicknessMap,Wt=B&&!!S.sheenColorMap,Jt=B&&!!S.sheenRoughnessMap,pe=!!S.specularMap,Dt=!!S.specularColorMap,oe=!!S.specularIntensityMap,X=et&&!!S.transmissionMap,zt=et&&!!S.thicknessMap,ot=!!S.gradientMap,wt=!!S.alphaMap,$t=S.alphaTest>0,jt=!!S.alphaHash,Pe=!!S.extensions,Ze=ks;S.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let kt={shaderID:yt,shaderType:S.type,shaderName:S.name,vertexShader:Ce,fragmentShader:ht,defines:S.defines,customVertexShaderID:Ut,customFragmentShaderID:ne,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ce,batchingColor:ce&&z._colorsTexture!==null,instancing:fe,instancingColor:fe&&z.instanceColor!==null,instancingMorph:fe&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ya,alphaToCoverage:!!S.alphaToCoverage,map:be,matcap:ft,envMap:Ct,envMapMode:Ct&&pt.mapping,envMapCubeUVHeight:rt,aoMap:I,lightMap:ie,bumpMap:Pt,normalMap:xt,displacementMap:u&&V,emissiveMap:lt,normalMapObjectSpace:xt&&S.normalMapType===ym,normalMapTangentSpace:xt&&S.normalMapType===Vu,metalnessMap:T,roughnessMap:y,anisotropy:v,anisotropyMap:ut,clearcoat:P,clearcoatMap:Z,clearcoatNormalMap:Kt,clearcoatRoughnessMap:nt,dispersion:L,iridescence:$,iridescenceMap:St,iridescenceThicknessMap:Zt,sheen:B,sheenColorMap:Wt,sheenRoughnessMap:Jt,specularMap:pe,specularColorMap:Dt,specularIntensityMap:oe,transmission:et,transmissionMap:X,thicknessMap:zt,gradientMap:ot,opaque:S.transparent===!1&&S.blending===ia&&S.alphaToCoverage===!1,alphaMap:wt,alphaTest:$t,alphaHash:jt,combine:S.combine,mapUv:be&&x(S.map.channel),aoMapUv:I&&x(S.aoMap.channel),lightMapUv:ie&&x(S.lightMap.channel),bumpMapUv:Pt&&x(S.bumpMap.channel),normalMapUv:xt&&x(S.normalMap.channel),displacementMapUv:V&&x(S.displacementMap.channel),emissiveMapUv:lt&&x(S.emissiveMap.channel),metalnessMapUv:T&&x(S.metalnessMap.channel),roughnessMapUv:y&&x(S.roughnessMap.channel),anisotropyMapUv:ut&&x(S.anisotropyMap.channel),clearcoatMapUv:Z&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&x(S.sheenRoughnessMap.channel),specularMapUv:pe&&x(S.specularMap.channel),specularColorMapUv:Dt&&x(S.specularColorMap.channel),specularIntensityMapUv:oe&&x(S.specularIntensityMap.channel),transmissionMapUv:X&&x(S.transmissionMap.channel),thicknessMapUv:zt&&x(S.thicknessMap.channel),alphaMapUv:wt&&x(S.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(xt||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!at.attributes.uv&&(be||wt),fog:!!it,useFog:S.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Qt,skinning:z.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:ve,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:be&&S.map.isVideoTexture===!0&&Ke.getTransfer(S.map.colorSpace)===ln,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(S.emissiveMap.colorSpace)===ln,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Hn,flipSided:S.side===ti,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Pe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&S.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let F in S.defines)b.push(F),b.push(S.defines[F]);return S.isRawShaderMaterial===!1&&(A(b,S),w(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function A(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function w(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let b=g[S.type],F;if(b){let Y=ts[b];F=Ji.clone(Y.uniforms)}else F=S.uniforms;return F}function W(S,b){let F;for(let Y=0,z=h.length;Y<z;Y++){let it=h[Y];if(it.cacheKey===b){F=it,++F.usedTimes;break}}return F===void 0&&(F=new Kx(i,b,S,r),h.push(F)),F}function D(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function N(S){l.remove(S)}function G(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:W,releaseProgram:D,releaseShaderCache:N,programs:h,dispose:G}}function ey(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ny(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _f(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,g,x,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function o(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||ny),n.length>1&&n.sort(u||yf),s.length>1&&s.sort(u||yf)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function iy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _f,i.set(n,[a])):s>=r.length?(a=new _f,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function sy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new de};break;case"SpotLight":e={position:new k,direction:new k,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function ry(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ay=0;function oy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ly(i){let t=new sy,e=ry(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new De,a=new De;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,A=0,w=0,_=0,W=0,D=0,N=0;c.sort(oy);for(let S=0,b=c.length;S<b;S++){let F=c[S],Y=F.color,z=F.intensity,it=F.distance,at=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=Y.r*z,d+=Y.g*z,u+=Y.b*z;else if(F.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(F.sh.coefficients[tt],z);N++}else if(F.isDirectionalLight){let tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let pt=F.shadow,rt=e.get(F);rt.shadowIntensity=pt.intensity,rt.shadowBias=pt.bias,rt.shadowNormalBias=pt.normalBias,rt.shadowRadius=pt.radius,rt.shadowMapSize=pt.mapSize,n.directionalShadow[f]=rt,n.directionalShadowMap[f]=at,n.directionalShadowMatrix[f]=F.shadow.matrix,A++}n.directional[f]=tt,f++}else if(F.isSpotLight){let tt=t.get(F);tt.position.setFromMatrixPosition(F.matrixWorld),tt.color.copy(Y).multiplyScalar(z),tt.distance=it,tt.coneCos=Math.cos(F.angle),tt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),tt.decay=F.decay,n.spot[x]=tt;let pt=F.shadow;if(F.map&&(n.spotLightMap[W]=F.map,W++,pt.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[x]=pt.matrix,F.castShadow){let rt=e.get(F);rt.shadowIntensity=pt.intensity,rt.shadowBias=pt.bias,rt.shadowNormalBias=pt.normalBias,rt.shadowRadius=pt.radius,rt.shadowMapSize=pt.mapSize,n.spotShadow[x]=rt,n.spotShadowMap[x]=at,_++}x++}else if(F.isRectAreaLight){let tt=t.get(F);tt.color.copy(Y).multiplyScalar(z),tt.halfWidth.set(F.width*.5,0,0),tt.halfHeight.set(0,F.height*.5,0),n.rectArea[m]=tt,m++}else if(F.isPointLight){let tt=t.get(F);if(tt.color.copy(F.color).multiplyScalar(F.intensity),tt.distance=F.distance,tt.decay=F.decay,F.castShadow){let pt=F.shadow,rt=e.get(F);rt.shadowIntensity=pt.intensity,rt.shadowBias=pt.bias,rt.shadowNormalBias=pt.normalBias,rt.shadowRadius=pt.radius,rt.shadowMapSize=pt.mapSize,rt.shadowCameraNear=pt.camera.near,rt.shadowCameraFar=pt.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=at,n.pointShadowMatrix[g]=F.shadow.matrix,w++}n.point[g]=tt,g++}else if(F.isHemisphereLight){let tt=t.get(F);tt.skyColor.copy(F.color).multiplyScalar(z),tt.groundColor.copy(F.groundColor).multiplyScalar(z),n.hemi[p]=tt,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let G=n.hash;(G.directionalLength!==f||G.pointLength!==g||G.spotLength!==x||G.rectAreaLength!==m||G.hemiLength!==p||G.numDirectionalShadows!==A||G.numPointShadows!==w||G.numSpotShadows!==_||G.numSpotMaps!==W||G.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+W-D,n.spotLightMap.length=W,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=N,G.directionalLength=f,G.pointLength=g,G.spotLength=x,G.rectAreaLength=m,G.hemiLength=p,G.numDirectionalShadows=A,G.numPointShadows=w,G.numSpotShadows=_,G.numSpotMaps=W,G.numLightProbes=N,n.version=ay++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let w=c[p];if(w.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(w.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Mf(i){let t=new ly(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function cy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mf(i),t.set(s,[o])):r>=a.length?(o=new Mf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var eu=class extends rs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nu=class extends rs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`;function dy(i,t,e){let n=new Ka,s=new At,r=new At,a=new un,o=new eu({depthPacking:xm}),l=new nu,c={},h=e.maxTextureSize,d={[ss]:ti,[ti]:ss,[Hn]:Hn},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new mn;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hf;let p=this.type;this.render=function(D,N,G){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Vn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let z=p!==vs&&this.type===vs,it=p===vs&&this.type!==vs;for(let at=0,tt=D.length;at<tt;at++){let pt=D[at],rt=pt.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let yt=rt.getFrameExtents();if(s.multiply(yt),r.copy(rt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/yt.x),s.x=r.x*yt.x,rt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/yt.y),s.y=r.y*yt.y,rt.mapSize.y=r.y)),rt.map===null||z===!0||it===!0){let Lt=this.type!==vs?{minFilter:ai,magFilter:ai}:{};rt.map!==null&&rt.map.dispose(),rt.map=new Mi(s.x,s.y,Lt),rt.map.texture.name=pt.name+".shadowMap",rt.camera.updateProjectionMatrix()}i.setRenderTarget(rt.map),i.clear();let Gt=rt.getViewportCount();for(let Lt=0;Lt<Gt;Lt++){let ve=rt.getViewport(Lt);a.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),Y.viewport(a),rt.updateMatrices(pt,Lt),n=rt.getFrustum(),_(N,G,rt.camera,pt,this.type)}rt.isPointLightShadow!==!0&&this.type===vs&&A(rt,G),rt.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,F)};function A(D,N){let G=t.update(x);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Mi(s.x,s.y)),u.uniforms.shadow_pass.value=D.map.texture,u.uniforms.resolution.value=D.mapSize,u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(N,null,G,u,x,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(N,null,G,f,x,null)}function w(D,N,G,S){let b=null,F=G.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)b=F;else if(b=G.isPointLight===!0?l:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let Y=b.uuid,z=N.uuid,it=c[Y];it===void 0&&(it={},c[Y]=it);let at=it[z];at===void 0&&(at=b.clone(),it[z]=at,N.addEventListener("dispose",W)),b=at}if(b.visible=N.visible,b.wireframe=N.wireframe,S===vs?b.side=N.shadowSide!==null?N.shadowSide:N.side:b.side=N.shadowSide!==null?N.shadowSide:d[N.side],b.alphaMap=N.alphaMap,b.alphaTest=N.alphaTest,b.map=N.map,b.clipShadows=N.clipShadows,b.clippingPlanes=N.clippingPlanes,b.clipIntersection=N.clipIntersection,b.displacementMap=N.displacementMap,b.displacementScale=N.displacementScale,b.displacementBias=N.displacementBias,b.wireframeLinewidth=N.wireframeLinewidth,b.linewidth=N.linewidth,G.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Y=i.properties.get(b);Y.light=G}return b}function _(D,N,G,S,b){if(D.visible===!1)return;if(D.layers.test(N.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&b===vs)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,D.matrixWorld);let z=t.update(D),it=D.material;if(Array.isArray(it)){let at=z.groups;for(let tt=0,pt=at.length;tt<pt;tt++){let rt=at[tt],yt=it[rt.materialIndex];if(yt&&yt.visible){let Gt=w(D,yt,S,b);D.onBeforeShadow(i,D,N,G,z,Gt,rt),i.renderBufferDirect(G,null,z,Gt,D,rt),D.onAfterShadow(i,D,N,G,z,Gt,rt)}}}else if(it.visible){let at=w(D,it,S,b);D.onBeforeShadow(i,D,N,G,z,at,null),i.renderBufferDirect(G,null,z,at,D,null),D.onAfterShadow(i,D,N,G,z,at,null)}}let Y=D.children;for(let z=0,it=Y.length;z<it;z++)_(Y[z],N,G,S,b)}function W(D){D.target.removeEventListener("dispose",W);for(let G in c){let S=c[G],b=D.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var fy={[rh]:ah,[oh]:hh,[lh]:uh,[oa]:ch,[ah]:rh,[hh]:oh,[uh]:lh,[ch]:oa};function py(i,t){function e(){let X=!1,zt=new un,ot=null,wt=new un(0,0,0,0);return{setMask:function($t){ot!==$t&&!X&&(i.colorMask($t,$t,$t,$t),ot=$t)},setLocked:function($t){X=$t},setClear:function($t,jt,Pe,Ze,kt){kt===!0&&($t*=Ze,jt*=Ze,Pe*=Ze),zt.set($t,jt,Pe,Ze),wt.equals(zt)===!1&&(i.clearColor($t,jt,Pe,Ze),wt.copy(zt))},reset:function(){X=!1,ot=null,wt.set(-1,0,0,0)}}}function n(){let X=!1,zt=!1,ot=null,wt=null,$t=null;return{setReversed:function(jt){if(zt!==jt){let Pe=t.get("EXT_clip_control");zt?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);let Ze=$t;$t=null,this.setClear(Ze)}zt=jt},getReversed:function(){return zt},setTest:function(jt){jt?Et(i.DEPTH_TEST):Qt(i.DEPTH_TEST)},setMask:function(jt){ot!==jt&&!X&&(i.depthMask(jt),ot=jt)},setFunc:function(jt){if(zt&&(jt=fy[jt]),wt!==jt){switch(jt){case rh:i.depthFunc(i.NEVER);break;case ah:i.depthFunc(i.ALWAYS);break;case oh:i.depthFunc(i.LESS);break;case oa:i.depthFunc(i.LEQUAL);break;case lh:i.depthFunc(i.EQUAL);break;case ch:i.depthFunc(i.GEQUAL);break;case hh:i.depthFunc(i.GREATER);break;case uh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=jt}},setLocked:function(jt){X=jt},setClear:function(jt){$t!==jt&&(zt&&(jt=1-jt),i.clearDepth(jt),$t=jt)},reset:function(){X=!1,ot=null,wt=null,$t=null,zt=!1}}}function s(){let X=!1,zt=null,ot=null,wt=null,$t=null,jt=null,Pe=null,Ze=null,kt=null;return{setTest:function(Se){X||(Se?Et(i.STENCIL_TEST):Qt(i.STENCIL_TEST))},setMask:function(Se){zt!==Se&&!X&&(i.stencilMask(Se),zt=Se)},setFunc:function(Se,te,Te){(ot!==Se||wt!==te||$t!==Te)&&(i.stencilFunc(Se,te,Te),ot=Se,wt=te,$t=Te)},setOp:function(Se,te,Te){(jt!==Se||Pe!==te||Ze!==Te)&&(i.stencilOp(Se,te,Te),jt=Se,Pe=te,Ze=Te)},setLocked:function(Se){X=Se},setClear:function(Se){kt!==Se&&(i.clearStencil(Se),kt=Se)},reset:function(){X=!1,zt=null,ot=null,wt=null,$t=null,jt=null,Pe=null,Ze=null,kt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,A=null,w=null,_=null,W=null,D=null,N=new de(0,0,0),G=0,S=!1,b=null,F=null,Y=null,z=null,it=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,pt=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),tt=pt>=1):rt.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),tt=pt>=2);let yt=null,Gt={},Lt=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Ce=new un().fromArray(Lt),ht=new un().fromArray(ve);function Ut(X,zt,ot,wt){let $t=new Uint8Array(4),jt=i.createTexture();i.bindTexture(X,jt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ot;Pe++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(zt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,$t):i.texImage2D(zt+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$t);return jt}let ne={};ne[i.TEXTURE_2D]=Ut(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),a.setFunc(oa),Pt(!1),xt(Ed),Et(i.CULL_FACE),I(Vn);function Et(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function Qt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function fe(X,zt){return d[X]!==zt?(i.bindFramebuffer(X,zt),d[X]=zt,X===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=zt),X===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=zt),!0):!1}function ce(X,zt){let ot=f,wt=!1;if(X){ot=u.get(zt),ot===void 0&&(ot=[],u.set(zt,ot));let $t=X.textures;if(ot.length!==$t.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let jt=0,Pe=$t.length;jt<Pe;jt++)ot[jt]=i.COLOR_ATTACHMENT0+jt;ot.length=$t.length,wt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,wt=!0);wt&&i.drawBuffers(ot)}function be(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let ft={[Ui]:i.FUNC_ADD,[Qp]:i.FUNC_SUBTRACT,[tm]:i.FUNC_REVERSE_SUBTRACT};ft[em]=i.MIN,ft[nm]=i.MAX;let Ct={[xa]:i.ZERO,[im]:i.ONE,[sm]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[lm]:i.SRC_ALPHA_SATURATE,[Ul]:i.DST_COLOR,[kl]:i.DST_ALPHA,[rm]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[om]:i.ONE_MINUS_DST_COLOR,[am]:i.ONE_MINUS_DST_ALPHA,[cm]:i.CONSTANT_COLOR,[hm]:i.ONE_MINUS_CONSTANT_COLOR,[um]:i.CONSTANT_ALPHA,[dm]:i.ONE_MINUS_CONSTANT_ALPHA};function I(X,zt,ot,wt,$t,jt,Pe,Ze,kt,Se){if(X===Vn){x===!0&&(Qt(i.BLEND),x=!1);return}if(x===!1&&(Et(i.BLEND),x=!0),X!==Cu){if(X!==m||Se!==S){if((p!==Ui||_!==Ui)&&(i.blendEquation(i.FUNC_ADD),p=Ui,_=Ui),Se)switch(X){case ia:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sd:i.blendFunc(i.ONE,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Td:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sd:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Td:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}A=null,w=null,W=null,D=null,N.set(0,0,0),G=0,m=X,S=Se}return}$t=$t||zt,jt=jt||ot,Pe=Pe||wt,(zt!==p||$t!==_)&&(i.blendEquationSeparate(ft[zt],ft[$t]),p=zt,_=$t),(ot!==A||wt!==w||jt!==W||Pe!==D)&&(i.blendFuncSeparate(Ct[ot],Ct[wt],Ct[jt],Ct[Pe]),A=ot,w=wt,W=jt,D=Pe),(Ze.equals(N)===!1||kt!==G)&&(i.blendColor(Ze.r,Ze.g,Ze.b,kt),N.copy(Ze),G=kt),m=X,S=!1}function ie(X,zt){X.side===Hn?Qt(i.CULL_FACE):Et(i.CULL_FACE);let ot=X.side===ti;zt&&(ot=!ot),Pt(ot),X.blending===ia&&X.transparent===!1?I(Vn):I(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let wt=X.stencilWrite;o.setTest(wt),wt&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),lt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):Qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(X){b!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),b=X)}function xt(X){X!==jp?(Et(i.CULL_FACE),X!==F&&(X===Ed?i.cullFace(i.BACK):X===Kp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qt(i.CULL_FACE),F=X}function V(X){X!==Y&&(tt&&i.lineWidth(X),Y=X)}function lt(X,zt,ot){X?(Et(i.POLYGON_OFFSET_FILL),(z!==zt||it!==ot)&&(i.polygonOffset(zt,ot),z=zt,it=ot)):Qt(i.POLYGON_OFFSET_FILL)}function T(X){X?Et(i.SCISSOR_TEST):Qt(i.SCISSOR_TEST)}function y(X){X===void 0&&(X=i.TEXTURE0+at-1),yt!==X&&(i.activeTexture(X),yt=X)}function v(X,zt,ot){ot===void 0&&(yt===null?ot=i.TEXTURE0+at-1:ot=yt);let wt=Gt[ot];wt===void 0&&(wt={type:void 0,texture:void 0},Gt[ot]=wt),(wt.type!==X||wt.texture!==zt)&&(yt!==ot&&(i.activeTexture(ot),yt=ot),i.bindTexture(X,zt||ne[X]),wt.type=X,wt.texture=zt)}function P(){let X=Gt[yt];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function L(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function B(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(X){Ce.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Ce.copy(X))}function Jt(X){ht.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ht.copy(X))}function pe(X,zt){let ot=c.get(zt);ot===void 0&&(ot=new WeakMap,c.set(zt,ot));let wt=ot.get(X);wt===void 0&&(wt=i.getUniformBlockIndex(zt,X.name),ot.set(X,wt))}function Dt(X,zt){let wt=c.get(zt).get(X);l.get(zt)!==wt&&(i.uniformBlockBinding(zt,wt,X.__bindingPointIndex),l.set(zt,wt))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},yt=null,Gt={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,A=null,w=null,_=null,W=null,D=null,N=new de(0,0,0),G=0,S=!1,b=null,F=null,Y=null,z=null,it=null,Ce.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:Qt,bindFramebuffer:fe,drawBuffers:ce,useProgram:be,setBlending:I,setMaterial:ie,setFlipSided:Pt,setCullFace:xt,setLineWidth:V,setPolygonOffset:lt,setScissorTest:T,activeTexture:y,bindTexture:v,unbindTexture:P,compressedTexImage2D:L,compressedTexImage3D:$,texImage2D:St,texImage3D:Zt,updateUBOMapping:pe,uniformBlockBinding:Dt,texStorage2D:Kt,texStorage3D:nt,texSubImage2D:B,texSubImage3D:et,compressedTexSubImage2D:ut,compressedTexSubImage3D:Z,scissor:Wt,viewport:Jt,reset:oe}}function bf(i,t,e,n){let s=my(n);switch(e){case qf:return i*t;case Zf:return i*t;case Jf:return i*t*2;case zu:return i*t/s.components*s.byteLength;case Bu:return i*t/s.components*s.byteLength;case jf:return i*t*2/s.components*s.byteLength;case Ou:return i*t*2/s.components*s.byteLength;case Yf:return i*t*3/s.components*s.byteLength;case Ri:return i*t*4/s.components*s.byteLength;case Hu:return i*t*4/s.components*s.byteLength;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gh:case xh:return Math.max(i,16)*Math.max(t,8)/4;case mh:case vh:return Math.max(i,8)*Math.max(t,8)/2;case yh:case _h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ll:case Uh:case Nh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kf:case zh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bh:case Oh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function my(i){switch(i){case Xi:case Wf:return{byteLength:1,components:1};case Za:case $f:case ls:return{byteLength:2,components:1};case Uu:case Nu:return{byteLength:2,components:4};case mr:case ku:case is:return{byteLength:4,components:1};case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,v){return f?new OffscreenCanvas(y,v):dl("canvas")}function x(y,v,P){let L=1,$=T(y);if(($.width>P||$.height>P)&&(L=P/Math.max($.width,$.height)),L<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let B=Math.floor(L*$.width),et=Math.floor(L*$.height);d===void 0&&(d=g(B,et));let ut=v?g(B,et):d;return ut.width=B,ut.height=et,ut.getContext("2d").drawImage(y,0,0,B,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+B+"x"+et+")."),ut}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){i.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(y,v,P,L,$=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let B=v;if(v===i.RED&&(P===i.FLOAT&&(B=i.R32F),P===i.HALF_FLOAT&&(B=i.R16F),P===i.UNSIGNED_BYTE&&(B=i.R8)),v===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(B=i.R8UI),P===i.UNSIGNED_SHORT&&(B=i.R16UI),P===i.UNSIGNED_INT&&(B=i.R32UI),P===i.BYTE&&(B=i.R8I),P===i.SHORT&&(B=i.R16I),P===i.INT&&(B=i.R32I)),v===i.RG&&(P===i.FLOAT&&(B=i.RG32F),P===i.HALF_FLOAT&&(B=i.RG16F),P===i.UNSIGNED_BYTE&&(B=i.RG8)),v===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(B=i.RG8UI),P===i.UNSIGNED_SHORT&&(B=i.RG16UI),P===i.UNSIGNED_INT&&(B=i.RG32UI),P===i.BYTE&&(B=i.RG8I),P===i.SHORT&&(B=i.RG16I),P===i.INT&&(B=i.RG32I)),v===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(B=i.RGB8UI),P===i.UNSIGNED_SHORT&&(B=i.RGB16UI),P===i.UNSIGNED_INT&&(B=i.RGB32UI),P===i.BYTE&&(B=i.RGB8I),P===i.SHORT&&(B=i.RGB16I),P===i.INT&&(B=i.RGB32I)),v===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),P===i.UNSIGNED_INT&&(B=i.RGBA32UI),P===i.BYTE&&(B=i.RGBA8I),P===i.SHORT&&(B=i.RGBA16I),P===i.INT&&(B=i.RGBA32I)),v===i.RGB&&P===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),v===i.RGBA){let et=$?zl:Ke.getTransfer(L);P===i.FLOAT&&(B=i.RGBA32F),P===i.HALF_FLOAT&&(B=i.RGBA16F),P===i.UNSIGNED_BYTE&&(B=et===ln?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function _(y,v){let P;return y?v===null||v===mr||v===Ns?P=i.DEPTH24_STENCIL8:v===is?P=i.DEPTH32F_STENCIL8:v===Za&&(P=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mr||v===Ns?P=i.DEPTH_COMPONENT24:v===is?P=i.DEPTH_COMPONENT32F:v===Za&&(P=i.DEPTH_COMPONENT16),P}function W(y,v){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==ai&&y.minFilter!==ns?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function D(y){let v=y.target;v.removeEventListener("dispose",D),G(v),v.isVideoTexture&&h.delete(v)}function N(y){let v=y.target;v.removeEventListener("dispose",N),b(v)}function G(y){let v=n.get(y);if(v.__webglInit===void 0)return;let P=y.source,L=u.get(P);if(L){let $=L[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(y),Object.keys(L).length===0&&u.delete(P)}n.remove(y)}function S(y){let v=n.get(y);i.deleteTexture(v.__webglTexture);let P=y.source,L=u.get(P);delete L[v.__cacheKey],a.memory.textures--}function b(y){let v=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(v.__webglFramebuffer[L]))for(let $=0;$<v.__webglFramebuffer[L].length;$++)i.deleteFramebuffer(v.__webglFramebuffer[L][$]);else i.deleteFramebuffer(v.__webglFramebuffer[L]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[L])}else{if(Array.isArray(v.__webglFramebuffer))for(let L=0;L<v.__webglFramebuffer.length;L++)i.deleteFramebuffer(v.__webglFramebuffer[L]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let L=0;L<v.__webglColorRenderbuffer.length;L++)v.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[L]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let P=y.textures;for(let L=0,$=P.length;L<$;L++){let B=n.get(P[L]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(P[L])}n.remove(y)}let F=0;function Y(){F=0}function z(){let y=F;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),F+=1,y}function it(y){let v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function at(y,v){let P=n.get(y);if(y.isVideoTexture&&V(y),y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){let L=y.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(P,y,v);return}}e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+v)}function tt(y,v){let P=n.get(y);if(y.version>0&&P.__version!==y.version){ht(P,y,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+v)}function pt(y,v){let P=n.get(y);if(y.version>0&&P.__version!==y.version){ht(P,y,v);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+v)}function rt(y,v){let P=n.get(y);if(y.version>0&&P.__version!==y.version){Ut(P,y,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+v)}let yt={[Ci]:i.REPEAT,[fr]:i.CLAMP_TO_EDGE,[ph]:i.MIRRORED_REPEAT},Gt={[ai]:i.NEAREST,[gm]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[ns]:i.LINEAR,[_c]:i.LINEAR_MIPMAP_NEAREST,[pr]:i.LINEAR_MIPMAP_LINEAR},Lt={[_m]:i.NEVER,[Tm]:i.ALWAYS,[Mm]:i.LESS,[Qf]:i.LEQUAL,[bm]:i.EQUAL,[wm]:i.GEQUAL,[Em]:i.GREATER,[Sm]:i.NOTEQUAL};function ve(y,v){if(v.type===is&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ns||v.magFilter===_c||v.magFilter===So||v.magFilter===pr||v.minFilter===ns||v.minFilter===_c||v.minFilter===So||v.minFilter===pr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,yt[v.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,yt[v.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,yt[v.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Gt[v.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Gt[v.minFilter]),v.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Lt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ai||v.minFilter!==So&&v.minFilter!==pr||v.type===is&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ce(y,v){let P=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",D));let L=v.source,$=u.get(L);$===void 0&&($={},u.set(L,$));let B=it(v);if(B!==y.__cacheKey){$[B]===void 0&&($[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),$[B].usedTimes++;let et=$[y.__cacheKey];et!==void 0&&($[y.__cacheKey].usedTimes--,et.usedTimes===0&&S(v)),y.__cacheKey=B,y.__webglTexture=$[B].texture}return P}function ht(y,v,P){let L=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(L=i.TEXTURE_3D);let $=Ce(y,v),B=v.source;e.bindTexture(L,y.__webglTexture,i.TEXTURE0+P);let et=n.get(B);if(B.version!==et.__version||$===!0){e.activeTexture(i.TEXTURE0+P);let ut=Ke.getPrimaries(Ke.workingColorSpace),Z=v.colorSpace===Fs?null:Ke.getPrimaries(v.colorSpace),Kt=v.colorSpace===Fs||ut===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let nt=x(v.image,!1,s.maxTextureSize);nt=lt(v,nt);let St=r.convert(v.format,v.colorSpace),Zt=r.convert(v.type),Wt=w(v.internalFormat,St,Zt,v.colorSpace,v.isVideoTexture);ve(L,v);let Jt,pe=v.mipmaps,Dt=v.isVideoTexture!==!0,oe=et.__version===void 0||$===!0,X=B.dataReady,zt=W(v,nt);if(v.isDepthTexture)Wt=_(v.format===zs,v.type),oe&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,Wt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,nt.width,nt.height,0,St,Zt,null));else if(v.isDataTexture)if(pe.length>0){Dt&&oe&&e.texStorage2D(i.TEXTURE_2D,zt,Wt,pe[0].width,pe[0].height);for(let ot=0,wt=pe.length;ot<wt;ot++)Jt=pe[ot],Dt?X&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Jt.width,Jt.height,St,Zt,Jt.data):e.texImage2D(i.TEXTURE_2D,ot,Wt,Jt.width,Jt.height,0,St,Zt,Jt.data);v.generateMipmaps=!1}else Dt?(oe&&e.texStorage2D(i.TEXTURE_2D,zt,Wt,nt.width,nt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,St,Zt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,nt.width,nt.height,0,St,Zt,nt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Dt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,Wt,pe[0].width,pe[0].height,nt.depth);for(let ot=0,wt=pe.length;ot<wt;ot++)if(Jt=pe[ot],v.format!==Ri)if(St!==null)if(Dt){if(X)if(v.layerUpdates.size>0){let $t=bf(Jt.width,Jt.height,v.format,v.type);for(let jt of v.layerUpdates){let Pe=Jt.data.subarray(jt*$t/Jt.data.BYTES_PER_ELEMENT,(jt+1)*$t/Jt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,jt,Jt.width,Jt.height,1,St,Pe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Jt.width,Jt.height,nt.depth,St,Jt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Wt,Jt.width,Jt.height,nt.depth,0,Jt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Jt.width,Jt.height,nt.depth,St,Zt,Jt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Wt,Jt.width,Jt.height,nt.depth,0,St,Zt,Jt.data)}else{Dt&&oe&&e.texStorage2D(i.TEXTURE_2D,zt,Wt,pe[0].width,pe[0].height);for(let ot=0,wt=pe.length;ot<wt;ot++)Jt=pe[ot],v.format!==Ri?St!==null?Dt?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Jt.width,Jt.height,St,Jt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Wt,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?X&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Jt.width,Jt.height,St,Zt,Jt.data):e.texImage2D(i.TEXTURE_2D,ot,Wt,Jt.width,Jt.height,0,St,Zt,Jt.data)}else if(v.isDataArrayTexture)if(Dt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,Wt,nt.width,nt.height,nt.depth),X)if(v.layerUpdates.size>0){let ot=bf(nt.width,nt.height,v.format,v.type);for(let wt of v.layerUpdates){let $t=nt.data.subarray(wt*ot/nt.data.BYTES_PER_ELEMENT,(wt+1)*ot/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,nt.width,nt.height,1,St,Zt,$t)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,St,Zt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,nt.width,nt.height,nt.depth,0,St,Zt,nt.data);else if(v.isData3DTexture)Dt?(oe&&e.texStorage3D(i.TEXTURE_3D,zt,Wt,nt.width,nt.height,nt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,St,Zt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,nt.width,nt.height,nt.depth,0,St,Zt,nt.data);else if(v.isFramebufferTexture){if(oe)if(Dt)e.texStorage2D(i.TEXTURE_2D,zt,Wt,nt.width,nt.height);else{let ot=nt.width,wt=nt.height;for(let $t=0;$t<zt;$t++)e.texImage2D(i.TEXTURE_2D,$t,Wt,ot,wt,0,St,Zt,null),ot>>=1,wt>>=1}}else if(pe.length>0){if(Dt&&oe){let ot=T(pe[0]);e.texStorage2D(i.TEXTURE_2D,zt,Wt,ot.width,ot.height)}for(let ot=0,wt=pe.length;ot<wt;ot++)Jt=pe[ot],Dt?X&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,St,Zt,Jt):e.texImage2D(i.TEXTURE_2D,ot,Wt,St,Zt,Jt);v.generateMipmaps=!1}else if(Dt){if(oe){let ot=T(nt);e.texStorage2D(i.TEXTURE_2D,zt,Wt,ot.width,ot.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Zt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,St,Zt,nt);m(v)&&p(L),et.__version=B.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function Ut(y,v,P){if(v.image.length!==6)return;let L=Ce(y,v),$=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+P);let B=n.get($);if($.version!==B.__version||L===!0){e.activeTexture(i.TEXTURE0+P);let et=Ke.getPrimaries(Ke.workingColorSpace),ut=v.colorSpace===Fs?null:Ke.getPrimaries(v.colorSpace),Z=v.colorSpace===Fs||et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let Kt=v.isCompressedTexture||v.image[0].isCompressedTexture,nt=v.image[0]&&v.image[0].isDataTexture,St=[];for(let wt=0;wt<6;wt++)!Kt&&!nt?St[wt]=x(v.image[wt],!0,s.maxCubemapSize):St[wt]=nt?v.image[wt].image:v.image[wt],St[wt]=lt(v,St[wt]);let Zt=St[0],Wt=r.convert(v.format,v.colorSpace),Jt=r.convert(v.type),pe=w(v.internalFormat,Wt,Jt,v.colorSpace),Dt=v.isVideoTexture!==!0,oe=B.__version===void 0||L===!0,X=$.dataReady,zt=W(v,Zt);ve(i.TEXTURE_CUBE_MAP,v);let ot;if(Kt){Dt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,pe,Zt.width,Zt.height);for(let wt=0;wt<6;wt++){ot=St[wt].mipmaps;for(let $t=0;$t<ot.length;$t++){let jt=ot[$t];v.format!==Ri?Wt!==null?Dt?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,0,0,jt.width,jt.height,Wt,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,pe,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,0,0,jt.width,jt.height,Wt,Jt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t,pe,jt.width,jt.height,0,Wt,Jt,jt.data)}}}else{if(ot=v.mipmaps,Dt&&oe){ot.length>0&&zt++;let wt=T(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,pe,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(nt){Dt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,St[wt].width,St[wt].height,Wt,Jt,St[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,pe,St[wt].width,St[wt].height,0,Wt,Jt,St[wt].data);for(let $t=0;$t<ot.length;$t++){let Pe=ot[$t].image[wt].image;Dt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,0,0,Pe.width,Pe.height,Wt,Jt,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,pe,Pe.width,Pe.height,0,Wt,Jt,Pe.data)}}else{Dt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Wt,Jt,St[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,pe,Wt,Jt,St[wt]);for(let $t=0;$t<ot.length;$t++){let jt=ot[$t];Dt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,0,0,Wt,Jt,jt.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,$t+1,pe,Wt,Jt,jt.image[wt])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),B.__version=$.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function ne(y,v,P,L,$,B){let et=r.convert(P.format,P.colorSpace),ut=r.convert(P.type),Z=w(P.internalFormat,et,ut,P.colorSpace),Kt=n.get(v),nt=n.get(P);if(nt.__renderTarget=v,!Kt.__hasExternalTextures){let St=Math.max(1,v.width>>B),Zt=Math.max(1,v.height>>B);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,B,Z,St,Zt,v.depth,0,et,ut,null):e.texImage2D($,B,Z,St,Zt,0,et,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),xt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,$,nt.__webglTexture,0,Pt(v)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,$,nt.__webglTexture,B),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(y,v,P){if(i.bindRenderbuffer(i.RENDERBUFFER,y),v.depthBuffer){let L=v.depthTexture,$=L&&L.isDepthTexture?L.type:null,B=_(v.stencilBuffer,$),et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Pt(v);xt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,B,v.width,v.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,B,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,B,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,y)}else{let L=v.textures;for(let $=0;$<L.length;$++){let B=L[$],et=r.convert(B.format,B.colorSpace),ut=r.convert(B.type),Z=w(B.internalFormat,et,ut,B.colorSpace),Kt=Pt(v);P&&xt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Z,v.width,v.height):xt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(y,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=n.get(v.depthTexture);L.__renderTarget=v,(!L.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),at(v.depthTexture,0);let $=L.__webglTexture,B=Pt(v);if(v.depthTexture.format===sa)xt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(v.depthTexture.format===zs)xt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function fe(y){let v=n.get(y),P=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){let L=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),L){let $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,L.removeEventListener("dispose",$)};L.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=L}if(y.depthTexture&&!v.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");Qt(v.__webglFramebuffer,y)}else if(P){v.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[L]),v.__webglDepthbuffer[L]===void 0)v.__webglDepthbuffer[L]=i.createRenderbuffer(),Et(v.__webglDepthbuffer[L],y,!1);else{let $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=v.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,B)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Et(v.__webglDepthbuffer,y,!1);else{let L=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,$)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(y,v,P){let L=n.get(y);v!==void 0&&ne(L.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&fe(y)}function be(y){let v=y.texture,P=n.get(y),L=n.get(v);y.addEventListener("dispose",N);let $=y.textures,B=y.isWebGLCubeRenderTarget===!0,et=$.length>1;if(et||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=v.version,a.memory.textures++),B){P.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer[ut]=[];for(let Z=0;Z<v.mipmaps.length;Z++)P.__webglFramebuffer[ut][Z]=i.createFramebuffer()}else P.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){P.__webglFramebuffer=[];for(let ut=0;ut<v.mipmaps.length;ut++)P.__webglFramebuffer[ut]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(et)for(let ut=0,Z=$.length;ut<Z;ut++){let Kt=n.get($[ut]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&xt(y)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ut=0;ut<$.length;ut++){let Z=$[ut];P.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[ut]);let Kt=r.convert(Z.format,Z.colorSpace),nt=r.convert(Z.type),St=w(Z.internalFormat,Kt,nt,Z.colorSpace,y.isXRRenderTarget===!0),Zt=Pt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,St,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,P.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(P.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),ve(i.TEXTURE_CUBE_MAP,v);for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ne(P.__webglFramebuffer[ut][Z],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Z);else ne(P.__webglFramebuffer[ut],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){for(let ut=0,Z=$.length;ut<Z;ut++){let Kt=$[ut],nt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),ve(i.TEXTURE_2D,Kt),ne(P.__webglFramebuffer,y,Kt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ut=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,L.__webglTexture),ve(ut,v),v.mipmaps&&v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ne(P.__webglFramebuffer[Z],y,v,i.COLOR_ATTACHMENT0,ut,Z);else ne(P.__webglFramebuffer,y,v,i.COLOR_ATTACHMENT0,ut,0);m(v)&&p(ut),e.unbindTexture()}y.depthBuffer&&fe(y)}function ft(y){let v=y.textures;for(let P=0,L=v.length;P<L;P++){let $=v[P];if(m($)){let B=A(y),et=n.get($).__webglTexture;e.bindTexture(B,et),p(B),e.unbindTexture()}}}let Ct=[],I=[];function ie(y){if(y.samples>0){if(xt(y)===!1){let v=y.textures,P=y.width,L=y.height,$=i.COLOR_BUFFER_BIT,B=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=n.get(y),ut=v.length>1;if(ut)for(let Z=0;Z<v.length;Z++)e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let Z=0;Z<v.length;Z++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,et.__webglColorRenderbuffer[Z]);let Kt=n.get(v[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,P,L,0,0,P,L,$,i.NEAREST),l===!0&&(Ct.length=0,I.length=0,Ct.push(i.COLOR_ATTACHMENT0+Z),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Ct.push(B),I.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Z=0;Z<v.length;Z++){e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,et.__webglColorRenderbuffer[Z]);let Kt=n.get(v[Z]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let v=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Pt(y){return Math.min(s.maxSamples,y.samples)}function xt(y){let v=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function V(y){let v=a.render.frame;h.get(y)!==v&&(h.set(y,v),y.update())}function lt(y,v){let P=y.colorSpace,L=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||P!==ya&&P!==Fs&&(Ke.getTransfer(P)===ln?(L!==Ri||$!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),v}function T(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=Y,this.setTexture2D=at,this.setTexture2DArray=tt,this.setTexture3D=pt,this.setTextureCube=rt,this.rebindTextures=ce,this.setupRenderTarget=be,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=xt}function vy(i,t){function e(n,s=Fs){let r,a=Ke.getTransfer(s);if(n===Xi)return i.UNSIGNED_BYTE;if(n===Uu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wf)return i.BYTE;if(n===$f)return i.SHORT;if(n===Za)return i.UNSIGNED_SHORT;if(n===ku)return i.INT;if(n===mr)return i.UNSIGNED_INT;if(n===is)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===qf)return i.ALPHA;if(n===Yf)return i.RGB;if(n===Ri)return i.RGBA;if(n===Zf)return i.LUMINANCE;if(n===Jf)return i.LUMINANCE_ALPHA;if(n===sa)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===zu)return i.RED;if(n===Bu)return i.RED_INTEGER;if(n===jf)return i.RG;if(n===Ou)return i.RG_INTEGER;if(n===Hu)return i.RGBA_INTEGER;if(n===sl||n===rl||n===al||n===ol)if(a===ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mh||n===gh||n===vh||n===xh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yh||n===_h||n===Mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yh||n===_h)return a===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bh||n===Eh||n===Sh||n===wh||n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Dh||n===Lh||n===Fh||n===kh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Th)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ah)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ch)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ph)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ih)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kh)return a===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===Uh||n===Nh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ll)return a===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kf||n===zh||n===Bh||n===Oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iu=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Re=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xy={type:"move"},Xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new _i,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:yy,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends Bs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=new su,m=e.getContextAttributes(),p=null,A=null,w=[],_=[],W=new At,D=null,N=new Qn;N.viewport=new un;let G=new Qn;G.viewport=new un;let S=[N,G],b=new iu,F=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let Ut=w[ht];return Ut===void 0&&(Ut=new Xa,w[ht]=Ut),Ut.getTargetRaySpace()},this.getControllerGrip=function(ht){let Ut=w[ht];return Ut===void 0&&(Ut=new Xa,w[ht]=Ut),Ut.getGripSpace()},this.getHand=function(ht){let Ut=w[ht];return Ut===void 0&&(Ut=new Xa,w[ht]=Ut),Ut.getHandSpace()};function z(ht){let Ut=_.indexOf(ht.inputSource);if(Ut===-1)return;let ne=w[Ut];ne!==void 0&&(ne.update(ht.inputSource,ht.frame,c||a),ne.dispatchEvent({type:ht.type,data:ht.inputSource}))}function it(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",at);for(let ht=0;ht<w.length;ht++){let Ut=_[ht];Ut!==null&&(_[ht]=null,w[ht].disconnect(Ut))}F=null,Y=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,A=null,Ce.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(W.width,W.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){o=ht,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",it),s.addEventListener("inputsourceschange",at),m.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(W),s.renderState.layers===void 0){let Ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Mi(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Ut=null,ne=null,Et=null;m.depth&&(Et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=m.stencil?zs:sa,ne=m.stencil?Ns:mr);let Qt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Mi(u.textureWidth,u.textureHeight,{format:Ri,type:Xi,depthTexture:new da(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function at(ht){for(let Ut=0;Ut<ht.removed.length;Ut++){let ne=ht.removed[Ut],Et=_.indexOf(ne);Et>=0&&(_[Et]=null,w[Et].disconnect(ne))}for(let Ut=0;Ut<ht.added.length;Ut++){let ne=ht.added[Ut],Et=_.indexOf(ne);if(Et===-1){for(let fe=0;fe<w.length;fe++)if(fe>=_.length){_.push(ne),Et=fe;break}else if(_[fe]===null){_[fe]=ne,Et=fe;break}if(Et===-1)break}let Qt=w[Et];Qt&&Qt.connect(ne)}}let tt=new k,pt=new k;function rt(ht,Ut,ne){tt.setFromMatrixPosition(Ut.matrixWorld),pt.setFromMatrixPosition(ne.matrixWorld);let Et=tt.distanceTo(pt),Qt=Ut.projectionMatrix.elements,fe=ne.projectionMatrix.elements,ce=Qt[14]/(Qt[10]-1),be=Qt[14]/(Qt[10]+1),ft=(Qt[9]+1)/Qt[5],Ct=(Qt[9]-1)/Qt[5],I=(Qt[8]-1)/Qt[0],ie=(fe[8]+1)/fe[0],Pt=ce*I,xt=ce*ie,V=Et/(-I+ie),lt=V*-I;if(Ut.matrixWorld.decompose(ht.position,ht.quaternion,ht.scale),ht.translateX(lt),ht.translateZ(V),ht.matrixWorld.compose(ht.position,ht.quaternion,ht.scale),ht.matrixWorldInverse.copy(ht.matrixWorld).invert(),Qt[10]===-1)ht.projectionMatrix.copy(Ut.projectionMatrix),ht.projectionMatrixInverse.copy(Ut.projectionMatrixInverse);else{let T=ce+V,y=be+V,v=Pt-lt,P=xt+(Et-lt),L=ft*be/y*T,$=Ct*be/y*T;ht.projectionMatrix.makePerspective(v,P,L,$,T,y),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert()}}function yt(ht,Ut){Ut===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(Ut.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let Ut=ht.near,ne=ht.far;x.texture!==null&&(x.depthNear>0&&(Ut=x.depthNear),x.depthFar>0&&(ne=x.depthFar)),b.near=G.near=N.near=Ut,b.far=G.far=N.far=ne,(F!==b.near||Y!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,Y=b.far),N.layers.mask=ht.layers.mask|2,G.layers.mask=ht.layers.mask|4,b.layers.mask=N.layers.mask|G.layers.mask;let Et=ht.parent,Qt=b.cameras;yt(b,Et);for(let fe=0;fe<Qt.length;fe++)yt(Qt[fe],Et);Qt.length===2?rt(b,N,G):b.projectionMatrix.copy(N.projectionMatrix),Gt(ht,b,Et)};function Gt(ht,Ut,ne){ne===null?ht.matrix.copy(Ut.matrixWorld):(ht.matrix.copy(ne.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(Ut.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(Ut.projectionMatrix),ht.projectionMatrixInverse.copy(Ut.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Gh*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ht){l=ht,u!==null&&(u.fixedFoveation=ht),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ht)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Lt=null;function ve(ht,Ut){if(h=Ut.getViewerPose(c||a),g=Ut,h!==null){let ne=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let Et=!1;ne.length!==b.cameras.length&&(b.cameras.length=0,Et=!0);for(let fe=0;fe<ne.length;fe++){let ce=ne[fe],be=null;if(f!==null)be=f.getViewport(ce);else{let Ct=d.getViewSubImage(u,ce);be=Ct.viewport,fe===0&&(t.setRenderTargetTextures(A,Ct.colorTexture,u.ignoreDepthValues?void 0:Ct.depthStencilTexture),t.setRenderTarget(A))}let ft=S[fe];ft===void 0&&(ft=new Qn,ft.layers.enable(fe),ft.viewport=new un,S[fe]=ft),ft.matrix.fromArray(ce.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ce.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(be.x,be.y,be.width,be.height),fe===0&&(b.matrix.copy(ft.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Et===!0&&b.cameras.push(ft)}let Qt=s.enabledFeatures;if(Qt&&Qt.includes("depth-sensing")){let fe=d.getDepthInformation(ne[0]);fe&&fe.isValid&&fe.texture&&x.init(t,fe,s.renderState)}}for(let ne=0;ne<w.length;ne++){let Et=_[ne],Qt=w[ne];Et!==null&&Qt!==void 0&&Qt.update(Et,Ut,c||a)}Lt&&Lt(ht,Ut),Ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ut}),g=null}let Ce=new ip;Ce.setAnimationLoop(ve),this.setAnimationLoop=function(ht){Lt=ht},this.dispose=function(){}}},hr=new Pi,My=new De;function by(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,np(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,A,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ti&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ti&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=t.get(p),w=A.envMap,_=A.envMapRotation;w&&(m.envMap.value=w,hr.copy(_),hr.x*=-1,hr.y*=-1,hr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),m.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(hr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ti&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ey(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,w){let _=w.program;n.uniformBlockBinding(A,_)}function c(A,w){let _=s[A.id];_===void 0&&(g(A),_=h(A),s[A.id]=_,A.addEventListener("dispose",m));let W=w.program;n.updateUBOMapping(A,W);let D=t.render.frame;r[A.id]!==D&&(u(A),r[A.id]=D)}function h(A){let w=d();A.__bindingPointIndex=w;let _=i.createBuffer(),W=A.__size,D=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,W,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function d(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let w=s[A.id],_=A.uniforms,W=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let D=0,N=_.length;D<N;D++){let G=Array.isArray(_[D])?_[D]:[_[D]];for(let S=0,b=G.length;S<b;S++){let F=G[S];if(f(F,D,S,W)===!0){let Y=F.__offset,z=Array.isArray(F.value)?F.value:[F.value],it=0;for(let at=0;at<z.length;at++){let tt=z[at],pt=x(tt);typeof tt=="number"||typeof tt=="boolean"?(F.__data[0]=tt,i.bufferSubData(i.UNIFORM_BUFFER,Y+it,F.__data)):tt.isMatrix3?(F.__data[0]=tt.elements[0],F.__data[1]=tt.elements[1],F.__data[2]=tt.elements[2],F.__data[3]=0,F.__data[4]=tt.elements[3],F.__data[5]=tt.elements[4],F.__data[6]=tt.elements[5],F.__data[7]=0,F.__data[8]=tt.elements[6],F.__data[9]=tt.elements[7],F.__data[10]=tt.elements[8],F.__data[11]=0):(tt.toArray(F.__data,it),it+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,w,_,W){let D=A.value,N=w+"_"+_;if(W[N]===void 0)return typeof D=="number"||typeof D=="boolean"?W[N]=D:W[N]=D.clone(),!0;{let G=W[N];if(typeof D=="number"||typeof D=="boolean"){if(G!==D)return W[N]=D,!0}else if(G.equals(D)===!1)return G.copy(D),!0}return!1}function g(A){let w=A.uniforms,_=0,W=16;for(let N=0,G=w.length;N<G;N++){let S=Array.isArray(w[N])?w[N]:[w[N]];for(let b=0,F=S.length;b<F;b++){let Y=S[b],z=Array.isArray(Y.value)?Y.value:[Y.value];for(let it=0,at=z.length;it<at;it++){let tt=z[it],pt=x(tt),rt=_%W,yt=rt%pt.boundary,Gt=rt+yt;_+=yt,Gt!==0&&W-Gt<pt.storage&&(_+=W-Gt),Y.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=_,_+=pt.storage}}}let D=_%W;return D>0&&(_+=W-D),A.__size=_,A.__cache={},this}function x(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function m(A){let w=A.target;w.removeEventListener("dispose",m);let _=a.indexOf(w.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var fa=class{constructor(t={}){let{canvas:e=Rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,A=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=ks,this.toneMappingExposure=1;let _=this,W=!1,D=0,N=0,G=null,S=-1,b=null,F=new un,Y=new un,z=null,it=new de(0),at=0,tt=e.width,pt=e.height,rt=1,yt=null,Gt=null,Lt=new un(0,0,tt,pt),ve=new un(0,0,tt,pt),Ce=!1,ht=new Ka,Ut=!1,ne=!1,Et=new De,Qt=new De,fe=new k,ce=new un,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Ct(){return G===null?rt:1}let I=n;function ie(R,j){return e.getContext(R,j)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ru}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",jt,!1),I===null){let j="webgl2";if(I=ie(j,R),I===null)throw ie(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Pt,xt,V,lt,T,y,v,P,L,$,B,et,ut,Z,Kt,nt,St,Zt,Wt,Jt,pe,Dt,oe,X;function zt(){Pt=new Bv(I),Pt.init(),Dt=new vy(I,Pt),xt=new Lv(I,Pt,t,Dt),V=new py(I,Pt),xt.reverseDepthBuffer&&u&&V.buffers.depth.setReversed(!0),lt=new Vv(I),T=new ey,y=new gy(I,Pt,V,T,xt,Dt,lt),v=new kv(_),P=new zv(_),L=new Zm(I),oe=new Iv(I,L),$=new Ov(I,L,lt,oe),B=new Wv(I,$,L,lt),Wt=new Gv(I,xt,y),nt=new Fv(T),et=new ty(_,v,P,Pt,xt,oe,nt),ut=new by(_,T),Z=new iy,Kt=new cy(Pt),Zt=new Pv(_,v,P,V,B,f,l),St=new dy(_,B,xt),X=new Ey(I,lt,xt,V),Jt=new Dv(I,Pt,lt),pe=new Hv(I,Pt,lt),lt.programs=et.programs,_.capabilities=xt,_.extensions=Pt,_.properties=T,_.renderLists=Z,_.shadowMap=St,_.state=V,_.info=lt}zt();let ot=new ru(_,I);this.xr=ot,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=Pt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Pt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(R){R!==void 0&&(rt=R,this.setSize(tt,pt,!1))},this.getSize=function(R){return R.set(tt,pt)},this.setSize=function(R,j,J=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=R,pt=j,e.width=Math.floor(R*rt),e.height=Math.floor(j*rt),J===!0&&(e.style.width=R+"px",e.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(tt*rt,pt*rt).floor()},this.setDrawingBufferSize=function(R,j,J){tt=R,pt=j,rt=J,e.width=Math.floor(R*J),e.height=Math.floor(j*J),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(Lt)},this.setViewport=function(R,j,J,st){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,j,J,st),V.viewport(F.copy(Lt).multiplyScalar(rt).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,j,J,st){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,j,J,st),V.scissor(Y.copy(ve).multiplyScalar(rt).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(R){V.setScissorTest(Ce=R)},this.setOpaqueSort=function(R){yt=R},this.setTransparentSort=function(R){Gt=R},this.getClearColor=function(R){return R.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(R=!0,j=!0,J=!0){let st=0;if(R){let K=!1;if(G!==null){let Mt=G.texture.format;K=Mt===Hu||Mt===Ou||Mt===Bu}if(K){let Mt=G.texture.type,Xt=Mt===Xi||Mt===mr||Mt===Za||Mt===Ns||Mt===Uu||Mt===Nu,Nt=Zt.getClearColor(),re=Zt.getClearAlpha(),_e=Nt.r,Ie=Nt.g,me=Nt.b;Xt?(g[0]=_e,g[1]=Ie,g[2]=me,g[3]=re,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=_e,x[1]=Ie,x[2]=me,x[3]=re,I.clearBufferiv(I.COLOR,0,x))}else st|=I.COLOR_BUFFER_BIT}j&&(st|=I.DEPTH_BUFFER_BIT),J&&(st|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),Z.dispose(),Kt.dispose(),T.dispose(),v.dispose(),P.dispose(),B.dispose(),oe.dispose(),X.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",We),ot.removeEventListener("sessionend",Ae),vn.stop()};function wt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function $t(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;let R=lt.autoReset,j=St.enabled,J=St.autoUpdate,st=St.needsUpdate,K=St.type;zt(),lt.autoReset=R,St.enabled=j,St.autoUpdate=J,St.needsUpdate=st,St.type=K}function jt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Pe(R){let j=R.target;j.removeEventListener("dispose",Pe),Ze(j)}function Ze(R){kt(R),T.remove(R)}function kt(R){let j=T.get(R).programs;j!==void 0&&(j.forEach(function(J){et.releaseProgram(J)}),R.isShaderMaterial&&et.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,J,st,K,Mt){j===null&&(j=be);let Xt=K.isMesh&&K.matrixWorld.determinant()<0,Nt=Nn(R,j,J,st,K);V.setMaterial(st,Xt);let re=J.index,_e=1;if(st.wireframe===!0){if(re=$.getWireframeAttribute(J),re===void 0)return;_e=2}let Ie=J.drawRange,me=J.attributes.position,$e=Ie.start*_e,rn=(Ie.start+Ie.count)*_e;Mt!==null&&($e=Math.max($e,Mt.start*_e),rn=Math.min(rn,(Mt.start+Mt.count)*_e)),re!==null?($e=Math.max($e,0),rn=Math.min(rn,re.count)):me!=null&&($e=Math.max($e,0),rn=Math.min(rn,me.count));let an=rn-$e;if(an<0||an===1/0)return;oe.setup(K,st,Nt,J,re);let qn,Xe=Jt;if(re!==null&&(qn=L.get(re),Xe=pe,Xe.setIndex(qn)),K.isMesh)st.wireframe===!0?(V.setLineWidth(st.wireframeLinewidth*Ct()),Xe.setMode(I.LINES)):Xe.setMode(I.TRIANGLES);else if(K.isLine){let xe=st.linewidth;xe===void 0&&(xe=1),V.setLineWidth(xe*Ct()),K.isLineSegments?Xe.setMode(I.LINES):K.isLineLoop?Xe.setMode(I.LINE_LOOP):Xe.setMode(I.LINE_STRIP)}else K.isPoints?Xe.setMode(I.POINTS):K.isSprite&&Xe.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Xe.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))Xe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let xe=K._multiDrawStarts,Cn=K._multiDrawCounts,Je=K._multiDrawCount,In=re?L.get(re).bytesPerElement:1,zn=T.get(st).currentProgram.getUniforms();for(let Yn=0;Yn<Je;Yn++)zn.setValue(I,"_gl_DrawID",Yn),Xe.render(xe[Yn]/In,Cn[Yn])}else if(K.isInstancedMesh)Xe.renderInstances($e,an,K.count);else if(J.isInstancedBufferGeometry){let xe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Cn=Math.min(J.instanceCount,xe);Xe.renderInstances($e,an,Cn)}else Xe.render($e,an)};function Se(R,j,J){R.transparent===!0&&R.side===Hn&&R.forceSinglePass===!1?(R.side=ti,R.needsUpdate=!0,Fi(R,j,J),R.side=ss,R.needsUpdate=!0,Fi(R,j,J),R.side=Hn):Fi(R,j,J)}this.compile=function(R,j,J=null){J===null&&(J=R),p=Kt.get(J),p.init(j),w.push(p),J.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),R!==J&&R.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let st=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Mt=K.material;if(Mt)if(Array.isArray(Mt))for(let Xt=0;Xt<Mt.length;Xt++){let Nt=Mt[Xt];Se(Nt,J,K),st.add(Nt)}else Se(Mt,J,K),st.add(Mt)}),w.pop(),p=null,st},this.compileAsync=function(R,j,J=null){let st=this.compile(R,j,J);return new Promise(K=>{function Mt(){if(st.forEach(function(Xt){T.get(Xt).currentProgram.isReady()&&st.delete(Xt)}),st.size===0){K(R);return}setTimeout(Mt,10)}Pt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let te=null;function Te(R){te&&te(R)}function We(){vn.stop()}function Ae(){vn.start()}let vn=new ip;vn.setAnimationLoop(Te),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(R){te=R,ot.setAnimationLoop(R),R===null?vn.stop():vn.start()},ot.addEventListener("sessionstart",We),ot.addEventListener("sessionend",Ae),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(j),j=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,j,G),p=Kt.get(R,w.length),p.init(j),w.push(p),Qt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ht.setFromProjectionMatrix(Qt),ne=this.localClippingEnabled,Ut=nt.init(this.clippingPlanes,ne),m=Z.get(R,A.length),m.init(),A.push(m),ot.enabled===!0&&ot.isPresenting===!0){let Mt=_.xr.getDepthSensingMesh();Mt!==null&&Ee(Mt,j,-1/0,_.sortObjects)}Ee(R,j,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(yt,Gt),ft=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ft&&Zt.addToRenderList(m,R),this.info.render.frame++,Ut===!0&&nt.beginShadows();let J=p.state.shadowsArray;St.render(J,R,j),Ut===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=m.opaque,K=m.transmissive;if(p.setupLights(),j.isArrayCamera){let Mt=j.cameras;if(K.length>0)for(let Xt=0,Nt=Mt.length;Xt<Nt;Xt++){let re=Mt[Xt];hi(st,K,R,re)}ft&&Zt.render(R);for(let Xt=0,Nt=Mt.length;Xt<Nt;Xt++){let re=Mt[Xt];wn(m,R,re,re.viewport)}}else K.length>0&&hi(st,K,R,j),ft&&Zt.render(R),wn(m,R,j);G!==null&&(y.updateMultisampleRenderTarget(G),y.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(_,R,j),oe.resetDefaultState(),S=-1,b=null,w.pop(),w.length>0?(p=w[w.length-1],Ut===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Ee(R,j,J,st){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ht.intersectsSprite(R)){st&&ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Qt);let Xt=B.update(R),Nt=R.material;Nt.visible&&m.push(R,Xt,Nt,J,ce.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ht.intersectsObject(R))){let Xt=B.update(R),Nt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ce.copy(R.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),ce.copy(Xt.boundingSphere.center)),ce.applyMatrix4(R.matrixWorld).applyMatrix4(Qt)),Array.isArray(Nt)){let re=Xt.groups;for(let _e=0,Ie=re.length;_e<Ie;_e++){let me=re[_e],$e=Nt[me.materialIndex];$e&&$e.visible&&m.push(R,Xt,$e,J,ce.z,me)}}else Nt.visible&&m.push(R,Xt,Nt,J,ce.z,null)}}let Mt=R.children;for(let Xt=0,Nt=Mt.length;Xt<Nt;Xt++)Ee(Mt[Xt],j,J,st)}function wn(R,j,J,st){let K=R.opaque,Mt=R.transmissive,Xt=R.transparent;p.setupLightsView(J),Ut===!0&&nt.setGlobalState(_.clippingPlanes,J),st&&V.viewport(F.copy(st)),K.length>0&&Ki(K,j,J),Mt.length>0&&Ki(Mt,j,J),Xt.length>0&&Ki(Xt,j,J),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function hi(R,j,J,st){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new Mi(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?ls:Xi,minFilter:pr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[st.id],Xt=st.viewport||F;Mt.setSize(Xt.z,Xt.w);let Nt=_.getRenderTarget();_.setRenderTarget(Mt),_.getClearColor(it),at=_.getClearAlpha(),at<1&&_.setClearColor(16777215,.5),_.clear(),ft&&Zt.render(J);let re=_.toneMapping;_.toneMapping=ks;let _e=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),Ut===!0&&nt.setGlobalState(_.clippingPlanes,st),Ki(R,J,st),y.updateMultisampleRenderTarget(Mt),y.updateRenderTargetMipmap(Mt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let me=0,$e=j.length;me<$e;me++){let rn=j[me],an=rn.object,qn=rn.geometry,Xe=rn.material,xe=rn.group;if(Xe.side===Hn&&an.layers.test(st.layers)){let Cn=Xe.side;Xe.side=ti,Xe.needsUpdate=!0,Qi(an,J,st,qn,Xe,xe),Xe.side=Cn,Xe.needsUpdate=!0,Ie=!0}}Ie===!0&&(y.updateMultisampleRenderTarget(Mt),y.updateRenderTargetMipmap(Mt))}_.setRenderTarget(Nt),_.setClearColor(it,at),_e!==void 0&&(st.viewport=_e),_.toneMapping=re}function Ki(R,j,J){let st=j.isScene===!0?j.overrideMaterial:null;for(let K=0,Mt=R.length;K<Mt;K++){let Xt=R[K],Nt=Xt.object,re=Xt.geometry,_e=st===null?Xt.material:st,Ie=Xt.group;Nt.layers.test(J.layers)&&Qi(Nt,j,J,re,_e,Ie)}}function Qi(R,j,J,st,K,Mt){R.onBeforeRender(_,j,J,st,K,Mt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(_,j,J,st,R,Mt),K.transparent===!0&&K.side===Hn&&K.forceSinglePass===!1?(K.side=ti,K.needsUpdate=!0,_.renderBufferDirect(J,j,st,K,R,Mt),K.side=ss,K.needsUpdate=!0,_.renderBufferDirect(J,j,st,K,R,Mt),K.side=Hn):_.renderBufferDirect(J,j,st,K,R,Mt),R.onAfterRender(_,j,J,st,K,Mt)}function Fi(R,j,J){j.isScene!==!0&&(j=be);let st=T.get(R),K=p.state.lights,Mt=p.state.shadowsArray,Xt=K.state.version,Nt=et.getParameters(R,K.state,Mt,j,J),re=et.getProgramCacheKey(Nt),_e=st.programs;st.environment=R.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(R.isMeshStandardMaterial?P:v).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,_e===void 0&&(R.addEventListener("dispose",Pe),_e=new Map,st.programs=_e);let Ie=_e.get(re);if(Ie!==void 0){if(st.currentProgram===Ie&&st.lightsStateVersion===Xt)return xn(R,Nt),Ie}else Nt.uniforms=et.getUniforms(R),R.onBeforeCompile(Nt,_),Ie=et.acquireProgram(Nt,re),_e.set(re,Ie),st.uniforms=Nt.uniforms;let me=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(me.clippingPlanes=nt.uniform),xn(R,Nt),st.needsLights=ui(R),st.lightsStateVersion=Xt,st.needsLights&&(me.ambientLightColor.value=K.state.ambient,me.lightProbe.value=K.state.probe,me.directionalLights.value=K.state.directional,me.directionalLightShadows.value=K.state.directionalShadow,me.spotLights.value=K.state.spot,me.spotLightShadows.value=K.state.spotShadow,me.rectAreaLights.value=K.state.rectArea,me.ltc_1.value=K.state.rectAreaLTC1,me.ltc_2.value=K.state.rectAreaLTC2,me.pointLights.value=K.state.point,me.pointLightShadows.value=K.state.pointShadow,me.hemisphereLights.value=K.state.hemi,me.directionalShadowMap.value=K.state.directionalShadowMap,me.directionalShadowMatrix.value=K.state.directionalShadowMatrix,me.spotShadowMap.value=K.state.spotShadowMap,me.spotLightMatrix.value=K.state.spotLightMatrix,me.spotLightMap.value=K.state.spotLightMap,me.pointShadowMap.value=K.state.pointShadowMap,me.pointShadowMatrix.value=K.state.pointShadowMatrix),st.currentProgram=Ie,st.uniformsList=null,Ie}function er(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=aa.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function xn(R,j){let J=T.get(R);J.outputColorSpace=j.outputColorSpace,J.batching=j.batching,J.batchingColor=j.batchingColor,J.instancing=j.instancing,J.instancingColor=j.instancingColor,J.instancingMorph=j.instancingMorph,J.skinning=j.skinning,J.morphTargets=j.morphTargets,J.morphNormals=j.morphNormals,J.morphColors=j.morphColors,J.morphTargetsCount=j.morphTargetsCount,J.numClippingPlanes=j.numClippingPlanes,J.numIntersection=j.numClipIntersection,J.vertexAlphas=j.vertexAlphas,J.vertexTangents=j.vertexTangents,J.toneMapping=j.toneMapping}function Nn(R,j,J,st,K){j.isScene!==!0&&(j=be),y.resetTextureUnits();let Mt=j.fog,Xt=st.isMeshStandardMaterial?j.environment:null,Nt=G===null?_.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ya,re=(st.isMeshStandardMaterial?P:v).get(st.envMap||Xt),_e=st.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ie=!!J.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),me=!!J.morphAttributes.position,$e=!!J.morphAttributes.normal,rn=!!J.morphAttributes.color,an=ks;st.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(an=_.toneMapping);let qn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Xe=qn!==void 0?qn.length:0,xe=T.get(st),Cn=p.state.lights;if(Ut===!0&&(ne===!0||R!==b)){let on=R===b&&st.id===S;nt.setState(st,R,on)}let Je=!1;st.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==Cn.state.version||xe.outputColorSpace!==Nt||K.isBatchedMesh&&xe.batching===!1||!K.isBatchedMesh&&xe.batching===!0||K.isBatchedMesh&&xe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&xe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&xe.instancing===!1||!K.isInstancedMesh&&xe.instancing===!0||K.isSkinnedMesh&&xe.skinning===!1||!K.isSkinnedMesh&&xe.skinning===!0||K.isInstancedMesh&&xe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&xe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&xe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&xe.instancingMorph===!1&&K.morphTexture!==null||xe.envMap!==re||st.fog===!0&&xe.fog!==Mt||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==nt.numPlanes||xe.numIntersection!==nt.numIntersection)||xe.vertexAlphas!==_e||xe.vertexTangents!==Ie||xe.morphTargets!==me||xe.morphNormals!==$e||xe.morphColors!==rn||xe.toneMapping!==an||xe.morphTargetsCount!==Xe)&&(Je=!0):(Je=!0,xe.__version=st.version);let In=xe.currentProgram;Je===!0&&(In=Fi(st,j,K));let zn=!1,Yn=!1,cn=!1,Fe=In.getUniforms(),di=xe.uniforms;if(V.useProgram(In.program)&&(zn=!0,Yn=!0,cn=!0),st.id!==S&&(S=st.id,Yn=!0),zn||b!==R){V.buffers.depth.getReversed()?(Et.copy(R.projectionMatrix),Pm(Et),Im(Et),Fe.setValue(I,"projectionMatrix",Et)):Fe.setValue(I,"projectionMatrix",R.projectionMatrix),Fe.setValue(I,"viewMatrix",R.matrixWorldInverse);let ni=Fe.map.cameraPosition;ni!==void 0&&ni.setValue(I,fe.setFromMatrixPosition(R.matrixWorld)),xt.logarithmicDepthBuffer&&Fe.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Fe.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Yn=!0,cn=!0)}if(K.isSkinnedMesh){Fe.setOptional(I,K,"bindMatrix"),Fe.setOptional(I,K,"bindMatrixInverse");let on=K.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Fe.setValue(I,"boneTexture",on.boneTexture,y))}K.isBatchedMesh&&(Fe.setOptional(I,K,"batchingTexture"),Fe.setValue(I,"batchingTexture",K._matricesTexture,y),Fe.setOptional(I,K,"batchingIdTexture"),Fe.setValue(I,"batchingIdTexture",K._indirectTexture,y),Fe.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&Fe.setValue(I,"batchingColorTexture",K._colorsTexture,y));let Bn=J.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Wt.update(K,J,In),(Yn||xe.receiveShadow!==K.receiveShadow)&&(xe.receiveShadow=K.receiveShadow,Fe.setValue(I,"receiveShadow",K.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(di.envMap.value=re,di.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&j.environment!==null&&(di.envMapIntensity.value=j.environmentIntensity),Yn&&(Fe.setValue(I,"toneMappingExposure",_.toneMappingExposure),xe.needsLights&&Fr(di,cn),Mt&&st.fog===!0&&ut.refreshFogUniforms(di,Mt),ut.refreshMaterialUniforms(di,st,rt,pt,p.state.transmissionRenderTarget[R.id]),aa.upload(I,er(xe),di,y)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(aa.upload(I,er(xe),di,y),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Fe.setValue(I,"center",K.center),Fe.setValue(I,"modelViewMatrix",K.modelViewMatrix),Fe.setValue(I,"normalMatrix",K.normalMatrix),Fe.setValue(I,"modelMatrix",K.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let on=st.uniformsGroups;for(let ni=0,Zn=on.length;ni<Zn;ni++){let nr=on[ni];X.update(nr,In),X.bind(nr,In)}}return In}function Fr(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function ui(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,j,J){T.get(R.texture).__webglTexture=j,T.get(R.depthTexture).__webglTexture=J;let st=T.get(R);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=J===void 0,st.__autoAllocateDepthBuffer||Pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,j){let J=T.get(R);J.__webglFramebuffer=j,J.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(R,j=0,J=0){G=R,D=j,N=J;let st=!0,K=null,Mt=!1,Xt=!1;if(R){let re=T.get(R);if(re.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(I.FRAMEBUFFER,null),st=!1;else if(re.__webglFramebuffer===void 0)y.setupRenderTarget(R);else if(re.__hasExternalTextures)y.rebindTextures(R,T.get(R.texture).__webglTexture,T.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let me=R.depthTexture;if(re.__boundDepthTexture!==me){if(me!==null&&T.has(me)&&(R.width!==me.image.width||R.height!==me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(R)}}let _e=R.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(Xt=!0);let Ie=T.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ie[j])?K=Ie[j][J]:K=Ie[j],Mt=!0):R.samples>0&&y.useMultisampledRTT(R)===!1?K=T.get(R).__webglMultisampledFramebuffer:Array.isArray(Ie)?K=Ie[J]:K=Ie,F.copy(R.viewport),Y.copy(R.scissor),z=R.scissorTest}else F.copy(Lt).multiplyScalar(rt).floor(),Y.copy(ve).multiplyScalar(rt).floor(),z=Ce;if(V.bindFramebuffer(I.FRAMEBUFFER,K)&&st&&V.drawBuffers(R,K),V.viewport(F),V.scissor(Y),V.setScissorTest(z),Mt){let re=T.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+j,re.__webglTexture,J)}else if(Xt){let re=T.get(R.texture),_e=j||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,re.__webglTexture,J||0,_e)}S=-1},this.readRenderTargetPixels=function(R,j,J,st,K,Mt,Xt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=T.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Nt=Nt[Xt]),Nt){V.bindFramebuffer(I.FRAMEBUFFER,Nt);try{let re=R.texture,_e=re.format,Ie=re.type;if(!xt.textureFormatReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-st&&J>=0&&J<=R.height-K&&I.readPixels(j,J,st,K,Dt.convert(_e),Dt.convert(Ie),Mt)}finally{let re=G!==null?T.get(G).__webglFramebuffer:null;V.bindFramebuffer(I.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(R,j,J,st,K,Mt,Xt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=T.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xt!==void 0&&(Nt=Nt[Xt]),Nt){let re=R.texture,_e=re.format,Ie=re.type;if(!xt.textureFormatReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=R.width-st&&J>=0&&J<=R.height-K){V.bindFramebuffer(I.FRAMEBUFFER,Nt);let me=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,me),I.bufferData(I.PIXEL_PACK_BUFFER,Mt.byteLength,I.STREAM_READ),I.readPixels(j,J,st,K,Dt.convert(_e),Dt.convert(Ie),0);let $e=G!==null?T.get(G).__webglFramebuffer:null;V.bindFramebuffer(I.FRAMEBUFFER,$e);let rn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Cm(I,rn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,me),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Mt),I.deleteBuffer(me),I.deleteSync(rn),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,j=null,J=0){R.isTexture!==!0&&(Wa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,R=arguments[1]);let st=Math.pow(2,-J),K=Math.floor(R.image.width*st),Mt=Math.floor(R.image.height*st),Xt=j!==null?j.x:0,Nt=j!==null?j.y:0;y.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,Xt,Nt,K,Mt),V.unbindTexture()},this.copyTextureToTexture=function(R,j,J=null,st=null,K=0){R.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,R=arguments[1],j=arguments[2],K=arguments[3]||0,J=null);let Mt,Xt,Nt,re,_e,Ie,me,$e,rn,an=R.isCompressedTexture?R.mipmaps[K]:R.image;J!==null?(Mt=J.max.x-J.min.x,Xt=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,re=J.min.x,_e=J.min.y,Ie=J.isBox3?J.min.z:0):(Mt=an.width,Xt=an.height,Nt=an.depth||1,re=0,_e=0,Ie=0),st!==null?(me=st.x,$e=st.y,rn=st.z):(me=0,$e=0,rn=0);let qn=Dt.convert(j.format),Xe=Dt.convert(j.type),xe;j.isData3DTexture?(y.setTexture3D(j,0),xe=I.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(y.setTexture2DArray(j,0),xe=I.TEXTURE_2D_ARRAY):(y.setTexture2D(j,0),xe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,j.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,j.unpackAlignment);let Cn=I.getParameter(I.UNPACK_ROW_LENGTH),Je=I.getParameter(I.UNPACK_IMAGE_HEIGHT),In=I.getParameter(I.UNPACK_SKIP_PIXELS),zn=I.getParameter(I.UNPACK_SKIP_ROWS),Yn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,an.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,an.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,re),I.pixelStorei(I.UNPACK_SKIP_ROWS,_e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ie);let cn=R.isDataArrayTexture||R.isData3DTexture,Fe=j.isDataArrayTexture||j.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let di=T.get(R),Bn=T.get(j),on=T.get(di.__renderTarget),ni=T.get(Bn.__renderTarget);V.bindFramebuffer(I.READ_FRAMEBUFFER,on.__webglFramebuffer),V.bindFramebuffer(I.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let Zn=0;Zn<Nt;Zn++)cn&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,T.get(R).__webglTexture,K,Ie+Zn),R.isDepthTexture?(Fe&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,T.get(j).__webglTexture,K,rn+Zn),I.blitFramebuffer(re,_e,Mt,Xt,me,$e,Mt,Xt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Fe?I.copyTexSubImage3D(xe,K,me,$e,rn+Zn,re,_e,Mt,Xt):I.copyTexSubImage2D(xe,K,me,$e,rn+Zn,re,_e,Mt,Xt);V.bindFramebuffer(I.READ_FRAMEBUFFER,null),V.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Fe?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(xe,K,me,$e,rn,Mt,Xt,Nt,qn,Xe,an.data):j.isCompressedArrayTexture?I.compressedTexSubImage3D(xe,K,me,$e,rn,Mt,Xt,Nt,qn,an.data):I.texSubImage3D(xe,K,me,$e,rn,Mt,Xt,Nt,qn,Xe,an):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,K,me,$e,Mt,Xt,qn,Xe,an.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,K,me,$e,an.width,an.height,qn,an.data):I.texSubImage2D(I.TEXTURE_2D,K,me,$e,Mt,Xt,qn,Xe,an);I.pixelStorei(I.UNPACK_ROW_LENGTH,Cn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Je),I.pixelStorei(I.UNPACK_SKIP_PIXELS,In),I.pixelStorei(I.UNPACK_SKIP_ROWS,zn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Yn),K===0&&j.generateMipmaps&&I.generateMipmap(xe),V.unbindTexture()},this.copyTextureToTexture3D=function(R,j,J=null,st=null,K=0){return R.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,st=arguments[1]||null,R=arguments[2],j=arguments[3],K=arguments[4]||0),Wa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,j,J,st,K)},this.initRenderTarget=function(R){T.get(R).__webglFramebuffer===void 0&&y.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?y.setTextureCube(R,0):R.isData3DTexture?y.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?y.setTexture2DArray(R,0):y.setTexture2D(R,0),V.unbindTexture()},this.resetState=function(){D=0,N=0,G=null,V.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ke._getUnpackColorSpace()}};var Vs=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},yl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vh,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_s()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_s()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fi=new k,Qa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix4(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fi.fromBufferAttribute(this,e),fi.applyNormalMatrix(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fi.fromBufferAttribute(this,e),fi.transformDirection(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=es(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=es(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=es(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=es(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=es(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},as=class extends rs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jr,Na=new k,jr=new k,Kr=new k,Qr=new At,za=new At,lp=new De,$o=new k,Ba=new k,Xo=new k,Ef=new At,Zc=new At,Sf=new At,Es=class extends Gn{constructor(t=new as){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new mn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yl(e,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new Qa(n,3,0,!1)),Jr.setAttribute("uv",new Qa(n,2,3,!1))}this.geometry=Jr,this.material=t,this.center=new At(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),lp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-Kr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;qo($o.set(-.5,-.5,0),Kr,a,jr,s,r),qo(Ba.set(.5,-.5,0),Kr,a,jr,s,r),qo(Xo.set(.5,.5,0),Kr,a,jr,s,r),Ef.set(0,0),Zc.set(1,0),Sf.set(1,1);let o=t.ray.intersectTriangle($o,Ba,Xo,!1,Na);if(o===null&&(qo(Ba.set(-.5,.5,0),Kr,a,jr,s,r),Zc.set(0,1),o=t.ray.intersectTriangle($o,Xo,Ba,!1,Na),o===null))return;let l=t.ray.origin.distanceTo(Na);l<t.near||l>t.far||e.push({distance:l,point:Na.clone(),uv:xs.getInterpolation(Na,$o,Ba,Xo,Ef,Zc,Sf,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function qo(i,t,e,n,s,r){Qr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(za.x=r*Qr.x-s*Qr.y,za.y=s*Qr.x+r*Qr.y):za.copy(Qr),i.copy(t),i.x+=za.x,i.y+=za.y,i.applyMatrix4(lp)}var gr=class extends _i{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ai,h=ai,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=class extends Ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ta=new De,wf=new De,Yo=[],Tf=new bs,Sy=new De,Oa=new Vt,Ha=new Os,Yi=class extends Vt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ta),Tf.copy(t.boundingBox).applyMatrix4(ta),this.boundingBox.union(Tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ta),Ha.copy(t.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(Ha)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(n),t.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),wf.multiplyMatrices(n,ta),Oa.matrixWorld=wf,Oa.raycast(t,Yo);for(let a=0,o=Yo.length;a<o;a++){let l=Yo[a];l.instanceId=r,l.object=this,e.push(l)}Yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gr(new Float32Array(s*this.count),s,this.count,zu,is));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var vr=class extends rs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_l=new k,Ml=new k,Af=new De,Va=new Ja,Zo=new Os,Jc=new k,Rf=new k,au=class extends Gn{constructor(t=new mn,e=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)_l.fromBufferAttribute(e,s-1),Ml.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=_l.distanceTo(Ml);t.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,t.ray.intersectsSphere(Zo)===!1)return;Af.copy(s).invert(),Va.copy(t.ray).applyMatrix4(Af);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),A=h.getX(x+1),w=Jo(this,t,Va,l,p,A);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Jo(this,t,Va,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=Jo(this,t,Va,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Jo(this,t,Va,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jo(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(_l.fromBufferAttribute(a,s),Ml.fromBufferAttribute(a,r),e.distanceSqToSegment(_l,Ml,Jc,Rf)>n)return;Jc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jc);if(!(l<t.near||l>t.far))return{distance:l,point:Rf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Cf=new k,Pf=new k,pa=class extends au{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Cf.fromBufferAttribute(e,s),Pf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cf.distanceTo(Pf);t.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xn=class extends _i{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new At:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],a=[],o=new k,l=new De;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Kn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Kn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},to=class extends Ni{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ou=class extends to{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var jo=new k,jc=new Wu,Kc=new Wu,Qc=new Wu,xr=class extends Ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),c=jo);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),jc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,m),Kc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,m),Qc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Kc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Qc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(jc.calc(l),Kc.calc(l),Qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function If(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function wy(i,t){let e=1-i;return e*e*t}function Ty(i,t){return 2*(1-i)*i*t}function Ay(i,t){return i*i*t}function qa(i,t,e,n){return wy(i,t)+Ty(i,e)+Ay(i,n)}function Ry(i,t){let e=1-i;return e*e*e*t}function Cy(i,t){let e=1-i;return 3*e*e*i*t}function Py(i,t){return 3*(1-i)*i*i*t}function Iy(i,t){return i*i*i*t}function Ya(i,t,e,n,s){return Ry(i,t)+Cy(i,e)+Py(i,n)+Iy(i,s)}var bl=class extends Ni{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ya(t,s.x,r.x,a.x,o.x),Ya(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lu=class extends Ni{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ya(t,s.x,r.x,a.x,o.x),Ya(t,s.y,r.y,a.y,o.y),Ya(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},El=class extends Ni{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cu=class extends Ni{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends Ni{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(t,s.x,r.x,a.x),qa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hu=class extends Ni{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(t,s.x,r.x,a.x),qa(t,s.y,r.y,a.y),qa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(If(o,l.x,c.x,h.x,d.x),If(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:ou,CatmullRomCurve3:xr,CubicBezierCurve:bl,CubicBezierCurve3:lu,EllipseCurve:to,LineCurve:El,LineCurve3:cu,QuadraticBezierCurve:Sl,QuadraticBezierCurve3:hu,SplineCurve:wl}),du=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new uu[s.type]().fromJSON(s))}return this}},Tl=class extends du{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new El(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Sl(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new bl(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new to(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Al=class i extends mn{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new k,u=new At,f=new k,g=new k,x=new k,m=0,p=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let A=0;A<=e;A++){let w=n+A*h*s,_=Math.sin(w),W=Math.cos(w);for(let D=0;D<=t.length-1;D++){d.x=t[D].x*_,d.y=t[D].y,d.z=t[D].x*W,a.push(d.x,d.y,d.z),u.x=A/e,u.y=D/(t.length-1),o.push(u.x,u.y);let N=l[3*D+0]*_,G=l[3*D+1],S=l[3*D+0]*W;c.push(N,G,S)}}for(let A=0;A<e;A++)for(let w=0;w<t.length-1;w++){let _=w+A*t.length,W=_,D=_+t.length,N=_+t.length+1,G=_+1;r.push(W,D,G),r.push(N,G,D)}this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("uv",new ke(o,2)),this.setAttribute("normal",new ke(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var os=class i extends mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new At;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fn=class i extends mn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=n/2,p=0;A(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(f,2));function A(){let _=new k,W=new k,D=0,N=(e-t)/n;for(let G=0;G<=r;G++){let S=[],b=G/r,F=b*(e-t)+t;for(let Y=0;Y<=s;Y++){let z=Y/s,it=z*l+o,at=Math.sin(it),tt=Math.cos(it);W.x=F*at,W.y=-b*n+m,W.z=F*tt,d.push(W.x,W.y,W.z),_.set(at,N,tt).normalize(),u.push(_.x,_.y,_.z),f.push(z,1-b),S.push(g++)}x.push(S)}for(let G=0;G<s;G++)for(let S=0;S<r;S++){let b=x[S][G],F=x[S+1][G],Y=x[S+1][G+1],z=x[S][G+1];(t>0||S!==0)&&(h.push(b,F,z),D+=3),(e>0||S!==r-1)&&(h.push(F,Y,z),D+=3)}c.addGroup(p,D,0),p+=D}function w(_){let W=g,D=new At,N=new k,G=0,S=_===!0?t:e,b=_===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,m*b,0),u.push(0,b,0),f.push(.5,.5),g++;let F=g;for(let Y=0;Y<=s;Y++){let it=Y/s*l+o,at=Math.cos(it),tt=Math.sin(it);N.x=S*tt,N.y=m*b,N.z=S*at,d.push(N.x,N.y,N.z),u.push(0,b,0),D.x=at*.5+.5,D.y=tt*.5*b+.5,f.push(D.x,D.y),g++}for(let Y=0;Y<s;Y++){let z=W+Y,it=F+Y;_===!0?h.push(it,it+1,z):h.push(it+1,it,z),G+=3}c.addGroup(p,G,_===!0?1:2),p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ws=class i extends Fn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ko=new k,Qo=new k,th=new k,tl=new xs,ma=class extends mn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(cl*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=tl;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),tl.getNormal(th),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let A=0;A<3;A++){let w=(A+1)%3,_=d[A],W=d[w],D=tl[h[A]],N=tl[h[w]],G=`${_}_${W}`,S=`${W}_${_}`;S in u&&u[S]?(th.dot(u[S].normal)<=r&&(f.push(D.x,D.y,D.z),f.push(N.x,N.y,N.z)),u[S]=null):G in u||(u[G]={index0:c[A],index1:c[w],normal:th.clone()})}}for(let g in u)if(u[g]){let{index0:x,index1:m}=u[g];Ko.fromBufferAttribute(o,x),Qo.fromBufferAttribute(o,m),f.push(Ko.x,Ko.y,Ko.z),f.push(Qo.x,Qo.y,Qo.z)}this.setAttribute("position",new ke(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},oi=class extends Tl{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Tl().fromJSON(s))}return this}},Dy={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(n&&(r=Ny(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)d=i[g],u=i[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return eo(r,a,e,o,l,f,0),a}};function cp(i,t,e,n,s){let r,a;if(s===Yy(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Df(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Df(r,i[r],i[r+1],a);return a&&Ol(a,a.next)&&(io(a),a=a.next),a}function yr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ol(e,e.next)||An(e.prev,e,e.next)===0)){if(io(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function eo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Vy(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Fy(i,n,s,r):Ly(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),io(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ky(yr(i),t,e),eo(i,t,e,n,s,r,2)):a===2&&Uy(i,t,e,n,s,r):eo(yr(i),t,e,n,s,r,1);break}}}function Ly(i){let t=i.prev,e=i,n=i.next;if(An(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&na(s,o,r,l,a,c,g.x,g.y)&&An(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fy(i,t,e,n){let s=i.prev,r=i,a=i.next;if(An(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=fu(f,g,t,e,n),A=fu(x,m,t,e,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=p&&_&&_.z<=A;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&na(o,h,l,d,c,u,w.x,w.y)&&An(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&na(o,h,l,d,c,u,_.x,_.y)&&An(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&na(o,h,l,d,c,u,w.x,w.y)&&An(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=A;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&na(o,h,l,d,c,u,_.x,_.y)&&An(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ky(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ol(s,r)&&hp(s,n,n.next,r)&&no(s,r)&&no(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),io(n),io(n.next),n=i=r),n=n.next}while(n!==i);return yr(n)}function Uy(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$y(a,o)){let l=up(a,o);a=yr(a,a.next),l=yr(l,l.next),eo(a,t,e,n,s,r,0),eo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ny(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=cp(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Wy(c));for(s.sort(zy),r=0;r<s.length;r++)e=By(s[r],e);return e}function zy(i,t){return i.x-t.x}function By(i,t){let e=Oy(i,t);if(!e)return t;let n=up(e,i);return yr(n,n.next),yr(e,e.next)}function Oy(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&na(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),no(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Hy(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function Hy(i,t){return An(i.prev,i,t.prev)<0&&An(t.next,i,i.next)<0}function Vy(i,t,e,n){let s=i;do s.z===0&&(s.z=fu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gy(s)}function Gy(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function fu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function na(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function $y(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xy(i,t)&&(no(i,t)&&no(t,i)&&qy(i,t)&&(An(i.prev,i,t.prev)||An(i,t.prev,t))||Ol(i,t)&&An(i.prev,i,i.next)>0&&An(t.prev,t,t.next)>0)}function An(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ol(i,t){return i.x===t.x&&i.y===t.y}function hp(i,t,e,n){let s=nl(An(i,t,e)),r=nl(An(i,t,n)),a=nl(An(e,n,i)),o=nl(An(e,n,t));return!!(s!==r&&a!==o||s===0&&el(i,e,t)||r===0&&el(i,n,t)||a===0&&el(e,i,n)||o===0&&el(e,t,n))}function el(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function nl(i){return i>0?1:i<0?-1:0}function Xy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function no(i,t){return An(i.prev,i,i.next)<0?An(i,t,i.next)>=0&&An(i,i.prev,t)>=0:An(i,t,i.prev)<0||An(i,i.next,t)<0}function qy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function up(i,t){let e=new pu(i.i,i.x,i.y),n=new pu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Df(i,t,e,n){let s=new pu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yy(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Lf(t),Ff(n,t);let a=t.length;e.forEach(Lf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ff(n,e[l]);let o=Dy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ff(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ss=class i extends mn{constructor(t=new oi([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Zy,w,_=!1,W,D,N,G;p&&(w=p.getSpacedPoints(h),_=!0,u=!1,W=p.computeFrenetFrames(h,!1),D=new k,N=new k,G=new k),u||(m=0,f=0,g=0,x=0);let S=o.extractPoints(c),b=S.shape,F=S.holes;if(!Us.isClockWise(b)){b=b.reverse();for(let ft=0,Ct=F.length;ft<Ct;ft++){let I=F[ft];Us.isClockWise(I)&&(F[ft]=I.reverse())}}let z=Us.triangulateShape(b,F),it=b;for(let ft=0,Ct=F.length;ft<Ct;ft++){let I=F[ft];b=b.concat(I)}function at(ft,Ct,I){return Ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Ct,I)}let tt=b.length,pt=z.length;function rt(ft,Ct,I){let ie,Pt,xt,V=ft.x-Ct.x,lt=ft.y-Ct.y,T=I.x-ft.x,y=I.y-ft.y,v=V*V+lt*lt,P=V*y-lt*T;if(Math.abs(P)>Number.EPSILON){let L=Math.sqrt(v),$=Math.sqrt(T*T+y*y),B=Ct.x-lt/L,et=Ct.y+V/L,ut=I.x-y/$,Z=I.y+T/$,Kt=((ut-B)*y-(Z-et)*T)/(V*y-lt*T);ie=B+V*Kt-ft.x,Pt=et+lt*Kt-ft.y;let nt=ie*ie+Pt*Pt;if(nt<=2)return new At(ie,Pt);xt=Math.sqrt(nt/2)}else{let L=!1;V>Number.EPSILON?T>Number.EPSILON&&(L=!0):V<-Number.EPSILON?T<-Number.EPSILON&&(L=!0):Math.sign(lt)===Math.sign(y)&&(L=!0),L?(ie=-lt,Pt=V,xt=Math.sqrt(v)):(ie=V,Pt=lt,xt=Math.sqrt(v/2))}return new At(ie/xt,Pt/xt)}let yt=[];for(let ft=0,Ct=it.length,I=Ct-1,ie=ft+1;ft<Ct;ft++,I++,ie++)I===Ct&&(I=0),ie===Ct&&(ie=0),yt[ft]=rt(it[ft],it[I],it[ie]);let Gt=[],Lt,ve=yt.concat();for(let ft=0,Ct=F.length;ft<Ct;ft++){let I=F[ft];Lt=[];for(let ie=0,Pt=I.length,xt=Pt-1,V=ie+1;ie<Pt;ie++,xt++,V++)xt===Pt&&(xt=0),V===Pt&&(V=0),Lt[ie]=rt(I[ie],I[xt],I[V]);Gt.push(Lt),ve=ve.concat(Lt)}for(let ft=0;ft<m;ft++){let Ct=ft/m,I=f*Math.cos(Ct*Math.PI/2),ie=g*Math.sin(Ct*Math.PI/2)+x;for(let Pt=0,xt=it.length;Pt<xt;Pt++){let V=at(it[Pt],yt[Pt],ie);Et(V.x,V.y,-I)}for(let Pt=0,xt=F.length;Pt<xt;Pt++){let V=F[Pt];Lt=Gt[Pt];for(let lt=0,T=V.length;lt<T;lt++){let y=at(V[lt],Lt[lt],ie);Et(y.x,y.y,-I)}}}let Ce=g+x;for(let ft=0;ft<tt;ft++){let Ct=u?at(b[ft],ve[ft],Ce):b[ft];_?(N.copy(W.normals[0]).multiplyScalar(Ct.x),D.copy(W.binormals[0]).multiplyScalar(Ct.y),G.copy(w[0]).add(N).add(D),Et(G.x,G.y,G.z)):Et(Ct.x,Ct.y,0)}for(let ft=1;ft<=h;ft++)for(let Ct=0;Ct<tt;Ct++){let I=u?at(b[Ct],ve[Ct],Ce):b[Ct];_?(N.copy(W.normals[ft]).multiplyScalar(I.x),D.copy(W.binormals[ft]).multiplyScalar(I.y),G.copy(w[ft]).add(N).add(D),Et(G.x,G.y,G.z)):Et(I.x,I.y,d/h*ft)}for(let ft=m-1;ft>=0;ft--){let Ct=ft/m,I=f*Math.cos(Ct*Math.PI/2),ie=g*Math.sin(Ct*Math.PI/2)+x;for(let Pt=0,xt=it.length;Pt<xt;Pt++){let V=at(it[Pt],yt[Pt],ie);Et(V.x,V.y,d+I)}for(let Pt=0,xt=F.length;Pt<xt;Pt++){let V=F[Pt];Lt=Gt[Pt];for(let lt=0,T=V.length;lt<T;lt++){let y=at(V[lt],Lt[lt],ie);_?Et(y.x,y.y+w[h-1].y,w[h-1].x+I):Et(y.x,y.y,d+I)}}}ht(),Ut();function ht(){let ft=s.length/3;if(u){let Ct=0,I=tt*Ct;for(let ie=0;ie<pt;ie++){let Pt=z[ie];Qt(Pt[2]+I,Pt[1]+I,Pt[0]+I)}Ct=h+m*2,I=tt*Ct;for(let ie=0;ie<pt;ie++){let Pt=z[ie];Qt(Pt[0]+I,Pt[1]+I,Pt[2]+I)}}else{for(let Ct=0;Ct<pt;Ct++){let I=z[Ct];Qt(I[2],I[1],I[0])}for(let Ct=0;Ct<pt;Ct++){let I=z[Ct];Qt(I[0]+tt*h,I[1]+tt*h,I[2]+tt*h)}}n.addGroup(ft,s.length/3-ft,0)}function Ut(){let ft=s.length/3,Ct=0;ne(it,Ct),Ct+=it.length;for(let I=0,ie=F.length;I<ie;I++){let Pt=F[I];ne(Pt,Ct),Ct+=Pt.length}n.addGroup(ft,s.length/3-ft,1)}function ne(ft,Ct){let I=ft.length;for(;--I>=0;){let ie=I,Pt=I-1;Pt<0&&(Pt=ft.length-1);for(let xt=0,V=h+m*2;xt<V;xt++){let lt=tt*xt,T=tt*(xt+1),y=Ct+ie+lt,v=Ct+Pt+lt,P=Ct+Pt+T,L=Ct+ie+T;fe(y,v,P,L)}}}function Et(ft,Ct,I){l.push(ft),l.push(Ct),l.push(I)}function Qt(ft,Ct,I){ce(ft),ce(Ct),ce(I);let ie=s.length/3,Pt=A.generateTopUV(n,s,ie-3,ie-2,ie-1);be(Pt[0]),be(Pt[1]),be(Pt[2])}function fe(ft,Ct,I,ie){ce(ft),ce(Ct),ce(ie),ce(Ct),ce(I),ce(ie);let Pt=s.length/3,xt=A.generateSideWallUV(n,s,Pt-6,Pt-3,Pt-2,Pt-1);be(xt[0]),be(xt[1]),be(xt[3]),be(xt[1]),be(xt[2]),be(xt[3])}function ce(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function be(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new uu[s.type]().fromJSON(s)),new i(n,t.options)}},Zy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new At(r,a),new At(o,l),new At(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new At(a,1-l),new At(c,1-d),new At(u,1-g),new At(x,1-p)]:[new At(o,1-l),new At(h,1-d),new At(f,1-g),new At(m,1-p)]}};function Jy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zi=class i extends mn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new k,g=new At;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let A=p+m,w=A,_=A+n+1,W=A+n+2,D=A+1;o.push(w,_,D),o.push(_,W,D)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gi=class i extends mn{constructor(t=new oi([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(r,3)),this.setAttribute("uv",new ke(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,g=u.holes;Us.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let A=g[m];Us.isClockWise(A)===!0&&(g[m]=A.reverse())}let x=Us.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let A=g[m];f=f.concat(A)}for(let m=0,p=f.length;m<p;m++){let A=f[m];s.push(A.x,A.y,0),r.push(0,0,1),a.push(A.x,A.y)}for(let m=0,p=x.length;m<p;m++){let A=x[m],w=A[0]+d,_=A[1]+d,W=A[2]+d;n.push(w,_,W),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return jy(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function jy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Bi=class i extends mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new k,u=new k,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let A=[],w=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let W=0;W<=e;W++){let D=W/e;d.x=-t*Math.cos(s+D*r)*Math.sin(a+w*o),d.y=t*Math.cos(a+w*o),d.z=t*Math.sin(s+D*r)*Math.sin(a+w*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(D+_,1-w),A.push(c++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){let w=h[p][A+1],_=h[p][A],W=h[p+1][A],D=h[p+1][A+1];(p!==0||a>0)&&f.push(w,_,D),(p!==n-1||l<Math.PI)&&f.push(_,W,D)}this.setIndex(f),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rl=class extends bn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},le=class extends rs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cl=class extends le{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Pl=class extends rs{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};function il(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ky(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ga=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mu=class extends ga{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rd:r=t,o=2*e-n;break;case Cd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rd:a=t,l=2*n-e;break;case Cd:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,A=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,w=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let W=0;W!==o;++W)r[W]=p*a[h+W]+A*a[c+W]+w*a[l+W]+_*a[d+W];return r}},gu=class extends ga{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},vu=class extends ga{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=il(e,this.TimeBufferType),this.values=il(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:il(t.times,Array),values:il(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hl:e=this.InterpolantFactoryMethodDiscrete;break;case Hh:e=this.InterpolantFactoryMethodLinear;break;case Mc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hl;case this.InterpolantFactoryMethodLinear:return Hh;case this.InterpolantFactoryMethodSmooth:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ky(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zi.prototype.TimeBufferType=Float32Array;Zi.prototype.ValueBufferType=Float32Array;Zi.prototype.DefaultInterpolation=Hh;var _r=class extends Zi{constructor(t,e,n){super(t,e,n)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=hl;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends Zi{};xu.prototype.ValueTypeName="color";var yu=class extends Zi{};yu.prototype.ValueTypeName="number";var _u=class extends ga{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Il=class extends Zi{InterpolantFactoryMethodLinear(t){return new _u(this.times,this.values,this.getValueSize(),t)}};Il.prototype.ValueTypeName="quaternion";Il.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends Zi{constructor(t,e,n){super(t,e,n)}};Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=hl;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mu=class extends Zi{};Mu.prototype.ValueTypeName="vector";var bu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Qy=new bu,Eu=class{constructor(t){this.manager=t!==void 0?t:Qy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Eu.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends Gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},br=class extends so{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},eh=new De,kf=new k,Uf=new k,Dl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(kf),Uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uf),e.updateMatrixWorld(),eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Nf=new De,Ga=new k,nh=new k,Su=class extends Dl{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new un(2,1,1,1),new un(0,1,1,1),new un(3,1,1,1),new un(1,1,1,1),new un(3,0,1,1),new un(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ga.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ga),nh.copy(n.position),nh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(nh),n.updateMatrixWorld(),s.makeTranslation(-Ga.x,-Ga.y,-Ga.z),Nf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nf)}},Ll=class extends so{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},wu=class extends Dl{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new wu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=zf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function zf(){return performance.now()}var $u="\\[\\]\\.:\\/",t1=new RegExp("["+$u+"]","g"),Xu="[^"+$u+"]",e1="[^"+$u.replace("\\.","")+"]",n1=/((?:WC+[\/:])*)/.source.replace("WC",Xu),i1=/(WCOD+)?/.source.replace("WCOD",e1),s1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),r1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),a1=new RegExp("^"+n1+i1+s1+r1+"$"),o1=["material","materials","bones","map"],Tu=class{constructor(t,e,n){let s=n||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_n=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t1,"")}static parseTrackName(t){let e=a1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);o1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=Tu;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var Bf=new De,va=class{constructor(t,e,n=0,s=1/0){this.ray=new Ja(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(t,e=!0,n=[]){return Au(t,this,n,e),n.sort(Of),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Au(t[s],this,n,e);return n.sort(Of),n}};function Of(i,t){return i.distance-t.distance}function Au(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Au(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ru}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ru);var ba=class extends Vs{constructor(){super();let t=new Be;t.deleteAttribute("uv");let e=new le({side:ti}),n=new le,s=new Ll(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Vt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Vt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Vt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Vt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Vt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new Vt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new Vt(t,Ma(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let f=new Vt(t,Ma(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Vt(t,Ma(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Vt(t,Ma(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Vt(t,Ma(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Vt(t,Ma(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ma(i){let t=new Ge;return t.color.setScalar(i),t}var Ea={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},l1=new ua(-1,1,1,-1,0,1),qu=class extends mn{constructor(){super(),this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}},c1=new qu,$s=class{constructor(t){this._mesh=new Vt(c1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,l1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Vl=class extends Ii{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof bn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ji.clone(t.uniforms),this.material=new bn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new $s(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ao=class extends Ii{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Gl=class extends Ii{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Sa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new At);this._width=n.width,this._height=n.height,e=new Mi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ls}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vl(Ea),this.copyPass.material.blending=Vn,this.clock=new Fl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ao!==void 0&&(a instanceof ao?n=!0:a instanceof Gl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wa=class extends Ii{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new de}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var oo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new At},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new De},cameraProjectionMatrixInverse:{value:new De},cameraWorldMatrix:{value:new De},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new k(-1,-1,-1)},sceneBoxMax:{value:new k(1,1,1)}},vertexShader:`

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
		}`},lo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Wl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function dp(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=h1(t),n=e.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=e[a],l=2*Math.PI*o/n,c=new k(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new gr(s,t,t);return r.wrapS=Ci,r.wrapT=Ci,r.needsUpdate=!0,r}function h1(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=a++;r++,s--}return n}var co={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Yu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new At},cameraProjectionMatrixInverse:{value:new De},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Yu(i,t,e){let n=u1(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function u1(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,a=Math.pow(s/(i-1),e);n.push(new k(Math.cos(r),Math.sin(r),a))}return n}var $l=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}noise(t,e){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,g=t-u,x=e-f,m,p;g>x?(m=1,p=0):(m=0,p=1);let A=g-m+h,w=x-p+h,_=g-1+2*h,W=x-1+2*h,D=l&255,N=c&255,G=this.perm[D+this.perm[N]]%12,S=this.perm[D+m+this.perm[N+p]]%12,b=this.perm[D+1+this.perm[N+1]]%12,F=.5-g*g-x*x;F<0?n=0:(F*=F,n=F*F*this.dot(this.grad3[G],g,x));let Y=.5-A*A-w*w;Y<0?s=0:(Y*=Y,s=Y*Y*this.dot(this.grad3[S],A,w));let z=.5-_*_-W*W;return z<0?r=0:(z*=z,r=z*z*this.dot(this.grad3[b],_,W)),70*(n+s+r)}noise3d(t,e,n){let s,r,a,o,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),u=Math.floor(n+c),f=1/6,g=(h+d+u)*f,x=h-g,m=d-g,p=u-g,A=t-x,w=e-m,_=n-p,W,D,N,G,S,b;A>=w?w>=_?(W=1,D=0,N=0,G=1,S=1,b=0):A>=_?(W=1,D=0,N=0,G=1,S=0,b=1):(W=0,D=0,N=1,G=1,S=0,b=1):w<_?(W=0,D=0,N=1,G=0,S=1,b=1):A<_?(W=0,D=1,N=0,G=0,S=1,b=1):(W=0,D=1,N=0,G=1,S=1,b=0);let F=A-W+f,Y=w-D+f,z=_-N+f,it=A-G+2*f,at=w-S+2*f,tt=_-b+2*f,pt=A-1+3*f,rt=w-1+3*f,yt=_-1+3*f,Gt=h&255,Lt=d&255,ve=u&255,Ce=this.perm[Gt+this.perm[Lt+this.perm[ve]]]%12,ht=this.perm[Gt+W+this.perm[Lt+D+this.perm[ve+N]]]%12,Ut=this.perm[Gt+G+this.perm[Lt+S+this.perm[ve+b]]]%12,ne=this.perm[Gt+1+this.perm[Lt+1+this.perm[ve+1]]]%12,Et=.6-A*A-w*w-_*_;Et<0?s=0:(Et*=Et,s=Et*Et*this.dot3(this.grad3[Ce],A,w,_));let Qt=.6-F*F-Y*Y-z*z;Qt<0?r=0:(Qt*=Qt,r=Qt*Qt*this.dot3(this.grad3[ht],F,Y,z));let fe=.6-it*it-at*at-tt*tt;fe<0?a=0:(fe*=fe,a=fe*fe*this.dot3(this.grad3[Ut],it,at,tt));let ce=.6-pt*pt-rt*rt-yt*yt;return ce<0?o=0:(ce*=ce,o=ce*ce*this.dot3(this.grad3[ne],pt,rt,yt)),32*(s+r+a+o)}noise4d(t,e,n,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,d,u,f,g,x=(t+e+n+s)*l,m=Math.floor(t+x),p=Math.floor(e+x),A=Math.floor(n+x),w=Math.floor(s+x),_=(m+p+A+w)*c,W=m-_,D=p-_,N=A-_,G=w-_,S=t-W,b=e-D,F=n-N,Y=s-G,z=S>b?32:0,it=S>F?16:0,at=b>F?8:0,tt=S>Y?4:0,pt=b>Y?2:0,rt=F>Y?1:0,yt=z+it+at+tt+pt+rt,Gt=a[yt][0]>=3?1:0,Lt=a[yt][1]>=3?1:0,ve=a[yt][2]>=3?1:0,Ce=a[yt][3]>=3?1:0,ht=a[yt][0]>=2?1:0,Ut=a[yt][1]>=2?1:0,ne=a[yt][2]>=2?1:0,Et=a[yt][3]>=2?1:0,Qt=a[yt][0]>=1?1:0,fe=a[yt][1]>=1?1:0,ce=a[yt][2]>=1?1:0,be=a[yt][3]>=1?1:0,ft=S-Gt+c,Ct=b-Lt+c,I=F-ve+c,ie=Y-Ce+c,Pt=S-ht+2*c,xt=b-Ut+2*c,V=F-ne+2*c,lt=Y-Et+2*c,T=S-Qt+3*c,y=b-fe+3*c,v=F-ce+3*c,P=Y-be+3*c,L=S-1+4*c,$=b-1+4*c,B=F-1+4*c,et=Y-1+4*c,ut=m&255,Z=p&255,Kt=A&255,nt=w&255,St=o[ut+o[Z+o[Kt+o[nt]]]]%32,Zt=o[ut+Gt+o[Z+Lt+o[Kt+ve+o[nt+Ce]]]]%32,Wt=o[ut+ht+o[Z+Ut+o[Kt+ne+o[nt+Et]]]]%32,Jt=o[ut+Qt+o[Z+fe+o[Kt+ce+o[nt+be]]]]%32,pe=o[ut+1+o[Z+1+o[Kt+1+o[nt+1]]]]%32,Dt=.6-S*S-b*b-F*F-Y*Y;Dt<0?h=0:(Dt*=Dt,h=Dt*Dt*this.dot4(r[St],S,b,F,Y));let oe=.6-ft*ft-Ct*Ct-I*I-ie*ie;oe<0?d=0:(oe*=oe,d=oe*oe*this.dot4(r[Zt],ft,Ct,I,ie));let X=.6-Pt*Pt-xt*xt-V*V-lt*lt;X<0?u=0:(X*=X,u=X*X*this.dot4(r[Wt],Pt,xt,V,lt));let zt=.6-T*T-y*y-v*v-P*P;zt<0?f=0:(zt*=zt,f=zt*zt*this.dot4(r[Jt],T,y,v,P));let ot=.6-L*L-$*$-B*B-et*et;return ot<0?g=0:(ot*=ot,g=ot*ot*this.dot4(r[pe],L,$,B,et)),27*(h+d+u+f+g)}};var wr=class i extends Ii{constructor(t,e,n,s,r,a,o){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=dp(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Mi(this.width,this.height,{type:ls}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new bn({defines:Object.assign({},oo.defines),uniforms:Ji.clone(oo.uniforms),vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader,blending:Vn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Pl,this.normalMaterial.blending=Vn,this.pdMaterial=new bn({defines:Object.assign({},co.defines),uniforms:Ji.clone(co.uniforms),vertexShader:co.vertexShader,fragmentShader:co.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new bn({defines:Object.assign({},lo.defines),uniforms:Ji.clone(lo.uniforms),vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader,blending:Vn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new bn({uniforms:Ji.clone(Ea.uniforms),vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ul,blendDst:xa,blendEquation:Ui,blendSrcAlpha:kl,blendDstAlpha:xa,blendEquationAlpha:Ui}),this.blendMaterial=new bn({uniforms:Ji.clone(Wl.uniforms),vertexShader:Wl.vertexShader,fragmentShader:Wl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Cu,blendSrc:Ul,blendDst:xa,blendEquation:Ui,blendSrcAlpha:kl,blendDstAlpha:xa,blendEquationAlpha:Ui}),this.fsQuad=new $s(null),this.originalClearColor=new de,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new da,this.depthTexture.format=zs,this.depthTexture.type=Ns,this.normalRenderTarget=new Mi(this.width,this.height,{minFilter:ai,magFilter:ai,type:ls,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Yu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Vn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Vn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Vn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Vn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Vn,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,r){t.getClearColor(this.originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,n,s,r){t.getClearColor(this.originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){let s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){let e=new $l,n=t*t*4,s=new Uint8Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a,c=o;s[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,s[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new gr(s,t,t,Ri,Xi);return r.wrapS=Ci,r.wrapT=Ci,r.needsUpdate=!0,r}};wr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var fp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ta=class extends Ii{constructor(){super();let t=fp;this.uniforms=Ji.clone(t.uniforms),this.material=new Rl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new $s(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===ln&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Iu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Du?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ho=new k;function Oi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ho.copy(t),ho[n]=0,ho.normalize();let c=.5*a/(a+o),h=1-ho.angleTo(i)/l;return Math.sign(ho[e])===1?h*c:o/(a+o)+c+c*(1-h)}var uo=class extends Be{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new k,l=new k,c=new k(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new k,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=Oi(g,l,"z","y",r,n),u[p+1]=1-Oi(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-Oi(g,l,"z","y",r,n),u[p+1]=1-Oi(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-Oi(g,l,"x","z",r,t),u[p+1]=Oi(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-Oi(g,l,"x","z",r,t),u[p+1]=1-Oi(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-Oi(g,l,"x","y",r,t),u[p+1]=1-Oi(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=Oi(g,l,"x","y",r,t),u[p+1]=1-Oi(g,l,"y","x",r,e);break}}};function fo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new mn,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=pp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let g=pp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function pp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ln(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){let x=h.getComponent(u,g);o.setComponent(u+d,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var d1=1189439;var f1=3528373,p1=16739146;function m1(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function po(i,t,e,{repeat:n=null,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let a=new Xn(r);return s&&(a.colorSpace=Mn),a.anisotropy=8,n&&(a.wrapS=a.wrapT=Ci,a.repeat.set(...n)),a}function Xs(i,{w:t=2,h:e=.5,bg:n="#12263F",fg:s="#FFFFFF",accent:r=null,font:a="DM Sans",px:o=512}={}){let l=Math.round(o*e/t),c=po(o,l,(h,d,u)=>{h.fillStyle=n,h.beginPath(),h.roundRect(0,0,d,u,u*.12),h.fill();let f=u*.18;r&&(h.fillStyle=r.bg,h.beginPath(),h.arc(u*.5,u*.5,u*.34,0,Math.PI*2),h.fill(),h.fillStyle=r.fg,h.font=`800 ${u*.42}px ${a}`,h.textAlign="center",h.textBaseline="middle",h.fillText(r.text,u*.5,u*.53),f=u),h.textAlign="left",h.textBaseline="middle",h.fillStyle=s,i.forEach((g,x)=>{let m=(g.size??.34)*u;for(h.font=`${g.weight??700} ${m}px ${a}`;h.measureText(g.text).width>d-f-u*.15&&m>8;)m*=.93,h.font=`${g.weight??700} ${m}px ${a}`;h.fillStyle=g.color??s,h.fillText(g.text,f,u*(i.length===1?.53:.3+x*.4))})});return new Vt(new mi(t,e),new Ge({map:c,transparent:!0,side:ss}))}var Ue=(i,t,e,n,s,r,a,o,l=0)=>{let c=new Vt(new Be(t,e,n),o);return c.position.set(s,r,a),c.rotation.y=l,i.add(c),c};function mp(i,{shadows:t=!0,quality:e="high"}={}){let n=new Re;n.name="store";let s=m1(42),r={wall:new le({color:16052972,roughness:.9}),band:new le({color:d1,roughness:.6}),mintBand:new le({color:f1,roughness:.5}),shelf:new le({color:16250869,roughness:.45,metalness:.1}),back:new le({color:16777215,roughness:.75,map:po(256,256,(T,y)=>{T.fillStyle="#D9DCE0",T.fillRect(0,0,y,y),T.fillStyle="#B9BDC3";for(let v=8;v<y;v+=16)for(let P=8;P<y;P+=16)T.beginPath(),T.arc(v,P,2.2,0,7),T.fill()},{repeat:[14,4]})}),plinth:new le({color:3818064,roughness:.6}),post:new le({color:10133931,roughness:.4,metalness:.5}),edge:new le({color:16777215,roughness:.4,map:po(512,40,(T,y,v)=>{T.fillStyle="#F7F7F5",T.fillRect(0,0,y,v),T.fillStyle="#35D6B5",T.fillRect(0,v-4,y,4);for(let P=0;P<8;P++){let L=10+P*64;T.fillStyle=P%3===0?"#FFD23F":"#FFFFFF",T.fillRect(L,4,46,28),T.strokeStyle="#C9C9C9",T.strokeRect(L,4,46,28),T.fillStyle="#111",T.font="700 14px Arial",T.fillText((3+P*1.75).toFixed(2),L+6,24)}},{repeat:[7,1]})}),glass:new Cl({color:12576503,roughness:.05,transmission:0,transparent:!0,opacity:.25,metalness:0}),frame:new le({color:2831428,roughness:.5,metalness:.3}),fridgeIn:new le({color:15398143,emissive:14675967,emissiveIntensity:.35,roughness:.6}),wood:new le({color:12158554,roughness:.8}),woodLight:new le({color:14201994,roughness:.8}),counter:new le({color:16777215,roughness:.5}),belt:new le({color:2303790,roughness:.9}),screen:new le({color:1056815,emissive:2854143,emissiveIntensity:.35}),coral:new le({color:p1,roughness:.6}),light:new Ge({color:16777215}),metal:new le({color:12107462,roughness:.35,metalness:.7})},a=new oi(i.footprint.map(([T,y])=>new At(T,-y))),o=po(512,512,(T,y)=>{T.fillStyle="#ECE9E2",T.fillRect(0,0,y,y);for(let v=0;v<4;v++)for(let P=0;P<4;P++){let L=228+Math.floor(s()*10);T.fillStyle=`rgb(${L},${L-2},${L-6})`,T.fillRect(v*128+1,P*128+1,126,126)}T.strokeStyle="#D6D1C6",T.lineWidth=2;for(let v=0;v<=4;v++)T.beginPath(),T.moveTo(v*128,0),T.lineTo(v*128,y),T.stroke(),T.beginPath(),T.moveTo(0,v*128),T.lineTo(y,v*128),T.stroke()},{repeat:[1/2.4,1/2.4]}),l=new gi(a);l.rotateX(-Math.PI/2);let c=new Vt(l,new le({map:o,roughness:.35,metalness:.05}));c.receiveShadow=!0,c.name="floor",n.add(c);let h=i.zones.find(T=>T.id==="produce");if(h){let T=new gi(new oi(h.poly.map(([P,L])=>new At(P,-L))));T.rotateX(-Math.PI/2);let y=po(256,256,(P,L)=>{for(let $=0;$<8;$++)P.fillStyle=$%2?"#C79B6E":"#BE9064",P.fillRect(0,$*32,L,32),P.fillStyle="rgba(0,0,0,0.08)",P.fillRect(0,$*32,L,2)},{repeat:[1/2,1/2]}),v=new Vt(T,new le({map:y,roughness:.7}));v.position.y=.003,v.receiveShadow=!0,v.name="floor",n.add(v)}let d=27,u=20,f=(T,y)=>{let v=d-T.position.x,P=u-T.position.z,L=Math.hypot(v,P);T.position.x+=v/L*y,T.position.z+=P/L*y,T.lookAt(d,T.position.y,u)},g=i.wallHeight??5,x=(T,y)=>[i.entrance,i.exit].find(v=>v.a[0]===T[0]&&v.a[1]===T[1]&&v.b[0]===y[0]&&v.b[1]===y[1]||v.b[0]===T[0]&&v.b[1]===T[1]&&v.a[0]===y[0]&&v.a[1]===y[1]),m=new Re;m.name="walls",n.add(m);for(let T=0;T<i.footprint.length;T++){let y=i.footprint[T],v=i.footprint[(T+1)%i.footprint.length],P=Math.hypot(v[0]-y[0],v[1]-y[1]),L=(y[0]+v[0])/2,$=(y[1]+v[1])/2,B=-Math.atan2(v[1]-y[1],v[0]-y[0]),et=x(y,v);if(et){Ue(m,P,.12,.25,L,.06,$,r.frame,B),Ue(m,P,.35,.25,L,g-.6,$,r.band,B);let ut=Ue(m,P,g-.9,.04,L,(g-.9)/2+.12,$,r.glass,B);ut.renderOrder=2;let Z=Math.round(P/1.8);for(let nt=0;nt<=Z;nt++){let St=nt/Z;Ue(m,.08,g-.4,.14,y[0]+(v[0]-y[0])*St,(g-.4)/2,y[1]+(v[1]-y[1])*St,r.frame,B)}let Kt=Xs([{text:et.id==="ENTRANCE"?"Welcome \xB7 Entrance":"Exit \xB7 Thank you",size:.42,weight:800}],{w:3.4,h:.55,bg:et.id==="ENTRANCE"?"#35D6B5":"#FF6B4A",fg:"#0A1628"});Kt.position.set(et.door[0],3.1,et.door[1]),f(Kt,.3),m.add(Kt)}else{let ut=Ue(m,P+.2,g,.2,L,g/2,$,r.wall,B);ut.receiveShadow=!0;let Z=Ue(m,P+.2,.55,.22,L,g-1.15,$,r.band,B);Ue(m,P+.2,.06,.23,L,g-.82,$,r.mintBand,B)}}let p=[["FRESH PRODUCE",[.15,17],Math.PI/2],["DAIRY & CHILLED",[29,.12],0],["BAKERY",[48.2,1.9],-Math.PI/4],["FROZEN",[49.88,16.5],-Math.PI/2],["BUTCHER \xB7 FISH \xB7 DELI",[2,2.1],Math.PI/4],["PHARMACY",[53.88,31],-Math.PI/2]];for(let[T,[y,v]]of p){let P=Xs([{text:T,size:.62,weight:800}],{w:T.length*.32+.8,h:.55,bg:"rgba(0,0,0,0)",fg:"#FFFFFF"});P.position.set(y,g-1.15,v),f(P,.14),m.add(P)}let A=new gi(a);A.rotateX(Math.PI/2),A.scale(1,1,-1);let w=new Vt(new gi(new oi(i.footprint.map(([T,y])=>new At(T,-y)))).rotateX(-Math.PI/2),new le({color:15001322,roughness:.9,side:ti}));w.position.y=4.5,w.name="ceiling",w.visible=!1,n.add(w);let _=new Be(.18,.05,2.4),W=new Yi(_,r.light,400),D=0,N=new De;for(let T of i.aisles)for(let y=7.5;y<26;y+=4.2)N.makeTranslation(T.x,3.9,y),W.setMatrixAt(D++,N);for(let T=3;T<52;T+=4.5)for(let y of[3.5,28.8,33.5])N.makeTranslation(T,3.9,y),W.setMatrixAt(D++,N);W.count=D,W.name="ceilingLights",n.add(W);let G={box:{geo:new Be(1,1,1),size:()=>[.13+s()*.07,.19+s()*.1,.3]},bag:{geo:new Be(1,1,1),size:()=>[.17+s()*.07,.2+s()*.1,.3]},carton:{geo:new Be(1,1,1),size:()=>[.1,.24,.1]},can:{geo:new Fn(.5,.5,1,14),size:()=>[.075,.12,.075]},bottle:{geo:(()=>{let T=[],y=[[0,0],[.5,0],[.5,.62],[.42,.72],[.2,.82],[.18,1],[0,1]];for(let[P,L]of y)T.push(new At(P,L));let v=new Al(T,14);return v.translate(0,-.5,0),v})(),size:()=>[.08,.22+s()*.1,.08]},jar:{geo:new Fn(.5,.5,1,14),size:()=>[.1,.13+s()*.03,.1]}},S=["Golden Field","Nora","Sahara Farms","Daily Fresh","Al Waha","Bella Casa","Green Leaf","Coastline","Oasis","Pure Valley","Royal Bay","Sunrise","Hilltop","Maison","Desert Rose","Blue Harbour"],b=["PASTA","RICE","CEREAL","TEA","COFFEE","BISCUITS","CHIPS","FLOUR","BEANS","SAUCE","OATS","SPICES","JUICE","WATER","SOAP","TISSUE","HONEY","NUTS","COCOA","LENTILS"],F=["#B3261E","#1D3557","#F1E3C6","#2D6A4F","#E9B949","#111418","#FFFFFF","#E76F2A","#4A90C2","#5B3A8C","#C9184A","#0B6E4F","#F4F1EA","#8C2F39","#264653","#F2C14E"],Y=document.createElement("canvas");Y.width=Y.height=2048;let z=Y.getContext("2d");for(let T=0;T<64;T++){let y=T%8,v=Math.floor(T/8),P=y*256,L=(7-v)*256,$=F[T%16],B=["#F1E3C6","#FFFFFF","#F4F1EA","#E9B949","#F2C14E"].includes($),et=B?"#1A1A1A":"#FFFFFF",ut=F[(T*7+3)%16];z.save(),z.beginPath(),z.rect(P,L,256,256),z.clip(),z.fillStyle=$,z.fillRect(P,L,256,256);let Z=T%5;if(z.fillStyle=ut,Z===0&&(z.beginPath(),z.arc(P+128,L+150,62,0,7),z.fill()),Z===1&&z.fillRect(P,L+150,256,44),Z===2&&(z.beginPath(),z.moveTo(P,L+210),z.bezierCurveTo(P+80,L+150,P+170,L+250,P+256,L+170),z.lineTo(P+256,L+256),z.lineTo(P,L+256),z.fill()),Z===3&&(z.beginPath(),z.ellipse(P+128,L+155,70,40,-.5,0,7),z.fill(),z.fillStyle=B?"#2D6A4F":"#FFFFFF",z.beginPath(),z.ellipse(P+150,L+140,18,9,-.5,0,7),z.fill()),Z===4)for(let nt=0;nt<4;nt++)z.fillRect(P+30+nt*52,L+130,22,80);z.fillStyle=et,z.textAlign="center",z.font='700 26px "DM Sans", Arial, sans-serif',z.fillText(S[T%16],P+128,L+44),z.font='800 46px "DM Sans", Arial, sans-serif';let Kt=b[T*3%b.length];z.fillText(Kt,P+128,L+100,236),z.fillStyle=B?"#FFFFFF":"rgba(255,255,255,0.92)",z.beginPath(),z.roundRect(P+150,L+212,88,30,8),z.fill(),z.fillStyle="#1A1A1A",z.font='700 20px "DM Sans", Arial, sans-serif',z.fillText(["500 g","1 kg","250 g","400 g","2 L","1 L"][T%6],P+194,L+234),z.restore()}let it=new Xn(Y);it.colorSpace=Mn,it.anisotropy=8,it.generateMipmaps=!0;let at=new le({map:it,roughness:.42,metalness:0,envMapIntensity:.7});at.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aTile;`).replace("#include <uv_vertex>",`#include <uv_vertex>
#ifdef USE_MAP
 vec2 tuv = clamp(vMapUv, 0.01, 0.99);
 if (abs(normal.y) > 0.5) tuv = vec2(0.04, 0.96);
 vMapUv = (aTile + tuv) / 8.0;
#endif`)};let tt=(T,y)=>{let v=0;for(let L of T)v=v*31+L.charCodeAt(0)>>>0;let P=(v+y*11)%64;return[P%8,Math.floor(P/8)]},pt={};Object.keys(G).forEach(T=>pt[T]=[]);let rt={},yt=(T,y)=>{let v=new de(rt[T]??=["#E63946","#F4A261","#2A9D8F","#3A86FF","#E9C46A","#8AB17D","#5E60CE","#FF7F51","#06D6A0","#EF476F","#118AB2","#FFD166"][Object.keys(rt).length%12]),P={};v.getHSL(P);let L=s();return L<.12?new de().setHSL(0,0,.92):L<.18?new de().setHSL(.6,.15,.25):new de().setHSL((P.h+(y*37%9-4)*.035+(s()-.5)*.05+1)%1,.45+s()*.3,.38+s()*.2)},Gt=new Map;for(let T of i.products)T.aisle!==void 0&&Gt.set(`${T.aisle}|${T.half}|${T.side}|${T.bay}|${T.shelf}`,T);let Lt=i.gondola.shelves,ve={};function Ce(T,y,v,P,L,$,B,et,ut){let Z=G[T],Kt=y+.02,nt=0,St=ut?new de(ut.color):null,Zt=yt(B,et),Wt=Z.size(),Jt=2+Math.floor(s()*4),pe=tt(B,et);for(;;){Jt--<=0&&(Zt=yt(B,et+nt),Wt=Z.size(),Jt=2+Math.floor(s()*4),pe=tt(B,et+nt*5+1));let[Dt,oe,X]=Wt;if(Kt+Dt>v-.02)break;pt[T].push({u:Kt+Dt/2,y:P+oe/2,n:L-$*X/2,w:Dt,h:oe,d:X,col:St??Zt,tile:pe}),T==="can"&&oe<.15&&pt[T].push({u:Kt+Dt/2,y:P+oe*1.5+.004,n:L-$*X/2,w:Dt,h:oe,d:X,col:St??Zt,tile:pe}),Kt+=Dt+.012,nt++}}let ht=new Re;ht.name="shelving",n.add(ht);let Ut=[r.shelf,r.back,r.plinth,r.post,r.edge];for(let T of i.gondolas){let y=T.y1-T.y0,v=(T.y0+T.y1)/2,P=T.depth,L=T.height;Ue(ht,P,.12,y,T.x,.06,v,r.plinth).castShadow=t,Ue(ht,.06,L,y,T.x,L/2,v,r.back).castShadow=t;for(let B of Lt)for(let et of[-1,1])Ue(ht,P/2-.05,.025,y,T.x+et*(P/4+.01),B,v,r.shelf),Ue(ht,.012,.045,y,T.x+et*(P/2-.012),B-.005,v,r.edge);for(let B=T.y0+i.gondola.bay;B<T.y1-.1;B+=i.gondola.bay)for(let et of[-1,1])Ue(ht,.035,L,.035,T.x+et*.05,L/2,B,r.post);for(let B of[T.y0,T.y1])Ue(ht,P,L+.05,.04,T.x,(L+.05)/2,B,r.back);let $=T.y0<15?"N":"S";for(let B of["W","E"]){let et=B==="W"?T.index:T.index+1,ut=i.aisles.find(pe=>pe.n===et),Z,Kt;if(et===0)Z="Health & organic",Kt="box";else if(ut)Z=ut.halves[$],et===10&&$==="S"&&(Z="Pet food");else continue;let nt=i.products.find(pe=>pe.category===Z);Kt=nt?.shape==="fruit"?"box":nt?.shape??"box";let St=B==="W"?"E":"W",Zt=T.x+(B==="W"?-P/2:P/2),Wt=B==="W"?-1:1,Jt=0;for(let pe=T.y0+.05;pe+i.gondola.bay<=T.y1+.01;pe+=i.gondola.bay)Jt++,Lt.forEach((Dt,oe)=>{let X=Gt.get(`${et}|${$}|${St}|${Jt}|${oe+1}`),zt=pt[Kt].length;if(Ce(Kt,pe,pe+i.gondola.bay,Dt+.014,Zt-Wt*.03,Wt,Z,Jt*7+oe,null),X){let ot=pt[Kt].slice(zt),wt=Math.floor(ot.length/2);for(let $t=Math.max(0,wt-1);$t<=Math.min(ot.length-1,wt+1);$t++)ot[$t].col=new de(X.color);ve[X.id]={x:Zt-Wt*.15,y:Dt+.2,z:pe+i.gondola.bay/2}}})}}let ne=new Re;ne.name="packs",n.add(ne);let Et=new Gn;for(let[T,y]of Object.entries(pt)){if(!y.length)continue;let v=G[T].geo.clone(),P=new Float32Array(y.length*2);y.forEach((B,et)=>{P[et*2]=B.tile?.[0]??0,P[et*2+1]=B.tile?.[1]??0}),v.setAttribute("aTile",new Gs(P,2));let L=new Yi(v,at,y.length),$=new de;y.forEach((B,et)=>{Et.position.set(B.n,B.y,B.u),Et.rotation.set(0,Math.PI/2,0),Et.scale.set(B.w,B.h,B.d),Et.updateMatrix(),L.setMatrixAt(et,Et.matrix);let ut=.9+s()*.1;L.setColorAt(et,B.isTarget?B.col:$.setRGB(ut,ut,ut))}),L.castShadow=!1,L.receiveShadow=!1,ne.add(L)}let Qt=Object.values(pt).reduce((T,y)=>T+y.length,0),fe=new Re;fe.name="fixtures",n.add(fe);let ce=[],be=[],ft=["#F6D33C","#D7263D","#F28C28","#E03A2F","#5E9C3A","#B98545","#C9A15D","#2E5E2A","#F2E35A","#E07B39","#F6B93B","#6A1B4D","#7CB342","#43A047","#6D3B1F","#2F7A3E"];for(let T of i.fixtures){let y=-(T.rot??0)*Math.PI/180,v=new Re;v.position.set(T.x,0,T.y),v.rotation.y=y,fe.add(v);let P=T.w,L=T.d;switch(T.type){case"fridge":case"freezer":{let B=T.type==="fridge"?1:-1,et=T.type==="fridge"?P:L,ut=T.type==="fridge"?L:P,Z=new Re;v.add(Z),T.type==="freezer"&&(Z.rotation.y=-Math.PI/2),Ue(Z,et,2.1,.05,0,2.1/2,-ut/2+.03,r.fridgeIn),Ue(Z,et,.25,ut,0,2.1-.12,0,r.frame),Ue(Z,et,.2,ut,0,.1,0,r.frame),Ue(Z,.05,2.1,ut,-et/2,2.1/2,0,r.frame),Ue(Z,.05,2.1,ut,et/2,2.1/2,0,r.frame);let Kt=Ue(Z,et,2.1-.45,.02,0,2.1/2,ut/2,r.glass);Kt.renderOrder=2;for(let nt=1;nt<3;nt++)Ue(Z,.03,2.1-.45,.04,-et/2+nt*et/3,2.1/2,ut/2,r.frame);for(let nt of[.3,.72,1.14,1.56]){Ue(Z,et-.1,.02,ut-.15,0,nt,0,r.shelf);for(let St=-et/2+.1;St<et/2-.1;St+=.13){let Zt=T.type==="fridge"?["#FFFFFF","#E3F2FD","#1E88E5","#FBC02D","#43A047","#E53935"][Math.floor(s()*6)]:["#90CAF9","#FFFFFF","#E57373","#81C784","#FFB74D"][Math.floor(s()*5)];ce.push({parent:Z,x:St,y:nt+.13,z:.05,w:.1,h:.24,d:.12,c:Zt})}}break}case"chest":{Ue(v,P,.85,L,0,.42,0,r.counter);let $=Ue(v,P-.08,.02,L-.08,0,.86,0,r.glass);$.renderOrder=2,Ue(v,P-.1,.02,L-.1,0,.6,0,r.fridgeIn);for(let B=-L/2+.12;B<L/2-.1;B+=.16)for(let et=-P/2+.12;et<P/2-.1;et+=.2)ce.push({parent:v,x:et,y:.66,z:B,w:.17,h:.06,d:.13,c:["#90CAF9","#FFFFFF","#E57373","#FFB74D"][Math.floor(s()*4)]});break}case"produceWall":{for(let $=0;$<3;$++){let B=Ue(v,.36,.45+$*.32,L-.05,-P/2+.2+$*.32,(.45+$*.32)/2,0,r.wood);B.castShadow=t}Ue(v,.08,2.2,L,-P/2,1.1,0,r.woodLight);for(let $=0;$<3;$++){let B=ft[(T.bay*3+$)%ft.length];for(let et=0;et<50;et++)be.push({parent:v,x:-P/2+.2+$*.32+(s()-.5)*.24,y:.47+$*.32+s()*.06,z:(s()-.5)*(L-.2),r:.045+s()*.02,c:B})}break}case"produceTable":{Ue(v,P,.7,L,0,.35,0,r.wood).castShadow=t;for(let $=0;$<2;$++)for(let B=0;B<3;B++){let et=-P/4+$*P/2,ut=-L/3+B*L/3,Z=ft[(T.bay*6+$*3+B)%ft.length];Ue(v,P/2-.08,.12,L/3-.08,et,.76,ut,r.woodLight);for(let Kt=0;Kt<34;Kt++){let nt=s()*6.28,St=s()*.28;be.push({parent:v,x:et+Math.cos(nt)*St,y:.86+(.28-St)*.35+s()*.02,z:ut+Math.sin(nt)*St*1.2,r:.045+s()*.025,c:Z})}}break}case"counter":case"bakeryCounter":case"cafeCounter":{let $=T.type!=="counter";Ue(v,P,.95,L,0,.475,0,$?r.wood:r.counter).castShadow=t;let B=Ue(v,P-.1,.35,L*.6,0,1.15,L*.1,r.glass);B.renderOrder=2;for(let et=-P/2+.2;et<P/2-.1;et+=.28)ce.push({parent:v,x:et,y:1,z:L*.1,w:.24,h:.05,d:L*.45,c:T.label==="Fish"?"#F4A6A0":T.label==="Butcher"?"#C0392B":$?"#C68642":"#F0C987"});if(T.label){let et=Xs([{text:T.label,size:.5,weight:800}],{w:1.6,h:.42,bg:"#12263F"});et.position.set(0,2.5,-L/2-.4),v.add(et)}break}case"breadRack":{Ue(v,P,1.8,.05,0,.9,-L/2,r.wood);for(let $ of[.35,.8,1.25,1.7]){Ue(v,P,.03,L,0,$,0,r.woodLight);for(let B=-P/2+.12;B<P/2-.1;B+=.2)be.push({parent:v,x:B,y:$+.07,z:0,r:.08,c:"#C68642",sx:1.3,sy:.7})}break}case"endcap":{Ue(v,P,1.4,L,0,.7,0,r.coral).castShadow=t;for(let B of[.45,.9,1.35])for(let et=-P/2+.12;et<P/2-.05;et+=.2)ce.push({parent:v,x:et,y:B+.14,z:0,w:.17,h:.26,d:L-.15,c:["#FFD166","#EF476F","#06D6A0","#118AB2"][Math.floor(s()*4)]});let $=Xs([{text:"OFFER",size:.6,weight:800}],{w:.9,h:.28,bg:"#FF6B4A"});$.position.set(0,1.62,0),v.add($);break}case"promoIsland":{for(let B=0;B<3;B++)Ue(v,P-B*.5,.35,L-B*.35,0,.17+B*.35,0,r.coral);for(let B=0;B<40;B++)ce.push({parent:v,x:(s()-.5)*(P-.4),y:1.15,z:(s()-.5)*(L-.4),w:.2,h:.26,d:.2,c:["#FFD166","#EF476F","#06D6A0","#118AB2","#FFFFFF"][Math.floor(s()*5)]});let $=Xs([{text:"Winter offers",size:.5,weight:800}],{w:1.8,h:.4,bg:"#FF6B4A"});$.position.set(0,2.2,0),v.add($);break}case"checkout":{Ue(v,P,.9,L,0,.45,0,r.counter).castShadow=t,Ue(v,P-.25,.03,L*.55,0,.915,-L*.18,r.belt),Ue(v,.35,.25,.04,.1,1.15,L*.3,r.screen);let $=Ue(v,.05,1.3,.05,P/2-.05,1.55,L/2-.1,r.metal),B=Xs([{text:String(T.lane),size:.7,weight:800}],{w:.4,h:.4,bg:"#35D6B5",fg:"#0A1628"});B.position.set(P/2-.05,2.3,L/2-.1),B.rotation.y=0,v.add(B);break}case"selfCheckout":{Ue(v,P,.95,L,0,.475,0,r.counter),Ue(v,P*.8,.5,.05,0,1.25,-L/2+.1,r.screen);break}case"serviceDesk":{Ue(v,P,1.05,L,0,.52,0,r.band);let $=Xs([{text:"Customer service",size:.4,weight:800}],{w:2.2,h:.4,bg:"#35D6B5",fg:"#0A1628"});$.position.set(0,2.6,0),$.rotation.y=-Math.PI/2,v.add($);break}case"pharmacyShelf":{Ue(v,P,2,L,0,1,0,r.counter);for(let $ of[.4,.8,1.2,1.6])for(let B=-Math.max(P,L)/2+.1;B<Math.max(P,L)/2-.1;B+=.12)ce.push({parent:v,x:P>L?B:-P/2-.02,y:$,z:P>L?L/2+.02:B,w:P>L?.1:.08,h:.16,d:P>L?.08:.1,c:["#FFFFFF","#81D4FA","#A5D6A7","#F48FB1","#CE93D8"][Math.floor(s()*5)]});break}case"cafeTable":{let $=new Vt(new Fn(.4,.4,.04,20),r.woodLight);$.position.y=.74,v.add($);let B=new Vt(new Fn(.04,.04,.72,8),r.metal);B.position.y=.36,v.add(B);for(let et=0;et<2;et++){let ut=new Vt(new Fn(.2,.2,.45,12),r.band);ut.position.set(et?.6:-.6,.22,0),v.add(ut)}break}case"trolleys":{for(let $=0;$<5;$++){let B=Ue(v,.55,.55,.9,-P/2+.35+$*.4,.55,0,r.metal);B.material=r.metal}break}}}n.updateMatrixWorld(!0);let Ct=new Be(1,1,1),I=new Float32Array(ce.length*2);ce.forEach((T,y)=>{let v=Math.floor(s()*64);I[y*2]=v%8,I[y*2+1]=Math.floor(v/8)}),Ct.setAttribute("aTile",new Gs(I,2));let ie=new Yi(Ct,at,ce.length);ce.forEach((T,y)=>{Et.position.set(T.x,T.y,T.z),Et.rotation.set(0,0,0),Et.scale.set(T.w,T.h,T.d),Et.updateMatrix();let v=new De().multiplyMatrices(T.parent.matrixWorld,Et.matrix);ie.setMatrixAt(y,v),ie.setColorAt(y,new de(T.c).lerp(new de(1,1,1),.75))}),fe.updateMatrixWorld(!0),n.add(ie);let Pt=new Bi(1,10,8),xt=new le({roughness:.55}),V=new Yi(Pt,xt,be.length);be.forEach((T,y)=>{Et.position.set(T.x,T.y,T.z),Et.rotation.set(0,s()*6,0),Et.scale.set(T.r*(T.sx??1),T.r*(T.sy??1),T.r),Et.updateMatrix(),V.setMatrixAt(y,new De().multiplyMatrices(T.parent.matrixWorld,Et.matrix)),V.setColorAt(y,new de(T.c))}),n.add(V);let lt=new Re;lt.name="signs",n.add(lt);for(let T of i.aisles)for(let[y,v]of[[6.4,"N"],[25.1,"S"],[15.75,"X"]]){let P=v==="X"?[{text:T.halves.N,size:.26},{text:T.halves.S,size:.26,color:"#9FF0DE"}]:[{text:T.halves[v],size:.3},{text:v==="N"?"Back half":"Front half",size:.2,weight:500,color:"#9FF0DE"}],L=Xs(P,{w:2,h:.62,bg:"#12263F",accent:{text:String(T.n),bg:"#35D6B5",fg:"#0A1628"}});L.position.set(T.x,3,y),L.rotation.y=0,lt.add(L);let $=L.clone();$.rotation.y=Math.PI,$.position.z-=.01,lt.add($);for(let B of[-.8,.8])Ue(lt,.015,.9,.015,T.x+B,3.75,y,r.post)}return{root:n,ceiling:w,info:{packs:Qt+ce.length,fruits:be.length,gondolas:i.gondolas.length},highlightTargets:ve}}function mo(i,t=.2,e=.38){let n=Math.ceil(i.size[0]/t),s=Math.ceil(i.size[1]/t),r=new Uint8Array(n*s),a=(c,h,d)=>{let u=!1;for(let f=0,g=d.length-1;f<d.length;g=f++){let[x,m]=d[f],[p,A]=d[g];m>h!=A>h&&c<(p-x)*(h-m)/(A-m)+x&&(u=!u)}return u},o=(c,h,d,u)=>{let f=u[0]-d[0],g=u[1]-d[1],x=f*f+g*g,m=Math.max(0,Math.min(1,((c-d[0])*f+(h-d[1])*g)/x));return Math.hypot(c-d[0]-m*f,h-d[1]-m*g)},l=[];for(let c of i.gondolas)l.push({x:c.x,y:(c.y0+c.y1)/2,w:c.depth,d:c.y1-c.y0,rot:0});for(let c of i.fixtures)l.push({x:c.x,y:c.y,w:c.type==="cafeTable"?1.8:c.w,d:c.d,rot:c.rot??0});for(let c=0;c<s;c++)for(let h=0;h<n;h++){let d=(h+.5)*t,u=(c+.5)*t;if(!a(d,u,i.footprint))continue;let f=!0;for(let g=0;g<i.footprint.length&&f;g++)o(d,u,i.footprint[g],i.footprint[(g+1)%i.footprint.length])<e&&(f=!1);for(let g of l){if(!f)break;let x=g.rot*Math.PI/180,m=d-g.x,p=u-g.y,A=m*Math.cos(x)+p*Math.sin(x),w=-m*Math.sin(x)+p*Math.cos(x);Math.abs(A)<g.w/2+e&&Math.abs(w)<g.d/2+e&&(f=!1)}r[c*n+h]=f?1:0}return{res:t,cols:n,rows:s,cells:r,free(c,h){let d=Math.floor(c/t),u=Math.floor(h/t);return d>=0&&u>=0&&d<n&&u<s&&r[u*n+d]===1}}}function go(i,t,e){let{cols:n,rows:s,res:r}=i,a=_=>{let W=null,D=1e9,N=Math.floor(_[0]/r),G=Math.floor(_[1]/r);for(let S=-12;S<=12;S++)for(let b=-12;b<=12;b++){let F=N+b,Y=G+S;if(F<0||Y<0||F>=n||Y>=s||!i.cells[Y*n+F])continue;let z=S*S+b*b;z<D&&(D=z,W=Y*n+F)}return W},o=a(t),l=a(e);if(o===null||l===null)return null;let c=new Float32Array(n*s).fill(1/0),h=new Int32Array(n*s).fill(-1),d=new Uint8Array(n*s),u=[[0,o]];c[o]=0;let f=l%n,g=l/n|0,x=_=>Math.hypot(_%n-f,(_/n|0)-g);for(;u.length;){let _=0;for(let G=1;G<u.length;G++)u[G][0]<u[_][0]&&(_=G);let[,W]=u[_];if(u[_]=u[u.length-1],u.pop(),d[W])continue;if(d[W]=1,W===l)break;let D=W%n,N=W/n|0;for(let[G,S,b]of[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]]){let F=D+G,Y=N+S;if(F<0||Y<0||F>=n||Y>=s)continue;let z=Y*n+F;if(!i.cells[z]||d[z]||G&&S&&(!i.cells[N*n+F]||!i.cells[Y*n+D]))continue;let it=c[W]+b;it<c[z]&&(c[z]=it,h[z]=W,u.push([it+x(z),z]))}}if(!d[l])return null;let m=[];for(let _=l;_!==-1;_=h[_])m.push([(_%n+.5)*r,((_/n|0)+.5)*r]);m.reverse();let p=(_,W)=>{let D=Math.ceil(Math.hypot(W[0]-_[0],W[1]-_[1])/(r*.5));for(let N=0;N<=D;N++)if(!i.free(_[0]+(W[0]-_[0])*N/D,_[1]+(W[1]-_[1])*N/D))return!1;return!0},A=[m[0]],w=0;for(;w<m.length-1;){let _=m.length-1;for(;_>w+1&&!p(m[w],m[_]);)_--;A.push(m[_]),w=_}return A}var qs=3111935,vo=16739146,g1=14476010,gp=15903035,kn=Math.PI/180,gn=(i,t,e)=>Math.max(t,Math.min(e,i)),Ys=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,v1=i=>1-Math.pow(1-i,3),Xl=(i,t)=>(t-i+540)%360-180,Zu=["#F2A68B","#F5CB65","#9FD39A","#8FBDEB","#BFA3E6","#EE9FBE","#8FD3C3","#EDB97F","#A9BBD0","#C6DE84"],x1={fridge:10406384,freezer:10935792,chest:10935792,produceWall:11919264,produceTable:11919264,counter:15968672,bakeryCounter:15780240,breadRack:15780240,checkout:13489116,selfCheckout:13489116,serviceDesk:12109012,endcap:16762035,promoIsland:16762035,pharmacyShelf:13944048,cafeCounter:16112538,cafeTable:16112538,trolleys:13489116},y1={fridge:1.5,freezer:1.5,chest:.7,produceWall:1.1,produceTable:.7,counter:.9,bakeryCounter:.9,breadRack:1.1,checkout:.8,selfCheckout:1,serviceDesk:.9,endcap:1.2,promoIsland:.8,pharmacyShelf:1.3,cafeCounter:.9,cafeTable:.55,trolleys:.8};async function vp(i,t,e={}){let n=!!e.mobile,s=e.quality!=="lite",r=e.tagEl,a=e.onEvent||(()=>{}),o=new fa({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__capture});o.setPixelRatio(Math.min(devicePixelRatio,s?2:1.5)),o.toneMapping=Sr,o.toneMappingExposure=.9,o.shadowMap.enabled=!0,o.shadowMap.type=ro,o.shadowMap.autoUpdate=!1,i.appendChild(o.domElement);let l=o.domElement;l.style.touchAction="none",l.style.display="block";let c=new Vs;c.background=new de(g1),c.environment=new Hs(o).fromScene(new ba,.04).texture;let h=new Qn(40,1,.05,400),d=[27,20],u=new br(16777215,13617338,.9);c.add(u);let f=new Er(16774890,1.6);f.position.set(d[0]-14,34,d[1]+10),f.target.position.set(d[0],0,d[1]),c.add(f,f.target),f.castShadow=!0,f.shadow.mapSize.set(s?4096:2048,s?4096:2048),Object.assign(f.shadow.camera,{left:-36,right:36,top:30,bottom:-30,near:1,far:90}),f.shadow.bias=-4e-4,f.shadow.normalBias=.03;let g=mp(t,{shadows:!0}),x=g.root;c.add(x),x.traverse(M=>{M.name==="floor"&&M.material.map&&(M.material.roughness=.22,M.material.envMapIntensity=1)}),g.ceiling.material.color.set(13223358);let m=new Re;x.add(m);for(let M of[...x.children])M!==m&&M.name!=="floor"&&M!==g.ceiling&&m.add(M);let p=x.getObjectByName("signs"),A=x.getObjectByName("ceilingLights"),w=[];p.traverse(M=>{M.isMesh&&w.push(M)}),function(U){U.updateMatrixWorld(!0);let H=new De().copy(U.matrixWorld).invert(),dt=new Map,ct=[],Bt=new Set;p.traverse(Tt=>Bt.add(Tt)),U.traverse(Tt=>{if(!Tt.isMesh||Tt.isInstancedMesh||Bt.has(Tt)||Array.isArray(Tt.material)||Tt.material.transparent)return;let vt=Tt.geometry,Yt=Object.keys(vt.attributes).sort().join(","),se=new De().multiplyMatrices(H,Tt.matrixWorld);if(se.determinant()<0)return;let Me=Tt.material.uuid+"|"+Yt+"|"+Tt.castShadow+Tt.receiveShadow+"|"+(vt.index?"i":"n");dt.has(Me)||dt.set(Me,{mat:Tt.material,cast:Tt.castShadow,recv:Tt.receiveShadow,geos:[]});let qe=vt.clone();qe.applyMatrix4(se);for(let nn of Object.keys(qe.morphAttributes||{}))delete qe.morphAttributes[nn];dt.get(Me).geos.push(qe),ct.push(Tt)});let Ot=0;for(let Tt of dt.values()){if(Tt.geos.length<2){Tt.geos.length=0;continue}let vt=fo(Tt.geos);if(!vt)continue;let Yt=new Vt(vt,Tt.mat);Yt.castShadow=Tt.cast,Yt.receiveShadow=Tt.recv,U.add(Yt),Ot++,Tt.done=!0}let Rt=new Set;for(let Tt of dt.values())Tt.done&&Tt.geos.forEach(()=>{});ct.forEach(Tt=>{let vt=Tt.geometry,Yt=Object.keys(vt.attributes).sort().join(","),se=Tt.material.uuid+"|"+Yt+"|"+Tt.castShadow+Tt.receiveShadow+"|"+(vt.index?"i":"n");dt.get(se)?.done&&Tt.parent.remove(Tt)}),U.userData.merged=Ot}(m);let _=new Re;c.add(_);let W=new oi(t.footprint.map(([M,U])=>new At(M,-U))),D=new le({color:16448508,roughness:.95,transparent:!0}),N=new Vt(new gi(W).rotateX(-Math.PI/2),D);N.position.y=.02,N.receiveShadow=!0,N.renderOrder=1,_.add(N);let G=[];for(let M of t.zones){if(!M.poly)continue;let U=new le({color:new de(M.color),roughness:.95,transparent:!0,opacity:.85,depthWrite:!1}),H=new Vt(new gi(new oi(M.poly.map(([dt,ct])=>new At(dt,-ct)))).rotateX(-Math.PI/2),U);H.position.y=.024,H.receiveShadow=!0,H.renderOrder=1,_.add(H),G.push([U,.85])}let S=[],b=[],F=0,Y=(M,U,H)=>{let dt=M.attributes.position.count,ct=new Float32Array(dt*3),Bt=new de(U);for(let Rt=0;Rt<dt;Rt++)ct[Rt*3]=Bt.r,ct[Rt*3+1]=Bt.g,ct[Rt*3+2]=Bt.b;M.setAttribute("color",new Ln(ct,3)),M.deleteAttribute("uv");let Ot=(M.index?M.index.count:dt)/3;b.push({from:F,to:F+Ot,...H}),F+=Ot,S.push(M)};for(let M of t.gondolas)Y(new uo(M.depth,1.25,M.y1-M.y0,3,.12).translate(M.x,.625,(M.y0+M.y1)/2),Zu[M.index%10],{kind:"gondola",g:M});t.fixtures.forEach((M,U)=>{let H=y1[M.type]??.9,dt=new uo(M.w,H,M.d,2,Math.min(.08,M.w/4,M.d/4));dt.translate(0,H/2,0).rotateY(-(M.rot??0)*kn).translate(M.x,0,M.y),Y(dt,x1[M.type]??15133166,{kind:"fixture",f:M,i:U})});let z=new Vt(fo(S.map(M=>(M.index,M))),new le({vertexColors:!0,roughness:.85}));z.castShadow=z.receiveShadow=!0,_.add(z);let it=new le({color:12831960,roughness:.95}),at=t.footprint,tt=(M,U,H)=>M[0]===H.a[0]&&M[1]===H.a[1]&&U[0]===H.b[0]&&U[1]===H.b[1]||M[0]===H.b[0]&&M[1]===H.b[1]&&U[0]===H.a[0]&&U[1]===H.a[1],pt=new le({color:10413782,roughness:.4,transparent:!0,opacity:.9});for(let M=0;M<at.length;M++){let U=at[M],H=at[(M+1)%at.length],dt=Math.hypot(H[0]-U[0],H[1]-U[1]),ct=tt(U,H,t.entrance)||tt(U,H,t.exit),Bt=new Vt(new Be(dt+.25,ct?.12:.55,.25),ct?pt:it);Bt.position.set((U[0]+H[0])/2,ct?.06:.275,(U[1]+H[1])/2),Bt.rotation.y=-Math.atan2(H[1]-U[1],H[0]-U[0]),Bt.castShadow=!ct,_.add(Bt)}let rt=[];function yt(M,U,H,dt,{dark:ct=!1,px:Bt=15,kind:Ot="dept",small:Rt=!1}={}){let Tt=document.createElement("canvas"),vt=Tt.getContext("2d"),Yt=3;vt.font=`700 ${Bt*Yt}px "DM Sans", system-ui, sans-serif`;let se=vt.measureText(M).width,Me=(Rt?7:11)*Yt,qe=(Bt+(Rt?10:13))*Yt,nn=Math.ceil(se+Me*2),On=vt.font;Tt.width=nn+8,Tt.height=qe+8;let yn=Tt.getContext("2d");yn.font=On,yn.fillStyle="rgba(20,30,45,0.14)",yn.beginPath(),yn.roundRect(4,6,nn,qe,qe/2),yn.fill(),yn.fillStyle=ct?"#1B2533":"#FFFFFF",yn.beginPath(),yn.roundRect(4,3,nn,qe,qe/2),yn.fill(),yn.fillStyle=ct?"#FFFFFF":"#1B2533",yn.textAlign="center",yn.textBaseline="middle",yn.fillText(M,4+nn/2,3+qe/2+Yt);let ii=new Xn(Tt);ii.colorSpace=Mn,ii.anisotropy=4;let Jn=new Es(new as({map:ii,depthTest:!1,toneMapped:!1,sizeAttenuation:!1,transparent:!0}));return Jn.position.set(U,H,dt),Jn.renderOrder=30,Jn.userData={wPx:Tt.width/Yt,hPx:Tt.height/Yt,kind:Ot},_.add(Jn),rt.push(Jn),Jn}for(let M of t.aisles)yt(M.halves.N,M.x,1.6,10.4,{kind:"half"}),yt(M.halves.S,M.x,1.6,21.1,{kind:"half"}),yt(String(M.n),M.x,1.6,26.6,{dark:!0,kind:"num",small:!0,px:13});[["Fresh produce",5.5,16],["Dairy & chilled",29,2.2],["Bakery",47,5],["Frozen",47.6,16.5],["Checkouts",26,33],["Butcher \xB7 Fish \xB7 Deli",9,2.6],["Pharmacy",51.5,28.5],["Caf\xE9",49.5,35.5]].forEach(([M,U,H])=>yt(M,U,2,H,{dark:!0,kind:"dept",px:14}));let Lt={dept:0,door:1,half:2,num:3};yt("Entrance",t.entrance.door[0]+1.2,.5,t.entrance.door[1]+2.2,{kind:"door",px:13}),yt("Exit",t.exit.door[0]+1,.5,t.exit.door[1]+2.5,{kind:"door",px:13}),rt.sort((M,U)=>Lt[M.userData.kind]-Lt[U.userData.kind]);let ve=(()=>{let M=document.createElement("canvas");M.width=M.height=128;let U=M.getContext("2d");return U.strokeStyle="#fff",U.lineWidth=15,U.lineCap="round",U.lineJoin="round",U.beginPath(),U.moveTo(34,84),U.lineTo(64,50),U.lineTo(94,84),U.stroke(),new Xn(M)})();function Ce(M,{chev:U=!1,walked:H=null,order:dt=3}={}){let ct=new bn({uniforms:{uSoft:{value:0},uColor:{value:new de(M)},uWalked:{value:new de(H??M)},uWalkedMode:{value:H?1:0},uOpacity:{value:1},uWidth:{value:.6},uCut:{value:-1},uChev:{value:U?1:0},uTime:{value:0},uMap:{value:ve}},vertexShader:`attribute float aSide; attribute vec2 aPerp; uniform float uWidth; varying vec2 vUv;
        void main(){ vec3 p = position + vec3(aPerp.x, 0., aPerp.y) * aSide * uWidth * 0.5; vUv = vec2(aSide * 0.5 + 0.5, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform float uSoft; uniform vec3 uColor; uniform vec3 uWalked; uniform float uWalkedMode; uniform float uOpacity; uniform float uCut; uniform float uChev; uniform float uTime; uniform sampler2D uMap; varying vec2 vUv;
        void main(){ vec3 col = uColor; float a = uOpacity;
          if (vUv.y < uCut) { if (uWalkedMode < 0.5) discard; col = uWalked; }
          if (uChev > 0.5) { float v = fract((vUv.y - uTime) / 1.2); a *= texture2D(uMap, vec2(vUv.x, v)).a; }
          if (uSoft > 0.) a *= smoothstep(0., uSoft, 0.5 - abs(vUv.x - 0.5));
          if (a < 0.01) discard; gl_FragColor = vec4(col, a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,side:Hn,toneMapped:!1});return ct.userData.order=dt,ct}function ht(M,U){let H=Math.max(2,Math.round(U*6)),dt=[],ct=[],Bt=[],Ot=[],Rt=[];for(let vt=0;vt<=H;vt++){let Yt=vt/H,se=M.getPointAt(Yt),Me=M.getPointAt(Math.min(1,Yt+.002)),qe=M.getPointAt(Math.max(0,Yt-.002)),nn=new At(Me.x-qe.x,Me.z-qe.z).normalize();for(let On of[-1,1])dt.push(se.x,0,se.z),ct.push(0,Yt*U),Bt.push(On),Ot.push(-nn.y,nn.x);vt<H&&Rt.push(vt*2,vt*2+1,vt*2+2,vt*2+1,vt*2+3,vt*2+2)}let Tt=new mn;return Tt.setAttribute("position",new ke(dt,3)),Tt.setAttribute("uv",new ke(ct,2)),Tt.setAttribute("aSide",new ke(Bt,1)),Tt.setAttribute("aPerp",new ke(Ot,2)),Tt.setIndex(Rt),Tt}let Ut=new Re;c.add(Ut);let ne=(M,U,H)=>{U.side=Hn;let dt=new Vt(M,U);return dt.rotation.x=-Math.PI/2,dt.position.y=H,dt.renderOrder=6,dt},Et=(()=>{let M=document.createElement("canvas");M.width=M.height=128;let U=M.getContext("2d"),H=U.createRadialGradient(64,64,0,64,64,64);return H.addColorStop(0,"rgba(0,0,0,0.45)"),H.addColorStop(1,"rgba(0,0,0,0)"),U.fillStyle=H,U.fillRect(0,0,128,128),new Xn(M)})(),Qt={route:qs,walked:10338037,me:qs,dest:vo},fe=new le({color:qs,roughness:.35}),ce=new Ge({color:qs,toneMapped:!1}),be=new Re;c.add(be);let ft=new Re;be.add(ft),ft.visible=!1;let Ct=null,I=null;{let M=new Vt(new os(1,64),new Ge({color:gp,transparent:!0,opacity:.16,depthWrite:!1,toneMapped:!1,side:Hn}));M.rotation.x=-Math.PI/2,M.position.y=.035,M.renderOrder=5,ft.add(M);let U=new Vt(new zi(.97,1,64),new Ge({color:gp,transparent:!0,opacity:.7,depthWrite:!1,toneMapped:!1,side:Hn}));U.rotation.x=-Math.PI/2,U.position.y=.036,U.renderOrder=5,ft.add(U)}let ie=new Re;be.add(ie);let Pt=new Ge({color:qs,transparent:!0,opacity:.12,depthWrite:!1,toneMapped:!1}),xt=new Ge({color:qs,transparent:!0,opacity:.45,depthWrite:!1,toneMapped:!1}),V=ne(new os(.75,64),Pt,.04);ie.add(V);let lt=ne(new zi(.72,.75,64),xt,.041);ie.add(lt);let T=ne(new zi(.6,.66,64),new Ge({color:qs,transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),.042);ie.add(T),ie.add(ne(new os(.45,32),new Ge({map:Et,transparent:!0,depthWrite:!1}),.043));let y=new Re;ie.add(y);{let M=new oi;M.moveTo(0,.42),M.lineTo(.3,-.3),M.lineTo(0,-.14),M.lineTo(-.3,-.3),M.closePath();let U=new Ss(M,{depth:.08,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:3});U.rotateX(-Math.PI/2),U.rotateY(Math.PI);let H=new Vt(U,[new le({color:16777215,roughness:.3}),fe]);H.position.y=.12,y.add(H);let dt=new Vt(new gi(M).rotateX(-Math.PI/2).scale(.72,1,.72).rotateY(Math.PI),ce);dt.position.set(0,.235,.01),y.add(dt)}let v=new le({color:vo,emissive:vo,emissiveIntensity:.3,roughness:.3});function P(M){let U=new Re,H=new Re;U.add(H);let dt=new Vt(new Bi(.2,32,24),v);dt.position.y=.38,H.add(dt);let ct=new Vt(new Ws(.14,.38,32),v);if(ct.rotation.x=Math.PI,ct.position.y=.12,H.add(ct),M){let Ot=document.createElement("canvas");Ot.width=Ot.height=64;let Rt=Ot.getContext("2d");Rt.fillStyle="#fff",Rt.beginPath(),Rt.arc(32,32,30,0,7),Rt.fill(),Rt.fillStyle="#E0502F",Rt.font='800 40px "DM Sans", sans-serif',Rt.textAlign="center",Rt.textBaseline="middle",Rt.fillText(String(M),32,35);let Tt=new Xn(Ot);Tt.colorSpace=Mn;let vt=new Es(new as({map:Tt,toneMapped:!1,depthTest:!1}));vt.scale.set(.24,.24,1),vt.position.y=.38,vt.renderOrder=31,H.add(vt)}else{let Ot=new Vt(new Bi(.075,16,12),new Ge({color:16777215}));Ot.position.set(0,.4,.17),H.add(Ot)}let Bt=ne(new zi(.34,.46,48),new Ge({color:Qt.dest,transparent:!0,opacity:.9,toneMapped:!1,depthWrite:!1}),.045);return U.add(Bt),U.userData={inner:H,ring:Bt},c.add(U),U}let L=(()=>{let M=document.createElement("canvas");M.width=64,M.height=512;let U=M.getContext("2d"),H=U.createLinearGradient(0,0,0,512);return H.addColorStop(0,"rgba(47,123,255,0)"),H.addColorStop(.2,"rgba(47,123,255,1)"),H.addColorStop(.8,"rgba(47,123,255,1)"),H.addColorStop(1,"rgba(47,123,255,0)"),U.fillStyle=H,U.fillRect(0,0,64,512),new Xn(M)})(),$=new Re;c.add($);let B=new Ge({map:L,transparent:!0,opacity:.15,depthWrite:!1,toneMapped:!1}),et=new Vt(new mi(1,1),B);et.rotation.x=-Math.PI/2,et.renderOrder=2,$.add(et);let ut=[0,1].map(()=>{let M=new Vt(new mi(1,1),new Ge({color:qs,transparent:!0,opacity:.55,toneMapped:!1,depthWrite:!1}));return M.rotation.x=-Math.PI/2,$.add(M),M});$.visible=!1;let Z="";function Kt(M,U){let H=t.aisles.find(Rt=>M>Rt.x0&&M<Rt.x1&&U>6&&U<25.5),dt=H?H.n+(U<15.75?"N":"S"):"";if(dt===Z||(Z=dt,$.visible=!!H,!H))return;let ct=U<15.75?[6,14.75]:[16.75,25.5],Bt=ct[1]-ct[0],Ot=H.x1-H.x0-.1;et.scale.set(Ot,Bt,1),et.position.set(H.x,.03,(ct[0]+ct[1])/2),[H.x0+.05,H.x1-.05].forEach((Rt,Tt)=>{ut[Tt].scale.set(.035,Bt-1,1),ut[Tt].position.set(Rt,.032,(ct[0]+ct[1])/2)})}let nt=new Re;c.add(nt),nt.visible=!1,nt.add(new pa(new ma(new Be(.3,.42,1.15)),new vr({color:vo})));let St=new Vt(new Be(.3,.42,1.15),new Ge({color:vo,transparent:!0,opacity:.16,depthWrite:!1}));nt.add(St);let Zt=mo(t),Wt=mo(t,.2,.15),Jt=(M,U)=>Wt.free(M,U),pe=[t.entrance.door[0]+1.6,t.entrance.door[1]-1.6],Dt={x:pe[0],z:pe[1],yaw:45},oe=[],X=[],zt=null,ot=M=>g.highlightTargets[M.id]??{x:M.x,y:Math.min(1.4,M.z??1),z:M.y};function wt(M,U){let H=go(Zt,M,U);if(!H)return{r:null,L:1e9};let dt=0;for(let ct=1;ct<H.length;ct++)dt+=Math.hypot(H[ct][0]-H[ct-1][0],H[ct][1]-H[ct-1][1]);return{r:H,L:dt}}function $t(M,U){let H=[...M],dt=[],ct=U;for(;H.length;){let Bt=0,Ot=1e9;H.forEach((Tt,vt)=>{let Yt=Math.hypot(Tt.stand[0]-ct[0],Tt.stand[1]-ct[1]);Yt<Ot&&(Ot=Yt,Bt=vt)});let Rt=H.splice(Bt,1)[0];dt.push(Rt),ct=Rt.stand}return dt}function jt(M,U){let H=[],dt=0,ct=(se,Me)=>Math.atan2(Me[0]-se[0],-(Me[1]-se[1]))*180/Math.PI;for(let se=1;se<M.length&&(dt+=Math.hypot(M[se][0]-M[se-1][0],M[se][1]-M[se-1][1]),se!==M.length-1);se++){let Me=ct(M[se],M[se+1])-ct(M[se-1],M[se]);if(Me=(Me+540)%360-180,Math.abs(Me)<30)continue;let qe=Me>0?"right":"left",nn=M[se+1],On=t.aisles.find(yn=>nn[0]>yn.x0-.3&&nn[0]<yn.x1+.3&&nn[1]>6&&nn[1]<25.5&&Math.abs(M[se+1][0]-M[se][0])<1.2);H.push({at:dt,text:On?`Turn ${qe} into Aisle ${On.n}`:`Turn ${qe}`,dir:qe})}let Bt=ot(U),Ot=M[M.length-2],Rt=M[M.length-1],Tt=(Rt[0]-Ot[0])*(Bt.z-Rt[1])-(Rt[1]-Ot[1])*(Bt.x-Rt[0]),vt=(Rt[0]-Ot[0])*(Bt.x-Rt[0])+(Rt[1]-Ot[1])*(Bt.z-Rt[1]),Yt=Math.abs(vt)>Math.abs(Tt)&&vt>0?"ahead":Tt>0?"right":"left";return H.push({at:dt,text:Yt==="ahead"?`${U.name} is right in front of you`:`${U.name} is on your ${Yt}`,dir:"arrive",side:Yt}),H}function Pe(){Ut.children.forEach(M=>{M.geometry.dispose()}),Ut.clear(),X.forEach(M=>c.remove(M)),X=[],oe=[],zt=null,nt.visible=!1,r&&(r.style.display="none")}function Ze(M,{optimize:U=!0}={}){if(Pe(),!M?.length)return null;let H=[Dt.x,Dt.z],dt=U&&M.length>2?$t(M,H):M,ct=H,Bt=0;for(let Rt of dt){let{r:Tt,L:vt}=wt(ct,Rt.stand);if(!Tt)continue;Tt.length<2&&Tt.push([Rt.stand[0]+.01,Rt.stand[1]]);let Yt=new xr(Tt.map(([On,yn])=>new k(On,.05,yn)),!1,"centripetal",.2),se=Yt.getLength(),Me={casing:Ce(Qt.route),blue:Ce(Qt.route,{walked:Qt.walked}),glass:Ce(Qt.route),chev:Ce(16777215,{chev:!0})};Me.casing.uniforms.uSoft.value=.5,Me.blue.uniforms.uSoft.value=.16;let qe=ht(Yt,se),nn=Object.entries(Me).map(([On,yn],ii)=>{let Jn=new Vt(qe,yn);return Jn.renderOrder=3+ii,Jn.position.y=.045+ii*.004,Jn.frustumCulled=!1,Ut.add(Jn),Jn});oe.push({p:Rt,r:Tt,curve:Yt,len:se,mats:Me,meshes:nn,man:jt(Tt,Rt),from:Bt}),Bt+=se,ct=Rt.stand}if(!oe.length)return null;X=oe.map((Rt,Tt)=>{let vt=P(oe.length>1?Tt+1:0);return vt.position.set(Rt.p.stand[0],0,Rt.p.stand[1]),vt});let Ot=oe[0].curve.getPointAt(.04);return Dt.yaw=Math.atan2(Ot.x-Dt.x,-(Ot.z-Dt.z))/kn,zt={legs:oe,total:Bt,stops:oe.map(Rt=>Rt.p)},{total:Bt,stops:zt.stops,legs:oe.map(Rt=>({p:Rt.p,len:Rt.len}))}}let kt={tx:27,tz:21,dist:70,yaw:0,pitch:35},Se={top:0,bottom:0},te=1,Te=1,We={k:0,target:0},Ae="map";function vn(){let M=kt.pitch*kn,U=kt.yaw*kn;h.position.set(kt.tx+kt.dist*Math.sin(M)*Math.sin(U),kt.dist*Math.cos(M),kt.tz+kt.dist*Math.sin(M)*Math.cos(U)),h.rotation.set(-(Math.PI/2-M),U,0,"YXZ"),h.updateMatrixWorld()}function Ee(){let M=We.target>.5;kt.dist=gn(kt.dist,5,240),kt.pitch=gn(kt.pitch,.5,M?72:66),kt.tx=gn(kt.tx,-4,t.size[0]+4),kt.tz=gn(kt.tz,-4,t.size[1]+4),M&&kt.dist*Math.cos(kt.pitch*kn)<3.2&&(kt.dist=3.2/Math.cos(kt.pitch*kn))}let wn=()=>Te>te?50:40,hi=M=>{let U=2*Math.atan(Math.tan(wn()*kn/2)*te/Te);return M/2/Math.tan(U/2)};function Ki(){let M=wn()*kn,U=2*Math.atan(Math.tan(M/2)*te/Te),H=Math.max(1,Te-Se.top-Se.bottom)/Te,dt=2*Math.atan(Math.tan(M/2)*H);return 1.04*Math.max((t.size[0]+4)*1.16/2/Math.tan(U/2),(t.size[1]+4)*.85/2/Math.tan(dt/2))}let Qi=new va,Fi=new At,er=new Ai(new k(0,1,0),0),xn=new k;function Nn(M,U,H=0){let dt=l.getBoundingClientRect();Fi.set((M-dt.left)/dt.width*2-1,-((U-dt.top)/dt.height)*2+1),Qi.setFromCamera(Fi,h),er.constant=-H;let ct=Qi.ray.intersectPlane(er,xn);return ct?{x:ct.x,z:ct.z}:null}function Fr(M,U,H=22,dt=0){let ct={...kt},Bt=Se.top+H,Ot=Te-Se.bottom-H,Rt=H,Tt=te-Math.max(H,dt);Object.assign(kt,U),h.fov=wn(),h.updateProjectionMatrix();let vt=()=>{vn();let se=1e9,Me=-1e9,qe=1e9,nn=-1e9;for(let[On,yn]of M){xn.set(On,0,yn).project(h);let ii=(xn.x*.5+.5)*te,Jn=(-xn.y*.5+.5)*Te;se=Math.min(se,ii),Me=Math.max(Me,ii),qe=Math.min(qe,Jn),nn=Math.max(nn,Jn)}return{x0:se,x1:Me,y0:qe,y1:nn}};for(let se=0;se<4;se++){let Me=4,qe=400;for(let bd=0;bd<28;bd++){kt.dist=(Me+qe)/2;let kr=vt();kr.x0>=Rt&&kr.x1<=Tt&&kr.y0>=Bt&&kr.y1<=Ot&&kr.x1-kr.x0<=Tt-Rt?qe=kt.dist:Me=kt.dist}kt.dist=qe;let nn=vt(),On=(nn.x0+nn.x1)/2,yn=(nn.y0+nn.y1)/2,ii=l.getBoundingClientRect(),Jn=ii.width/te,Md=ii.height/Te,xc=Nn(ii.left+On*Jn,ii.top+yn*Md),yc=Nn(ii.left+(Rt+Tt)/2*Jn,ii.top+(Bt+Ot)/2*Md);if(!xc||!yc)break;kt.tx+=xc.x-yc.x,kt.tz+=xc.z-yc.z}let Yt={tx:kt.tx,tz:kt.tz,dist:kt.dist,yaw:kt.yaw,pitch:kt.pitch};return Object.assign(kt,ct),vn(),Yt}let ui=null;function R(M,U=700){let H={...kt};M={...kt,...M},M.yaw=H.yaw+Xl(H.yaw,M.yaw),ui={from:H,to:M,t0:performance.now(),ms:U}}let j=new Map,J=null,st={x:0,z:0},K=0,Mt=null,Xt=()=>Ae==="map";l.addEventListener("contextmenu",M=>M.preventDefault());let Nt={yaw:0,pitch:0,zoom:1,last:0,snapping:!1,wasActive:!1},re=new Map,_e=null,Ie=()=>Ae==="run"||Ae==="arrive"||Ae==="leave";function me(M){if(Math.abs(Nt.yaw)<.05&&Math.abs(Nt.pitch)<.05&&Math.abs(Nt.zoom-1)<.005)return M;let U=M.look,H=new k().subVectors(M.pos,U),dt=Math.hypot(H.x,H.z),ct=H.length()||1,Bt=Math.atan2(H.y,dt)+Nt.pitch*kn;Bt=gn(Bt,6*kn,78*kn);let Ot=Math.atan2(H.x,H.z)+Nt.yaw*kn,Rt=gn(ct*Nt.zoom,1.2,60),Tt=se=>new k(U.x+se*Math.cos(Bt)*Math.sin(Ot),U.y+se*Math.sin(Bt),U.z+se*Math.cos(Bt)*Math.cos(Ot)),vt=se=>{for(let Me=.12;Me<=1.0001;Me+=.08){let qe=U.x+(se.x-U.x)*Me,nn=U.y+(se.y-U.y)*Me,On=U.z+(se.z-U.z)*Me;if(nn<5.2&&!Jt(qe,On))return!1}return!0},Yt=Tt(Rt);for(;Rt>1.2&&!vt(Yt);)Rt*=.88,Yt=Tt(Rt);return{...M,pos:Yt}}function $e(){return Math.abs(Nt.yaw)>2||Math.abs(Nt.pitch)>2||Math.abs(Nt.zoom-1)>.05}function rn(M,U){if(!Ie())Nt.yaw=Nt.pitch=0,Nt.zoom=1;else if(!re.size&&(Nt.snapping||U-Nt.last>4e3)){let dt=Math.exp(-M*3);Nt.yaw*=dt,Nt.pitch*=dt,Nt.zoom=1+(Nt.zoom-1)*dt,$e()||(Nt.snapping=!1)}let H=$e();H!==Nt.wasActive&&(Nt.wasActive=H,a({type:"orbit",active:H}))}function an(M){if(l.setPointerCapture(M.pointerId),re.set(M.pointerId,{x:M.clientX,y:M.clientY}),Nt.snapping=!1,Nt.last=performance.now(),re.size===2){let[U,H]=[...re.values()];_e={span:Math.hypot(U.x-H.x,U.y-H.y),cy:(U.y+H.y)/2,ang:Math.atan2(H.y-U.y,H.x-U.x)}}}function qn(M){let U=re.get(M.pointerId);if(!U)return;let H=M.clientX-U.x,dt=M.clientY-U.y;if(U.x=M.clientX,U.y=M.clientY,Nt.last=performance.now(),re.size===1)Nt.yaw-=H*.35,Nt.pitch+=dt*.25;else if(re.size===2&&_e){let[ct,Bt]=[...re.values()],Ot=Math.hypot(ct.x-Bt.x,ct.y-Bt.y),Rt=(ct.y+Bt.y)/2,Tt=Math.atan2(Bt.y-ct.y,Bt.x-ct.x);Ot>10&&(Nt.zoom=gn(Nt.zoom*_e.span/Ot,.4,3.5));let vt=Tt-_e.ang;vt=Math.atan2(Math.sin(vt),Math.cos(vt)),Nt.yaw-=vt/kn,Nt.pitch-=(Rt-_e.cy)*.25,_e={span:Ot,cy:Rt,ang:Tt}}Nt.pitch=gn(Nt.pitch,-60,70),Nt.yaw=(Nt.yaw+540)%360-180}function Xe(M){re.delete(M.pointerId),re.size<2&&(_e=null),Nt.last=performance.now()}l.addEventListener("pointerdown",M=>{if(Ie()){an(M);return}if(Xt()){if(l.setPointerCapture(M.pointerId),ui=null,st={x:0,z:0},j.set(M.pointerId,{x:M.clientX,y:M.clientY,sx:M.clientX,sy:M.clientY}),j.size===1)Mt={t:performance.now(),x:M.clientX,y:M.clientY,moved:!1},J=M.button===2||M.shiftKey||M.ctrlKey||M.altKey?{type:"rot",x:M.clientX,y:M.clientY}:{type:"pan",anchor:Nn(M.clientX,M.clientY),lt:performance.now()};else if(j.size===2){let[U,H]=[...j.values()];Mt&&(Mt.moved=!0),J={type:"two",mode:null,A0:Nn(U.x,U.y),B0:Nn(H.x,H.y),a0:{...U},b0:{...H},cy:(U.y+H.y)/2}}}}),l.addEventListener("pointermove",M=>{if(re.has(M.pointerId)){qn(M);return}let U=j.get(M.pointerId);if(!(!U||!J)){if(U.x=M.clientX,U.y=M.clientY,Mt&&Math.hypot(M.clientX-Mt.x,M.clientY-Mt.y)>6&&(Mt.moved=!0),J.type==="pan"&&j.size===1){if(!J.anchor){J.anchor=Nn(U.x,U.y);return}let H=Nn(U.x,U.y);if(!H)return;let dt=J.anchor.x-H.x,ct=J.anchor.z-H.z,Bt=performance.now(),Ot=Math.max(8,Bt-J.lt);kt.tx+=dt,kt.tz+=ct,Ee(),vn(),st={x:dt/Ot,z:ct/Ot},J.lt=Bt}else if(J.type==="rot")kt.yaw-=(U.x-J.x)*.3,kt.pitch+=(U.y-J.y)*.25,J.x=U.x,J.y=U.y,Ee(),vn();else if(J.type==="two"&&j.size===2){let[H,dt]=[...j.values()];if(!J.mode){let ct=H.y-J.a0.y,Bt=dt.y-J.b0.y,Ot=H.x-J.a0.x,Rt=dt.x-J.b0.x;if(Math.max(Math.hypot(ct,Ot),Math.hypot(Bt,Rt))<10)return;let vt=Math.hypot(J.a0.x-J.b0.x,J.a0.y-J.b0.y),Yt=Math.hypot(H.x-dt.x,H.y-dt.y);J.mode=Math.sign(ct)===Math.sign(Bt)&&Math.abs(ct)>6&&Math.abs(Bt)>6&&Math.abs(Ot)+Math.abs(Rt)<Math.abs(ct)+Math.abs(Bt)&&Math.abs(Yt-vt)<30?"tilt":"pinch",J.cy=(H.y+dt.y)/2}if(J.mode==="tilt"){let ct=(H.y+dt.y)/2;kt.pitch-=(ct-J.cy)*.3,J.cy=ct,Ee(),vn();return}if(!J.A0||!J.B0)return;for(let ct=0;ct<2;ct++){let Bt=Nn(H.x,H.y),Ot=Nn(dt.x,dt.y);if(!Bt||!Ot)return;let Rt=Math.atan2(J.B0.z-J.A0.z,J.B0.x-J.A0.x),vt=Math.atan2(Ot.z-Bt.z,Ot.x-Bt.x)-Rt;vt=Math.atan2(Math.sin(vt),Math.cos(vt)),kt.yaw+=vt/kn;let Yt=Math.hypot(J.B0.x-J.A0.x,J.B0.z-J.A0.z),se=Math.hypot(Ot.x-Bt.x,Ot.z-Bt.z);se>.01&&(kt.dist*=Yt/se),Ee(),vn();let Me=Nn((H.x+dt.x)/2,(H.y+dt.y)/2);if(!Me)return;kt.tx+=(J.A0.x+J.B0.x)/2-Me.x,kt.tz+=(J.A0.z+J.B0.z)/2-Me.z,Ee(),vn()}}}});let xe=M=>{if(re.has(M.pointerId)){Xe(M);return}if(j.has(M.pointerId)){if(j.delete(M.pointerId),j.size===1){let[U]=[...j.values()];J={type:"pan",anchor:Nn(U.x,U.y),lt:performance.now()},st={x:0,z:0};return}if(j.size===0){if(J?.type==="pan"&&performance.now()-J.lt>60&&(st={x:0,z:0}),J=null,Mt&&!Mt.moved&&performance.now()-Mt.t<350){let U=performance.now();if(U-K<300){let H=Nn(M.clientX,M.clientY);H&&R({tx:H.x,tz:H.z,dist:kt.dist*.5},450),K=0,clearTimeout(Cn)}else{K=U;let H=M.clientX,dt=M.clientY;Cn=setTimeout(()=>Je(H,dt),260)}}Mt=null}}},Cn=0;l.addEventListener("pointerup",xe),l.addEventListener("pointercancel",xe),l.addEventListener("wheel",M=>{if(Ie()){M.preventDefault(),Nt.zoom=gn(Nt.zoom*Math.exp(M.deltaY*.0015),.4,3.5),Nt.last=performance.now();return}if(!Xt())return;M.preventDefault(),ui=null,M.ctrlKey;let U=Nn(M.clientX,M.clientY);kt.dist*=Math.exp(M.deltaY*(M.ctrlKey?.01:.0015)),Ee(),vn();let H=Nn(M.clientX,M.clientY);U&&H&&(kt.tx+=U.x-H.x,kt.tz+=U.z-H.z,Ee(),vn())},{passive:!1});function Je(M,U){let H=null;if(We.k<.5){let dt=l.getBoundingClientRect();Fi.set((M-dt.left)/dt.width*2-1,-((U-dt.top)/dt.height)*2+1),Qi.setFromCamera(Fi,h);let ct=Qi.intersectObject(z,!1)[0];if(ct){let Bt=b.find(Ot=>ct.faceIndex>=Ot.from&&ct.faceIndex<Ot.to);Bt&&(H={kind:Bt.kind,g:Bt.g,f:Bt.f,x:ct.point.x,z:ct.point.z})}}if(!H){let dt=Nn(M,U,We.k>.5?1:0);dt&&(H={kind:"floor",x:dt.x,z:dt.z})}H&&a({type:"pick",hit:H})}let In={pos:new k,look:new k,up:new k(0,1,0),fov:40},zn=null,Yn=0,cn=0,Fe=0,di=2,Bn=!1,on=0,ni=1.35;function Zn(){return{pos:h.position.clone(),look:new k(0,0,-1).applyQuaternion(h.quaternion).multiplyScalar(kt.dist||10).add(h.position),up:new k(0,1,0).applyQuaternion(h.quaternion),fov:h.fov}}function nr(){let M={...kt},U=h.position.clone(),H=h.quaternion.clone();vn();let dt=Zn();return dt.look.set(kt.tx,0,kt.tz),dt.fov=wn(),h.position.copy(U),h.quaternion.copy(H),Object.assign(kt,M),dt}function As(M,U){let H=M.len,dt=gn(U/H,0,1),ct=M.curve.getPointAt(dt),Bt=M.curve.getPointAt(Math.min(1,dt+.6/H)),Ot=new k(Bt.x-ct.x,0,Bt.z-ct.z);if(Ot.lengthSq()<1e-6){let vt=M.curve.getPointAt(Math.max(0,dt-.6/H));Ot.set(ct.x-vt.x,0,ct.z-vt.z)}Ot.lengthSq()<1e-6&&Ot.set(0,0,-1),Ot.normalize();let Rt=3.6;for(;Rt>.9;Rt-=.2){let vt=!0;for(let Yt=.4;Yt<=Rt;Yt+=.2)if(!Jt(ct.x-Ot.x*Yt,ct.z-Ot.z*Yt)){vt=!1;break}if(vt)break}let Tt=Te>te;return{pos:new k(ct.x-Ot.x*Rt,2.9+(3.6-Rt)*.35,ct.z-Ot.z*Rt),look:new k(ct.x+Ot.x*4.5,.35,ct.z+Ot.z*4.5),up:new k(0,1,0),fov:Tt?62:50}}function Vi(M){let U=ot(M.p),H=M.p.stand,dt=U.x-H[0],ct=U.z-H[1],Bt=Math.hypot(dt,ct)||1,Ot=M.r,Rt=Ot[Ot.length-2]??H,Tt=Ot[Ot.length-1],vt=Math.hypot(Tt[0]-Rt[0],Tt[1]-Rt[1])||1;return{ht:U,st:H,ux:dt/Bt,uz:ct/Bt,wx:(Tt[0]-Rt[0])/vt,wz:(Tt[1]-Rt[1])/vt}}function bo(M){let{st:U,ux:H,uz:dt,wx:ct,wz:Bt}=Vi(M),Ot=null;for(let Rt of[1,-1]){let Tt=-dt*Rt,vt=H*Rt,Yt=1.9;for(;Yt>.5&&!Jt(U[0]-H*Yt+Tt*2.6,U[1]-dt*Yt+vt*2.6);)Yt-=.15;let se=Yt+(Tt*ct+vt*Bt)*.3;(!Ot||se>Ot.score)&&(Ot={tx:Tt,tz:vt,across:Yt,score:se})}return Ot}function Eo(M){let{ht:U,st:H,ux:dt,uz:ct}=Vi(M),{tx:Bt,tz:Ot,across:Rt}=bo(M),Tt=Te>te;return{pos:new k(H[0]-dt*Rt+Bt*2.6,2.05,H[1]-ct*Rt+Ot*2.6),look:new k(U.x-Bt*.5,Math.max(.75,U.y-.1),U.z-Ot*.5),up:new k(0,1,0),fov:Tt?70:56}}function ir(M,U,H,dt=4){let ct=new k().lerpVectors(M.pos,U.pos,H);return ct.y+=Math.sin(Math.PI*H)*dt*(1-H),{pos:ct,look:new k().lerpVectors(M.look,U.look,H),up:new k().lerpVectors(M.up,U.up,Math.min(1,H*1.4)).normalize(),fov:M.fov+(U.fov-M.fov)*H}}function sr(M){h.near=.05,h.far=400,h.position.copy(M.pos),h.up.copy(M.up),h.fov=M.fov,h.updateProjectionMatrix(),h.lookAt(M.look),In.look.copy(M.look)}function Si(M){Ae=M,Yn=performance.now(),a({type:"mode",mode:M})}function E(M,U,H=1){let dt=M.len,ct=gn(U/dt,0,1),Bt=M.curve.getPointAt(ct),Ot=M.curve.getPointAt(Math.min(1,ct+.5/dt)),Rt=M.curve.getPointAt(Math.max(0,ct-.5/dt));Dt.x=Bt.x,Dt.z=Bt.z;let Tt=Ot.x-Rt.x,vt=Ot.z-Rt.z;if(Math.hypot(Tt,vt)>.001){let Yt=Math.atan2(Tt,-vt)/kn;Dt.yaw+=Xl(Dt.yaw,Yt)*H}}function O(M,U){let H=M.len-U,dt=zt.total-M.from-U,ct=M.man[on];for(;ct&&ct.dir!=="arrive"&&ct.at-U<-.5;)on++,ct=M.man[on];if(!ct)return;let Bt=ct.at-U,Ot,Rt;ct.dir==="arrive"?(Ot=H>3?`Straight on \xB7 ${Math.round(H)} m`:ct.text,Rt=H<3?"arrive":"straight"):(Ot=Bt>2.5?`In ${Math.round(Bt)} m, ${ct.text.charAt(0).toLowerCase()+ct.text.slice(1)}`:ct.text,Rt=Bt<6?ct.dir:"straight"),a({type:"guide",text:Ot,dir:Rt,left:Math.max(0,H),total:Math.max(0,dt),leg:cn,legs:oe.length,p:M.p})}function q(){return zt?(zn=Zn(),cn=0,Fe=0,on=0,I&&(I.target=0),Bn=!1,We.target=1,E(oe[0],0),Si("toRun"),O(oe[0],0),!0):!1}function gt(){Ae!=="arrive"||cn>=oe.length-1||(nt.visible=!1,r&&(r.style.display="none"),zn=Zn(),cn++,Fe=0,on=0,I&&(I.target=0),Si("leave"),O(oe[cn],0))}function _t(M=!1){zn=Zn(),nt.visible=!1,r&&(r.style.display="none"),We.target=M?1:0;let U=hi(26);Object.assign(kt,{tx:Dt.x,tz:Dt.z-4,dist:U,pitch:Math.max(kt.pitch,35)}),Ee(),Si("toMap")}function Ft(){if(!zt)return;let M=oe[0].r[0];Dt.x=M[0],Dt.z=M[1],zn=Zn(),cn=0,Fe=0,on=0,I&&(I.target=0),nt.visible=!1,r&&(r.style.display="none"),Si("leave"),O(oe[0],0)}function qt(M){let U=ot(M.p),H=M.p.stand,dt=Math.atan2(U.x-H[0],U.z-H[1])-Math.PI/2;nt.position.set(U.x,U.y,U.z),nt.rotation.y=dt,nt.visible=!0}let It=performance.now(),ge=null,bt=null;function ae(){ge?.dispose?.(),ge=null,bt=null,s&&(ge=new Sa(o),ge.addPass(new wa(c,h)),bt=new wr(c,h,te,Te),bt.updateGtaoMaterial({radius:.35,distanceExponent:1.5,thickness:1,scale:1.2,samples:12}),ge.addPass(bt),ge.addPass(new Ta),ge.setSize(te,Te))}let ye=-1,ee=2;function je(M){We.k=M;let U=Math.max(.001,M),H=Math.max(.001,1-M);m.scale.y=U,m.visible=M>.003,z.scale.y=H,z.visible=M<.997,D.opacity=1-M,N.visible=M<.997,G.forEach(([dt,ct])=>dt.opacity=ct*(1-M)),_.visible=M<.997,_.children.forEach(dt=>{dt.isMesh&&dt!==N&&dt!==z&&!G.some(([ct])=>ct===dt.material)&&(dt.scale.y=H)}),u.intensity=.55+.2*(1-M),f.intensity=1.45+.25*M,c.environmentIntensity=.7-.2*M,o.toneMappingExposure=.9-.05*M,Math.abs(M-ye)>1e-4&&(ee=2,ye=M)}function fn(){let M=We.k<.4,U=Te/(2*h.position.distanceTo(xn.set(kt.tx,0,kt.tz))*Math.tan(h.fov*kn/2)),H=2*Math.tan(h.fov*kn/2)/Te,dt=U>15,ct=1-We.k/.4,Bt=[];for(let Ot of rt){let Rt=Ot.userData,Tt=M;if(Rt.kind==="half"&&(Tt&&=dt),Rt.kind==="num"&&(Tt&&=!dt&&U>3),Tt)if(xn.copy(Ot.position).project(h),xn.z>1)Tt=!1;else{let vt=(xn.x*.5+.5)*te,Yt=(-xn.y*.5+.5)*Te,se=[vt-Rt.wPx/2-3,Yt-Rt.hPx/2-2,vt+Rt.wPx/2+3,Yt+Rt.hPx/2+2];Bt.some(Me=>se[0]<Me[2]&&se[2]>Me[0]&&se[1]<Me[3]&&se[3]>Me[1])?Tt=!1:Bt.push(se)}Ot.visible=Tt,Tt&&(Ot.scale.set(Rt.wPx*H,Rt.hPx*H,1),Ot.material.opacity=ct)}}let Pn=!0;function ei(M){if(requestAnimationFrame(ei),!Pn){It=M;return}let U=Math.min(.1,(M-It)/1e3);It=M;let H=(M-Yn)/1e3;if(rn(U,M),Ae==="map"&&(Math.abs(We.k-We.target)>.001?je(We.k+(We.target-We.k)*(1-Math.exp(-U*3.2))):We.k!==We.target&&je(We.target)),Ae==="map"){if(ui){let vt=gn((M-ui.t0)/ui.ms,0,1),Yt=v1(vt);for(let se of["tx","tz","dist","yaw","pitch"])kt[se]=ui.from[se]+(ui.to[se]-ui.from[se])*Yt;Ee(),vt>=1&&(ui=null)}else if(!J&&Math.abs(st.x)+Math.abs(st.z)>1e-5){kt.tx+=st.x*U*1e3,kt.tz+=st.z*U*1e3;let vt=Math.exp(-U*5);st.x*=vt,st.z*=vt,Math.abs(st.x)+Math.abs(st.z)<2e-4&&(st={x:0,z:0}),Ee()}h.fov=wn(),h.near=gn(kt.dist*.04,.05,6),h.far=kt.dist*3+200,h.updateProjectionMatrix(),vn()}else if(Ae==="toRun"){let vt=gn(H/2.8,0,1),Yt=Ys(vt);sr(ir(zn,As(oe[0],0),Yt)),je(Math.max(We.k,Ys(gn(vt*1.25,0,1)))),vt>=1&&Si("run")}else if(Ae==="run"||Ae==="leave"){let vt=oe[cn];if(Ae==="leave"){let Yt=gn(H/1.4,0,1);We.k<1&&je(Math.min(1,We.k+U*2)),sr(ir(zn,As(vt,0),Ys(Yt),.6)),E(vt,0,.2),Yt>=1&&Si("run")}else{if(I){let Me=Math.min(vt.len,I.target);Fe+=(Me-Fe)*(1-Math.exp(-U*3)),Me>=vt.len-.01&&vt.len-Fe<.08&&(Fe=vt.len)}else Bn||(Fe=Math.min(vt.len,Fe+ni*di*U));if(E(vt,Fe,I&&I.yaw!=null?0:.25),I&&I.yaw!=null&&(Dt.yaw+=Xl(Dt.yaw,I.yaw)*Math.min(1,U*8)),Ct){Ct.k=Math.min(1,Ct.k+U*1.1);let Me=Ys(Ct.k);Dt.x+=Ct.x*Me,Dt.z+=Ct.z*Me}let Yt=me(As(vt,Fe)),se=1-Math.exp(-U*(re.size?10:4));h.position.lerp(Yt.pos,se),In.look.lerp(Yt.look,se),h.up.set(0,1,0),h.fov+=(Yt.fov-h.fov)*se,h.updateProjectionMatrix(),h.lookAt(In.look),O(vt,Fe),Fe>=vt.len-.001&&(zn=Zn(),qt(vt),Si("arrive"),a({type:"arrive",p:vt.p,leg:cn,legs:oe.length,last:cn===oe.length-1}))}vt.meshes.forEach(Yt=>Yt.material.uniforms.uCut.value=Fe-.3),oe.forEach((Yt,se)=>{se<cn&&Yt.meshes.forEach(Me=>Me.material.uniforms.uCut.value=1e6)})}else if(Ae==="arrive"){let vt=oe[cn],Yt=gn(H/1.6,0,1);sr(ir(zn,me(Eo(vt)),Ys(Yt),.5));let{ht:se,st:Me}=Vi(vt),qe=vt.sd??=bo(vt),nn=Ys(gn(H/.8,0,1));Dt.x=Me[0]-qe.tx*.7*nn,Dt.z=Me[1]-qe.tz*.7*nn,Dt.yaw+=Xl(Dt.yaw,Math.atan2(se.x-Dt.x,-(se.z-Dt.z))/kn)*.12,St.material.opacity=.2+.18*Math.sin(M/220);let On=1+.05*Math.sin(M/220);nt.scale.set(On,On,On),r&&Yt>.55&&(xn.set(se.x,se.y+.42,se.z).project(h),r.style.display="block",r.style.transform=`translate(${(xn.x*.5+.5)*te}px, ${(-xn.y*.5+.5)*Te}px) translate(-50%, -100%)`)}else if(Ae==="toMap"){let vt=gn(H/2.2,0,1),Yt=Ys(vt);sr(ir(zn,nr(),Yt,3)),We.target===0&&je(Math.min(We.k,1-Ys(gn(vt*1.2,0,1)))),vt>=1&&(Si("map"),en())}be.position.set(Dt.x,0,Dt.z),y.rotation.y=Math.PI-Dt.yaw*kn;let dt=Ae==="map"||Ae==="toMap"?gn(h.position.distanceTo(be.position)*.045,1,3.4):1;ie.scale.setScalar(ie.scale.x+(dt-ie.scale.x)*Math.min(1,U*6));let ct=M/1400%1;T.scale.setScalar(.9+ct*1.1),T.material.opacity=.5*(1-ct),Kt(Dt.x,Dt.z),X.forEach((vt,Yt)=>{let se=oe[Yt],Me=ot(se.p),qe=We.k>.5,nn=Ae==="map"||Ae==="toMap"?gn(h.position.distanceTo(vt.position)*.05,1,9):1;vt.userData.inner.position.set(qe?Me.x-se.p.stand[0]:0,(qe?2:.3)+Math.sin(M/300+Yt)*.08*nn,qe?Me.z-se.p.stand[1]:0),vt.userData.inner.scale.setScalar(nn),vt.userData.inner.rotation.y+=U,vt.userData.ring.scale.setScalar(Math.min(nn,1.6)),vt.visible=!(Ae==="arrive"&&Yt===cn)&&!((Ae==="run"||Ae==="leave"||Ae==="arrive")&&Yt<cn)});let Bt=We.k,Ot=Ae==="map"||Ae==="toMap"?gn(h.position.distanceTo(xn.set(kt.tx,0,kt.tz))*.016,.62,1.5):.62,Rt=M/1e3;oe.forEach(vt=>{let Yt=vt.mats;Yt.casing.uniforms.uOpacity.value=.26*(1-Bt),Yt.casing.uniforms.uWidth.value=Ot*2.8,Yt.blue.uniforms.uOpacity.value=.9*(1-Bt),Yt.blue.uniforms.uWidth.value=Ot,Yt.glass.uniforms.uOpacity.value=.5*Bt,Yt.glass.uniforms.uWidth.value=Math.max(.6,Ot*.9),Yt.chev.uniforms.uOpacity.value=.95*Bt,Yt.chev.uniforms.uWidth.value=.46,Yt.chev.uniforms.uTime.value=Rt*.9,vt.meshes.forEach(se=>se.visible=se.material.uniforms.uOpacity.value>.01)});let Tt=h.position.y<4.4;if(g.ceiling.visible=We.k>.98&&Tt,A&&(A.visible=Tt||We.k<.98),We.k>.5)for(let vt of w)vt.getWorldPosition(xn),vt.visible=xn.distanceTo(h.position)>3.2;fn(),ee>0&&(o.shadowMap.needsUpdate=!0,ee--),ge&&We.k>.5?ge.render():o.render(c,h),a({type:"frame",yaw:kt.yaw,pitch:kt.pitch})}function en(){oe.forEach(M=>M.meshes.forEach(U=>U.material.uniforms.uCut.value=-1))}function Tn(){te=Math.max(1,i.clientWidth),Te=Math.max(1,i.clientHeight),o.setSize(te,Te),h.aspect=te/Te,(Se.top||Se.bottom)&&h.setViewOffset(te,Te,0,(Se.bottom-Se.top)/2,te,Te),h.updateProjectionMatrix(),ge?.setSize(te,Te),bt?.setSize?.(te,Te)}return new ResizeObserver(Tn).observe(i),Tn(),ae(),je(0),h.fov=wn(),kt.dist=Ki(),Ee(),vn(),requestAnimationFrame(ei),{S:t,built:g,camera:h,renderer:o,user:Dt,get mode(){return Ae},get style(){return We.target},get rig(){return kt},setInsets(M,U){Se={top:M,bottom:U};let H=(U-M)/2;h.setViewOffset(te,Te,0,H,te,Te),h.updateProjectionMatrix()},setStyle(M){We.target=M?1:0,M&&R({pitch:Math.max(kt.pitch,50),dist:Math.min(kt.dist,hi(60))},900)},set2D(M){R({pitch:M?.5:45},650)},northUp(){R({yaw:0},500)},zoom(M){R({dist:kt.dist*M},350)},overview(M){let U=Fr(t.footprint,{tx:27,tz:20,dist:100,yaw:0,pitch:35},14);M?(Object.assign(kt,U),Ee(),vn()):R(U,900)},recenter(){R({tx:Dt.x,tz:Dt.z-3,dist:hi(22),pitch:45},800)},focusPoint(M,U,H=24){R({tx:M,tz:U,dist:hi(H),pitch:Math.max(35,kt.pitch)},800)},fitRoute(){if(!zt)return;let M=[[Dt.x,Dt.z]];zt.legs.forEach(U=>U.r.forEach(H=>M.push(H))),R(Fr(M,{tx:kt.tx,tz:kt.tz,dist:60,yaw:0,pitch:32},34,72),900)},setActive(M){Pn=M,M&&(It=performance.now(),Tn())},exitNow(){Ae="map",We.target=0,je(0),nt.visible=!1,r&&(r.style.display="none"),en()},recenterRun(){Nt.snapping=!0},setTheme(M){Object.assign(Qt,M),[Pt,xt,T.material,fe,ce].forEach(U=>U.color.set(Qt.me)),v.color.set(Qt.dest),v.emissive.set(Qt.dest),X.forEach(U=>U.userData.ring.material.color.set(Qt.dest)),oe.forEach(U=>{["casing","blue","glass"].forEach(H=>U.mats[H].uniforms.uColor.value.set(Qt.route)),U.mats.blue.uniforms.uWalked.value.set(Qt.walked)})},setConfidence(M){ft.visible=!!M,M&&ft.scale.set(M,1,M)},driftOff(M=4){if(Ae!=="run"||!zt)return!1;let U=oe[cn],H=U.curve.getTangentAt(gn(Fe/U.len,0,1));return Ct={x:-H.z*M,z:H.x*M,k:0},Bn=!0,!0},rerouteHere(){if(!zt)return null;let M=zt.stops.slice(cn);Ct=null,Bn=!1,nt.visible=!1,Ae="map";let U=Ze(M,{optimize:!1});return U&&q(),U},setManual(M){I=M?{target:0,yaw:null}:null},stepBy(M){!I||Ae!=="run"||!zt||(I.target=Math.min(oe[cn].len,Math.max(I.target,Fe)+M))},nextTurn(){if(!I||Ae!=="run"||!zt)return;let M=oe[cn],U=M.man.find(H=>H.dir!=="arrive"&&H.at>Math.max(Fe,I.target)+1);I.target=U?Math.min(M.len,U.at+1.5):M.len},setWalkYaw(M){I&&(I.yaw=M)},get routeYaw(){if(!zt||!oe[cn])return Dt.yaw;let M=oe[cn],U=M.curve.getTangentAt(gn(Fe/M.len,0,1));return Math.atan2(U.x,-U.z)/kn},get legIndex(){return cn},get paused(){return Bn},setRoute:Ze,clearRoute:Pe,startRun:q,nextLeg:gt,toMap:_t,replay:Ft,pause(M){return Bn=M??!Bn,Bn},setSpeed(M){di=M},setUser(M,U,H){Dt.x=M,Dt.z=U,H!==void 0&&(Dt.yaw=H)},resetUser(){Dt.x=pe[0],Dt.z=pe[1],Dt.yaw=45},setQuality(M){s=M!=="lite",o.setPixelRatio(Math.min(devicePixelRatio,s?2:1.5)),Tn(),ae()},get quality(){return s?"high":"lite"},project(M,U,H){return xn.set(M,U,H).project(h),{x:(xn.x*.5+.5)*te,y:(-xn.y*.5+.5)*Te,vis:xn.z<1}}}}var Ku=i=>new oi(i.map(([t,e])=>new At(t,-e))),xp=i=>new gi(Ku(i)).rotateX(-Math.PI/2),Ju=i=>{let t=0,e=0;return i.forEach(n=>{t+=n[0],e+=n[1]}),[t/i.length,e/i.length]};function ql(i,{srgb:t=!0,aniso:e=8}={}){let n=new Xn(i);return t&&(n.colorSpace=Mn),n.anisotropy=e,n}var yp=i=>{let t=new de(i),e={};return t.getHSL(e),new de().setHSL(e.h,Math.min(1,e.s*1.35+.08),e.l*.78)};function Zs(i,t,e,n=0,s=0){i.beginPath(),t.forEach(([r,a],o)=>o?i.lineTo((r-n)*e,(a-s)*e):i.moveTo((r-n)*e,(a-s)*e)),i.closePath()}function _1(i){let[e,n]=i.site,s=document.createElement("canvas");s.width=Math.round(e*6),s.height=Math.round(n*6);let r=s.getContext("2d");r.fillStyle="#DCE6D3",r.fillRect(0,0,s.width,s.height);for(let o=0;o<900;o++)r.fillStyle=`rgba(120,150,100,${.03+Math.random()*.05})`,r.beginPath(),r.arc(Math.random()*s.width,Math.random()*s.height,2+Math.random()*6,0,7),r.fill();let a=i.parking;r.save(),r.lineJoin="round",r.strokeStyle="#E9E6DF",r.lineWidth=14*6,Zs(r,i.footprint,6),r.stroke(),r.restore();for(let o of a.zones)r.fillStyle="#B9BFC7",r.beginPath(),r.roundRect(o.x0*6,o.y0*6,(o.x1-o.x0)*6,(o.y1-o.y0)*6,4*6),r.fill();for(let o of a.roads)r.strokeStyle=o.main?"#8C95A1":"#B3B9C2",r.lineWidth=o.w*6,r.lineJoin="round",r.lineCap="square",r.beginPath(),o.pts.forEach(([l,c],h)=>h?r.lineTo(l*6,c*6):r.moveTo(l*6,c*6)),r.stroke();for(let o of a.roads)r.strokeStyle=o.main?"#F4F4F4":"rgba(255,255,255,.8)",r.lineWidth=.18*6,r.setLineDash([2.5*6,2.5*6]),r.beginPath(),o.pts.forEach(([l,c],h)=>h?r.lineTo(l*6,c*6):r.moveTo(l*6,c*6)),r.stroke();r.setLineDash([]);for(let o of a.spots){let l=o.x*6,c=o.y*6,h=o.w*6,d=o.d*6;o.type!=="standard"&&(r.fillStyle=o.type==="accessible"?"rgba(47,123,255,.55)":o.type==="ev"?"rgba(22,164,135,.55)":"rgba(242,169,59,.55)",r.fillRect(l,c,h,d)),r.strokeStyle="#F7F7F7",r.lineWidth=.12*6,r.strokeRect(l,c,h,d),o.type!=="standard"&&(r.fillStyle="#fff",r.font=`800 ${1.1*6}px "DM Sans", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(o.type==="ev"?"EV":o.type==="accessible"?"\u267F":"F",l+h/2,c+d/2))}r.font=`800 ${7*6}px "DM Sans", sans-serif`,r.textAlign="center",r.textBaseline="middle";for(let o of a.zones){let l=(o.x0+o.x1)/2,h=o.x1-o.x0<40?[[l,60],[l,140]]:[[o.x0+40,246],[o.x1-40,246]];for(let[d,u]of h)r.fillStyle="rgba(255,255,255,.75)",r.fillText(o.id,d*6,u*6)}for(let o of a.extras)if(o.type==="crossing"){let[[l,c],[h,d]]=o.pts,u=Math.hypot(h-l,d-c),f=Math.atan2(d-c,h-l);r.save(),r.translate(l*6,c*6),r.rotate(f),r.fillStyle="#FFFFFF";for(let g=0;g<u;g+=1)r.fillRect(g*6,-2*6,.5*6,4*6);r.restore()}for(let o of a.extras)o.type==="dropoff"&&(r.fillStyle="#F2DE9C",r.beginPath(),r.roundRect(o.x*6,o.y*6,o.w*6,o.d*6,2*6),r.fill(),r.fillStyle="#7A5A12",r.font=`800 ${2.4*6}px "DM Sans", sans-serif`,r.fillText("DROP-OFF \xB7 TAXI",(o.x+o.w/2)*6,(o.y+o.d/2)*6));return s}function M1(i,t){let n=document.createElement("canvas");n.width=Math.round((t.x1-t.x0)*8),n.height=Math.round((t.y1-t.y0)*8);let s=n.getContext("2d"),r=(h,d)=>{Zs(s,h,8,t.x0,t.y0),s.fillStyle=d,s.fill()};r(i.footprint,"#D9D5CB");let a=[i.streetOuter,...i.passages.map(h=>h.poly),...i.entPass.map(h=>h.poly)];s.save(),s.beginPath();for(let h of a)h.forEach(([d,u],f)=>f?s.lineTo((d-t.x0)*8,(u-t.y0)*8):s.moveTo((d-t.x0)*8,(u-t.y0)*8)),s.closePath();s.fillStyle="#F4F2EC",s.fill("nonzero"),s.restore(),r(i.island,"#D9D5CB");for(let h of i.passages)r(h.poly,"#F4F2EC");let o=i.areas.find(h=>h.type==="foodcourt");r(o.poly,"#F3E9D8"),r(i.court,"#EFE6D4"),s.save(),Zs(s,i.footprint,8,t.x0,t.y0),s.clip(),s.strokeStyle="rgba(160,150,130,.16)",s.lineWidth=1;for(let h=Math.ceil(t.x0/1.5)*1.5;h<t.x1;h+=1.5)s.beginPath(),s.moveTo((h-t.x0)*8,0),s.lineTo((h-t.x0)*8,n.height),s.stroke();for(let h=Math.ceil(t.y0/1.5)*1.5;h<t.y1;h+=1.5)s.beginPath(),s.moveTo(0,(h-t.y0)*8),s.lineTo(n.width,(h-t.y0)*8),s.stroke();s.restore(),s.save(),Zs(s,i.court,8,t.x0,t.y0),s.clip(),s.strokeStyle="rgba(176,150,105,.35)",s.lineWidth=2;for(let h=0;h<6;h++){let[d,u]=[134,100];s.beginPath(),s.ellipse((d-t.x0)*8,(u-t.y0)*8,(7+h*3)*8,(6+h*2.4)*8,0,0,7),s.stroke()}s.restore();let l=i.market;Zs(s,l.footprint,8,t.x0,t.y0),s.fillStyle="#FBFAF6",s.fill(),s.fillStyle="#CFC9BC";for(let h of l.gondolas){let d=Math.min(h.a[0],h.b[0]),u=Math.max(h.a[0],h.b[0]),f=Math.min(h.a[1],h.b[1]),g=Math.max(h.a[1],h.b[1]);s.fillRect((d-t.x0)*8,(f-t.y0)*8,(u-d)*8,(g-f)*8)}let c={fridge:"#BCD6F0",freezer:"#BFE2EE",chest:"#BFE2EE",produceWall:"#C3E2B6",produceTable:"#CDE6BE",counter:"#F0C6C2",bakeryCounter:"#EFD5B2",breadRack:"#E4C9A2",checkout:"#CED4DC",selfCheckout:"#CED4DC"};for(let h of l.fixtures){let d=c[h.type];d&&(s.save(),s.translate((h.c[0]-t.x0)*8,(h.c[1]-t.y0)*8),s.rotate(-(h.rot||0)*Math.PI/180),s.fillStyle=d,s.fillRect(-h.w/2*8,-h.d/2*8,h.w*8,h.d*8),s.restore())}return n}function b1(){let i=document.createElement("canvas");i.width=256,i.height=256;let t=i.getContext("2d");t.fillStyle="#FFFFFF",t.fillRect(0,0,256,256);let e=t.createLinearGradient(0,70,0,256);e.addColorStop(0,"#9FB0C2"),e.addColorStop(1,"#C9D4DF"),t.fillStyle=e,t.fillRect(6,72,244,184),t.fillStyle="rgba(255,255,255,.35)",t.beginPath(),t.moveTo(30,256),t.lineTo(110,72),t.lineTo(140,72),t.lineTo(60,256),t.fill(),t.fillStyle="#EDEDED";for(let s of[0,126,250])t.fillRect(s,72,6,184);t.fillRect(0,66,256,8);let n=ql(i);return n.wrapS=n.wrapT=Ci,n}function ju(i,t,e){let n=document.createElement("canvas");n.width=e?768:512,n.height=112;let s=n.getContext("2d");s.fillStyle="#16202E",s.fillRect(0,0,n.width,n.height),s.fillStyle=t,s.fillRect(0,n.height-12,n.width,12);let r=52;for(s.font=`800 ${r}px "DM Sans", sans-serif`;s.measureText(i).width>n.width-40&&r>20;)r-=2,s.font=`800 ${r}px "DM Sans", sans-serif`;return s.fillStyle="#FFFFFF",s.textAlign="center",s.textBaseline="middle",s.fillText(i,n.width/2,n.height/2-4),ql(n,{aniso:4})}function _p(i,{shadows:t=!0}={}){let e=new Re;e.name="mall";let[n,s]=i.site,r=new Vt(new mi(n+400,s+400).rotateX(-Math.PI/2),new le({color:14016715,roughness:1}));r.position.set(n/2,-.02,s/2),r.receiveShadow=!0,e.add(r);let a=new le({map:ql(_1(i)),roughness:.95});a.map.anisotropy=8;let o=new Vt(new mi(n,s).rotateX(-Math.PI/2),a);o.position.set(n/2,0,s/2),o.receiveShadow=!0,o.name="site",e.add(o);let l=1e9,c=-1e9,h=1e9,d=-1e9;i.footprint.forEach(([V,lt])=>{l=Math.min(l,V),c=Math.max(c,V),h=Math.min(h,lt),d=Math.max(d,lt)});let u={x0:l-1,y0:h-1,x1:c+1,y1:d+1},f=xp(i.footprint);{let V=f.attributes.position,lt=new Float32Array(V.count*2);for(let T=0;T<V.count;T++)lt[T*2]=(V.getX(T)-u.x0)/(u.x1-u.x0),lt[T*2+1]=1-(V.getZ(T)-u.y0)/(u.y1-u.y0);f.setAttribute("uv",new Ln(lt,2))}let g=new le({map:ql(M1(i,u)),roughness:.35,envMapIntensity:.6}),x=new Vt(f,g);x.position.y=.02,x.receiveShadow=!0,x.name="floor",e.add(x);let m=new Re;m.name="tall",e.add(m);let p=b1(),A={},w={},_=V=>w[V]??=new le({color:yp(V),roughness:.85}),W=(V,lt)=>{let T=V+lt;if(!A[T]){let y=p.clone();y.needsUpdate=!0,y.repeat.set(1/4.2,1/lt),A[T]=new le({color:yp(V).lerp(new de("#FFFFFF"),.12),map:y,roughness:.55})}return A[T]},D=[],N=new Re;N.name="signs",e.add(N);for(let V of i.units){if(V.supermarket)continue;let lt=V.anchor?6.2:4.4,T=i.categories[V.cat].color,y=new Ss(Ku(V.poly),{depth:lt,bevelEnabled:!1}).rotateX(-Math.PI/2),v=new Vt(y,[_(T),W(T,lt)]);v.castShadow=t,v.receiveShadow=!0,v.userData.unit=V,m.add(v),D.push(v);let[P,L]=Ju(V.poly),[$,B]=V.door,et=Math.hypot($-P,B-L)||1,ut=($-P)/et,Z=(B-L)/et,Kt=V.anchor?12:Math.min(7,Math.max(4.2,E1(V)*.85)),nt=new Vt(new mi(Kt,Kt/(V.anchor?768/112:512/112)),new Ge({map:ju(V.name,T,V.anchor),toneMapped:!1}));nt.position.set($+ut*.06,lt-.75,B+Z*.06),nt.lookAt($+ut*5,lt-.75,B+Z*5),N.add(nt)}for(let V of i.facilities){let T=new Ss(Ku(V.poly),{depth:4.4,bevelEnabled:!1}).rotateX(-Math.PI/2),y=new Vt(T,[_("#C9D8EC"),W("#DCE6F2",4.4)]);y.castShadow=t,y.receiveShadow=!0,y.userData.fac=V,m.add(y),D.push(y);let[v,P]=Ju(V.poly),[L,$]=V.door,B=Math.hypot(L-v,$-P)||1,et=(L-v)/B,ut=($-P)/B,Z=new Vt(new mi(4.6,1),new Ge({map:ju(V.name,"#2F7BFF",!1),toneMapped:!1}));Z.position.set(L+et*.06,4.4-.75,$+ut*.06),Z.lookAt(L+et*5,4.4-.75,$+ut*5),N.add(Z)}let G=i.units.find(V=>V.supermarket),S=G.rect,b=new le({color:15328732,roughness:.85}),F=(V,lt,T,y,v,P,L=b,$=m)=>{let B=Math.hypot(T-V,y-lt);if(B<.05)return null;let et=new Vt(new Be(B,v,P),L);return et.position.set((V+T)/2,v/2,(lt+y)/2),et.rotation.y=-Math.atan2(y-lt,T-V),et.castShadow=t,et.receiveShadow=!0,$.add(et),et},Y=new le({color:8366296,roughness:.15,metalness:.2,transparent:!0,opacity:.6});F(S.x0,S.y0,S.x1,S.y0,4.4,.4),F(S.x0,S.y1,S.x1,S.y1,4.4,.4),F(S.x0,S.y0,S.x0,S.y1,4.4,.4),F(S.x1,S.y0,S.x1,S.y1,3.2,.15,Y);{let V=new Vt(new mi(18,2.625),new Ge({map:ju("Wayzy Demo Market","#35D6B5",!0),toneMapped:!1}));V.position.set(S.x1+.3,3.9,(S.y0+S.y1)/2),V.lookAt(S.x1+10,3.9,(S.y0+S.y1)/2),N.add(V)}{let V=[];for(let T of i.market.gondolas){let y=Math.min(T.a[0],T.b[0]),v=Math.max(T.a[0],T.b[0]),P=Math.min(T.a[1],T.b[1]),L=Math.max(T.a[1],T.b[1]);V.push(new Be(v-y,1.8,L-P).translate((y+v)/2,.9,(P+L)/2))}let lt=new Vt(fo(V),new le({color:14472904,roughness:.8}));lt.castShadow=t,m.add(lt)}let z=new Vt(new Be(S.x1-S.x0,4.4,S.y1-S.y0),new Ge({visible:!1}));z.position.set((S.x0+S.x1)/2,2.2,(S.y0+S.y1)/2),z.userData.unit=G,m.add(z),D.push(z);let it=new le({color:11129584,roughness:.1,metalness:.1,transparent:!0,opacity:.38}),at=new le({color:15591387,roughness:.9}),tt=i.footprint;for(let V=0;V<tt.length;V++){let lt=tt[V],T=tt[(V+1)%tt.length],y=Math.hypot(T[0]-lt[0],T[1]-lt[1]);if(y<.01)continue;let v=(T[0]-lt[0])/y,P=(T[1]-lt[1])/y,L=[];for(let et of i.entrances){let ut=(et.a[0]-lt[0])*v+(et.a[1]-lt[1])*P,Z=(et.b[0]-lt[0])*v+(et.b[1]-lt[1])*P,Kt=Math.abs((et.a[0]-lt[0])*P-(et.a[1]-lt[1])*v),nt=Math.abs((et.b[0]-lt[0])*P-(et.b[1]-lt[1])*v);Kt<2&&nt<2?L.push([Math.max(0,Math.min(ut,Z)),Math.min(y,Math.max(ut,Z))]):Kt<2&&ut>=-.5&&ut<=y+.5?L.push([Math.max(0,ut-.2),y]):nt<2&&Z>=-.5&&Z<=y+.5&&L.push([0,Math.min(y,Z+.2)])}L=L.filter(([et,ut])=>ut>et).sort((et,ut)=>et[0]-ut[0]);let $=0,B=(et,ut,Z)=>{if(ut-et<.02)return;let Kt=lt[0]+v*et,nt=lt[1]+P*et,St=lt[0]+v*ut,Zt=lt[1]+P*ut;if(Z){let Wt=F(Kt,nt,St,Zt,3.4,.12,it);Wt&&(Wt.castShadow=!1),F(Kt,nt,St,Zt,1.2,.5,at).position.y=6.5-.6}else F(Kt,nt,St,Zt,6.5,.5,at)};for(let[et,ut]of L)B($,et,!1),B(et,ut,!0),$=ut;B($,y,!1)}let pt=new Re;pt.name="furniture",m.add(pt);let rt=new Fn(.9,.75,.7,20).translate(0,.35,0),yt=new Bi(1.25,14,10).translate(0,1.9,0),Gt=new Fn(.1,.14,1.4,8).translate(0,1,0),Lt=new le({color:15130578,roughness:.8}),ve=new le({color:7316314,roughness:.9}),Ce=new le({color:8018492}),ht=(V,lt,T,y=!0)=>{let v=new Yi(V,lt,T.length),P=new De;return T.forEach(([L,$,B=1,et=0],ut)=>{P.compose(new k(L,0,$),new qi().setFromEuler(new Pi(0,et,0)),new k(B,B,B)),v.setMatrixAt(ut,P)}),v.castShadow=y&&t,v.receiveShadow=!0,v},Ut=[...i.planters,[176,95],[182,105],[188,95]];pt.add(ht(rt,Lt,Ut),ht(yt,ve,Ut),ht(Gt,Ce,Ut));for(let V of i.kiosks)if(V.type==="kiosk"){let lt=i.categories[V.cat].color,T=new Re,y=new Vt(new Be(2.4,1.1,1.4).translate(0,.55,0),new le({color:lt,roughness:.5})),v=new Vt(new Be(2.8,.18,1.8).translate(0,2.4,0),new le({color:16777215,roughness:.4})),P=new Vt(new Be(.12,1.3,.12).translate(0,1.75,0),Lt);T.add(y,v,P),T.position.set(V.x,0,V.y),T.children.forEach(L=>{L.castShadow=t}),pt.add(T)}else{let lt=V.type==="atm"?3111935:V.type==="info"?1483911:6188160,T=new Vt(new Be(1.2,1.9,.8).translate(0,.95,0),new le({color:lt,roughness:.4}));T.position.set(V.x,0,V.y),T.castShadow=t,pt.add(T)}for(let V of i.areas){if(V.type==="fountain"){let lt=new Vt(new Fn(V.r,V.r+.2,.6,40).translate(0,.3,0),new le({color:15196629,roughness:.6})),T=new Vt(new Fn(V.r-.3,V.r-.3,.05,40).translate(0,.55,0),new le({color:8373990,roughness:.1,metalness:.2})),y=new Vt(new Fn(.25,.6,2.4,16).translate(0,1.6,0),new le({color:13626103,transparent:!0,opacity:.7})),v=new Re;v.add(lt,T,y),v.position.set(V.x,0,V.y),pt.add(v)}if(V.type==="carousel"){let lt=new Re;lt.add(new Vt(new Fn(V.r,V.r,.3,32).translate(0,.15,0),new le({color:15979130}))),lt.add(new Vt(new Ws(V.r+.3,1.4,32).translate(0,3.2,0),new le({color:14700591}))),lt.add(new Vt(new Fn(.15,.15,2.6,10).translate(0,1.4,0),Lt));for(let T=0;T<6;T++){let y=new Vt(new Be(.4,.7,1),new le({color:[7324400,16777215,11832560][T%3]}));y.position.set(Math.cos(T)*V.r*.7,1,Math.sin(T)*V.r*.7),lt.add(y)}lt.position.set(V.x,0,V.y),lt.traverse(T=>T.castShadow=t),pt.add(lt)}if(V.type==="stage"){let lt=new Vt(new Be(V.w,.6,V.d).translate(0,.3,0),new le({color:9402562,roughness:.6}));lt.position.set(V.x,0,V.y),lt.castShadow=t,pt.add(lt)}if(V.type==="play"){let[lt,T]=Ju(V.poly),y=new Re,v=new Vt(xp(V.poly).translate(-lt,0,-T),new le({color:16771466}));v.position.y=.04,y.add(v),[[-2,-1,16747115],[2,-2,7324400],[0,2,8246143],[3,2,11832560]].forEach(([P,L,$])=>{let B=new Vt(new Be(1.6,1.2,1.6).translate(0,.6,0),new le({color:$,roughness:.6}));B.position.set(P,0,L),B.castShadow=t,y.add(B)}),y.position.set(lt,0,T),pt.add(y)}}{let V=new Fn(.75,.75,.06,18).translate(0,.76,0),lt=new Fn(.08,.12,.74,8).translate(0,.37,0),T=new Fn(.26,.26,.45,12).translate(0,.22,0),y=i.seats.map(([P,L])=>[P,L]),v=[];i.seats.forEach(([P,L])=>{for(let[$,B]of[[1.15,0],[-1.15,0],[0,1.15],[0,-1.15]])v.push([P+$,L+B])}),pt.add(ht(V,new le({color:16777215,roughness:.4}),y),ht(lt,Lt,y,!1),ht(T,new le({color:15903035,roughness:.6}),v,!1))}{let V=new Be(2.6,.45,.6).translate(0,.45,0),lt=[];for(let T=120;T<200;T+=9)lt.push([T,91.5]),lt.push([T+4,108.5]);pt.add(ht(V,new le({color:13216126,roughness:.7}),lt))}let ne=new Re;ne.name="outdoor",e.add(ne);let Et=[15922165,9279397,13225686,15132907,7240590,12733002,5210048,3818064,14538181,7246208],Qt=i.parking.spots.filter(V=>V.taken),fe=new Be(1.8,.75,4.3).translate(0,.55,0),ce=new Be(1.6,.6,2.2).translate(0,1.2,-.15),be=new Yi(fe,new le({roughness:.35,metalness:.3}),Qt.length),ft=new Yi(ce,new le({color:2765632,roughness:.15,metalness:.5}),Qt.length),Ct=new De,I=new qi,ie=new k,Pt=new k(1,1,1);Qt.forEach((V,lt)=>{I.setFromEuler(new Pi(0,V.rot===90?Math.PI/2:0,0)),ie.set(V.x+V.w/2,0,V.y+V.d/2),Ct.compose(ie,I,Pt),be.setMatrixAt(lt,Ct),ft.setMatrixAt(lt,Ct),be.setColorAt(lt,new de(Et[lt*7%Et.length]))}),be.castShadow=ft.castShadow=t,ne.add(be,ft);let xt=[];for(let V=6;V<n;V+=12)xt.push([V,296,1.2]);for(let V=30;V<200;V+=14)xt.push([39,V,.9]),xt.push([290,V,.9]);ne.add(ht(Gt,Ce,xt),ht(yt,new le({color:6198352,roughness:.9}),xt));for(let V of i.parking.extras)if(V.type==="bus"){let lt=new Re;lt.add(new Vt(new Be(6,.15,2).translate(0,2.6,0),new le({color:1189439}))),lt.add(new Vt(new Be(6,2.5,.08).translate(0,1.3,-.9),it)),lt.position.set(V.x,0,V.y),ne.add(lt)}return{root:e,tall:m,signs:N,unitMeshes:D,carsIM:be,cars:Qt,floor:x,site:o}}function E1(i){let t=0;for(let e=0;e<i.poly.length;e++){let n=i.poly[e],s=i.poly[(e+1)%i.poly.length],r=Math.hypot(s[0]-n[0],s[1]-n[1]);if(r<.01)continue;let a=((i.door[0]-n[0])*(s[0]-n[0])+(i.door[1]-n[1])*(s[1]-n[1]))/(r*r),o=n[0]+(s[0]-n[0])*a,l=n[1]+(s[1]-n[1])*a;a>=-.05&&a<=1.05&&Math.hypot(o-i.door[0],l-i.door[1])<.6&&(t=Math.max(t,r))}return t||8}function Mp(i,t=.5){let[e,n]=i.site,s=Math.ceil(e/t),r=Math.ceil(n/t),a=1/t,o=document.createElement("canvas");o.width=s,o.height=r;let l=o.getContext("2d"),c=(u,f)=>{Zs(l,u,a),l.fillStyle=f,l.fill()};l.fillStyle="#fff",l.fillRect(0,0,s,r),c(i.footprint,"#000"),c(i.streetOuter,"#fff"),c(i.island,"#000"),c(i.court,"#fff");for(let u of[...i.passages,...i.entPass])c(u.poly,"#fff");c(i.areas.find(u=>u.type==="foodcourt").poly,"#fff");for(let u of i.units)u.food&&c(u.poly,"#000");l.lineWidth=1.4,l.strokeStyle="#000";for(let u of[i.footprint,i.island])Zs(l,u,a),l.stroke();for(let u of i.units)u.supermarket||(Zs(l,u.poly,a),l.stroke());l.lineWidth=6,l.strokeStyle="#fff",l.lineCap="round";for(let u of i.entrances){if(["NW","SW","MKT"].includes(u.id))continue;let[f,g]=u.door,x=u.b[0]-u.a[0],m=u.b[1]-u.a[1],p=Math.hypot(x,m),A=-m/p,w=x/p;l.beginPath(),l.moveTo((f-A*4)*a,(g-w*4)*a),l.lineTo((f+A*4)*a,(g+w*4)*a),l.stroke()}for(let u of i.entPass)c(u.poly,"#fff");l.fillStyle="#000";for(let u of i.kiosks)l.beginPath(),l.arc(u.x*a,u.y*a,(u.type==="kiosk"?1.8:1)*a,0,7),l.fill();for(let[u,f]of i.planters)l.beginPath(),l.arc(u*a,f*a,1.2*a,0,7),l.fill();for(let u of i.areas)u.r&&u.type!=="rotunda"&&(l.beginPath(),l.arc(u.x*a,u.y*a,(u.r+.6)*a,0,7),l.fill()),u.type==="stage"&&l.fillRect((u.x-u.w/2-.5)*a,(u.y-u.d/2-.5)*a,(u.w+1)*a,(u.d+1)*a),u.type==="play"&&c(u.poly,"#000");let h=l.getImageData(0,0,s,r).data,d=new Uint8Array(s*r);for(let u=0;u<s*r;u++)d[u]=h[u*4]>128?1:0;return{res:t,cols:s,rows:r,cells:d,free(u,f){let g=Math.floor(u/t),x=Math.floor(f/t);return g>=0&&x>=0&&g<s&&x<r&&d[x*s+g]===1}}}function bp(i,t,e){let{cols:n,rows:s,res:r,cells:a}=i,o=b=>{let F=Math.floor(b[0]/r),Y=Math.floor(b[1]/r);for(let z=0;z<=16;z++){let it=null,at=1e9;for(let tt=-z;tt<=z;tt++)for(let pt=-z;pt<=z;pt++){if(Math.max(Math.abs(tt),Math.abs(pt))!==z)continue;let rt=F+pt,yt=Y+tt;if(rt<0||yt<0||rt>=n||yt>=s||!a[yt*n+rt])continue;let Gt=tt*tt+pt*pt;Gt<at&&(at=Gt,it=yt*n+rt)}if(it!==null)return it}return null},l=o(t),c=o(e);if(l===null||c===null)return null;let h=n*s,d=new Float32Array(h).fill(1/0),u=new Int32Array(h).fill(-1),f=new Uint8Array(h),g=c%n,x=c/n|0,m=b=>{let F=Math.abs(b%n-g),Y=Math.abs((b/n|0)-x);return Math.max(F,Y)+.414*Math.min(F,Y)},p=[],A=[],w=(b,F)=>{p.push(b),A.push(F);let Y=p.length-1;for(;Y>0;){let z=Y-1>>1;if(p[z]<=p[Y])break;[p[z],p[Y]]=[p[Y],p[z]],[A[z],A[Y]]=[A[Y],A[z]],Y=z}},_=()=>{let b=A[0],F=p.pop(),Y=A.pop();if(p.length){p[0]=F,A[0]=Y;let z=0;for(;;){let it=2*z+1,at=it+1,tt=z;if(it<p.length&&p[it]<p[tt]&&(tt=it),at<p.length&&p[at]<p[tt]&&(tt=at),tt===z)break;[p[tt],p[z]]=[p[z],p[tt]],[A[tt],A[z]]=[A[z],A[tt]],z=tt}}return b};d[l]=0,w(m(l),l);let W=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;p.length;){let b=_();if(f[b])continue;if(f[b]=1,b===c)break;let F=b%n,Y=b/n|0;for(let[z,it,at]of W){let tt=F+z,pt=Y+it;if(tt<0||pt<0||tt>=n||pt>=s)continue;let rt=pt*n+tt;if(!a[rt]||f[rt]||z&&it&&(!a[Y*n+tt]||!a[pt*n+F]))continue;let yt=d[b]+at;yt<d[rt]&&(d[rt]=yt,u[rt]=b,w(yt+m(rt),rt))}}if(!f[c])return null;let D=[];for(let b=c;b!==-1;b=u[b])D.push([(b%n+.5)*r,((b/n|0)+.5)*r]);D.reverse();let N=(b,F)=>{let Y=Math.ceil(Math.hypot(F[0]-b[0],F[1]-b[1])/(r*.5));for(let z=0;z<=Y;z++)if(!i.free(b[0]+(F[0]-b[0])*z/Y,b[1]+(F[1]-b[1])*z/Y))return!1;return!0},G=[D[0]],S=0;for(;S<D.length-1;){let b=Math.min(D.length-1,S+400);for(;b>S+1&&!N(D[S],D[b]);)b--;G.push(D[b]),S=b}return G}var Tr=3111935,xo=16739146,S1=14476010,Ep=15903035,Un=Math.PI/180,En=(i,t,e)=>Math.max(t,Math.min(e,i)),Ar=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,w1=i=>1-Math.pow(1-i,3),Yl=(i,t)=>(t-i+540)%360-180;async function Sp(i,t,e={}){let n=(E,O,q)=>{let gt=!1;for(let _t=0,Ft=q.length-1;_t<q.length;Ft=_t++){let[qt,It]=q[_t],[ge,bt]=q[Ft];It>O!=bt>O&&E<(ge-qt)*(O-It)/(bt-It)+qt&&(gt=!gt)}return gt},s=E=>{let O=0,q=0;return E.forEach(gt=>{O+=gt[0],q+=gt[1]}),[O/E.length,q/E.length]},r=!!e.mobile,a=e.quality!=="lite",o=e.tagEl,l=e.onEvent||(()=>{}),c=new fa({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!window.__capture});c.setPixelRatio(Math.min(devicePixelRatio,a?2:1.5)),c.toneMapping=Sr,c.toneMappingExposure=.9,c.shadowMap.enabled=!0,c.shadowMap.type=ro,c.shadowMap.autoUpdate=!1,i.appendChild(c.domElement);let h=c.domElement;h.style.touchAction="none",h.style.display="block";let d=new Vs;d.background=new de(S1),d.environment=new Hs(c).fromScene(new ba,.04).texture;let u=new Qn(40,1,.05,900),f=[180,150],g=new br(16777215,13617338,.9);d.add(g);let x=new Er(16774890,1.6);x.position.set(f[0]-70,160,f[1]+60),x.target.position.set(f[0],0,f[1]),d.add(x,x.target),x.castShadow=!0,x.shadow.mapSize.set(a?4096:2048,a?4096:2048),Object.assign(x.shadow.camera,{left:-170,right:170,top:150,bottom:-150,near:10,far:420}),x.shadow.bias=-6e-4,x.shadow.normalBias=.08;let m=_p(t,{shadows:!0});d.add(m.root);let p=m.tall,A=m.signs,w=new Re;d.add(w);let _=[];function W(E,O,q,gt,{dark:_t=!1,px:Ft=15,kind:qt="dept",small:It=!1,color:ge=null}={}){let bt=document.createElement("canvas"),ae=bt.getContext("2d"),ye=3;ae.font=`700 ${Ft*ye}px "DM Sans", system-ui, sans-serif`;let ee=ae.measureText(E).width,je=(It?7:11)*ye,fn=(Ft+(It?10:13))*ye,Pn=Math.ceil(ee+je*2),ei=ae.font;bt.width=Pn+8,bt.height=fn+8;let en=bt.getContext("2d");en.font=ei,en.fillStyle="rgba(20,30,45,0.14)",en.beginPath(),en.roundRect(4,6,Pn,fn,fn/2),en.fill(),en.fillStyle=ge||(_t?"#1B2533":"#FFFFFF"),en.beginPath(),en.roundRect(4,3,Pn,fn,fn/2),en.fill(),en.fillStyle=_t||ge?"#FFFFFF":"#1B2533",en.textAlign="center",en.textBaseline="middle",en.fillText(E,4+Pn/2,3+fn/2+ye);let Tn=new Xn(bt);Tn.colorSpace=Mn,Tn.anisotropy=4;let M=new Es(new as({map:Tn,depthTest:!1,toneMapped:!1,sizeAttenuation:!1,transparent:!0}));return M.position.set(O,q,gt),M.renderOrder=30,M.userData={wPx:bt.width/ye,hPx:bt.height/ye,kind:qt},w.add(M),_.push(M),M}for(let E of t.units){let[O,q]=E.supermarket?[(E.rect.x0+E.rect.x1)/2,(E.rect.y0+E.rect.y1)/2]:s(E.poly);E.anchor?W(E.name,O,6.5,q,{dark:!0,kind:"dept",px:14}):W(E.name,O,4.8,q,{kind:"half",px:13,small:!0})}for(let E of t.facilities){let[O,q]=s(E.poly);W(E.name,O,4.8,q,{kind:"half",px:12,small:!0,color:"#2F7BFF"})}{let E=t.areas.find(gt=>gt.type==="foodcourt"),[O,q]=s(E.poly);W("Food court",O-6,3,q,{dark:!0,kind:"dept",px:14})}W("Grand court",150,2,100,{dark:!0,kind:"dept",px:13});for(let E of t.entrances)W(E.name.replace("Supermarket outside door","Supermarket door"),E.door[0],1,E.door[1],{kind:"door",px:12,color:"#16A487"});for(let E of t.parking.zones)W(E.name,(E.x0+E.x1)/2,1,E.id==="A"||E.id==="D"?E.y0+6:E.y0+4,{kind:"zone",px:15,color:E.color});let D={dept:0,zone:0,door:1,half:2,num:3};_.sort((E,O)=>D[E.userData.kind]-D[O.userData.kind]);let N=new Re;N.visible=!1,d.add(N);{let E=new Vt(new Be(1.8,.75,4.3).translate(0,.55,0),new le({color:3111935,roughness:.3,metalness:.3})),O=new Vt(new Be(1.6,.6,2.2).translate(0,1.2,-.15),new le({color:1778995,roughness:.15,metalness:.5}));E.castShadow=O.castShadow=!0,N.add(E,O);let q=document.createElement("canvas");q.width=256,q.height=96;let gt=q.getContext("2d");gt.fillStyle="#2F7BFF",gt.beginPath(),gt.roundRect(4,4,248,76,38),gt.fill(),gt.beginPath(),gt.moveTo(116,78),gt.lineTo(128,94),gt.lineTo(140,78),gt.fill(),gt.fillStyle="#fff",gt.font='800 40px "DM Sans", sans-serif',gt.textAlign="center",gt.textBaseline="middle",gt.fillText("My car",128,44);let _t=new Xn(q);_t.colorSpace=Mn;let Ft=new Es(new as({map:_t,depthTest:!1,toneMapped:!1,sizeAttenuation:!1}));Ft.position.y=3.2,Ft.renderOrder=32,Ft.userData.px=[128,48],N.add(Ft),N.userData.tag=Ft}let G=null,S=(()=>{let E=document.createElement("canvas");E.width=E.height=128;let O=E.getContext("2d");return O.strokeStyle="#fff",O.lineWidth=15,O.lineCap="round",O.lineJoin="round",O.beginPath(),O.moveTo(34,84),O.lineTo(64,50),O.lineTo(94,84),O.stroke(),new Xn(E)})();function b(E,{chev:O=!1,walked:q=null,order:gt=3}={}){let _t=new bn({uniforms:{uSoft:{value:0},uColor:{value:new de(E)},uWalked:{value:new de(q??E)},uWalkedMode:{value:q?1:0},uOpacity:{value:1},uWidth:{value:.6},uCut:{value:-1},uChev:{value:O?1:0},uTime:{value:0},uMap:{value:S}},vertexShader:`attribute float aSide; attribute vec2 aPerp; uniform float uWidth; varying vec2 vUv;
        void main(){ vec3 p = position + vec3(aPerp.x, 0., aPerp.y) * aSide * uWidth * 0.5; vUv = vec2(aSide * 0.5 + 0.5, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform float uSoft; uniform vec3 uColor; uniform vec3 uWalked; uniform float uWalkedMode; uniform float uOpacity; uniform float uCut; uniform float uChev; uniform float uTime; uniform sampler2D uMap; varying vec2 vUv;
        void main(){ vec3 col = uColor; float a = uOpacity;
          if (vUv.y < uCut) { if (uWalkedMode < 0.5) discard; col = uWalked; }
          if (uChev > 0.5) { float v = fract((vUv.y - uTime) / 1.2); a *= texture2D(uMap, vec2(vUv.x, v)).a; }
          if (uSoft > 0.) a *= smoothstep(0., uSoft, 0.5 - abs(vUv.x - 0.5));
          if (a < 0.01) discard; gl_FragColor = vec4(col, a);
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,side:Hn,toneMapped:!1});return _t.userData.order=gt,_t}function F(E,O){let q=Math.max(2,Math.round(O*6)),gt=[],_t=[],Ft=[],qt=[],It=[];for(let bt=0;bt<=q;bt++){let ae=bt/q,ye=E.getPointAt(ae),ee=E.getPointAt(Math.min(1,ae+.002)),je=E.getPointAt(Math.max(0,ae-.002)),fn=new At(ee.x-je.x,ee.z-je.z).normalize();for(let Pn of[-1,1])gt.push(ye.x,0,ye.z),_t.push(0,ae*O),Ft.push(Pn),qt.push(-fn.y,fn.x);bt<q&&It.push(bt*2,bt*2+1,bt*2+2,bt*2+1,bt*2+3,bt*2+2)}let ge=new mn;return ge.setAttribute("position",new ke(gt,3)),ge.setAttribute("uv",new ke(_t,2)),ge.setAttribute("aSide",new ke(Ft,1)),ge.setAttribute("aPerp",new ke(qt,2)),ge.setIndex(It),ge}let Y=new Re;d.add(Y);let z=(E,O,q)=>{O.side=Hn;let gt=new Vt(E,O);return gt.rotation.x=-Math.PI/2,gt.position.y=q,gt.renderOrder=6,gt},it=(()=>{let E=document.createElement("canvas");E.width=E.height=128;let O=E.getContext("2d"),q=O.createRadialGradient(64,64,0,64,64,64);return q.addColorStop(0,"rgba(0,0,0,0.45)"),q.addColorStop(1,"rgba(0,0,0,0)"),O.fillStyle=q,O.fillRect(0,0,128,128),new Xn(E)})(),at={route:Tr,walked:10338037,me:Tr,dest:xo},tt=new le({color:Tr,roughness:.35}),pt=new Ge({color:Tr,toneMapped:!1}),rt=new Re;d.add(rt);let yt=new Re;rt.add(yt),yt.visible=!1;let Gt=null,Lt=null;{let E=new Vt(new os(1,64),new Ge({color:Ep,transparent:!0,opacity:.16,depthWrite:!1,toneMapped:!1,side:Hn}));E.rotation.x=-Math.PI/2,E.position.y=.035,E.renderOrder=5,yt.add(E);let O=new Vt(new zi(.97,1,64),new Ge({color:Ep,transparent:!0,opacity:.7,depthWrite:!1,toneMapped:!1,side:Hn}));O.rotation.x=-Math.PI/2,O.position.y=.036,O.renderOrder=5,yt.add(O)}let ve=new Re;rt.add(ve);let Ce=new Ge({color:Tr,transparent:!0,opacity:.12,depthWrite:!1,toneMapped:!1}),ht=new Ge({color:Tr,transparent:!0,opacity:.45,depthWrite:!1,toneMapped:!1}),Ut=z(new os(.75,64),Ce,.04);ve.add(Ut);let ne=z(new zi(.72,.75,64),ht,.041);ve.add(ne);let Et=z(new zi(.6,.66,64),new Ge({color:Tr,transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),.042);ve.add(Et),ve.add(z(new os(.45,32),new Ge({map:it,transparent:!0,depthWrite:!1}),.043));let Qt=new Re;ve.add(Qt);{let E=new oi;E.moveTo(0,.42),E.lineTo(.3,-.3),E.lineTo(0,-.14),E.lineTo(-.3,-.3),E.closePath();let O=new Ss(E,{depth:.08,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:3});O.rotateX(-Math.PI/2),O.rotateY(Math.PI);let q=new Vt(O,[new le({color:16777215,roughness:.3}),tt]);q.position.y=.12,Qt.add(q);let gt=new Vt(new gi(E).rotateX(-Math.PI/2).scale(.72,1,.72).rotateY(Math.PI),pt);gt.position.set(0,.235,.01),Qt.add(gt)}let fe=new le({color:xo,emissive:xo,emissiveIntensity:.3,roughness:.3});function ce(E){let O=new Re,q=new Re;O.add(q);let gt=new Vt(new Bi(.2,32,24),fe);gt.position.y=.38,q.add(gt);let _t=new Vt(new Ws(.14,.38,32),fe);if(_t.rotation.x=Math.PI,_t.position.y=.12,q.add(_t),E){let qt=document.createElement("canvas");qt.width=qt.height=64;let It=qt.getContext("2d");It.fillStyle="#fff",It.beginPath(),It.arc(32,32,30,0,7),It.fill(),It.fillStyle="#E0502F",It.font='800 40px "DM Sans", sans-serif',It.textAlign="center",It.textBaseline="middle",It.fillText(String(E),32,35);let ge=new Xn(qt);ge.colorSpace=Mn;let bt=new Es(new as({map:ge,toneMapped:!1,depthTest:!1}));bt.scale.set(.24,.24,1),bt.position.y=.38,bt.renderOrder=31,q.add(bt)}else{let qt=new Vt(new Bi(.075,16,12),new Ge({color:16777215}));qt.position.set(0,.4,.17),q.add(qt)}let Ft=z(new zi(.34,.46,48),new Ge({color:at.dest,transparent:!0,opacity:.9,toneMapped:!1,depthWrite:!1}),.045);return O.add(Ft),O.userData={inner:q,ring:Ft},d.add(O),O}function be(){}let ft=new Re;d.add(ft),ft.visible=!1,ft.add(new pa(new ma(new Be(.3,.42,1.15)),new vr({color:xo})));let Ct=new Vt(new Be(.3,.42,1.15),new Ge({color:xo,transparent:!0,opacity:.16,depthWrite:!1}));ft.add(Ct);let I=Mp(t),ie=(E,O)=>I.free(E,O),Pt=[160,178],xt={x:Pt[0],z:Pt[1],yaw:0},V=[],lt=[],T=null,y=E=>E.target??{x:E.door?.[0]??E.stand[0],y:E.kind==="car"?1.2:2.2,z:E.door?.[1]??E.stand[1]};function v(E,O){let q=bp(I,E,O);if(!q)return{r:null,L:1e9};let gt=0;for(let _t=1;_t<q.length;_t++)gt+=Math.hypot(q[_t][0]-q[_t-1][0],q[_t][1]-q[_t-1][1]);return{r:q,L:gt}}function P(E,O){let q=[...E],gt=[],_t=O;for(;q.length;){let Ft=0,qt=1e9;q.forEach((ge,bt)=>{let ae=Math.hypot(ge.stand[0]-_t[0],ge.stand[1]-_t[1]);ae<qt&&(qt=ae,Ft=bt)});let It=q.splice(Ft,1)[0];gt.push(It),_t=It.stand}return gt}let L=(E,O)=>n(E,O,t.footprint);function $(E,O,q){let gt=null,_t=13;for(let Ft of t.units){if(Ft===q||Ft.food)continue;let qt=Math.hypot(Ft.door[0]-E,Ft.door[1]-O);qt<_t&&(_t=qt,gt=Ft)}return gt}function B(E,O){let q=[],gt=0,_t=(ee,je)=>Math.atan2(je[0]-ee[0],-(je[1]-ee[1]))*180/Math.PI;for(let ee=1;ee<E.length;ee++){let je=Math.hypot(E[ee][0]-E[ee-1][0],E[ee][1]-E[ee-1][1]),fn=L(E[ee-1][0],E[ee-1][1]),Pn=L(E[ee][0],E[ee][1]);if(fn!==Pn){let U=.5,H=null,dt=1e9;for(let ct=0;ct<=20;ct++){let Bt=ct/20,Ot=E[ee-1][0]+(E[ee][0]-E[ee-1][0])*Bt,Rt=E[ee-1][1]+(E[ee][1]-E[ee-1][1])*Bt;for(let Tt of t.entrances){let vt=Math.hypot(Tt.door[0]-Ot,Tt.door[1]-Rt);vt<dt&&(dt=vt,H=Tt,U=Bt)}}q.push({at:gt+je*U,text:Pn?`Go in through the ${H.name}`:`Go out through the ${H.name}`,dir:"straight"})}if(gt+=je,ee===E.length-1)break;let ei=_t(E[ee],E[ee+1])-_t(E[ee-1],E[ee]);if(ei=(ei+540)%360-180,Math.abs(ei)<32)continue;let en=ei>0?"right":"left",Tn=L(E[ee][0],E[ee][1])?$(E[ee][0],E[ee][1],O.unit):null,M=L(E[ee][0],E[ee][1])?null:t.parking.zones.find(U=>E[ee][0]>=U.x0&&E[ee][0]<=U.x1&&E[ee][1]>=U.y0&&E[ee][1]<=U.y1);q.push({at:gt,text:Tn?`Turn ${en} at ${Tn.name}`:M?`Turn ${en} in ${M.name}`:`Turn ${en}`,dir:en})}q.sort((ee,je)=>ee.at-je.at);let Ft=y(O),qt=E[E.length-2]??E[0],It=E[E.length-1],ge=(It[0]-qt[0])*(Ft.z-It[1])-(It[1]-qt[1])*(Ft.x-It[0]),bt=(It[0]-qt[0])*(Ft.x-It[0])+(It[1]-qt[1])*(Ft.z-It[1]),ae=Math.abs(bt)>Math.abs(ge)&&bt>0?"ahead":ge>0?"right":"left",ye=O.kind==="car"?"Your car":O.name;return q.push({at:gt,text:ae==="ahead"?`${ye} is right in front of you`:`${ye} is on your ${ae}`,dir:"arrive",side:ae}),q}function et(){Y.children.forEach(E=>{E.geometry.dispose()}),Y.clear(),lt.forEach(E=>d.remove(E)),lt=[],V=[],T=null,ft.visible=!1,o&&(o.style.display="none")}function ut(E,{optimize:O=!0}={}){if(et(),!E?.length)return null;let q=[xt.x,xt.z],gt=O&&E.length>2?P(E,q):E,_t=q,Ft=0;for(let It of gt){let{r:ge,L:bt}=v(_t,It.stand);if(!ge)continue;ge.length<2&&ge.push([It.stand[0]+.01,It.stand[1]]);let ae=new xr(ge.map(([Pn,ei])=>new k(Pn,.05,ei)),!1,"centripetal",.2),ye=ae.getLength(),ee={casing:b(at.route),blue:b(at.route,{walked:at.walked}),glass:b(at.route),chev:b(16777215,{chev:!0})};ee.casing.uniforms.uSoft.value=.5,ee.blue.uniforms.uSoft.value=.16;let je=F(ae,ye),fn=Object.entries(ee).map(([Pn,ei],en)=>{let Tn=new Vt(je,ei);return Tn.renderOrder=3+en,Tn.position.y=.045+en*.004,Tn.frustumCulled=!1,Y.add(Tn),Tn});V.push({p:It,r:ge,curve:ae,len:ye,mats:ee,meshes:fn,man:B(ge,It),from:Ft}),Ft+=ye,_t=It.stand}if(!V.length)return null;lt=V.map((It,ge)=>{let bt=ce(V.length>1?ge+1:0);return bt.position.set(It.p.stand[0],0,It.p.stand[1]),bt});let qt=V[0].curve.getPointAt(.04);return xt.yaw=Math.atan2(qt.x-xt.x,-(qt.z-xt.z))/Un,T={legs:V,total:Ft,stops:V.map(It=>It.p)},{total:Ft,stops:T.stops,legs:V.map(It=>({p:It.p,len:It.len}))}}let Z={tx:165,tz:105,dist:260,yaw:0,pitch:35},Kt={top:0,bottom:0},nt=1,St=1,Zt={k:0,target:0},Wt="map";function Jt(){let E=Z.pitch*Un,O=Z.yaw*Un;u.position.set(Z.tx+Z.dist*Math.sin(E)*Math.sin(O),Z.dist*Math.cos(E),Z.tz+Z.dist*Math.sin(E)*Math.cos(O)),u.rotation.set(-(Math.PI/2-E),O,0,"YXZ"),u.updateMatrixWorld()}function pe(){let E=Zt.target>.5;Z.dist=En(Z.dist,6,520),Z.pitch=En(Z.pitch,.5,E?72:66),Z.tx=En(Z.tx,-10,t.site[0]+10),Z.tz=En(Z.tz,-10,t.site[1]+10),E&&Z.dist*Math.cos(Z.pitch*Un)<7.5&&(Z.dist=7.5/Math.cos(Z.pitch*Un))}let Dt=()=>St>nt?50:40,oe=E=>{let O=2*Math.atan(Math.tan(Dt()*Un/2)*nt/St);return E/2/Math.tan(O/2)};function X(){let E=Dt()*Un,O=2*Math.atan(Math.tan(E/2)*nt/St),q=Math.max(1,St-Kt.top-Kt.bottom)/St,gt=2*Math.atan(Math.tan(E/2)*q);return 1.04*Math.max(240/2/Math.tan(O/2),170*.85/2/Math.tan(gt/2))}let zt=new va,ot=new At,wt=new Ai(new k(0,1,0),0),$t=new k;function jt(E,O,q=0){let gt=h.getBoundingClientRect();ot.set((E-gt.left)/gt.width*2-1,-((O-gt.top)/gt.height)*2+1),zt.setFromCamera(ot,u),wt.constant=-q;let _t=zt.ray.intersectPlane(wt,$t);return _t?{x:_t.x,z:_t.z}:null}function Pe(E,O,q=22,gt=0){let _t={...Z},Ft=Kt.top+q,qt=St-Kt.bottom-q,It=q,ge=nt-Math.max(q,gt);Object.assign(Z,O),u.fov=Dt(),u.updateProjectionMatrix();let bt=()=>{Jt();let ye=1e9,ee=-1e9,je=1e9,fn=-1e9;for(let[Pn,ei]of E){$t.set(Pn,0,ei).project(u);let en=($t.x*.5+.5)*nt,Tn=(-$t.y*.5+.5)*St;ye=Math.min(ye,en),ee=Math.max(ee,en),je=Math.min(je,Tn),fn=Math.max(fn,Tn)}return{x0:ye,x1:ee,y0:je,y1:fn}};for(let ye=0;ye<4;ye++){let ee=4,je=400;for(let dt=0;dt<28;dt++){Z.dist=(ee+je)/2;let ct=bt();ct.x0>=It&&ct.x1<=ge&&ct.y0>=Ft&&ct.y1<=qt&&ct.x1-ct.x0<=ge-It?je=Z.dist:ee=Z.dist}Z.dist=je;let fn=bt(),Pn=(fn.x0+fn.x1)/2,ei=(fn.y0+fn.y1)/2,en=h.getBoundingClientRect(),Tn=en.width/nt,M=en.height/St,U=jt(en.left+Pn*Tn,en.top+ei*M),H=jt(en.left+(It+ge)/2*Tn,en.top+(Ft+qt)/2*M);if(!U||!H)break;Z.tx+=U.x-H.x,Z.tz+=U.z-H.z}let ae={tx:Z.tx,tz:Z.tz,dist:Z.dist,yaw:Z.yaw,pitch:Z.pitch};return Object.assign(Z,_t),Jt(),ae}let Ze=null;function kt(E,O=700){let q={...Z};E={...Z,...E},E.yaw=q.yaw+Yl(q.yaw,E.yaw),Ze={from:q,to:E,t0:performance.now(),ms:O}}let Se=new Map,te=null,Te={x:0,z:0},We=0,Ae=null,vn=()=>Wt==="map";h.addEventListener("contextmenu",E=>E.preventDefault());let Ee={yaw:0,pitch:0,zoom:1,last:0,snapping:!1,wasActive:!1},wn=new Map,hi=null,Ki=()=>Wt==="run"||Wt==="arrive"||Wt==="leave";function Qi(E){if(Math.abs(Ee.yaw)<.05&&Math.abs(Ee.pitch)<.05&&Math.abs(Ee.zoom-1)<.005)return E;let O=E.look,q=new k().subVectors(E.pos,O),gt=Math.hypot(q.x,q.z),_t=q.length()||1,Ft=Math.atan2(q.y,gt)+Ee.pitch*Un;Ft=En(Ft,6*Un,78*Un);let qt=Math.atan2(q.x,q.z)+Ee.yaw*Un,It=En(_t*Ee.zoom,1.2,60),ge=ye=>new k(O.x+ye*Math.cos(Ft)*Math.sin(qt),O.y+ye*Math.sin(Ft),O.z+ye*Math.cos(Ft)*Math.cos(qt)),bt=ye=>{for(let ee=.12;ee<=1.0001;ee+=.08){let je=O.x+(ye.x-O.x)*ee,fn=O.y+(ye.y-O.y)*ee,Pn=O.z+(ye.z-O.z)*ee;if(fn<5.2&&!ie(je,Pn))return!1}return!0},ae=ge(It);for(;It>1.2&&!bt(ae);)It*=.88,ae=ge(It);return{...E,pos:ae}}function Fi(){return Math.abs(Ee.yaw)>2||Math.abs(Ee.pitch)>2||Math.abs(Ee.zoom-1)>.05}function er(E,O){if(!Ki())Ee.yaw=Ee.pitch=0,Ee.zoom=1;else if(!wn.size&&(Ee.snapping||O-Ee.last>4e3)){let gt=Math.exp(-E*3);Ee.yaw*=gt,Ee.pitch*=gt,Ee.zoom=1+(Ee.zoom-1)*gt,Fi()||(Ee.snapping=!1)}let q=Fi();q!==Ee.wasActive&&(Ee.wasActive=q,l({type:"orbit",active:q}))}function xn(E){if(h.setPointerCapture(E.pointerId),wn.set(E.pointerId,{x:E.clientX,y:E.clientY}),Ee.snapping=!1,Ee.last=performance.now(),wn.size===2){let[O,q]=[...wn.values()];hi={span:Math.hypot(O.x-q.x,O.y-q.y),cy:(O.y+q.y)/2,ang:Math.atan2(q.y-O.y,q.x-O.x)}}}function Nn(E){let O=wn.get(E.pointerId);if(!O)return;let q=E.clientX-O.x,gt=E.clientY-O.y;if(O.x=E.clientX,O.y=E.clientY,Ee.last=performance.now(),wn.size===1)Ee.yaw-=q*.35,Ee.pitch+=gt*.25;else if(wn.size===2&&hi){let[_t,Ft]=[...wn.values()],qt=Math.hypot(_t.x-Ft.x,_t.y-Ft.y),It=(_t.y+Ft.y)/2,ge=Math.atan2(Ft.y-_t.y,Ft.x-_t.x);qt>10&&(Ee.zoom=En(Ee.zoom*hi.span/qt,.4,3.5));let bt=ge-hi.ang;bt=Math.atan2(Math.sin(bt),Math.cos(bt)),Ee.yaw-=bt/Un,Ee.pitch-=(It-hi.cy)*.25,hi={span:qt,cy:It,ang:ge}}Ee.pitch=En(Ee.pitch,-60,70),Ee.yaw=(Ee.yaw+540)%360-180}function Fr(E){wn.delete(E.pointerId),wn.size<2&&(hi=null),Ee.last=performance.now()}h.addEventListener("pointerdown",E=>{if(Ki()){xn(E);return}if(vn()){if(h.setPointerCapture(E.pointerId),Ze=null,Te={x:0,z:0},Se.set(E.pointerId,{x:E.clientX,y:E.clientY,sx:E.clientX,sy:E.clientY}),Se.size===1)Ae={t:performance.now(),x:E.clientX,y:E.clientY,moved:!1},te=E.button===2||E.shiftKey||E.ctrlKey||E.altKey?{type:"rot",x:E.clientX,y:E.clientY}:{type:"pan",anchor:jt(E.clientX,E.clientY),lt:performance.now()};else if(Se.size===2){let[O,q]=[...Se.values()];Ae&&(Ae.moved=!0),te={type:"two",mode:null,A0:jt(O.x,O.y),B0:jt(q.x,q.y),a0:{...O},b0:{...q},cy:(O.y+q.y)/2}}}}),h.addEventListener("pointermove",E=>{if(wn.has(E.pointerId)){Nn(E);return}let O=Se.get(E.pointerId);if(!(!O||!te)){if(O.x=E.clientX,O.y=E.clientY,Ae&&Math.hypot(E.clientX-Ae.x,E.clientY-Ae.y)>6&&(Ae.moved=!0),te.type==="pan"&&Se.size===1){if(!te.anchor){te.anchor=jt(O.x,O.y);return}let q=jt(O.x,O.y);if(!q)return;let gt=te.anchor.x-q.x,_t=te.anchor.z-q.z,Ft=performance.now(),qt=Math.max(8,Ft-te.lt);Z.tx+=gt,Z.tz+=_t,pe(),Jt(),Te={x:gt/qt,z:_t/qt},te.lt=Ft}else if(te.type==="rot")Z.yaw-=(O.x-te.x)*.3,Z.pitch+=(O.y-te.y)*.25,te.x=O.x,te.y=O.y,pe(),Jt();else if(te.type==="two"&&Se.size===2){let[q,gt]=[...Se.values()];if(!te.mode){let _t=q.y-te.a0.y,Ft=gt.y-te.b0.y,qt=q.x-te.a0.x,It=gt.x-te.b0.x;if(Math.max(Math.hypot(_t,qt),Math.hypot(Ft,It))<10)return;let bt=Math.hypot(te.a0.x-te.b0.x,te.a0.y-te.b0.y),ae=Math.hypot(q.x-gt.x,q.y-gt.y);te.mode=Math.sign(_t)===Math.sign(Ft)&&Math.abs(_t)>6&&Math.abs(Ft)>6&&Math.abs(qt)+Math.abs(It)<Math.abs(_t)+Math.abs(Ft)&&Math.abs(ae-bt)<30?"tilt":"pinch",te.cy=(q.y+gt.y)/2}if(te.mode==="tilt"){let _t=(q.y+gt.y)/2;Z.pitch-=(_t-te.cy)*.3,te.cy=_t,pe(),Jt();return}if(!te.A0||!te.B0)return;for(let _t=0;_t<2;_t++){let Ft=jt(q.x,q.y),qt=jt(gt.x,gt.y);if(!Ft||!qt)return;let It=Math.atan2(te.B0.z-te.A0.z,te.B0.x-te.A0.x),bt=Math.atan2(qt.z-Ft.z,qt.x-Ft.x)-It;bt=Math.atan2(Math.sin(bt),Math.cos(bt)),Z.yaw+=bt/Un;let ae=Math.hypot(te.B0.x-te.A0.x,te.B0.z-te.A0.z),ye=Math.hypot(qt.x-Ft.x,qt.z-Ft.z);ye>.01&&(Z.dist*=ae/ye),pe(),Jt();let ee=jt((q.x+gt.x)/2,(q.y+gt.y)/2);if(!ee)return;Z.tx+=(te.A0.x+te.B0.x)/2-ee.x,Z.tz+=(te.A0.z+te.B0.z)/2-ee.z,pe(),Jt()}}}});let ui=E=>{if(wn.has(E.pointerId)){Fr(E);return}if(Se.has(E.pointerId)){if(Se.delete(E.pointerId),Se.size===1){let[O]=[...Se.values()];te={type:"pan",anchor:jt(O.x,O.y),lt:performance.now()},Te={x:0,z:0};return}if(Se.size===0){if(te?.type==="pan"&&performance.now()-te.lt>60&&(Te={x:0,z:0}),te=null,Ae&&!Ae.moved&&performance.now()-Ae.t<350){let O=performance.now();if(O-We<300){let q=jt(E.clientX,E.clientY);q&&kt({tx:q.x,tz:q.z,dist:Z.dist*.5},450),We=0,clearTimeout(R)}else{We=O;let q=E.clientX,gt=E.clientY;R=setTimeout(()=>j(q,gt),260)}}Ae=null}}},R=0;h.addEventListener("pointerup",ui),h.addEventListener("pointercancel",ui),h.addEventListener("wheel",E=>{if(Ki()){E.preventDefault(),Ee.zoom=En(Ee.zoom*Math.exp(E.deltaY*.0015),.4,3.5),Ee.last=performance.now();return}if(!vn())return;E.preventDefault(),Ze=null,E.ctrlKey;let O=jt(E.clientX,E.clientY);Z.dist*=Math.exp(E.deltaY*(E.ctrlKey?.01:.0015)),pe(),Jt();let q=jt(E.clientX,E.clientY);O&&q&&(Z.tx+=O.x-q.x,Z.tz+=O.z-q.z,pe(),Jt())},{passive:!1});function j(E,O){let q=h.getBoundingClientRect();ot.set((E-q.left)/q.width*2-1,-((O-q.top)/q.height)*2+1),zt.setFromCamera(ot,u);let gt=null,_t=zt.intersectObjects(m.unitMeshes,!1)[0];if(_t&&(gt=_t.object.userData.unit?{kind:"unit",u:_t.object.userData.unit}:{kind:"fac",f:_t.object.userData.fac}),!gt){let Ft=jt(E,O,0);if(Ft){let qt=t.parking.spots.find(It=>Ft.x>=It.x&&Ft.x<=It.x+It.w&&Ft.z>=It.y&&Ft.z<=It.y+It.d);gt=qt?{kind:"spot",spot:qt,x:Ft.x,z:Ft.z}:{kind:"floor",x:Ft.x,z:Ft.z,inside:L(Ft.x,Ft.z)}}}gt&&l({type:"pick",hit:gt})}let J={pos:new k,look:new k,up:new k(0,1,0),fov:40},st=null,K=0,Mt=0,Xt=0,Nt=2,re=!1,_e=0,Ie=1.35;function me(){return{pos:u.position.clone(),look:new k(0,0,-1).applyQuaternion(u.quaternion).multiplyScalar(Z.dist||10).add(u.position),up:new k(0,1,0).applyQuaternion(u.quaternion),fov:u.fov}}function $e(){let E={...Z},O=u.position.clone(),q=u.quaternion.clone();Jt();let gt=me();return gt.look.set(Z.tx,0,Z.tz),gt.fov=Dt(),u.position.copy(O),u.quaternion.copy(q),Object.assign(Z,E),gt}function rn(E,O){let q=E.len,gt=En(O/q,0,1),_t=E.curve.getPointAt(gt),Ft=E.curve.getPointAt(Math.min(1,gt+.6/q)),qt=new k(Ft.x-_t.x,0,Ft.z-_t.z);if(qt.lengthSq()<1e-6){let bt=E.curve.getPointAt(Math.max(0,gt-.6/q));qt.set(_t.x-bt.x,0,_t.z-bt.z)}qt.lengthSq()<1e-6&&qt.set(0,0,-1),qt.normalize();let It=3.6;for(;It>.9;It-=.2){let bt=!0;for(let ae=.4;ae<=It;ae+=.2)if(!ie(_t.x-qt.x*ae,_t.z-qt.z*ae)){bt=!1;break}if(bt)break}let ge=St>nt;return{pos:new k(_t.x-qt.x*It,2.9+(3.6-It)*.35,_t.z-qt.z*It),look:new k(_t.x+qt.x*4.5,.35,_t.z+qt.z*4.5),up:new k(0,1,0),fov:ge?62:50}}function an(E){let O=y(E.p),q=E.r[E.r.length-1],gt=O.x-q[0],_t=O.z-q[1],Ft=Math.hypot(gt,_t);if(Ft<.3){let qt=E.r[E.r.length-2]??q;gt=q[0]-qt[0],_t=q[1]-qt[1],Ft=Math.hypot(gt,_t)||1}return{ht:O,st:q,ux:gt/Ft,uz:_t/Ft}}function qn(E){let{ht:O,st:q,ux:gt,uz:_t}=an(E),Ft=St>nt,qt=E.p.kind==="car",It=qt?8:7.5;for(;It>2&&!ie(q[0]-gt*It,q[1]-_t*It);)It-=.5;let ge=-_t*1.6,bt=gt*1.6;return{pos:new k(q[0]-gt*It+ge,qt?4.6:3.8,q[1]-_t*It+bt),look:new k(O.x,qt?.8:2.6,O.z),up:new k(0,1,0),fov:Ft?66:54}}function Xe(E,O,q,gt=4){let _t=new k().lerpVectors(E.pos,O.pos,q);return _t.y+=Math.sin(Math.PI*q)*gt*(1-q),{pos:_t,look:new k().lerpVectors(E.look,O.look,q),up:new k().lerpVectors(E.up,O.up,Math.min(1,q*1.4)).normalize(),fov:E.fov+(O.fov-E.fov)*q}}function xe(E){u.near=.1,u.far=900,u.position.copy(E.pos),u.up.copy(E.up),u.fov=E.fov,u.updateProjectionMatrix(),u.lookAt(E.look),J.look.copy(E.look)}function Cn(E){Wt=E,K=performance.now(),l({type:"mode",mode:E})}function Je(E,O,q=1){let gt=E.len,_t=En(O/gt,0,1),Ft=E.curve.getPointAt(_t),qt=E.curve.getPointAt(Math.min(1,_t+.5/gt)),It=E.curve.getPointAt(Math.max(0,_t-.5/gt));xt.x=Ft.x,xt.z=Ft.z;let ge=qt.x-It.x,bt=qt.z-It.z;if(Math.hypot(ge,bt)>.001){let ae=Math.atan2(ge,-bt)/Un;xt.yaw+=Yl(xt.yaw,ae)*q}}function In(E,O){let q=E.len-O,gt=T.total-E.from-O,_t=E.man[_e];for(;_t&&_t.dir!=="arrive"&&_t.at-O<-.5;)_e++,_t=E.man[_e];if(!_t)return;let Ft=_t.at-O,qt,It;_t.dir==="arrive"?(qt=q>3?`Straight on \xB7 ${Math.round(q)} m`:_t.text,It=q<3?"arrive":"straight"):(qt=Ft>2.5?`In ${Math.round(Ft)} m, ${_t.text.charAt(0).toLowerCase()+_t.text.slice(1)}`:_t.text,It=Ft<6?_t.dir:"straight"),l({type:"guide",text:qt,dir:It,left:Math.max(0,q),total:Math.max(0,gt),leg:Mt,legs:V.length,p:E.p})}function zn(){return T?(st=me(),Mt=0,Xt=0,_e=0,Lt&&(Lt.target=0),re=!1,Zt.target=1,Je(V[0],0),Cn("toRun"),In(V[0],0),!0):!1}function Yn(){Wt!=="arrive"||Mt>=V.length-1||(ft.visible=!1,o&&(o.style.display="none"),st=me(),Mt++,Xt=0,_e=0,Lt&&(Lt.target=0),Cn("leave"),In(V[Mt],0))}function cn(E=!1){st=me(),ft.visible=!1,o&&(o.style.display="none"),Zt.target=E?1:0;let O=oe(80);Object.assign(Z,{tx:xt.x,tz:xt.z-4,dist:O,pitch:Math.max(Z.pitch,35)}),pe(),Cn("toMap")}function Fe(){if(!T)return;let E=V[0].r[0];xt.x=E[0],xt.z=E[1],st=me(),Mt=0,Xt=0,_e=0,Lt&&(Lt.target=0),ft.visible=!1,o&&(o.style.display="none"),Cn("leave"),In(V[0],0)}function di(E){let O=y(E.p),q=E.p.stand,gt=Math.atan2(O.x-q[0],O.z-q[1])-Math.PI/2}let Bn=performance.now(),on=null,ni=null;function Zn(){on?.dispose?.(),on=null,ni=null,a&&(on=new Sa(c),on.addPass(new wa(d,u)),ni=new wr(d,u,nt,St),ni.updateGtaoMaterial({radius:.35,distanceExponent:1.5,thickness:1,scale:1.2,samples:12}),on.addPass(ni),on.addPass(new Ta),on.setSize(nt,St))}let nr=-1,As=2;function Vi(E){Zt.k=E;let O=.22+.78*E;p.scale.y=O,A.scale.y=O,A.visible=E>.55,w.visible=E<.997,Math.abs(E-nr)>1e-4&&(As=2,nr=E)}function bo(){let E=Zt.k<.4,O=St/(2*u.position.distanceTo($t.set(Z.tx,0,Z.tz))*Math.tan(u.fov*Un/2)),q=2*Math.tan(u.fov*Un/2)/St,gt=O>5.5,_t=1-Zt.k/.4,Ft=[];for(let qt of _){let It=qt.userData,ge=E;if(It.kind==="half"&&(ge&&=gt),It.kind==="num"&&(ge&&=!gt&&O>3),ge)if($t.copy(qt.position).project(u),$t.z>1)ge=!1;else{let bt=($t.x*.5+.5)*nt,ae=(-$t.y*.5+.5)*St,ye=[bt-It.wPx/2-3,ae-It.hPx/2-2,bt+It.wPx/2+3,ae+It.hPx/2+2];Ft.some(ee=>ye[0]<ee[2]&&ye[2]>ee[0]&&ye[1]<ee[3]&&ye[3]>ee[1])?ge=!1:Ft.push(ye)}qt.visible=ge,ge&&(qt.scale.set(It.wPx*q,It.hPx*q,1),qt.material.opacity=_t)}}let Eo=!0;function ir(E){if(requestAnimationFrame(ir),!Eo){Bn=E;return}let O=Math.min(.1,(E-Bn)/1e3);Bn=E;let q=(E-K)/1e3;if(er(O,E),Wt==="map"&&(Math.abs(Zt.k-Zt.target)>.001?Vi(Zt.k+(Zt.target-Zt.k)*(1-Math.exp(-O*3.2))):Zt.k!==Zt.target&&Vi(Zt.target)),Wt==="map"){if(Ze){let bt=En((E-Ze.t0)/Ze.ms,0,1),ae=w1(bt);for(let ye of["tx","tz","dist","yaw","pitch"])Z[ye]=Ze.from[ye]+(Ze.to[ye]-Ze.from[ye])*ae;pe(),bt>=1&&(Ze=null)}else if(!te&&Math.abs(Te.x)+Math.abs(Te.z)>1e-5){Z.tx+=Te.x*O*1e3,Z.tz+=Te.z*O*1e3;let bt=Math.exp(-O*5);Te.x*=bt,Te.z*=bt,Math.abs(Te.x)+Math.abs(Te.z)<2e-4&&(Te={x:0,z:0}),pe()}u.fov=Dt(),u.near=En(Z.dist*.04,.05,8),u.far=Z.dist*3+700,u.updateProjectionMatrix(),Jt()}else if(Wt==="toRun"){let bt=En(q/2.8,0,1),ae=Ar(bt);xe(Xe(st,rn(V[0],0),ae)),Vi(Math.max(Zt.k,Ar(En(bt*1.25,0,1)))),bt>=1&&Cn("run")}else if(Wt==="run"||Wt==="leave"){let bt=V[Mt];if(Wt==="leave"){let ae=En(q/1.4,0,1);Zt.k<1&&Vi(Math.min(1,Zt.k+O*2)),xe(Xe(st,rn(bt,0),Ar(ae),.6)),Je(bt,0,.2),ae>=1&&Cn("run")}else{if(Lt){let ee=Math.min(bt.len,Lt.target);Xt+=(ee-Xt)*(1-Math.exp(-O*3)),ee>=bt.len-.01&&bt.len-Xt<.08&&(Xt=bt.len)}else re||(Xt=Math.min(bt.len,Xt+Ie*Nt*O));if(Je(bt,Xt,Lt&&Lt.yaw!=null?0:.25),Lt&&Lt.yaw!=null&&(xt.yaw+=Yl(xt.yaw,Lt.yaw)*Math.min(1,O*8)),Gt){Gt.k=Math.min(1,Gt.k+O*1.1);let ee=Ar(Gt.k);xt.x+=Gt.x*ee,xt.z+=Gt.z*ee}let ae=Qi(rn(bt,Xt)),ye=1-Math.exp(-O*(wn.size?10:4));u.position.lerp(ae.pos,ye),J.look.lerp(ae.look,ye),u.up.set(0,1,0),u.fov+=(ae.fov-u.fov)*ye,u.updateProjectionMatrix(),u.lookAt(J.look),In(bt,Xt),Xt>=bt.len-.001&&(st=me(),di(bt),Cn("arrive"),l({type:"arrive",p:bt.p,leg:Mt,legs:V.length,last:Mt===V.length-1}))}bt.meshes.forEach(ae=>ae.material.uniforms.uCut.value=Xt-.3),V.forEach((ae,ye)=>{ye<Mt&&ae.meshes.forEach(ee=>ee.material.uniforms.uCut.value=1e6)})}else if(Wt==="arrive"){let bt=V[Mt],ae=En(q/1.6,0,1);xe(Xe(st,Qi(qn(bt)),Ar(ae),.5));let{ht:ye,st:ee}=an(bt);xt.x=ee[0],xt.z=ee[1],xt.yaw+=Yl(xt.yaw,Math.atan2(ye.x-xt.x,-(ye.z-xt.z))/Un)*.12,o&&ae>.55&&($t.set(ye.x,ye.y+(bt.p.kind==="car"?1.6:2.4),ye.z).project(u),o.style.display="block",o.style.transform=`translate(${($t.x*.5+.5)*nt}px, ${(-$t.y*.5+.5)*St}px) translate(-50%, -100%)`)}else if(Wt==="toMap"){let bt=En(q/2.2,0,1),ae=Ar(bt);xe(Xe(st,$e(),ae,3)),Zt.target===0&&Vi(Math.min(Zt.k,1-Ar(En(bt*1.2,0,1)))),bt>=1&&(Cn("map"),sr())}rt.position.set(xt.x,0,xt.z),Qt.rotation.y=Math.PI-xt.yaw*Un;let gt=Wt==="map"||Wt==="toMap"?En(u.position.distanceTo(rt.position)*.035,1,7):1;ve.scale.setScalar(ve.scale.x+(gt-ve.scale.x)*Math.min(1,O*6));let _t=E/1400%1;Et.scale.setScalar(.9+_t*1.1),Et.material.opacity=.5*(1-_t),xt.x,xt.z,lt.forEach((bt,ae)=>{let ye=V[ae],ee=!1,je=Wt==="map"||Wt==="toMap"?En(u.position.distanceTo(bt.position)*.05,1,9):1;bt.userData.inner.position.set(0,.3+Math.sin(E/300+ae)*.08*je,0),bt.userData.inner.scale.setScalar(je),bt.userData.inner.rotation.y+=O,bt.userData.ring.scale.setScalar(Math.min(je,1.6)),bt.visible=!(Wt==="arrive"&&ae===Mt)&&!((Wt==="run"||Wt==="leave"||Wt==="arrive")&&ae<Mt)});let Ft=Zt.k,qt=Wt==="map"||Wt==="toMap"?En(u.position.distanceTo($t.set(Z.tx,0,Z.tz))*.016,.62,1.5):.62,It=E/1e3;V.forEach(bt=>{let ae=bt.mats;ae.casing.uniforms.uOpacity.value=.26*(1-Ft),ae.casing.uniforms.uWidth.value=qt*2.8,ae.blue.uniforms.uOpacity.value=.9*(1-Ft),ae.blue.uniforms.uWidth.value=qt,ae.glass.uniforms.uOpacity.value=.5*Ft,ae.glass.uniforms.uWidth.value=Math.max(.6,qt*.9),ae.chev.uniforms.uOpacity.value=.95*Ft,ae.chev.uniforms.uWidth.value=.46,ae.chev.uniforms.uTime.value=It*.9,bt.meshes.forEach(ye=>ye.visible=ye.material.uniforms.uOpacity.value>.01)});let ge=u.position.y<4.4;if(N.visible){let bt=N.userData.tag,ae=2*Math.tan(u.fov*Un/2)/St;bt.scale.set(86*ae,32*ae,1)}bo(),As>0&&(c.shadowMap.needsUpdate=!0,As--),on&&Zt.k>.5?on.render():c.render(d,u),l({type:"frame",yaw:Z.yaw,pitch:Z.pitch})}function sr(){V.forEach(E=>E.meshes.forEach(O=>O.material.uniforms.uCut.value=-1))}function Si(){nt=Math.max(1,i.clientWidth),St=Math.max(1,i.clientHeight),c.setSize(nt,St),u.aspect=nt/St,(Kt.top||Kt.bottom)&&u.setViewOffset(nt,St,0,(Kt.bottom-Kt.top)/2,nt,St),u.updateProjectionMatrix(),on?.setSize(nt,St),ni?.setSize?.(nt,St)}return new ResizeObserver(Si).observe(i),Si(),Zn(),Vi(0),u.fov=Dt(),Z.dist=X(),pe(),Jt(),requestAnimationFrame(ir),{M:t,built:m,camera:u,renderer:c,user:xt,get mode(){return Wt},get style(){return Zt.target},get rig(){return Z},setInsets(E,O){Kt={top:E,bottom:O};let q=(O-E)/2;u.setViewOffset(nt,St,0,q,nt,St),u.updateProjectionMatrix()},setStyle(E){Zt.target=E?1:0,E&&kt({pitch:Math.max(Z.pitch,50)},900)},set2D(E){kt({pitch:E?.5:45},650)},northUp(){kt({yaw:0},500)},zoom(E){kt({dist:Z.dist*E},350)},overview(E){let O=Pe(t.footprint,{tx:165,tz:105,dist:200,yaw:0,pitch:38},14);E?(Object.assign(Z,O),pe(),Jt()):kt(O,900)},recenter(){kt({tx:xt.x,tz:xt.z-6,dist:oe(55),pitch:45},800)},focusPoint(E,O,q=24){kt({tx:E,tz:O,dist:oe(q),pitch:Math.max(35,Z.pitch)},800)},fitRoute(){if(!T)return;let E=[[xt.x,xt.z]];T.legs.forEach(O=>O.r.forEach(q=>E.push(q))),kt(Pe(E,{tx:Z.tx,tz:Z.tz,dist:60,yaw:0,pitch:32},34,72),900)},setActive(E){Eo=E,E&&(Bn=performance.now(),Si())},exitNow(){Wt="map",Zt.target=0,Vi(0),ft.visible=!1,o&&(o.style.display="none"),sr()},recenterRun(){Ee.snapping=!0},setTheme(E){Object.assign(at,E),[Ce,ht,Et.material,tt,pt].forEach(O=>O.color.set(at.me)),fe.color.set(at.dest),fe.emissive.set(at.dest),lt.forEach(O=>O.userData.ring.material.color.set(at.dest)),V.forEach(O=>{["casing","blue","glass"].forEach(q=>O.mats[q].uniforms.uColor.value.set(at.route)),O.mats.blue.uniforms.uWalked.value.set(at.walked)})},setConfidence(E){yt.visible=!!E,E&&yt.scale.set(E,1,E)},driftOff(E=4){if(Wt!=="run"||!T)return!1;let O=V[Mt],q=O.curve.getTangentAt(En(Xt/O.len,0,1));return Gt={x:-q.z*E,z:q.x*E,k:0},re=!0,!0},rerouteHere(){if(!T)return null;let E=T.stops.slice(Mt);Gt=null,re=!1,ft.visible=!1,Wt="map";let O=ut(E,{optimize:!1});return O&&zn(),O},setManual(E){Lt=E?{target:0,yaw:null}:null},stepBy(E){!Lt||Wt!=="run"||!T||(Lt.target=Math.min(V[Mt].len,Math.max(Lt.target,Xt)+E))},nextTurn(){if(!Lt||Wt!=="run"||!T)return;let E=V[Mt],O=E.man.find(q=>q.dir!=="arrive"&&q.at>Math.max(Xt,Lt.target)+1);Lt.target=O?Math.min(E.len,O.at+1.5):E.len},setWalkYaw(E){Lt&&(Lt.yaw=E)},get routeYaw(){if(!T||!V[Mt])return xt.yaw;let E=V[Mt],O=E.curve.getTangentAt(En(Xt/E.len,0,1));return Math.atan2(O.x,-O.z)/Un},get legIndex(){return Mt},get paused(){return re},setRoute:ut,clearRoute:et,startRun:zn,nextLeg:Yn,toMap:cn,replay:Fe,pause(E){return re=E??!re,re},setSpeed(E){Nt=E},setUser(E,O,q){xt.x=E,xt.z=O,q!==void 0&&(xt.yaw=q)},resetUser(){xt.x=Pt[0],xt.z=Pt[1],xt.yaw=0},siteView(){kt(Pe([[0,0],[t.site[0],0],[t.site[0],t.site[1]],[0,t.site[1]]],{tx:180,tz:150,dist:300,yaw:0,pitch:30},10),900)},setMyCar(E){if(G=E,N.visible=!!E,E){N.position.set(E.x+E.w/2,0,E.y+E.d/2),N.rotation.y=E.rot===90?Math.PI/2:0;let O=m.cars.indexOf(E);if(m.carsIM.count=m.cars.length,O>=0){let q=new De().makeScale(0,0,0);m.carsIM.setMatrixAt(O,q),m.carsIM.instanceMatrix.needsUpdate=!0}As=2}},inside:(E,O)=>L(E,O),grid:I,setQuality(E){a=E!=="lite",c.setPixelRatio(Math.min(devicePixelRatio,a?2:1.5)),Si(),Zn()},get quality(){return a?"high":"lite"},project(E,O,q){return $t.set(E,O,q).project(u),{x:($t.x*.5+.5)*nt,y:(-$t.y*.5+.5)*St,vis:$t.z<1}}}}var T1={back:'<path d="M15 5l-7 7 7 7"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',scan:'<path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2"/><path d="M8 8v8M11 8v8M14 8v8M17 8v8" stroke-width="1.6"/>',compass:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l2.2 5.5h-4.4z" fill="#FF6B4A" stroke="none"/><path d="M12 17.5l-2.2-5.5h4.4z" fill="currentColor" stroke="none" opacity=".35"/>',cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',map:'<path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',locate:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7.5"/>',play:'<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 1113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',home:'<path d="M4 10.5L12 4l8 6.5V19a1 1 0 01-1 1h-4.5v-6h-5v6H5a1 1 0 01-1-1z"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" stroke-width="1.8"/>',cart:'<path d="M3 4h2.2l2.3 11h10.2l2.1-8H6.4"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',user:'<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/>',tag:'<path d="M3.5 12.5V4.5a1 1 0 011-1h8l8 8-9 9z"/><circle cx="8" cy="8" r="1.6"/>',help:'<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.5a2.4 2.4 0 114 1.8c-.9.6-1.7 1.1-1.7 2.2M12 16.6v.4"/>',run:'<path d="M5 12h11M12 6l6 6-6 6"/>',store:'<path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM4 9a2.7 2.7 0 005.3 0 2.7 2.7 0 005.4 0 2.7 2.7 0 005.3 0"/><path d="M10 20v-5h4v5"/>',chev:'<path d="M9 5l7 7-7 7"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.4 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6v.4"/>',out:'<path d="M14 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4M10 8l-4 4 4 4M6 12h10"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10.5 21l2-6.5 2.5 2.5V21M8 11.5l2.5-4 3 .5 2 3.5 2.5 1M12.5 14.5l-1-4"/>',shelf:'<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M4 9h16M4 14.5h16M8 5.5v2M11 5.5v2M8 11v2M14 11v2M9 16.5v2M15 16.5v2"/>',speaker:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.3 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.3-3.5-8.5s1-6 3.5-8.5z"/>',text:'<path d="M4 7V5h11v2M9.5 5v14M7.5 19h4M14 12v-1h6v1M17 11v8M15.8 19h2.4"/>',access:'<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8l7 1.5L19 8M12 9.5v4.5l-3 6.5M12 14l3 6.5"/>',sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',door:'<path d="M5 21V4.5A1.5 1.5 0 016.5 3h11A1.5 1.5 0 0119 4.5V21M3 21h18"/><circle cx="15" cy="12.5" r="1"/>',coffee:'<path d="M5 9h11v5a5 5 0 01-5 5H10a5 5 0 01-5-5zM16 10.5h1.5a2.5 2.5 0 010 5H16M8 3.5v2.5M11.5 3.5v2.5"/>',pill:'<rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.8 8.9l4.4 6.2"/>',desk:'<path d="M3 10h18M5 10v10M19 10v10M8 10V6h8v4"/>',trolley:'<path d="M3 4h2.2l2.3 11h10.2l2.1-8H6.4"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="16.5" cy="19" r="1.5"/>',receipt:'<path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',google:"",apple:"",replay:'<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/>',next:'<path d="M5 12h12M13 7l5 5-5 5"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',star:'<path d="M12 3.8l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16.4l-5.1 2.8 1.1-5.6-4.2-3.9 5.7-.7z"/>'};function Q(i,t=22,e="currentColor",n=2){return i==="google"?`<svg width="${t}" height="${t}" viewBox="0 0 24 24"><path d="M21.6 12.2c0-.7-.1-1.3-.2-1.9H12v3.7h5.4a4.6 4.6 0 01-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" fill="#4285F4"/><path d="M12 22c2.7 0 5-.9 6.6-2.5l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0012 22z" fill="#34A853"/><path d="M6.4 13.9a6 6 0 010-3.8V7.5H3.1a10 10 0 000 9z" fill="#FBBC05"/><path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 003.1 7.5l3.3 2.6C7.2 7.8 9.4 6 12 6z" fill="#EA4335"/></svg>`:i==="apple"?`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="#111"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7a4.5 4.5 0 00-3.5-1.9c-1.5-.2-2.9.9-3.7.9s-1.9-.9-3.2-.8A4.7 4.7 0 004.1 9.5c-1.7 2.9-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8 2.1-1.2 2.9-2.4a10 10 0 001.3-2.7 4.2 4.2 0 01-2.4-3.9zM14 5.5A4.2 4.2 0 0015 2.5a4.4 4.4 0 00-2.9 1.5 4 4 0 00-1 2.9A3.6 3.6 0 0014 5.5z"/></svg>`:`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" style="stroke:${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${T1[i]||""}</svg>`}var A1=0;function yo(i=40){let t="lg"+ ++A1;return`<svg width="${i}" height="${i}" viewBox="0 0 48 48"><defs><linearGradient id="${t}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#35D6B5"/><stop offset="1" stop-color="#2F7BFF"/></linearGradient></defs><path d="M24 6l13 32-13-7-13 7z" fill="url(#${t})"/><path d="M24 6l13 32-13-7z" fill="#1D62DB" opacity=".25"/></svg>`}var R1=[[/banana/i,"#F4D03F"],[/apple/i,"#D7263D"],[/orange|mandarin/i,"#F28C28"],[/tomato/i,"#E03A2F"],[/cucumber|lettuce|spinach|broccoli|herb|parsley|mint/i,"#4E9A3A"],[/potato|onion/i,"#C49A5A"],[/lemon/i,"#F2E35A"],[/grape/i,"#6A1B4D"],[/avocado/i,"#3E6B2A"],[/carrot/i,"#F08A24"],[/date/i,"#6D3B1F"],[/strawberr/i,"#E0314B"],[/mango/i,"#F6B93B"],[/pepper|capsicum/i,"#D93A2B"],[/watermelon/i,"#3E8E41"]];function Aa(i,t){let e=parseInt(i.slice(1),16),n=e>>16,s=e>>8&255,r=e&255;return t<0?(n*=1+t,s*=1+t,r*=1+t):(n+=(255-n)*t,s+=(255-s)*t,r+=(255-r)*t),`rgb(${n|0},${s|0},${r|0})`}var Qu=new Map;function wp(i){if(i.shape==="fruit"){let t=R1.find(([e])=>e.test(i.name));return t?t[1]:"#7CB342"}return i.color||"#2F7BFF"}function td(i){return Aa(wp(i),.84)}function ed(i){if(Qu.has(i.id))return Qu.get(i.id);let t=200,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=wp(i),r=Aa(s,-.25),a=Aa(s,.35),o=i.name.split(" ")[0].slice(0,9);n.save(),n.fillStyle="rgba(0,0,0,0.12)",n.beginPath(),n.ellipse(100,182,58,9,0,0,7),n.fill(),n.restore();let l=(d,u,f,g,x=8)=>{n.fillStyle="#fff",n.beginPath(),n.roundRect(d,u,f,g,x),n.fill(),n.fillStyle=r,n.font=`800 ${Math.min(22,f/4.4)}px "DM Sans", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(o,d+f/2,u+g/2+1)},c=(d,u,f,g)=>{let x=n.createLinearGradient(d,0,d+f,0);x.addColorStop(0,"rgba(255,255,255,0.0)"),x.addColorStop(.18,"rgba(255,255,255,0.28)"),x.addColorStop(.32,"rgba(255,255,255,0.0)"),x.addColorStop(1,"rgba(0,0,0,0.10)"),n.fillStyle=x,n.fillRect(d,u,f,g)};switch(i.shape){case"box":{n.fillStyle=r,n.beginPath(),n.moveTo(52,34),n.lineTo(140,34),n.lineTo(156,22),n.lineTo(156,160),n.lineTo(140,174),n.lineTo(140,34),n.fill(),n.fillStyle=s,n.beginPath(),n.roundRect(48,32,94,142,6),n.fill(),c(48,32,94,142),n.fillStyle=a,n.fillRect(48,140,94,10),l(58,70,74,40),n.fillStyle="#fff",n.globalAlpha=.85,n.beginPath(),n.arc(95,135,0,0,7),n.fill(),n.globalAlpha=1;break}case"bag":{n.fillStyle=s,n.beginPath(),n.moveTo(52,40),n.quadraticCurveTo(100,26,148,40),n.lineTo(156,164),n.quadraticCurveTo(100,182,44,164),n.closePath(),n.fill(),n.fillStyle=r,n.fillRect(52,36,96,10),c(44,36,112,140),l(64,84,72,38);break}case"bottle":{n.fillStyle=r,n.fillRect(88,14,24,18),n.fillStyle=s,n.beginPath(),n.moveTo(90,32),n.lineTo(110,32),n.quadraticCurveTo(112,52,132,62),n.lineTo(132,170),n.quadraticCurveTo(100,178,68,170),n.lineTo(68,62),n.quadraticCurveTo(88,52,90,32),n.fill(),c(68,32,64,142),l(72,96,56,40,6);break}case"jar":{n.fillStyle=r,n.beginPath(),n.roundRect(64,30,72,22,5),n.fill(),n.fillStyle=s,n.beginPath(),n.roundRect(58,50,84,124,18),n.fill(),c(58,50,84,124),l(64,92,72,40);break}case"can":{n.fillStyle=s,n.fillRect(62,46,76,120),n.fillStyle=r,n.beginPath(),n.ellipse(100,166,38,9,0,0,Math.PI),n.fill(),n.fillStyle="#C9CED6",n.beginPath(),n.ellipse(100,46,38,9,0,0,7),n.fill(),n.fillStyle="#AEB5BF",n.beginPath(),n.ellipse(100,46,30,6,0,0,7),n.fill(),c(62,46,76,120),l(66,88,68,36,6);break}case"carton":{n.fillStyle=r,n.beginPath(),n.moveTo(66,52),n.lineTo(100,22),n.lineTo(134,52),n.fill(),n.fillStyle="#fff",n.fillRect(96,16,8,10),n.fillStyle=s,n.fillRect(66,52,68,122),n.fillStyle="#fff",n.fillRect(66,52,68,50),n.fillStyle=s,n.beginPath(),n.arc(100,80,15,0,7),n.fill(),c(66,52,68,122),n.fillStyle="#fff",n.font='800 17px "DM Sans", sans-serif',n.textAlign="center",n.fillText(o,100,140);break}case"fruit":{[[72,120],[128,120],[100,84]].forEach(([u,f],g)=>{let x=n.createRadialGradient(u-10,f-12,4,u,f,34);x.addColorStop(0,Aa(s,.4)),x.addColorStop(1,Aa(s,-.15)),n.fillStyle=x,n.beginPath(),/banana/i.test(i.name)?n.ellipse(u,f,44,30*.55,-.5+g*.3,0,7):n.arc(u,f,30,0,7),n.fill(),n.fillStyle="#3E7B2A",n.beginPath(),n.ellipse(u+6,f-30+2,9,4,-.6,0,7),n.fill()});break}case"bread":{n.fillStyle="#D29A5A",n.beginPath(),n.roundRect(42,70,116,86,40),n.fill(),n.fillStyle="#E8B878",n.beginPath(),n.roundRect(48,64,104,66,34),n.fill(),n.strokeStyle="#B77B3B",n.lineWidth=5,n.lineCap="round";for(let d of[72,98,124])n.beginPath(),n.moveTo(d,80),n.lineTo(d+12,104),n.stroke();break}case"counter":default:{n.fillStyle="#EEF1F5",n.beginPath(),n.roundRect(38,104,124,58,14),n.fill(),n.fillStyle=s,n.beginPath(),n.ellipse(100,112,48,26,0,0,7),n.fill(),n.fillStyle=Aa(s,.3),n.beginPath(),n.ellipse(88,104,20,8,-.3,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.roundRect(64,140,72,16,5),n.fill();break}}let h=e.toDataURL("image/png");return Qu.set(i.id,h),h}var ws=i=>"AED "+i.toFixed(2),Ht=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);var C=i=>document.getElementById(i),gd=C("stage"),dc=matchMedia("(pointer: coarse)").matches||/Android|iPhone|iPad/.test(navigator.userAgent);function Cp(){let i=!dc&&innerWidth>700&&innerHeight>560;document.body.classList.toggle("framed",i),gd.style.transform=i?`scale(${Math.min(1,(innerHeight-40)/864,(innerWidth-40)/410)})`:""}addEventListener("resize",Cp);Cp();var pn={get(i,t){try{let e=localStorage.getItem("wayzy_"+i);return e?JSON.parse(e):t}catch{return t}},set(i,t){try{localStorage.setItem("wayzy_"+i,JSON.stringify(t))}catch{}}},mt={user:pn.get("user",null),list:pn.get("list",null),trolley:pn.get("trolley",[]),recent:pn.get("recent",["Shoes","Toilets","Milk","Coffee"]),runs:pn.get("runs",0),car:pn.get("car",null),carTime:pn.get("carTime",""),venue:pn.get("venue","mall"),startAt:pn.get("startAt","main"),fav:pn.get("fav",[]),venuePicked:pn.get("venuePicked",!1),adm:pn.get("adm",null),set:pn.get("settings",{hq:!dc,speed:2,big:!1,stepFree:!1,notify:!0})},sn=()=>{pn.set("user",mt.user),pn.set("list",mt.list),pn.set("trolley",mt.trolley),pn.set("recent",mt.recent),pn.set("settings",mt.set),pn.set("runs",mt.runs),pn.set("car",mt.car),pn.set("carTime",mt.carTime),pn.set("venue",mt.venue),pn.set("startAt",mt.startAt),pn.set("fav",mt.fav),pn.set("venuePicked",mt.venuePicked),pn.set("adm",mt.adm)},Ne,yi={},vd,ue=null,we=null,Cr={harbour:{name:"Harbour",css:{"--blue":"#2F7BFF","--blue-d":"#1D62DB","--blue-l":"#EAF2FF","--mint":"#35D6B5","--mint-d":"#16A487","--mint-l":"#E4F8F3","--coral":"#FF6B4A","--coral-d":"#E0502F","--coral-l":"#FFEDE8","--ink":"#1B2533","--bg":"#F3F5F8","--accent":"#35D6B5","--on-accent":"#0B2A24","--hero":"#1D62DB","--hero2":"#16A487"},map:{route:3111935,walked:10338037,me:3111935,dest:16739146}},forest:{name:"Forest",css:{"--blue":"#1A5A45","--blue-d":"#0F3D2E","--blue-l":"#E6F0EA","--mint":"#8CCB3C","--mint-d":"#2F8A4E","--mint-l":"#E8F3E3","--coral":"#E8643C","--coral-d":"#C94E2A","--coral-l":"#FBEAE3","--ink":"#14231D","--bg":"#F3F2EC","--accent":"#BDEB43","--on-accent":"#12301F","--hero":"#164B3A","--hero2":"#0F3D2E"},map:{route:2069606,walked:11130047,me:1461050,dest:15230012}},dusk:{name:"Navy",css:{"--blue":"#22305A","--blue-d":"#151E3A","--blue-l":"#ECEEF6","--mint":"#3CC2A6","--mint-d":"#1C8F79","--mint-l":"#E2F4EF","--coral":"#F47721","--coral-d":"#D25F0F","--coral-l":"#FEEDE0","--ink":"#161D2B","--bg":"#F4F3EF","--accent":"#F47721","--on-accent":"#FFFFFF","--hero":"#22305A","--hero2":"#151E3A"},map:{route:4482784,walked:11780850,me:2240602,dest:16021281}}},Ra=i=>getComputedStyle(document.documentElement).getPropertyValue(i).trim()||"#2F7BFF";function sd(i){let t=Cr[i]||Cr.harbour;mt.set.theme=Cr[i]?i:"harbour";for(let[e,n]of Object.entries(t.css))document.documentElement.style.setProperty(e,n);document.querySelector("meta[name=theme-color]")?.setAttribute("content",t.css["--bg"]);for(let e of Object.values(Sn))e?.setTheme(t.map)}var Le=(i,t=2200)=>{let e=C("toast");e.textContent=i,e.classList.add("show"),clearTimeout(Le.t),Le.t=setTimeout(()=>e.classList.remove("show"),t)},tc=[],xi=null,C1=[["home","Home","home"],["store","Map","map"],["list","List","list"],["trolley","Trolley","cart"],["account","Account","user"]],P1=new Set(["home","store","list","trolley","account"]);function Oe(i,{dir:t="fwd",reset:e=!1,arg:n}={}){let s=xi;s&&s!==i&&C("s-"+s).classList.remove("on","enter","enterBack","fade"),e?tc.length=0:t==="fwd"&&s&&s!==i&&tc.push(s),xi=i;let r=C("s-"+i);(tn[i]||(()=>{}))(n),r.classList.add("on",t==="back"?"enterBack":t==="fade"?"fade":"enter"),C("tabs").classList.toggle("on",P1.has(i)&&!(i==="store"&&ue&&ue.mode!=="map")),[...C("tabs").children].forEach(a=>a.classList.toggle("on",a.dataset.t===i)),ue&&ue.setActive(i==="store"),i==="store"&&requestAnimationFrame(Lr)}function Pp(){let i=tc.pop()||"home";Oe(i,{dir:"back"})}C("tabs").innerHTML=C1.map(([i,t,e])=>`<button data-t="${i}">${Q(e,24)}<span>${t}</span><i class="dotn" id="badge-${i}"></i></button>`).join("");C("tabs").onclick=i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset.t;e!==xi&&Oe(e,{reset:!0,dir:"fade"})};function Pr(){let i=mt.trolley.reduce((s,r)=>s+r.qty,0),t=(mt.list||[]).filter(s=>!s.done).length,e=C("badge-trolley"),n=C("badge-list");e.textContent=i,e.style.display=i?"flex":"none",n.textContent=t,n.style.display=t?"flex":"none"}document.addEventListener("click",i=>{i.target.closest("[data-back]")&&Pp()});var tn={},I1=()=>{let i=new Date().getHours();return i<12?"Good morning":i<17?"Good afternoon":"Good evening"},Ip=()=>(mt.user?.name||"Guest").split(" ")[0],Dp=()=>(mt.user?.name||"Guest").split(" ").map(i=>i[0]).join("").slice(0,2).toUpperCase(),Di=(i,t="",e=0)=>`<div class="pimg ${t}" style="background:${td(i)}${e?`;width:${e}px;height:${e}px;flex:none`:""}"><img src="${ed(i)}" alt=""></div>`,D1=i=>["","bottom shelf","lower shelf","middle shelf","eye level","top shelf"][i]||"",ji={};function L1(i,t){let e=go(vd,i,t.stand);if(!e)return null;let n=0;for(let s=1;s<e.length;s++)n+=Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]);return n}var F1=()=>ue&&ue===Sn.market?[ue.user.x,ue.user.z]:Ne.entrance.door,Jl=i=>ji[i.id]??i.price;function Qs(i){return ji[i.id]?`${ws(ji[i.id])}<span class="was">${i.price.toFixed(2)}</span>`:ws(i.price)}function fc(i){mt.list||=[],mt.list.some(t=>t.id===i.id)?Le("Already on your list"):(mt.list.push({id:i.id,done:!1}),sn(),Pr(),Le(`Added to your list \xB7 ${i.name}`))}function Lp(i,t=1){let e=mt.trolley.find(s=>s.id===i.id);e?e.qty+=t:mt.trolley.push({id:i.id,qty:t});let n=(mt.list||[]).find(s=>s.id===i.id);n&&(n.done=!0),sn(),Pr(),Le(`In your trolley \xB7 ${i.name}`)}var k1=["Spaghetti 500 g","Fresh Milk Full Fat 2 L","Basmati Rice 5 kg","Croissants 4 pk","Vanilla Ice Cream 2 L","Bananas per kg","Hazelnut Spread 400 g","Dishwasher Tablets 40 pk","Arabic Bread 6 pk","Black Tea 100 bags"],rd=()=>k1.map(i=>Ne.products.find(t=>t.name===i)).filter(Boolean),ec=[{k:"Fresh produce",label:"Fresh",col:"#9FD39A",at:[5.5,16],f:i=>i.zone==="produce"},{k:"Dairy",label:"Dairy",col:"#8FBDEB",at:[29,3],f:i=>i.zone==="dairy"},{k:"Bakery",label:"Bakery",col:"#F0C990",at:[46,5],f:i=>i.zone==="bakery"},{k:"Frozen",label:"Frozen",col:"#A6DDF0",at:[47.5,15],f:i=>i.zone==="frozen"},{k:"Pasta",label:"Pasta & rice",col:"#F5CB65",at:[17.5,11],f:i=>[2,3].includes(i.aisle)},{k:"Breakfast",label:"Breakfast",col:"#F2A68B",at:[14.1,11],f:i=>i.aisle===1},{k:"Drinks",label:"Drinks",col:"#8FD3C3",at:[38,16],f:i=>i.aisle===8||/Tea|Hot choc/.test(i.category)},{k:"Snacks",label:"Snacks",col:"#EE9FBE",at:[31.3,16],f:i=>i.aisle===6},{k:"Household",label:"Household",col:"#A9BBD0",at:[41.4,16],f:i=>i.aisle===9},{k:"Deli",label:"Butcher & deli",col:"#F3A9A0",at:[8,3],f:i=>i.zone==="deli"},{k:"Pharmacy",label:"Pharmacy",col:"#D4C4F0",at:[51.5,29],f:i=>i.zone==="pharmacy"}];(async function(){C("logoMark").innerHTML=yo(40),Oe("splash",{dir:"fade",reset:!0});let t=performance.now();try{await document.fonts.load('800 20px "DM Sans"')}catch{}sd(mt.set.theme||"harbour"),[Ne,we]=await Promise.all([fetch("./store.json").then(e=>e.json()),fetch("./mall.json").then(e=>e.json())]),Ne.products.forEach(e=>yi[e.id]=e),mt.adm?.renamed&&we.units.forEach(e=>{mt.adm.renamed[e.id]&&(e.name=mt.adm.renamed[e.id])}),vd=mo(Ne),Ne.products.filter((e,n)=>n%17===3||n%23===7).slice(0,12).forEach((e,n)=>ji[e.id]=Math.round(e.price*(.7+n%3*.08)*4)/4),mt.list||(mt.list=["Spaghetti 500 g","Fresh Milk Full Fat 2 L","Bananas per kg","Croissants 4 pk"].map(e=>Ne.products.find(n=>n.name===e)).filter(Boolean).map(e=>({id:e.id,done:!1}))),mt.set.big&&document.body.classList.add("bigtext"),Pr(),await new Promise(e=>setTimeout(e,Math.max(0,1500-(performance.now()-t)))),Oe(mt.user?mt.venuePicked?"home":"stores":"welcome",{dir:"fade",reset:!0}),window.__app={get sensors(){return Ye},applyTheme:sd,setView:vc,simOffRoute:Jp,setApprox:Ir,qrCheckpoint:Yp,get venue(){return Ve},get routeInfo(){return dn},show:Oe,get eng(){return ue},engines:Sn,S:Ne,P:yi,st:mt,MALL:we,setVenue:Ei,pickTarget:Rn,shopT:ci,carT:Ca,saveCar:cc,spotById:tr,setSheet:Qe,startRun:cs,openProduct:e=>lc(Ne.products.find(n=>n.name.startsWith(e))),shop:e=>Rn(ci(we.units.find(n=>n.name.startsWith(e))))},window.READY=!0})().catch(i=>{document.body.insertAdjacentHTML("beforeend",`<div style="position:fixed;inset:auto 16px 16px;background:#fff;padding:12px;border-radius:12px;font:14px sans-serif;z-index:9999">Could not start: ${Ht(i?.message||i)}</div>`),console.error(i)});tn.welcome=()=>{C("s-welcome").innerHTML=`<div class="wlTop"><div class="wlMark">${yo(54)}</div><div class="wlName">Wayzy</div><div class="wlTag">Find your way. Enjoy your day.</div>
    <div class="wlArt" id="wlArt"></div>
    <ul class="wlPts"><li>${Q("search",18,"#fff")}Find shops, facilities and products</li><li>${Q("walk",18,"#fff")}See the route to the shop, aisle or shelf</li><li>${Q("cart",18,"#fff")}Remember where you parked</li></ul></div>
  <div class="wlBottom"><button class="btn accent full" id="wlStart">Get started</button><button class="btn full wlGuest" id="wlGuest">Continue as guest</button>
    <div class="wlNote">Demo \xB7 simulated venues and sample data \xB7 working name and colours</div><button class="wlOp" id="wlOp">Venue operator? See the demo tools \u2192</button></div>`,Fp(C("wlArt")),C("wlStart").onclick=()=>{Js="up",Oe("signin")},C("wlGuest").onclick=()=>{mt.user={name:"Guest",id:"guest"},sn(),nc()},C("wlOp").onclick=()=>Oe("admin")};function nc(){Oe(mt.venuePicked?"home":"stores",{reset:!0,dir:"fade"})}var Js="in",ad=null;tn.signin=()=>{C("s-signin").innerHTML=`
  <div class="scroll" style="padding-bottom:30px">
    <div class="signTop">
      <div style="display:flex;align-items:center;gap:12px"><button class="iconbtn" id="signBack" style="box-shadow:none;background:var(--bg)">${Q("back")}</button><div class="logo" style="font-size:24px;color:var(--ink)"><div class="logoMark" style="width:40px;height:40px;border-radius:13px;background:var(--blue-l);box-shadow:none">${yo(26)}</div>Wayzy</div></div>
      <div class="signArt" id="signArt"></div>
      <h1>${Js==="in"?"Welcome back":"Create your account"}</h1>
      <div class="muted big">${Js==="in"?"Sign in to keep your list, saved places and parking.":"Save your list, places and parking across visits. You can also explore as a guest."}</div>
      <div class="seg"><button data-m="in" class="${Js==="in"?"on":""}">Sign in</button><button data-m="up" class="${Js==="up"?"on":""}">Create account</button></div>
      ${Js==="up"?`<label class="field">${Q("user",20,"var(--mute)")}<input id="fName" placeholder="Full name" autocomplete="name"></label>`:""}
      <label class="field">${Q("mail",20,"var(--mute)")}<input id="fId" placeholder="Email or mobile number" autocomplete="email" inputmode="email"></label>
      <button class="btn primary full" id="signGo">Continue</button>
      <div class="or">or</div>
      <div class="social"><button class="btn line" id="gBtn">${Q("google",20)} Google</button><button class="btn line" id="aBtn">${Q("apple",20)} Apple</button></div>
      <button class="btn full" id="guestBtn" style="margin-top:8px;color:var(--blue-d)">Continue as guest</button>
      <div style="text-align:center;margin-top:10px"><span class="badge-demo">DEMO \xB7 no real account is created</span></div>
    </div>
  </div>`,Fp(C("signArt")),C("signBack").onclick=()=>Oe("welcome",{reset:!0,dir:"back"}),C("s-signin").querySelectorAll(".seg button").forEach(t=>t.onclick=()=>{Js=t.dataset.m,tn.signin()}),C("signGo").onclick=()=>{let t=C("fId").value.trim(),e=Js==="up"?C("fName").value.trim()||"Guest":null;if(!t){Le("Type an email or mobile number (anything works in the demo)"),C("fId").focus();return}ad={name:e||(t.includes("@")?t.split("@")[0].replace(/[._]/g," ").replace(/\b\w/g,n=>n.toUpperCase()):"Guest"),id:t},Oe("otp")};let i=t=>{mt.user={name:"Guest",id:t+" (demo)"},sn(),Le(`Signed in with ${t} (demo)`),nc()};C("gBtn").onclick=()=>i("Google"),C("aBtn").onclick=()=>i("Apple"),C("guestBtn").onclick=()=>{mt.user={name:"Guest",id:"guest"},sn(),nc()}};function Fp(i){let t=document.createElement("canvas"),e=390,n=200,s=Math.min(2,devicePixelRatio);t.width=e*s,t.height=n*s,t.style.width="100%",t.style.height="100%",i.appendChild(t);let r=t.getContext("2d");r.scale(s,s);let a=6.2,o=28,l=-40;r.fillStyle="#F3F6FA",r.fillRect(0,0,e,n);let c=x=>o+x*a,h=x=>l+x*a*.62+40;r.fillStyle="#fff",r.beginPath(),Ne.footprint.forEach(([x,m],p)=>p?r.lineTo(c(x),h(m)):r.moveTo(c(x),h(m))),r.closePath(),r.fill(),r.strokeStyle="#D4DBE5",r.lineWidth=2,r.stroke(),Ne.gondolas.forEach(x=>{r.fillStyle=Zu[x.index%10],r.beginPath(),r.roundRect(c(x.x-.6),h(x.y0),1.2*a,(x.y1-x.y0)*a*.62,3),r.fill()});let d=go(vd,Ne.entrance.door,Ne.products.find(x=>x.name.startsWith("Spaghetti")).stand);r.strokeStyle="#fff",r.lineWidth=8,r.lineCap="round",r.lineJoin="round",r.beginPath(),d.forEach(([x,m],p)=>p?r.lineTo(c(x),h(m)):r.moveTo(c(x),h(m))),r.stroke(),r.strokeStyle=Ra("--blue"),r.lineWidth=4.5,r.stroke();let u=d[d.length-1];r.fillStyle=Ra("--coral"),r.beginPath(),r.arc(c(u[0]),h(u[1])-9,7,0,7),r.fill(),r.beginPath(),r.moveTo(c(u[0])-5,h(u[1])-5),r.lineTo(c(u[0]),h(u[1])+3),r.lineTo(c(u[0])+5,h(u[1])-5),r.fill();let f=d[0];r.save(),r.translate(c(f[0]),h(f[1])),r.fillStyle="rgba(47,123,255,.18)",r.beginPath(),r.arc(0,0,14,0,7),r.fill(),r.rotate(.7),r.fillStyle=Ra("--blue"),r.strokeStyle="#fff",r.lineWidth=2,r.beginPath(),r.moveTo(0,-9),r.lineTo(7,7),r.lineTo(0,3),r.lineTo(-7,7),r.closePath(),r.fill(),r.stroke(),r.restore();let g=r.createLinearGradient(0,n-40,0,n);g.addColorStop(0,"rgba(255,255,255,0)"),g.addColorStop(1,"#fff"),r.fillStyle=g,r.fillRect(0,n-40,e,40)}tn.otp=()=>{C("s-otp").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><h1></h1></div>
  <div class="pad" style="padding-top:10px"><h1 style="font-size:28px;margin:0 0 8px;letter-spacing:-.5px">Enter the code</h1>
  <div class="muted big">We sent a 4-digit code to <b style="color:var(--ink)">${Ht(ad?.id||"")}</b></div>
  <div class="otp">${[0,1,2,3].map(e=>`<input inputmode="numeric" maxlength="1" data-i="${e}">`).join("")}</div>
  <div style="text-align:center;margin-bottom:22px"><button style="color:var(--blue);font-weight:700" id="demoCode">Use demo code 2580</button></div>
  <button class="btn primary full" id="otpGo">Verify and continue</button>
  <div style="text-align:center;margin-top:14px"><span class="badge-demo">DEMO \xB7 any 4 digits work, nothing is sent</span></div></div>`;let i=[...C("s-otp").querySelectorAll(".otp input")];i.forEach((e,n)=>{e.oninput=()=>{e.value=e.value.replace(/\D/g,"").slice(-1),e.value&&i[n+1]&&i[n+1].focus(),i.every(s=>s.value)&&setTimeout(t,200)},e.onkeydown=s=>{s.key==="Backspace"&&!e.value&&i[n-1]&&i[n-1].focus()}});let t=()=>{mt.user=ad||{name:"Guest",id:"guest"},sn(),nc(),Le(`Welcome, ${Ip()}`)};C("demoCode").onclick=()=>{"2580".split("").forEach((e,n)=>i[n].value=e),setTimeout(t,300)},C("otpGo").onclick=()=>{if(!i.every(e=>e.value)){Le("Type any 4 digits, or use the demo code");return}t()},setTimeout(()=>i[0].focus(),350)};tn.home=()=>{let i=Object.keys(ji).map(r=>yi[r]),t=od(),e=(mt.list||[]).filter(r=>yi[r.id]),n=e.filter(r=>r.done).length,s=Ve==="market";C("s-home").innerHTML=`<div class="scroll">
    <div class="homeHead"><div class="avatar">${Dp()}</div><div style="flex:1"><div class="muted" style="font-size:13px;font-weight:600">${I1()}</div><div style="font-size:21px;font-weight:800;letter-spacing:-.3px">Where to, ${Ht(Ip())}?</div></div><button class="iconbtn" id="hBell" aria-label="Notifications">${Q("bell")}</button></div>
    <button class="search" id="hSearch">${Q("search",20,"var(--mute)")} Shops, food, toilets or products\u2026</button>
    <button class="card storeCard" id="hStore" style="width:calc(100% - 36px);text-align:left"><div class="storeThumb"><img src="${s?"hero_store.jpg":"hero_mall.jpg"}" alt="" style="object-fit:cover;transform:scale(1.5)"></div><div style="flex:1;min-width:0"><div class="vType">${s?"Supermarket":"Mall"} \xB7 your venue</div><div style="font-size:17px;font-weight:800;margin:2px 0">${s?"Wayzy Demo Market":"Wayzy Demo Mall"}</div><div style="font-size:13px" class="muted"><span class="open">Open</span> \xB7 until 11 pm \xB7 ${s?"inside the mall":"48 shops \xB7 1 floor"}</div></div><span style="color:var(--blue);font-weight:700;font-size:13px">Change</span></button>
    <div class="hero" id="hHero" style="height:150px"><img src="${s?"hero_store.jpg":"hero_mall.jpg"}" alt=""><div class="ov"><b>Open the map</b><span>2D, 2.5D or 3D \xB7 routes \xB7 parking</span><button class="btn primary">${Q("map",18,"#fff")} Open map</button></div></div>
    <div class="h2">Shortcuts</div>
    <div class="tiles">
      ${[["find","Find a shop or product","search","var(--blue-l)","var(--blue)"],["park",mt.car?"Find my car":"Save parking","cart","var(--blue-l)","var(--blue-d)"],["saved","Saved places","heart","var(--coral-l)","var(--coral-d)"],["help","Toilets & help","help","var(--amber-l)","#9A6A0E"],["offers","Offers","tag","var(--bg)","var(--sub)"],["sim","Try a demo route","walk","var(--mint-l)","var(--mint-d)"]].map(([r,a,o,l,c])=>`<button class="tile" data-k="${r}"><div class="ic" style="background:${l}">${Q(o,24,c)}</div>${a}</button>`).join("")}
    </div>
    ${e.length?`<button class="card" id="hList" style="margin:16px 18px 0;padding:14px 16px;width:calc(100% - 36px);text-align:left;display:block"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1"><b style="font-size:16px">Shopping list</b><div class="muted" style="font-size:13px;margin-top:2px">${n} of ${e.length} picked \xB7 ${e.length-n?"plan the best order":"all done"}</div></div><span class="btn primary sm">${Q("map",16,"#fff")} Route</span></div><div class="progBar"><i style="width:${Math.round(100*n/Math.max(1,e.length))}%"></i></div></button>`:""}
    ${t.length?`<div class="h2">Nearby offers <span class="spons">Sponsored \xB7 sample</span></div>
    <div class="rows">${t.slice(0,2).map(r=>{let a=pc(r.shop);return`<button class="row" data-promo="${r.id}">${a?Dr(ci(a),44):""}<div class="t"><div class="n">${Ht(r.title)}</div><div class="l">${Ht(r.shop)} \xB7 ${a?Ht(Da(a)):""}</div></div>${Q("chev",18,"var(--chev)")}</button>`}).join("")}</div>`:""}
    <div class="h2">Supermarket offers<a id="hOff">See all</a></div>
    <div class="hscroll">${i.slice(0,6).map(r=>Np(r)).join("")}</div>
    <div style="text-align:center;margin:18px 0 6px"><span class="badge-demo">DEMO \xB7 simulated venues \xB7 sample products and prices</span></div>
  </div>`,C("hStore").onclick=()=>Oe("stores"),C("hSearch").onclick=()=>Oe("search"),C("hBell").onclick=()=>Le("No notifications \xB7 demo"),C("hHero").onclick=()=>Oe("store",{reset:!0,dir:"fade"}),C("hOff").onclick=()=>Oe("offers"),C("hList")&&(C("hList").onclick=()=>Bp()),C("s-home").querySelectorAll("[data-promo]").forEach(r=>r.onclick=()=>Up(r.dataset.promo)),C("s-home").querySelectorAll(".tile").forEach(r=>r.onclick=()=>({find:()=>Oe("search"),saved:()=>Oe("saved"),offers:()=>Oe("offers"),sim:()=>{Oe("store",{reset:!0,dir:"fade"}),Qe("pick")},park:()=>{Ve!=="mall"&&Ei("mall",{silent:!0}),Oe("store",{reset:!0,dir:"fade"}),Qe("parking")},help:()=>Oe("help")})[r.dataset.k]()),zp(C("s-home"))};var ic=(i,t)=>mt.fav.some(e=>e.k===i&&e.id===t);function kp(i,t,e){return ic(i,t)?(mt.fav=mt.fav.filter(n=>!(n.k===i&&n.id===t)),Le("Removed from saved places")):(mt.fav.push({k:i,id:t}),Le(`Saved \xB7 ${e}`)),sn(),ic(i,t)}var pc=i=>we.units.find(t=>t.name===i),U1=[{id:"pr1",shop:"Moda House",title:"Weekend style edit \xB7 20% off selected",status:"live",views:1240,taps:86},{id:"pr2",shop:"Volt Electronics",title:"Headphones from AED 99",status:"live",views:980,taps:61},{id:"pr3",shop:"Toy Galaxy",title:"Build-a-robot workshop, Saturday",status:"review",views:0,taps:0},{id:"pr4",shop:"Peak Sports Arena",title:"Running shoes \xB7 buy 1 get 1 half price",status:"paused",views:410,taps:22}],mc=()=>mt.adm||={promos:JSON.parse(JSON.stringify(U1)),hidden:[],renamed:{}},od=()=>mc().promos.filter(i=>i.status==="live"&&pc(i.shop));function Up(i){let t=mc().promos.find(n=>n.id===i),e=t&&pc(t.shop);e&&Rn(ci(e))}tn.saved=()=>{let i=mt.car?tr(mt.car):null,t=us[mt.startAt]||us.main,e=mt.fav.filter(s=>s.k==="shop").map(s=>we.units.find(r=>r.id===s.id)).filter(Boolean),n=mt.fav.filter(s=>s.k==="prod").map(s=>yi[s.id]).filter(Boolean);C("s-saved").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><h1>Saved places</h1></div>
  <div class="scroll">
    <div class="sect">Parking & entrance</div>
    <div class="rows">
      <button class="row" id="svCar"><div class="pimg" style="width:44px;height:44px;background:var(--blue)">${Q("cart",22,"#fff")}</div><div class="t"><div class="n">${i?"My car \xB7 "+Ht(i.id):"My parking spot"}</div><div class="l">${i?"Zone "+i.zone+" \xB7 saved "+Ht(mt.carTime||"today"):"Not saved yet \xB7 tap to save it"}</div></div>${Q("chev",18,"var(--chev)")}</button>
      <button class="row" id="svEnt"><div class="pimg" style="width:44px;height:44px;background:var(--mint-l)">${Q("door",22,"var(--mint-d)")}</div><div class="t"><div class="n">Where I came in</div><div class="l">${Ht(t.name)} \xB7 your way back out</div></div>${Q("chev",18,"var(--chev)")}</button>
    </div>
    <div class="sect">Shops</div>
    ${e.length?`<div class="rows">${e.map(s=>{let r=ci(s);return`<button class="row" data-u="${s.id}">${Dr(r,44)}<div class="t"><div class="n">${Ht(s.name)}</div><div class="l">${Ht(r.category)} \xB7 ${Ht(r.label)}</div></div>${Q("chev",18,"var(--chev)")}</button>`}).join("")}</div>`:'<div class="pad muted" style="font-size:13.5px">Tap the heart on any shop to keep it here.</div>'}
    <div class="sect">Products</div>
    ${n.length?`<div class="rows">${n.map(jl).join("")}</div>`:'<div class="pad muted" style="font-size:13.5px">Tap the heart on a product page to keep it here.</div>'}
  </div>`,C("svCar").onclick=()=>{Oe("store",{reset:!0,dir:"fade"}),i?Rn(Ca(i)):(Ve!=="mall"&&Ei("mall",{silent:!0}),Qe("parking"))},C("svEnt").onclick=()=>Rn({id:"ent",kind:"fac",name:t.name,stand:t.at,door:t.at,label:"Where you came in",category:"Entrance",color:"#DCE6F2"}),C("s-saved").querySelectorAll("[data-u]").forEach(s=>s.onclick=()=>Rn(ci(we.units.find(r=>r.id===s.dataset.u)))),cd(C("s-saved"))};function Np(i){return`<div class="pcardS" data-pid="${i.id}" style="position:relative">${Di(i)}${ji[i.id]?`<span class="sale">-${Math.round(100-ji[i.id]/i.price*100)}%</span>`:""}<div class="n">${Ht(i.name)}</div><div class="l">${Ht(i.aisle?"Aisle "+i.aisle:i.label)}</div><div class="pr"><span>${Qs(i)}</span><button class="plus" data-add="${i.id}">${Q("plus",18,"#fff",2.6)}</button></div></div>`}function zp(i){i.querySelectorAll("[data-pid]").forEach(t=>t.onclick=e=>{let n=e.target.closest("[data-add]");if(n){e.stopPropagation(),fc(yi[n.dataset.add]);return}Oe("product",{arg:yi[t.dataset.pid]})})}var nd=[{n:"Wayzy Demo Mall",type:"mall",s:"48 shops \xB7 food court \xB7 supermarket \xB7 car park",d:"0.4 km",v:"mall",demo:!0},{n:"Wayzy Demo Market",type:"market",s:"Supermarket inside Wayzy Demo Mall \xB7 10 aisles",d:"0.4 km",v:"market",demo:!0},{n:"Harbour Point Mall",type:"mall",s:"Sample listing",d:"3.1 km"},{n:"Harbour Fresh Market",type:"market",s:"Sample listing",d:"2.1 km"},{n:"Oasis Family Grocer",type:"market",s:"Sample listing",d:"3.8 km"},{n:"Palm Court Centre",type:"mall",s:"Sample listing",d:"5.2 km"}],sc="all",rc="";tn.stores=()=>{C("s-stores").innerHTML=`<div class="hdr">${tc.length?`<button class="iconbtn" data-back>${Q("back")}</button>`:""}<h1>Choose a venue</h1></div>
  <div class="scroll"><label class="field" style="margin:4px 18px 0">${Q("search",20,"var(--mute)")}<input id="vq" placeholder="Search malls and supermarkets" value="${Ht(rc)}" autocomplete="off"></label>
  <div class="seg" style="margin:12px 18px 0">${[["all","All"],["mall","Malls"],["market","Supermarkets"]].map(([i,t])=>`<button data-f="${i}" class="${sc===i?"on":""}">${t}</button>`).join("")}</div>
  <div id="vList"></div></div>`,C("vq").oninput=i=>{rc=i.target.value.trim().toLowerCase(),id()},C("s-stores").querySelectorAll("[data-f]").forEach(i=>i.onclick=()=>{sc=i.dataset.f,C("s-stores").querySelectorAll("[data-f]").forEach(t=>t.classList.toggle("on",t===i)),id()}),id()};function id(){let i=nd.filter(s=>(sc==="all"||s.type===sc)&&(!rc||(s.n+" "+s.s).toLowerCase().includes(rc))),t=s=>{let r=nd.indexOf(s),a=s.type==="mall";return`<button class="card vCard ${s.demo?"":"off"}" data-i="${r}"><div class="vIc" style="background:${s.demo?a?"var(--blue-l)":"var(--mint-l)":"var(--bg)"}">${Q(a?"store":"cart",26,s.demo?a?"var(--blue)":"var(--mint-d)":"var(--mute)")}</div>
      <div style="flex:1;min-width:0"><div class="vType">${a?"Mall":"Supermarket"} \xB7 ${s.d}</div><div style="font-weight:800;font-size:16px;margin-top:1px">${Ht(s.n)}</div><div class="muted" style="font-size:12.5px;margin-top:2px">${Ht(s.s)}</div>
      <div style="margin-top:6px">${s.demo?`<span class="pillOk">${Q("map",13,"var(--mint-d)",2.4)} Demo map \xB7 2D \xB7 2.5D \xB7 3D</span>`:'<span class="pillS" style="background:var(--bg);color:var(--sub)">Sample \xB7 no map yet</span>'}</div></div>
      ${s.demo&&s.v===Ve&&mt.venuePicked?`<div style="width:26px;height:26px;border-radius:13px;background:var(--blue);display:grid;place-items:center">${Q("check",16,"#fff",3)}</div>`:Q("chev",20,"var(--chev)")}</button>`},e=i.filter(s=>s.demo),n=i.filter(s=>!s.demo);C("vList").innerHTML=(i.length?"":'<div class="empty"><b>No venues match</b><div style="margin-top:6px">Try "mall" or "market"</div></div>')+(e.length?`<div class="sect">With a demo map</div>${e.map(t).join("")}`:"")+(n.length?`<div class="sect">Sample places \xB7 map not built</div>${n.map(t).join("")}`:"")+'<div class="pad muted" style="font-size:12.5px;margin:6px 0 10px">All venues are made up for this demo. Only Wayzy Demo Mall and the supermarket inside it have indoor maps.</div>',C("vList").querySelectorAll(".vCard").forEach(s=>s.onclick=()=>{let r=nd[+s.dataset.i];if(!r.demo){Le("Sample listing \xB7 this demo has no map for it");return}mt.venuePicked=!0,sn(),Ei(r.v,{silent:!0}),Le(`${r.n} selected`),Oe("home",{reset:!0,dir:"fade"})})}var _o="open";tn.search=i=>{_o=i||"open",C("s-search").innerHTML=`<div class="sHead"><button class="iconbtn" style="box-shadow:none;background:var(--bg)" data-back>${Q("back")}</button><label class="field">${Q("search",20,"var(--mute)")}<input id="sq" placeholder="${_o==="add"?"Add an item to your list":"Search shops, food and products"}" autocomplete="off"></label></div>
  <div class="scroll" id="sRes"></div>`;let t=C("sq");t.oninput=()=>ld(t.value),ld(""),setTimeout(()=>t.focus(),300)};function ld(i){i=i.trim().toLowerCase();let t=C("sRes");if(!i)t.innerHTML=`<div class="h2">Recent</div><div class="recent">${mt.recent.map(e=>`<button data-r="${Ht(e)}">${Q("clock",16,"var(--mute)")}${Ht(e)}</button>`).join("")}</div>
    <div class="h2">Browse by department</div><div class="catGrid">${ec.map(e=>`<button class="catBtn" data-c="${e.k}"><i style="background:${e.col}"></i>${e.label}</button>`).join("")}</div>
    <div class="h2">Popular</div><div class="rows">${rd().map(jl).join("")}</div>`;else{let e=i.split(/\s+/),n=Ne.products.filter(o=>e.every(l=>(o.name+" "+o.category).toLowerCase().includes(l))),s=_o==="add"?[]:[...we.units.filter(o=>!mc().hidden.includes(o.id)).map(ci),...we.facilities.map(gc)].filter(o=>e.every(l=>(o.name+" "+o.category).toLowerCase().includes(l))),r=Sn.mall?.user||{x:us.main.at[0],z:us.main.at[1]},a=o=>Math.round(Math.hypot(o.stand[0]-r.x,o.stand[1]-r.z)*1.3/5)*5;s.sort((o,l)=>a(o)-a(l)),t.innerHTML=n.length||s.length?`${s.length?`<div class="h2" style="margin-top:14px">Shops and places in the mall</div><div class="rows">${s.slice(0,20).map(o=>`<button class="row" data-sid="${Ht(o.id)}">${Dr(o,52)}<div class="t"><div class="n">${Ht(o.name)}</div><div class="l">${Ht(o.category)} \xB7 ${Ht(o.label)}</div></div><div style="font-size:12.5px;font-weight:700;color:var(--sub);white-space:nowrap">~${a(o)} m</div></button>`).join("")}</div>`:""}${n.length?`<div class="h2" style="margin-top:14px">In Wayzy Demo Market \xB7 ${n.length}</div><div class="rows">${n.slice(0,60).map(jl).join("")}</div>`:""}`:`<div class="empty"><div class="big">${Q("search",36,"var(--blue)")}</div><b>Nothing found</b><div style="margin-top:6px">Try "shoes", "toilets", "milk" or "coffee"</div></div>`,t.querySelectorAll("[data-sid]").forEach(o=>o.onclick=()=>{let l=s.find(c=>c.id===o.dataset.sid);mt.recent=[i,...mt.recent.filter(c=>c.toLowerCase()!==i.toLowerCase())].slice(0,6),sn(),Rn(l)})}t.querySelectorAll("[data-r]").forEach(e=>e.onclick=()=>{C("sq").value=e.dataset.r,ld(e.dataset.r)}),t.querySelectorAll("[data-c]").forEach(e=>e.onclick=()=>{let n=ec.find(r=>r.k===e.dataset.c),s=Ne.products.filter(n.f);t.innerHTML=`<div class="h2" style="margin-top:14px">${n.label}<a id="cOnMap">Show on map</a></div><div class="rows">${s.map(jl).join("")}</div>`,cd(t),C("cOnMap").onclick=()=>{Ei("market",{silent:!0}),Oe("store",{reset:!0,dir:"fade"}),setTimeout(()=>Wp(n),100)}}),cd(t)}function jl(i){return`<button class="row" data-pid="${i.id}">${Di(i)}<div class="t"><div class="n">${Ht(i.name)}</div><div class="l">${Ht(i.label)} \xB7 in stock (sample)</div></div><div class="p">${Qs(i)}</div>${_o==="add"?`<span class="plus" style="margin-left:4px">${Q("plus",18,"#fff",2.6)}</span>`:""}</button>`}function cd(i){i.querySelectorAll(".row[data-pid]").forEach(t=>t.onclick=()=>{let e=yi[t.dataset.pid],n=C("sq")?.value.trim();if(n&&xi==="search"&&(mt.recent=[n,...mt.recent.filter(s=>s.toLowerCase()!==n.toLowerCase())].slice(0,6),sn()),xi==="search"&&_o==="add"){fc(e);return}if(xi==="search"){Oe("product",{arg:e});return}Oe("product",{arg:e})})}var Tp=null;tn.product=i=>{Tp=i=i||Tp;let t=L1(F1(),i)??0,e=Math.max(1,Math.round(t/1.35/60)),n=i.aisle?`Aisle ${i.aisle}${i.half?" \xB7 "+(i.half==="N"?"back half":"front half"):""}`:i.label;C("s-product").innerHTML=`<div class="scroll" style="padding-bottom:0;display:flex;flex-direction:column;background:#fff">
    <div class="ppHero" style="background:${td(i)}"><div class="ppTop"><button class="iconbtn" data-back>${Q("back")}</button><button class="iconbtn" id="ppFav">${Q("heart")}</button></div><img src="${ed(i)}" alt="">${ji[i.id]?`<span class="sale" style="top:auto;bottom:40px;left:20px;font-size:13px;padding:5px 9px">Offer -${Math.round(100-ji[i.id]/i.price*100)}%</span>`:""}</div>
    <div class="ppBody">
      <div style="font-size:12px;font-weight:700;color:var(--blue);text-transform:uppercase;letter-spacing:.5px">${Ht(i.category)}</div>
      <h2>${Ht(i.name)}</h2>
      <div class="price">${Qs(i)}</div>
      <div class="where"><div class="wi">${Q("pin",24,"var(--coral)")}</div><div style="flex:1"><div style="font-weight:800">${Ht(n)}</div><div class="muted" style="font-size:13px;margin-top:2px">${i.shelf?`Shelf ${i.shelf} \xB7 ${D1(i.shelf)} \xB7 `:""}${Math.round(t)} m \xB7 about ${e} min walk</div></div></div>
      <div class="facts"><div><b>${i.bay?"Bay "+i.bay:"\u2014"}</b>Section</div><div><b>${i.shelf?"Shelf "+i.shelf:"Counter"}</b>Height</div><div><b>In stock</b>Sample</div></div>
      <div class="muted" style="font-size:12px;margin-top:12px">Barcode ${i.ean} \xB7 demo data</div>
    </div></div>
    <div class="ppBar"><button class="btn ghost" id="ppList" style="padding:0 14px">${Q("list",20)}</button><button class="btn line" id="ppMap" style="flex:1">${Q("map",20)} Map</button><button class="btn primary" id="ppRun" style="flex:1.4">${Q("walk",20,"#fff")} Simulate run</button></div>`;let s=()=>Q("heart",22,ic("prod",i.id)?"var(--coral)":"currentColor");C("ppFav").innerHTML=s(),C("ppFav").onclick=()=>{kp("prod",i.id,i.name),C("ppFav").innerHTML=s()},C("ppList").onclick=()=>fc(i),C("ppMap").onclick=()=>lc(i),C("ppRun").onclick=()=>lc(i,!0)};tn.list=()=>{let i=(mt.list||[]).map(s=>({...s,p:yi[s.id]})).filter(s=>s.p),t=i.filter(s=>!s.done),e=i.reduce((s,r)=>s+Jl(r.p),0);C("s-list").innerHTML=`<div class="hdr"><h1>Shopping list</h1><button class="iconbtn" id="lAdd">${Q("plus")}</button></div>
  <div class="scroll">${i.length?`<div class="pad muted" style="margin:0 0 10px;font-size:14px">${t.length} to get \xB7 about ${ws(e)}</div>
  <div class="rows">${i.map(s=>`<div class="row ${s.done?"done":""}" data-id="${s.id}"><button class="chk ${s.done?"on":""}" data-chk="${s.id}">${s.done?Q("check",16,"#fff",3):""}</button>${Di(s.p)}<div class="t" data-open="${s.id}"><div class="n">${Ht(s.p.name)}</div><div class="l">${Ht(s.p.label)}</div></div><button data-del="${s.id}" style="padding:6px">${Q("x",18,"#A3AEBD")}</button></div>`).join("")}</div>
  <div class="pad" style="margin-top:12px;display:flex;gap:10px"><button class="btn line sm" id="lClear">Clear ticked</button><button class="btn line sm" id="lAdd2">${Q("plus",18)} Add item</button></div>
  <div style="height:90px"></div>`:`<div class="empty"><div class="big">${Q("list",36,"var(--blue)")}</div><b>Your list is empty</b><div style="margin:6px 0 16px">Add items and Wayzy plans the shortest walk through the store.</div><button class="btn primary" id="lAdd3">Add items</button></div>`}</div>
  ${t.length?`<div class="sumbar"><div style="flex:1"><div style="font-weight:800">${t.length} stop${t.length>1?"s":""}</div><div class="muted" style="font-size:12.5px">Best order through the store</div></div><button class="btn primary sm" id="lPlan" style="height:46px">${Q("map",18,"#fff")} Plan my route</button></div>`:""}`;let n=C("s-list");n.querySelectorAll("[data-chk]").forEach(s=>s.onclick=()=>{let r=mt.list.find(a=>a.id===s.dataset.chk);r.done=!r.done,sn(),Pr(),tn.list()}),n.querySelectorAll("[data-del]").forEach(s=>s.onclick=()=>{mt.list=mt.list.filter(r=>r.id!==s.dataset.del),sn(),Pr(),tn.list()}),n.querySelectorAll("[data-open]").forEach(s=>s.onclick=()=>Oe("product",{arg:yi[s.dataset.open]})),[C("lAdd"),C("lAdd2"),C("lAdd3")].forEach(s=>s&&(s.onclick=()=>Oe("search",{arg:"add"}))),C("lClear")&&(C("lClear").onclick=()=>{mt.list=mt.list.filter(s=>!s.done),sn(),Pr(),tn.list()}),C("lPlan")&&(C("lPlan").onclick=Bp)};function Bp(){let i=(mt.list||[]).filter(t=>!t.done).map(t=>yi[t.id]).filter(Boolean);if(!i.length){Le("Nothing left on your list");return}Ve!=="market"&&Ei("market",{silent:!0}),xi!=="store"&&Oe("store",{reset:!0,dir:"fade"}),vi(t=>{let e=t.setRoute(i,{optimize:!0});e&&(dn=e,Qe("route"),t.fitRoute())},"market")}tn.trolley=()=>{let i=mt.trolley.map(s=>({...s,p:yi[s.id]})).filter(s=>s.p),t=i.reduce((s,r)=>s+Jl(r.p)*r.qty,0),e=i.reduce((s,r)=>s+r.qty,0);C("s-trolley").innerHTML=`<div class="hdr"><h1>Trolley</h1><button class="iconbtn" id="tScan">${Q("scan")}</button></div>
  <div class="scroll">${i.length?`<div class="rows">${i.map(s=>`<div class="row">${Di(s.p)}<div class="t"><div class="n">${Ht(s.p.name)}</div><div class="l">${ws(Jl(s.p))} each</div></div><div class="qty"><button data-q="${s.id}" data-d="-1">${Q("minus",16)}</button>${s.qty}<button data-q="${s.id}" data-d="1">${Q("plus",16)}</button></div></div>`).join("")}</div>
  <div class="card" style="margin:14px 18px;padding:16px"><div style="display:flex;justify-content:space-between;font-size:14px" class="muted"><span>${e} item${e>1?"s":""}</span><span>${ws(t)}</span></div><div style="display:flex;justify-content:space-between;font-size:14px;margin-top:6px" class="muted"><span>Offers saved</span><span>${ws(i.reduce((s,r)=>s+(r.p.price-Jl(r.p))*r.qty,0))}</span></div><div style="display:flex;justify-content:space-between;font-size:19px;font-weight:800;margin-top:10px"><span>Total</span><span>${ws(t)}</span></div></div>
  <div class="pad"><button class="btn primary full" id="tPay">${Q("receipt",20,"#fff")} Show at checkout</button><div style="text-align:center;margin-top:10px"><span class="badge-demo">DEMO \xB7 no payment is taken</span></div></div>`:`<div class="empty"><div class="big">${Q("cart",36,"var(--blue)")}</div><b>Your trolley is empty</b><div style="margin:6px 0 16px">Scan items as you shop, or add them when you reach the shelf.</div><button class="btn primary" id="tScan2">${Q("scan",20,"#fff")} Scan a product</button></div>`}</div>`,C("s-trolley").querySelectorAll("[data-q]").forEach(s=>s.onclick=()=>{let r=mt.trolley.find(a=>a.id===s.dataset.q);r.qty+=+s.dataset.d,r.qty<=0&&(mt.trolley=mt.trolley.filter(a=>a!==r)),sn(),Pr(),tn.trolley()}),[C("tScan"),C("tScan2")].forEach(s=>s&&(s.onclick=()=>Oe("scan"))),C("tPay")&&(C("tPay").onclick=()=>N1(t,e))};function N1(i,t){let e=document.createElement("div");e.style.cssText="position:absolute;inset:0;background:rgba(15,22,33,.55);z-index:800;display:flex;align-items:flex-end;animation:fadeIn .2s";let n="",s=10;for(let r=0;r<46;r++){let a=1+(r*7+3)%3;r%2===0&&(n+=`<rect x="${s}" y="0" width="${a*2}" height="70" fill="#1B2533"/>`),s+=a*2+1}e.innerHTML=`<div style="background:#fff;border-radius:26px 26px 0 0;width:100%;padding:22px 20px calc(26px + var(--safe-b));animation:up .3s"><div style="font-size:21px;font-weight:800">Show this at the checkout</div><div class="muted" style="margin:4px 0 16px">${t} items \xB7 ${ws(i)}</div>
  <div style="background:var(--bg);border-radius:18px;padding:16px;text-align:center"><svg width="100%" height="70" viewBox="0 0 ${s+10} 70" preserveAspectRatio="none">${n}</svg><div style="font-weight:800;letter-spacing:3px;margin-top:8px">WZ-DEMO-${String(1e3+Math.floor(i*7)%9e3)}</div></div>
  <div style="text-align:center;margin:12px 0 14px"><span class="badge-demo">DEMO \xB7 not a real payment code</span></div><button class="btn primary full" id="coDone">Done</button></div>`,gd.appendChild(e),e.onclick=r=>{(r.target===e||r.target.id==="coDone")&&e.remove()}}var hd=null;tn.scan=()=>{C("s-scan").innerHTML=`<div class="scanArt"></div><video id="scanVideo" playsinline muted></video><div class="scanFrame"><div class="scanLine"></div></div>
  <div class="scanTop"><button class="iconbtn" id="scBack">${Q("back",22,"#fff")}</button><span style="font-weight:700">Scan a barcode</span><span style="width:42px"></span></div>
  <div class="scanHint" id="scHint">Point the camera at a product barcode</div>
  <div class="scanBottom"><div class="scanResult" id="scRes"></div><button class="btn primary full" id="scDemo" style="margin-top:10px">${Q("sparkle",20,"#fff")} Demo scan</button><div style="text-align:center;margin-top:10px;color:#AFC0D4;font-size:12px">The demo store has sample barcodes. "Demo scan" picks a product.</div></div>`,C("scBack").onclick=()=>{ud(),Pp()},C("scDemo").onclick=()=>{let i=Ne.products.filter(e=>e.aisle||e.zone),t=i[Math.floor(Math.random()*i.length)];z1(t)},navigator.mediaDevices?.getUserMedia&&navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}}).then(i=>{hd=i;let t=C("scanVideo");if(!t){ud();return}t.srcObject=i,t.play().catch(()=>{})}).catch(()=>{let i=C("scHint");i&&(i.textContent="Camera not available here \xB7 use Demo scan")})};function ud(){hd?.getTracks().forEach(i=>i.stop()),hd=null}function z1(i){navigator.vibrate&&navigator.vibrate(40);let t=C("scRes");t.classList.add("on"),t.innerHTML=`<div style="display:flex;gap:12px;align-items:center">${Di(i,"",60)}<div style="flex:1;min-width:0"><div style="font-weight:800">${Ht(i.name)}</div><div class="muted" style="font-size:13px">${Ht(i.label)}</div></div><div style="font-weight:800">${Qs(i)}</div></div>
  <div class="btnrow" style="margin-top:12px"><button class="btn ghost sm" id="scWhere">${Q("pin",18)} Where is it</button><button class="btn primary sm" id="scAdd">${Q("cart",18,"#fff")} Add to trolley</button></div>`,C("scAdd").onclick=()=>{Lp(i),t.classList.remove("on")},C("scWhere").onclick=()=>{ud(),lc(i)}}tn.offers=()=>{let i=Object.keys(ji).map(t=>yi[t]);C("s-offers").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><h1>Offers</h1></div>
  <div class="scroll">${od().length?`<div class="h2" style="margin-top:4px">In the mall <span class="spons">Sponsored \xB7 sample</span></div><div class="rows" style="margin-bottom:6px">${od().map(t=>{let e=pc(t.shop);return`<button class="row" data-promo="${t.id}">${Dr(ci(e),44)}<div class="t"><div class="n">${Ht(t.title)}</div><div class="l">${Ht(t.shop)} \xB7 ${Ht(Da(e))}</div></div>${Q("chev",18,"var(--chev)")}</button>`}).join("")}</div>`:""}
  <div class="h2">In Wayzy Demo Market</div><div class="pad muted" style="margin-bottom:12px;font-size:13.5px">Sample supermarket offers this week.</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 18px">${i.map(t=>Np(t).replace('class="pcardS"','class="pcardS" style="width:auto;position:relative"')).join("")}</div></div>`,zp(C("s-offers")),C("s-offers").querySelectorAll("[data-promo]").forEach(t=>t.onclick=()=>Up(t.dataset.promo))};var B1=[{t:"Checkout",s:"Staffed lanes",ic:"receipt",bg:"var(--blue-l)",fg:"var(--blue)",find:()=>Ne.fixtures.find(i=>i.type==="checkout"&&i.lane===3)||Ne.fixtures.find(i=>i.type==="checkout")},{t:"Self-checkout",s:"Quick pay",ic:"scan",bg:"#F1EBFF",fg:"#7B4DDB",find:()=>Ne.fixtures.find(i=>i.type==="selfCheckout")},{t:"Customer service",s:"Ask a staff member",ic:"desk",bg:"#FFF4D6",fg:"#B07A10",find:()=>Ne.fixtures.find(i=>i.type==="serviceDesk")},{t:"Pharmacy",s:"Health & care",ic:"pill",bg:"#F3EEFF",fg:"#7B4DDB",find:()=>Ne.fixtures.find(i=>i.type==="pharmacyShelf")},{t:"Caf\xE9",s:"Coffee & snacks",ic:"coffee",bg:"#FFF1E0",fg:"#C76A12",find:()=>Ne.fixtures.find(i=>i.type==="cafeCounter")},{t:"Trolleys",s:"Near the entrance",ic:"trolley",bg:"var(--mint-l)",fg:"var(--mint-d)",find:()=>Ne.fixtures.find(i=>i.type==="trolleys")},{t:"Butcher & fish",s:"Fresh counter",ic:"store",bg:"var(--coral-l)",fg:"var(--coral-d)",find:()=>Ne.fixtures.find(i=>i.type==="counter")},{t:"Exit",s:"Way out",ic:"door",bg:"#EEF1F5",fg:"#5E6C80",find:()=>({x:Ne.exit.door[0],y:Ne.exit.door[1],exit:!0})}];function O1(i){let t=i.find();return t?{id:"place-"+i.t,name:i.t,place:!0,x:t.x,y:t.y,z:1,stand:[t.x,t.y],label:i.s,category:"Place"}:null}tn.help=()=>{let i=Ve==="mall",t=s=>we.facilities.filter(r=>r.type===s).map(gc),e=[{t:"Toilets",s:"2 in the mall",ic:"help",bg:"var(--blue-l)",fg:"var(--blue)",go:()=>t("toilets")},{t:"Prayer rooms",s:"North street",ic:"heart",bg:"var(--mint-l)",fg:"var(--mint-d)",go:()=>t("prayer")},{t:"Baby care",s:"South street",ic:"heart",bg:"#FDE3EC",fg:"#D9457A",go:()=>t("baby")},{t:"First aid",s:"South street",ic:"plus",bg:"#FCE1E1",fg:"var(--danger)",go:()=>t("firstaid")},{t:"Customer service",s:"Ask a staff member",ic:"desk",bg:"#FFF4D6",fg:"#B07A10",go:()=>t("service")},{t:"ATM",s:"Cash machines",ic:"receipt",bg:"#EEF1F5",fg:"#5E6C80",go:()=>we.kiosks.filter(s=>s.type==="atm").map((s,r)=>({id:"atm"+r,kind:"fac",name:"ATM",stand:[s.x,s.y],door:[s.x,s.y],label:Da({door:[s.x,s.y]}),category:"Service",color:"#DCE6F2"}))},{t:"My car",s:mt.car?"Zone "+tr(mt.car)?.zone+" \xB7 "+mt.car:"Save your spot",ic:"cart",bg:"#E8F1FF",fg:"var(--blue-d)",car:!0},{t:"Exits",s:"Main, North, East",ic:"door",bg:"#EEF1F5",fg:"#5E6C80",go:()=>we.entrances.filter(s=>["MAIN","NORTH","EAST"].includes(s.id)).map(s=>({id:s.id,kind:"fac",name:s.name,stand:s.door,door:s.door,label:"Way out",category:"Exit",color:"#DCE6F2"}))}],n=i?e:B1;C("s-help").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><h1>Find help</h1></div>
  <div class="scroll"><div class="pad muted" style="margin-bottom:12px">Pick a place and Wayzy walks you there${i?" in the mall":""}.</div>
  <div class="helpGrid">${n.map((s,r)=>`<button class="helpBtn" data-i="${r}"><div class="ic" style="background:${s.bg}">${Q(s.ic,22,s.fg)}</div>${s.t}<span>${s.s}</span></button>`).join("")}</div>
  <div class="card" style="margin:16px 18px;padding:16px;display:flex;gap:12px;align-items:center"><div class="ic" style="width:42px;height:42px;border-radius:14px;background:var(--mint-l);display:grid;place-items:center">${Q("bell",22,"var(--mint-d)")}</div><div style="flex:1"><b>Call a staff member</b><div class="muted" style="font-size:13px">Someone comes to where you are</div></div><button class="btn mint sm" id="callStaff">Call</button></div></div>`,C("s-help").querySelectorAll(".helpBtn").forEach(s=>s.onclick=()=>{let r=n[+s.dataset.i];if(!i){let l=O1(r);l&&Pa(l);return}if(r.car){Oe("store",{reset:!0,dir:"fade"}),mt.car?Rn(Ca(tr(mt.car))):Qe("parking");return}let a=r.go();if(a.length===1){Rn(a[0]);return}let o=Sn.mall?.user||{x:160,z:178};a.sort((l,c)=>Math.hypot(l.stand[0]-o.x,l.stand[1]-o.z)-Math.hypot(c.stand[0]-o.x,c.stand[1]-o.z)),Rn(a[0])}),C("callStaff").onclick=()=>Le("Demo \xB7 a staff member would be notified")};tn.account=()=>{let i=mt.set;C("s-account").innerHTML=`<div class="hdr"><h1>Account</h1></div>
  <div class="scroll">
    <div class="card prof"><div class="avatar">${Dp()}</div><div style="flex:1;min-width:0"><div style="font-size:19px;font-weight:800">${Ht(mt.user?.name||"Guest")}</div><div class="muted" style="font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${Ht(mt.user?.id==="guest"?"Guest account":mt.user?.id||"")}</div></div><span class="badge-demo">DEMO</span></div>
    <div style="display:flex;gap:10px;margin:12px 18px 0">${[[mt.runs,"Simulated runs"],[(mt.list||[]).length,"List items"],[mt.trolley.reduce((e,n)=>e+n.qty,0),"In trolley"]].map(([e,n])=>`<div class="card" style="flex:1;padding:12px 14px"><div style="font-size:20px;font-weight:800">${e}</div><div class="muted" style="font-size:12px;font-weight:600">${n}</div></div>`).join("")}</div>
    <div class="h2">Places</div>
    <div class="rows">
      <button class="set" id="setSaved"><div class="si" style="background:var(--coral-l)">${Q("heart",20,"var(--coral-d)")}</div>Saved places<span class="v">${mt.fav.length+(mt.car?1:0)}</span></button>
      <button class="set" id="setStores"><div class="si" style="background:var(--blue-l)">${Q("store",20,"var(--blue)")}</div>Venue<span class="v">${Ve==="market"?"Demo Market":"Demo Mall"}</span></button>
    </div>
    <div class="h2">Colours <span class="spons">Still being decided</span></div>
    <div class="rows"><div class="swatches">${Object.entries(Cr).map(([e,n])=>`<button class="swatch ${mt.set.theme===e?"on":""}" data-theme="${e}"><div class="sw3"><i style="background:${n.css["--hero"]}"></i><i style="background:${n.css["--accent"]}"></i><i style="background:#${n.map.route.toString(16).padStart(6,"0")}"></i></div>${n.name}</button>`).join("")}</div></div>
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
  </div>`;let t=C("s-account");t.querySelectorAll("[data-sw]").forEach(e=>e.onclick=()=>{let n=e.dataset.sw;mt.set[n]=!mt.set[n],sn(),e.querySelector(".sw").classList.toggle("on",mt.set[n]),n==="hq"&&ue&&ue.setQuality(mt.set.hq?"high":"lite"),n==="big"&&document.body.classList.toggle("bigtext",mt.set.big),n==="stepFree"&&Le(mt.set.stepFree?"Step-free routes on \xB7 this demo floor has no stairs, so every route is already step-free":"Step-free routes off")}),C("setStep").onclick=()=>{let e=mt.set.stepLen||.7;mt.set.stepLen=e>=.8?.6:Math.round((e+.1)*10)/10,sn(),tn.account()},C("setSpeed").onclick=()=>{mt.set.speed=mt.set.speed===1?2:mt.set.speed===2?4:1,sn(),tn.account()},C("setReset").onclick=()=>{ue?.resetUser(),Le("Runs now start from the entrance")},C("setLang").onclick=()=>Le("Arabic is coming soon"),C("setStores").onclick=()=>Oe("stores"),C("setSaved").onclick=()=>Oe("saved"),C("setOps").onclick=()=>Oe("admin"),t.querySelectorAll("[data-theme]").forEach(e=>e.onclick=()=>{sd(e.dataset.theme),sn(),tn.account(),Le(`${Cr[e.dataset.theme].name} colours \xB7 working palette`)}),C("setAbout").onclick=()=>Oe("about"),C("setOut").onclick=()=>{mt.user=null,sn(),Oe("welcome",{reset:!0,dir:"fade"})}};tn.about=()=>{C("s-about").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><h1>About this demo</h1></div>
  <div class="scroll pad about"><div class="logo" style="font-size:26px;margin:6px 0 4px"><div class="logoMark" style="width:44px;height:44px;border-radius:14px;background:var(--blue-l);box-shadow:none">${yo(28)}</div>Wayzy</div>
  <p>Wayzy Demo v2 is a concept demo. It shows how a visitor finds a shop, a facility or a product, sees it on a 2D, 2.5D or 3D indoor map, and follows a route to it.</p>
  <p><b style="color:var(--ink)">What is simulated.</b> Wayzy Demo Mall and Wayzy Demo Market are made up. Shops, products, prices, stock, offers, sponsored promotions and barcodes are sample data. Sign-in, payments, staff calls and the operator numbers are not real.</p>
  <p><b style="color:var(--ink)">Position and navigation.</b> There is no live indoor positioning. Your start position is set by you (a start point or a simulated QR checkpoint). "Simulated run" animates the walk. "Real walk" moves the arrow along the route with your phone's step counter and compass, at demo accuracy, and only on a normal web link: where the phone blocks its sensors (for example inside the Claude app), you tap "Next turn" at each turn instead. The off-route and weak-signal situations are simulations.</p>
  <p><b style="color:var(--ink)">Not in this demo yet.</b> Live indoor positioning (matching you to a real building), floor detection, multi-floor routes (stairs, lifts, escalators), real camera barcode reading and real inventory. These need real venue data and testing on phones.</p>
  <p>The name, logo and colours are working choices. Account \u2192 Colours switches between three palettes.</p></div>`};var Rr="overview",ac=null;tn.admin=()=>{let i=mc(),t=[["overview","Overview"],["map","Map"],["listings","Listings"],["promos","Promotions"],["insights","Insights"]];C("s-admin").innerHTML=`<div class="hdr"><button class="iconbtn" data-back>${Q("back")}</button><div style="flex:1;min-width:0"><div class="vType">Operator tools \xB7 demo</div><div style="font-size:20px;font-weight:800;letter-spacing:-.3px">Wayzy Demo Mall</div></div><span class="badge-demo">Sample data</span></div>
  <div class="adTabs">${t.map(([o,l])=>`<button data-at="${o}" class="${Rr===o?"on":""}">${l}</button>`).join("")}</div>
  <div class="scroll" id="adBody" style="padding-bottom:30px"></div>`,C("s-admin").querySelectorAll("[data-at]").forEach(o=>o.onclick=()=>{Rr=o.dataset.at,tn.admin()});let e=C("adBody"),n=we.units.filter(o=>!o.supermarket),s=i.promos.filter(o=>o.status==="live").length,r=i.promos.filter(o=>o.status==="review"),a=o=>i.renamed[o.id]||o.name;if(Rr==="overview")e.innerHTML=`<div class="kpis">${[[we.units.length,"Units \xB7 shops, food, stores"],[we.facilities.length,"Facilities"],[we.parking.spots.length.toLocaleString(),"Parking spots"],[s,"Promotions live"]].map(([o,l])=>`<div class="kpi"><b>${o}</b><span>${l}</span></div>`).join("")}</div>
    <div class="adCard"><h4>Needs attention</h4>
      <button class="adRow" id="adRev">${Q("tag",20,"#9A6A0E")}<div class="t">${r.length} promotion${r.length===1?"":"s"} waiting for review<div>Check the wording before it shows to shoppers</div></div><span class="st review">Review</span></button>
      <button class="adRow" id="adLoc">${Q("pin",20,"var(--coral-d)")}<div class="t">2 product locations to check<div>Wayzy Demo Market \xB7 aisles 3 and 7 (sample)</div></div><span class="st review">Check</span></button></div>
    <div class="adCard"><h4>Status</h4>
      <div class="adRow">${Q("check",20,"var(--mint-d)",2.6)}<div class="t">Map published to the demo app<div>Ground floor \xB7 1 floor</div></div><span class="st live">Live</span></div>
      <div class="adRow">${Q("locate",20,"var(--sub)")}<div class="t">Indoor positioning<div>Not live \xB7 the demo uses simulated positions</div></div><span class="st paused">Not set up</span></div>
      <div class="adRow">${Q("scan",20,"var(--sub)")}<div class="t">QR checkpoints<div>Planned \xB7 3 entrances suggested</div></div><span class="st paused">Planned</span></div></div>
    <div class="pad muted" style="font-size:12.5px;margin-top:12px">These tools show what a venue team could manage. Nothing here is connected to a real venue, and the figures are made up.</div>`,C("adRev").onclick=()=>{Rr="promos",tn.admin()},C("adLoc").onclick=()=>Le("Demo \xB7 would open the shelf editor for those products");else if(Rr==="map"){let o=ac&&we.units.find(l=>l.id===ac);e.innerHTML=`<div class="pad muted" style="font-size:13px;margin-bottom:8px">Tap a shop to edit its details. Floor: Ground (G).</div><div class="adMap"><canvas id="adCv"></canvas></div>
    ${o?`<div class="adCard"><h4>${Ht(a(o))}</h4><div class="adEdit"><label class="field">${Q("store",18,"var(--mute)")}<input id="adName" value="${Ht(a(o))}"></label>
      <select id="adCat">${Object.entries(we.categories).map(([l,c])=>`<option value="${l}" ${o.cat===l?"selected":""}>${Ht(c.name)}</option>`).join("")}</select>
      <div class="btnrow"><button class="btn primary sm" id="adSave">Save \xB7 demo only</button><button class="btn line sm" id="adOpen">See in shopper app</button></div></div></div>`:`<div class="adCard"><div class="adRow">${Q("info",20,"var(--sub)")}<div class="t">No shop selected<div>Changes are kept on this device only</div></div></div></div>`}`,H1(C("adCv")),o&&(C("adSave").onclick=()=>{i.renamed[o.id]=C("adName").value.trim()||o.name,o.name=i.renamed[o.id],o.cat=C("adCat").value,sn(),Le("Saved \xB7 search and lists now use the new name (map labels update on reload)"),tn.admin()},C("adOpen").onclick=()=>Rn(ci(o)))}else if(Rr==="listings"){e.innerHTML=`<label class="field" style="margin:0 18px">${Q("search",20,"var(--mute)")}<input id="adQ" placeholder="Find a shop"></label><div class="adCard" id="adList"></div>`;let o=l=>{C("adList").innerHTML=n.filter(c=>!l||a(c).toLowerCase().includes(l)).map(c=>{let h=i.hidden.includes(c.id);return`<div class="adRow"><div class="t"><b style="font-size:14px">${Ht(a(c))}</b><div>${Ht(we.categories[c.cat].name)} \xB7 ${Ht(Da(c))}</div></div><button class="st ${h?"paused":"live"}" data-h="${c.id}">${h?"Hidden":"Listed"}</button></div>`}).join("")||'<div class="adRow">No shops match</div>',C("adList").querySelectorAll("[data-h]").forEach(c=>c.onclick=()=>{let h=c.dataset.h;i.hidden=i.hidden.includes(h)?i.hidden.filter(d=>d!==h):[...i.hidden,h],sn(),o(C("adQ").value.trim().toLowerCase())})};C("adQ").oninput=l=>o(l.target.value.trim().toLowerCase()),o("")}else if(Rr==="promos")e.innerHTML=`<div class="pad muted" style="font-size:13px">Paid placements show to shoppers as <span class="spons">Sponsored</span>, only while live.</div>
    <div class="adCard">${i.promos.map(o=>`<div class="adRow"><div class="t"><b style="font-size:14px">${Ht(o.title)}</b><div>${Ht(o.shop)} \xB7 ${o.views.toLocaleString()} views \xB7 ${o.taps} route taps (sample)</div></div>${o.status==="review"?`<button class="btn mint sm" style="height:32px;font-size:12.5px" data-ap="${o.id}">Approve</button>`:`<button class="st ${o.status}" data-tg="${o.id}">${o.status==="live"?"Live":"Paused"}</button>`}</div>`).join("")}</div>
    <div class="adCard"><h4>New promotion</h4><div class="adEdit"><select id="npShop">${n.slice().sort((o,l)=>a(o).localeCompare(a(l))).map(o=>`<option>${Ht(a(o))}</option>`).join("")}</select><label class="field"><input id="npTitle" placeholder="Short offer line, e.g. 10% off today"></label><button class="btn primary sm" id="npGo">Send for review</button></div></div>`,e.querySelectorAll("[data-ap]").forEach(o=>o.onclick=()=>{i.promos.find(l=>l.id===o.dataset.ap).status="live",sn(),Le("Approved \xB7 now shows as Sponsored in the shopper app"),tn.admin()}),e.querySelectorAll("[data-tg]").forEach(o=>o.onclick=()=>{let l=i.promos.find(c=>c.id===o.dataset.tg);l.status=l.status==="live"?"paused":"live",sn(),tn.admin()}),C("npGo").onclick=()=>{let o=C("npTitle").value.trim();if(!o){Le("Write the offer line first");return}i.promos.push({id:"pr"+Date.now(),shop:C("npShop").value,title:o,status:"review",views:0,taps:0}),sn(),Le("Sent for review"),tn.admin()};else{let o=[["10",14],["12",31],["14",38],["16",46],["18",62],["20",71],["22",33]],l=[["toilets",182],["Wayzy Demo Market",140],["shoes",96],["prayer room",88],["my car",74],["coffee",61]],c=(h,d)=>{let u=Math.max(...h.map(f=>f[1]));return h.map(([f,g])=>`<div class="bar" title="${Ht(f)}: ${g} ${d} (sample)"><span>${Ht(f)}</span><i style="width:${Math.max(4,150*g/u)}px"></i><em>${g}</em></div>`).join("")};e.innerHTML=`<div class="adCard" style="margin-top:0;background:var(--amber-l);border-color:#F2C877"><div class="adRow" style="border:0">${Q("info",20,"#8A5A0B")}<div class="t" style="color:#6B4A0C;font-weight:700">Made-up numbers to show the layout<div style="color:#8A5A0B">There are no real visitors behind this demo</div></div></div></div>
    <div class="adCard"><h4>Searches by time of day</h4><div class="muted" style="font-size:12px;padding:0 14px 6px">Searches started, per hour (sample)</div>${c(o.map(([h,d])=>[h+":00",d]),"searches")}<div style="height:8px"></div></div>
    <div class="adCard"><h4>Top searches</h4><div class="muted" style="font-size:12px;padding:0 14px 6px">This week (sample)</div>${c(l,"searches")}<div style="height:8px"></div></div>
    <details class="adCard" style="padding:0 14px 10px"><summary style="padding:12px 0;font-weight:800;cursor:pointer">Show as a table</summary><table style="width:100%;font-size:13px;border-collapse:collapse">${l.map(([h,d])=>`<tr><td style="padding:4px 0">${Ht(h)}</td><td style="text-align:right">${d}</td></tr>`).join("")}</table></details>`}};function H1(i){let t=i.parentElement.clientWidth||354,e=we.footprint.map(x=>x[0]),n=we.footprint.map(x=>x[1]),s=Math.min(...e)-4,r=Math.max(...e)+4,a=Math.min(...n)-4,o=Math.max(...n)+4,l=t/(r-s),c=Math.round((o-a)*l),h=Math.min(2,devicePixelRatio||1);i.width=t*h,i.height=c*h,i.style.height=c+"px";let d=i.getContext("2d");d.scale(h,h);let u=x=>(x-s)*l,f=x=>(x-a)*l,g=(x,m,p)=>{d.beginPath(),x.forEach(([A,w],_)=>_?d.lineTo(u(A),f(w)):d.moveTo(u(A),f(w))),d.closePath(),m&&(d.fillStyle=m,d.fill()),p&&(d.strokeStyle=p,d.stroke())};d.fillStyle="#F6F7F9",d.fillRect(0,0,t,c),g(we.footprint,"#E9ECF1","#C5CCD6"),we.streetOuter&&g(we.streetOuter,"#FFFFFF"),we.island&&g(we.island,"#E9ECF1"),d.lineWidth=1;for(let x of we.units){let m=x.id===ac;g(x.poly,we.categories[x.cat].color,m?Ra("--ink"):"rgba(0,0,0,.18)"),m&&(d.lineWidth=2.5,g(x.poly,null,Ra("--ink")),d.lineWidth=1)}for(let x of we.facilities)g(x.poly,"#DCE6F2","rgba(0,0,0,.18)");for(let x of we.entrances)d.fillStyle=Ra("--mint-d"),d.beginPath(),d.arc(u(x.door[0]),f(x.door[1]),4,0,7),d.fill();i.onclick=x=>{let m=i.getBoundingClientRect(),p=(x.clientX-m.left)/l+s,A=(x.clientY-m.top)/l+a,w=we.units.find(_=>hc(p,A,_.poly));w&&(ac=w.id,tn.admin())}}var Hi="browse",Li=null,hs=null,dn=null,Ts=mt.set.speed,oc=null,Sn={mall:null,market:null},Zl={},Op={mall:[],market:[]},Ve=mt.venue==="market"?"market":"mall",V1={straight:0,right:90,left:-90};function G1(i){return i==="arrive"?Q("pin",30,"#fff",2.4):`<div style="transform:rotate(${V1[i]??0}deg)"><svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 20V6M6.5 11.5L12 6l5.5 5.5" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></div>`}function vi(i,t=Ve){Sn[t]?i(Sn[t]):(Op[t].push(i),(xi==="store"||t===Ve)&&xd(t))}var Hp=[{k:"super",label:"Supermarket",col:"#B9C6E8"},{k:"food",label:"Food court",col:"#F9C08F",cats:["food"]},{k:"parking",label:"Parking",col:"var(--blue)"},{k:"fashion",label:"Fashion",col:"#F4B6C8",cats:["fashion","shoes"]},{k:"electronics",label:"Electronics",col:"#A9C8F2",cats:["electronics"]},{k:"kids",label:"Kids & fun",col:"#F7DF8A",cats:["kids","fun"]},{k:"beauty",label:"Beauty & gold",col:"#D6BDF0",cats:["beauty","jewel"]},{k:"sports",label:"Sports",col:"#AEDDB0",cats:["sports"]},{k:"home",label:"Home & gifts",col:"#D9CDB8",cats:["home","anchor"]},{k:"health",label:"Health",col:"#B8E3DA",cats:["health"]},{k:"services",label:"Toilets & services",col:"#C9D2DE"}],Da=i=>{if(i.supermarket)return"West mall street";if(i.food)return"Food court \xB7 east end";let[t,e]=i.door;return i.anchor?t>200?"East end of the mall":"West corner of the mall":e<=63?"North mall street":e>=137?"South mall street":e<=76?"North mall street \xB7 island":e>=124?"South mall street \xB7 island":t<=93?"West mall street":"Around the Grand court"},ci=i=>({id:i.id,kind:i.supermarket?"super":"shop",name:i.name,unit:i,stand:i.door,door:i.door,target:i.supermarket?{x:i.rect.x1,y:3.2,z:(i.rect.y0+i.rect.y1)/2+4}:void 0,label:Da(i),category:i.sub||we.categories[i.cat].name,color:we.categories[i.cat].color}),gc=i=>({id:"F"+i.name+i.door.join(),kind:"fac",name:i.name,stand:i.door,door:i.door,label:Da({door:i.door}),category:"Facility",color:"#DCE6F2",fac:i}),tr=i=>we.parking.spots.find(t=>t.id===i),Ca=i=>({id:"car",kind:"car",name:"My car",stand:[i.x+i.w/2,i.y+i.d/2],target:{x:i.x+i.w/2,y:1.2,z:i.y+i.d/2},label:`Zone ${i.zone} \xB7 spot ${i.id}`,category:"Parking",color:"var(--blue)",spot:i}),W1=i=>({id:"spot"+i.id,kind:"spot",name:`Spot ${i.id}`,stand:[i.x+i.w/2,i.y+i.d/2],target:{x:i.x+i.w/2,y:.5,z:i.y+i.d/2},label:`Zone ${i.zone} \xB7 parking`,category:"Parking",color:"var(--blue)",spot:i}),Vp=()=>we.units.find(i=>i.supermarket),$1=i=>({...ci(Vp()),kind:"mktFor",product:i,name:"Wayzy Demo Market",label:`${i.name} is inside \xB7 ${i.aisle?"Aisle "+i.aisle:i.label}`}),us={main:{name:"Main entrance",at:[160,178],yaw:0},north:{name:"North entrance",at:[143,36],yaw:180},east:{name:"East entrance",at:[268,100],yaw:270}},Dr=(i,t=52)=>`<div class="pimg" style="width:${t}px;height:${t}px;flex:none;background:${i.color||"var(--blue-l)"};font-weight:800;font-size:${Math.round(t*.42)}px;color:#1B2533">${i.kind==="car"||i.kind==="spot"?Q("cart",t*.5,"#fff"):i.kind==="fac"?Q("help",t*.5,"var(--blue)"):Ht(i.name[0])}</div>`;tn.store=()=>{tn.store.init||X1(),Gp(),xd(Ve),mt.set.coach||vi(()=>setTimeout(()=>{xi==="store"&&!mt.set.coach&&ue?.mode==="map"&&Zp()},800));for(let i of["mall","market"])Sn[i]?.setActive(i===Ve)};function X1(){tn.store.init=!0,C("mapBack").innerHTML=Q("back"),C("mapScan").innerHTML=Q("scan"),C("mapBack").onclick=()=>{if(Hi!=="browse"){js();return}Oe("home",{reset:!0,dir:"fade"})},C("mapQ").onclick=()=>Oe("search"),C("mapScan").onclick=()=>Oe("scan"),C("chips").onclick=i=>{let t=i.target.closest(".chip");if(t){if(t.dataset.c==="__mall"){Ei("mall");return}Ve==="mall"?q1(Hp.find(e=>e.k===t.dataset.c)):Wp(ec.find(e=>e.k===t.dataset.c))}},C("fCompass").innerHTML=Q("compass",26),C("fIn").innerHTML=Q("plus"),C("fOut").innerHTML=Q("minus"),C("fLocate").innerHTML=Q("locate"),C("fCompass").onclick=()=>{ue?.northUp(),Le("North up")},C("viewSeg").onclick=i=>{let t=i.target.closest("[data-v]");t&&vc(t.dataset.v)},C("floorPill").onclick=()=>Qe("floor"),C("demoTag").onclick=()=>Qe("loc"),C("approx").onclick=i=>{i.target.closest("button")&&Qe("loc")},C("fIn").onclick=()=>ue?.zoom(.6),C("fOut").onclick=()=>ue?.zoom(1.6),C("fLocate").onclick=()=>{ue?.recenter(),bi&&Le(`Your position is approximate \xB7 \xB1${yd()} m`)},C("rDemo").innerHTML=Q("sparkle",20),C("rDemo").onclick=()=>uc(),C("wEnd").innerHTML=Q("x",20,"var(--danger)",2.6),C("wEnd").onclick=()=>Ks(),C("wNext").onclick=()=>ue?.nextTurn(),C("wAlign").onclick=()=>{li&&(li.h0=Ye.heading,li.y0=ue.routeYaw,Le("Re-aligned \xB7 hold the phone facing the way you walk"))},C("wLost").onclick=()=>{Kl="loc",Ks(),Le("Set where you are, then start the walk again",3200)},C("rPause").innerHTML=Q("pause",20),C("rEnd").innerHTML=Q("x",20,"var(--danger)",2.6),C("rPause").onclick=()=>{let i=ue.pause();C("rPause").innerHTML=Q(i?"play":"pause",20)},C("rSpeed").onclick=()=>{Ts=Ts===1?2:Ts===2?4:1,ue.setSpeed(Ts),C("rSpeed").textContent=Ts+"\xD7"},C("rEnd").onclick=()=>Ks(),C("rRecenter").innerHTML=`${Q("locate",18,"#fff")} Re-centre`,C("rRecenter").onclick=()=>ue?.recenterRun(),C("handle").onclick=()=>C("sheet").classList.toggle("tall")}function Gp(){C("mapQ").innerHTML=`${Q("search",20,"var(--mute)")}<span>${Ve==="mall"?"Search shops, food, products":"Search in Wayzy Demo Market"}</span>`,C("chips").innerHTML=Ve==="mall"?Hp.map(i=>`<button class="chip" data-c="${i.k}"><i style="background:${i.col}"></i>${i.label}</button>`).join(""):`<button class="chip on" data-c="__mall">${Q("back",16,"#fff")} Mall</button>`+ec.map(i=>`<button class="chip" data-c="${i.k}"><i style="background:${i.col}"></i>${i.label}</button>`).join(""),C("view3d").style.display=Ve==="market"?"":"none",C("viewMall").style.display=Ve==="mall"?"":"none",_d(),(Hi==="browse"||!C("sheetBody").innerHTML)&&Qe("browse")}async function xd(i){if(Sn[i]||Zl[i])return;Zl[i]=!0;let t=C("loading3d"),e=C("loadBar");t.style.display="",t.style.opacity=1,C("loadTxt").textContent=i==="mall"?"Building the 3D mall and car park\u2026":"Building the 3D supermarket\u2026",e.style.width="25%",await new Promise(n=>setTimeout(n,60)),e.style.width="55%",await new Promise(n=>requestAnimationFrame(()=>setTimeout(n,30)));try{let n={mobile:dc,quality:mt.set.hq?"high":"lite",tagEl:C("tag"),onEvent:r=>J1(r,i)},s=i==="mall"?await Sp(C("viewMall"),we,n):await vp(C("view3d"),Ne,n);if(Sn[i]=s,s.setSpeed(Ts),s.setTheme((Cr[mt.set.theme]||Cr.harbour).map),bi&&s.setConfidence(i==="mall"?6:2.5),e.style.width="100%",i==="mall"&&mt.car){let r=tr(mt.car);r&&s.setMyCar(r)}if(i==="mall"){let r=us[mt.startAt]||us.main;s.setUser(r.at[0],r.at[1],r.yaw)}s.setActive(i===Ve&&xi==="store"),i===Ve&&(ue=s,Qe(Hi),Lr(),s.overview(!0),vc(Mo,!0)),setTimeout(()=>{Object.keys(Zl).every(r=>!Zl[r]||Sn[r])&&(t.style.opacity=0,setTimeout(()=>t.style.display="none",400))},250),Op[i].splice(0).forEach(r=>r(s))}catch(n){C("loadTxt").textContent="Could not start the 3D map on this device: "+(n?.message||n),console.error(n)}}function dd(){C("arriveCard").classList.remove("on"),C("runbar").classList.remove("on"),C("guide").classList.remove("on"),C("mapTop").style.display="",C("fabs").style.opacity=1,C("fabs").style.pointerEvents="",C("sheet").classList.remove("hide"),C("tabs").classList.toggle("on",xi==="store")}function Ei(i,{silent:t=!1}={}){if(i===Ve&&Sn[i]){ue=Sn[i];return}Sn[Ve]&&Sn[Ve].mode!=="map"&&(Sn[Ve].exitNow(),dd()),Sn[Ve]?.clearRoute(),Ve=i,mt.venue=i,sn();for(let e of["mall","market"])Sn[e]?.setActive(e===i&&xi==="store");ue=Sn[i]||null,Li=null,hs=null,dn=null,Hi="browse",Gp(),Qe("browse"),xd(i),ue&&(requestAnimationFrame(Lr),vc(Mo,!0)),t||Le(i==="mall"?"Wayzy Demo Mall":"Inside Wayzy Demo Market \xB7 aisle map")}function Lr(){if(!ue)return;let i=C("mapTop").offsetHeight+8,t=C("sheet"),e=ue.mode!=="map",n=C("arriveCard").classList.contains("on"),s=e?n?C("arriveCard").offsetHeight+10:li?190:110:t.classList.contains("hide")?0:t.offsetHeight+C("tabs").offsetHeight-10;ue.setInsets(e?n?60:70:i,s),C("demoTag").style.bottom=(e?120:s+10)+"px",C("coach").classList.contains("on")&&(C("coach").style.bottom=s+10+"px")}function Wp(i){[...C("chips").children].forEach(t=>t.classList.toggle("on",t.dataset.c===i.k||t.dataset.c==="__mall")),hs={title:i.label,sub:"Department",items:Ne.products.filter(i.f),at:i.at},Qe("place"),vi(t=>t.focusPoint(i.at[0],i.at[1],22),"market")}function q1(i){if([...C("chips").children].forEach(s=>s.classList.toggle("on",s.dataset.c===i.k)),i.k==="super"){Rn(ci(Vp()));return}if(i.k==="parking"){Qe("parking"),vi(s=>s.siteView(),"mall");return}let t;i.k==="services"?t=we.facilities.map(gc):t=we.units.filter(s=>i.cats.includes(s.cat)&&!s.supermarket).map(ci),hs={title:i.label,sub:`${t.length} places in the mall`,mallItems:t},Qe("place");let e=t.map(s=>s.door[0]),n=t.map(s=>s.door[1]);e.length&&vi(s=>s.focusPoint((Math.min(...e)+Math.max(...e))/2,(Math.min(...n)+Math.max(...n))/2,Math.max(60,Math.max(...e)-Math.min(...e)+30)),"mall")}function js(){Li=null,hs=null,dn=null,oc=null,ue?.clearRoute(),[...C("chips").children].forEach(i=>i.classList.toggle("on",i.dataset.c==="__mall")),Qe("browse")}function Rn(i){Ve!=="mall"&&Ei("mall",{silent:!0}),xi!=="store"&&Oe("store",{reset:!0,dir:"fade"}),vi(t=>{Li=i,dn=t.setRoute([i],{optimize:!1}),Qe("target"),dn?t.fitRoute():Le("No walking route found")},"mall")}function lc(i,t=!1){if(Ve==="mall"){Rn($1(i)),t&&vi(()=>setTimeout(cs,900),"mall");return}Pa(i,t)}function Pa(i,t=!1){Ve!=="market"&&Ei("market",{silent:!0}),xi!=="store"&&Oe("store",{reset:!0,dir:"fade"}),vi(e=>{Li=i,dn=e.setRoute([i],{optimize:!1}),Qe("product"),dn&&e.fitRoute(),t&&setTimeout(cs,900)},"market")}function Qe(i){(i==="loc"||i==="floor")&&Hi!=="loc"&&Hi!=="floor"&&(fd=Hi),Hi=i;let t=C("sheetBody");C("sheet").classList.remove("hide","tall");let e=ue?Ap(ue.user.x,ue.user.z):Ve==="mall"?"the Main entrance":"the entrance",n=mt.car?tr(mt.car):null;if(i==="browse"&&Ve==="mall"){let s=["Wayzy Demo Market","Moda House","FunZone","Toy Galaxy","Volt Electronics","Perfume Souq","Peak Sports Arena"].map(r=>we.units.find(a=>a.name===r)).filter(Boolean).map(ci);t.innerHTML=`<h3>Wayzy Demo Mall</h3><div class="loc">${Q("locate",16,"var(--blue)")} You are at ${Ht(e)} \xB7 <button id="shWhere" style="color:var(--blue);font-weight:700">Change</button></div>
    <div class="qchips">${s.map(r=>`<button class="qchip" data-tid="${r.id}"><div class="pimg" style="width:30px;height:30px;background:${r.color};font-weight:800;font-size:13px">${Ht(r.name[0])}</div>${Ht(r.name)}</button>`).join("")}</div>
    <button class="card" id="shCar" style="width:100%;margin-top:10px;padding:10px 12px;display:flex;align-items:center;gap:12px;text-align:left;box-shadow:none;background:var(--blue-l)"><div class="pimg" style="width:38px;height:38px;background:var(--blue)">${Q("cart",20,"#fff")}</div><div style="flex:1"><b style="font-size:14.5px">${n?"My car \xB7 "+Ht(n.id):"Save my parking spot"}</b><div class="muted" style="font-size:12.5px">${n?"Zone "+n.zone+" \xB7 tap for directions":"So Wayzy can walk you back to your car"}</div></div>${Q("chev",18,"var(--blue)")}</button>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><span class="muted" style="font-size:12px">Tap any shop for the route</span><button id="shCoach" style="font-size:12.5px;font-weight:700;color:var(--blue)">How to move the map</button></div>`,C("shCoach").onclick=Zp,C("shCar").onclick=()=>Qe("parking"),C("shWhere").onclick=()=>Qe("where"),t.querySelectorAll("[data-tid]").forEach(r=>r.onclick=()=>{let a=we.units.find(o=>o.id===r.dataset.tid);Rn(ci(a))})}else if(i==="browse")t.innerHTML=`<h3>Wayzy Demo Market</h3><div class="loc">${Q("locate",16,"var(--blue)")} You are at ${e} \xB7 inside Wayzy Demo Mall</div>
    <div class="qchips">${rd().map(s=>`<button class="qchip" data-pid="${s.id}">${Di(s,"",30)}${Ht(s.name.replace(/ \d.*$/,""))}</button>`).join("")}</div>
    <div class="btnrow" style="margin-top:10px"><button class="btn line sm" id="shMall">${Q("back",18)} Back to the mall map</button></div>`,C("shMall").onclick=()=>Ei("mall");else if(i==="where")t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3>Where are you starting?</h3><div class="muted" style="font-size:13.5px">Runs start from here.</div>
    <div class="rows" style="margin:12px 0 0;box-shadow:none;border:1px solid var(--line)">${Object.entries(us).map(([s,r])=>`<button class="row" data-st="${s}">${Q("door",22,"var(--mint-d)")}<div class="t"><div class="n">${r.name}</div></div></button>`).join("")}${n?`<button class="row" data-st="car">${Q("cart",22,"var(--blue)")}<div class="t"><div class="n">At my car</div><div class="l">${Ht(n.id)} \xB7 Zone ${n.zone}</div></div></button>`:""}</div>`,C("shClose").onclick=()=>Qe("browse"),t.querySelectorAll("[data-st]").forEach(s=>s.onclick=()=>{let r=s.dataset.st;vi(a=>{if(r==="car")a.setUser(n.x+n.w/2+(n.rot===90?3.5:0),n.y+n.d/2+(n.rot===90?0:3.5),0);else{let o=us[r];a.setUser(o.at[0],o.at[1],o.yaw),mt.startAt=r,sn()}a.recenter(),Ir(!1),Qe("browse")},"mall")});else if(i==="parking")n?(t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><div class="pc"><div class="pimg" style="width:64px;height:64px;background:var(--blue)">${Q("cart",30,"#fff")}</div><div style="flex:1;min-width:0;padding-right:30px"><div class="cat">My car</div><div class="name">Zone ${n.zone} \xB7 spot ${Ht(n.id)}</div><div class="loc">${Q("clock",15,"var(--mute)")} Saved ${Ht(mt.carTime||"today")}</div></div></div>
      <div class="btnrow" style="margin-top:14px"><button class="btn ghost" id="shFind">${Q("map",20)} Find my car</button><button class="btn primary" id="shCarRun">${Q("walk",20,"#fff")} Simulate run</button></div>
      <div style="display:flex;justify-content:center;gap:24px;margin-top:10px;font-size:13.5px;font-weight:700;color:var(--blue-d)"><button id="shChange">Change spot</button><button id="shClear" style="color:#D9452A">Remove</button></div>`,C("shFind").onclick=()=>Rn(Ca(n)),C("shCarRun").onclick=()=>{Rn(Ca(n)),vi(()=>setTimeout(cs,900),"mall")},C("shChange").onclick=()=>{mt.car=null,sn(),Sn.mall?.setMyCar(null),Qe("parking")},C("shClear").onclick=()=>{mt.car=null,sn(),Sn.mall?.setMyCar(null),Le("Parking spot removed"),Qe("browse")}):(t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3>Save my parking spot</h3><div class="muted" style="font-size:13.5px">Pick your zone, then tap your spot on the map. Wayzy will walk you back to it later.</div>
      <div class="qchips">${we.parking.zones.map(s=>{let r=we.parking.spots.filter(a=>a.zone===s.id&&!a.taken).length;return`<button class="qchip" data-z="${s.id}"><div class="pimg" style="width:30px;height:30px;background:${s.color};color:#fff;font-weight:800">${s.id}</div>Zone ${s.id} \xB7 ${r} free</button>`}).join("")}</div>
      <div class="btnrow" style="margin-top:12px"><button class="btn line sm" id="shDemoSpot">${Q("sparkle",18)} Use a demo spot</button></div>`,t.querySelectorAll("[data-z]").forEach(s=>s.onclick=()=>{let r=we.parking.zones.find(a=>a.id===s.dataset.z);oc=r.id,vi(a=>a.focusPoint((r.x0+r.x1)/2,(r.y0+r.y1)/2,46),"mall"),Le(`Now tap your spot in Zone ${r.id}`)}),C("shDemoSpot").onclick=()=>{let s=we.parking.spots.find(r=>r.zone==="B"&&r.taken&&r.y===222&&r.x>120)||we.parking.spots[100];cc(s)}),C("shClose").onclick=()=>{oc=null,Qe("browse")};else if(i==="spot"&&hs?.spot){let s=hs.spot,r={standard:"Standard",accessible:"Accessible",ev:"EV charging",family:"Family"}[s.type];t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><div class="pc"><div class="pimg" style="width:64px;height:64px;background:var(--blue);color:#fff;font-weight:800;font-size:22px">${s.zone}</div><div style="flex:1;min-width:0;padding-right:30px"><div class="cat">Parking \xB7 Zone ${s.zone}</div><div class="name">Spot ${Ht(s.id)}</div><div class="loc">${r} \xB7 ${s.taken?"taken":"free"} (sample)</div></div></div>
    <div class="btnrow" style="margin-top:14px"><button class="btn primary" id="shSave">${Q("check",20,"#fff")} This is my spot</button><button class="btn ghost" id="shWalk">${Q("walk",20)} Walk here</button></div>`,C("shClose").onclick=js,C("shSave").onclick=()=>cc(s),C("shWalk").onclick=()=>Rn(W1(s))}else if(i==="target"&&Li){let s=Li,r=dn?.total??0,a=Math.max(1,Math.round(r/1.35/60)),o=s.kind==="mktFor"?`<div class="pc">${Di(s.product,"",64)}<div style="flex:1;min-width:0;padding-right:30px"><div class="cat">Inside the supermarket</div><div class="name">${Ht(s.product.name)}</div><div class="loc">${Q("pin",15,"var(--coral)")} Wayzy Demo Market \xB7 ${Ht(s.product.aisle?"Aisle "+s.product.aisle:s.product.label)}</div></div></div>`:`<div class="pc">${Dr(s,64)}<div style="flex:1;min-width:0;padding-right:30px"><div class="cat">${Ht(s.category)}</div><div class="name">${Ht(s.name)}</div><div class="loc">${Q("pin",15,"var(--coral)")} ${Ht(s.label)}</div></div></div>`;t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button>${s.unit&&!s.unit.supermarket?`<button class="favBtn" id="shFav" aria-label="Save">${Q("heart",18,ic("shop",s.unit.id)?"var(--coral)":"currentColor")}</button>`:""}${o}
    <div class="stats"><div class="stat"><b>${Math.round(r)} m</b><span>walk</span></div><div class="stat"><b>${a} min</b><span>at normal pace</span></div><div class="stat"><b>${s.kind==="car"||s.kind==="spot"?"Outside":"Open"}</b><span>${s.kind==="car"||s.kind==="spot"?"car park":"10 am \u2013 11 pm"}</span></div></div>
    <div class="muted" style="font-size:12px;margin:-6px 0 10px;display:flex;align-items:center;gap:6px">${Q("access",15,"var(--sub)")} Ground floor \xB7 step-free \xB7 ${bi?"from your approximate position":"from "+Ht(e)}</div>
    <div class="btnrow">${s.kind==="super"?`<button class="btn ghost" id="shEnter">${Q("store",20)} Aisle map</button>`:""}${s.kind==="mktFor"?`<button class="btn ghost" id="shEnter" style="flex:0 0 52px;padding:0">${Q("store",22)}</button>`:""}<button class="btn line" id="shReal" style="padding:0 14px">${Q("walk",20)} Real walk</button><button class="btn primary" id="shRun" style="padding:0 14px">${Q("sparkle",20,"#fff")} Simulated run</button></div>`,C("shRun").onclick=cs,C("shClose").onclick=js,C("shFav")&&(C("shFav").onclick=()=>{let l=kp("shop",s.unit.id,s.name);C("shFav").innerHTML=Q("heart",18,l?"var(--coral)":"currentColor")}),C("shEnter")&&(C("shEnter").onclick=()=>s.kind==="mktFor"?Pa(s.product):Ei("market"))}else if(i==="product"&&Li){let s=Li,r=dn?.total??0,a=Math.max(1,Math.round(r/1.35/60));t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button>
    <div class="pc">${s.place?`<div class="pimg" style="width:76px;height:76px;background:var(--blue-l);display:grid;place-items:center">${Q("pin",34,"var(--blue)")}</div>`:Di(s)}<div style="flex:1;min-width:0;padding-right:30px"><div class="cat">${Ht(s.place?"Place":s.category)}</div><div class="name">${Ht(s.name)}</div><div class="loc">${Q("pin",15,"var(--coral)")} ${Ht(s.label)}</div></div></div>
    <div class="stats"><div class="stat"><b>${Math.round(r)} m</b><span>walk</span></div><div class="stat"><b>${a} min</b><span>at normal pace</span></div><div class="stat"><b>${s.place?"\u2014":Qs(s)}</b><span>${s.place?"open now":"price"}</span></div></div>
    <div class="btnrow">${s.place?"":`<button class="btn ghost" id="shList" style="flex:0 0 52px;padding:0">${Q("list",22)}</button>`}<button class="btn line" id="shReal" style="padding:0 14px">${Q("walk",20)} Real walk</button><button class="btn primary" id="shRun" style="padding:0 14px">${Q("sparkle",20,"#fff")} Simulated run</button></div>`,C("shRun").onclick=cs,C("shList")&&(C("shList").onclick=()=>fc(s)),C("shClose").onclick=js}else if(i==="pick")t.innerHTML=`<h3>Simulate a run</h3><div class="muted" style="font-size:14px">Pick a place. We'll draw the route, then walk you there in 3D.</div>
    <div class="qchips">${(Ve==="mall"?[...["Toy Galaxy","Moda House","FunZone","Volt Electronics","Wayzy Demo Market"].map(s=>we.units.find(r=>r.name===s)).filter(Boolean).map(s=>`<button class="qchip" data-tgo="${s.id}"><div class="pimg" style="width:30px;height:30px;background:${we.categories[s.cat].color};font-weight:800">${Ht(s.name[0])}</div>${Ht(s.name)}</button>`),mt.car?`<button class="qchip" data-car="1"><div class="pimg" style="width:30px;height:30px;background:var(--blue)">${Q("cart",16,"#fff")}</div>My car</button>`:""]:rd().map(s=>`<button class="qchip" data-pid="${s.id}" data-go="1">${Di(s,"",30)}${Ht(s.name.replace(/ \d.*$/,""))}</button>`)).join("")}</div>`,t.querySelectorAll("[data-tgo]").forEach(s=>s.onclick=()=>{Rn(ci(we.units.find(r=>r.id===s.dataset.tgo))),vi(()=>setTimeout(cs,900),"mall")}),t.querySelectorAll("[data-car]").forEach(s=>s.onclick=()=>{Rn(Ca(tr(mt.car))),vi(()=>setTimeout(cs,900),"mall")});else if(i==="route"&&dn){let s=dn.total,r=Math.max(1,Math.round(s/1.35/60));t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3>Your list route</h3><div class="loc">${Q("walk",16,"var(--blue)")} ${dn.stops.length} stops \xB7 ${Math.round(s)} m \xB7 about ${r} min</div>
    <div class="miniList">${dn.stops.map((a,o)=>`<button class="mini" data-pid="${a.id}" style="position:relative">${Di(a)}<span style="position:absolute;top:6px;left:6px;width:22px;height:22px;border-radius:11px;background:var(--coral);color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center">${o+1}</span><div class="n">${Ht(a.name)}</div><div class="p">${a.aisle?"Aisle "+a.aisle:Ht(a.label.split(" \xB7 ")[0])}</div></button>`).join("")}</div>
    <div class="btnrow" style="margin-top:12px"><button class="btn line" id="shReal" style="padding:0 14px">${Q("walk",20)} Real walk</button><button class="btn primary" id="shRun" style="padding:0 14px">${Q("sparkle",20,"#fff")} Simulated run</button></div>`,C("shRun").onclick=cs,C("shClose").onclick=js}else if(i==="place"&&hs){let s=hs;if(s.mallItems)t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3 style="padding-right:40px">${Ht(s.title)}</h3><div class="loc">${Ht(s.sub)}</div>
      <div class="rows" style="margin:10px 0 0;box-shadow:none;border:1px solid var(--line)">${s.mallItems.slice(0,30).map(r=>`<button class="row" data-mt="${Ht(r.id)}">${Dr(r,40)}<div class="t"><div class="n">${Ht(r.name)}</div><div class="l">${Ht(r.label)}</div></div>${Q("chev",18,"var(--chev)")}</button>`).join("")}</div>`,t.querySelectorAll("[data-mt]").forEach(r=>r.onclick=()=>Rn(s.mallItems.find(a=>a.id===r.dataset.mt)));else{let r=s.items.slice(0,14);t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3 style="padding-right:40px">${Ht(s.title)}</h3><div class="loc">${Ht(s.sub)}${s.items.length?` \xB7 ${s.items.length} products`:""}</div>
      ${r.length?`<div class="miniList">${r.map(a=>`<button class="mini" data-pid="${a.id}">${Di(a)}<div class="n">${Ht(a.name)}</div><div class="p">${Qs(a)}</div></button>`).join("")}</div>`:""}
      ${s.at?`<div class="btnrow" style="margin-top:12px"><button class="btn ghost" id="shGo">${Q("walk",20)} Take me here</button></div>`:""}`,C("shGo")&&(C("shGo").onclick=()=>{let a={id:"place-x",name:s.title,place:!0,x:s.at[0],y:s.at[1],z:1,stand:s.at,label:s.sub};Li=a,dn=ue.setRoute([a],{optimize:!1}),dn?(Qe("product"),ue.fitRoute()):Le("No walking route to that spot")})}C("shClose").onclick=js}else if(i==="loc")t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3>Your position</h3>
    <div style="margin-top:6px">${bi?`<span class="pillWarn">Approximate \xB7 \xB1${yd()} m \xB7 simulated</span>`:`<span class="pillOk">${Q("check",13,"var(--mint-d)",3)} Set at ${Ht(e)}</span>`}</div>
    <div class="infoRow">${Q("info",20,"var(--sub)")}<div><b>This demo does not track your phone.</b> Your position comes from the start point you pick or a QR checkpoint (simulated here). Live sensor positioning is still being tested and is not part of this demo.</div></div>
    <div class="btnrow" style="margin-top:12px"><button class="btn primary" id="shQr" style="padding:0 12px">${Q("scan",20,"#fff")} Scan QR</button><button class="btn line" id="shStart" style="padding:0 12px">${Q("door",20)} Start point</button></div>
    <div class="rows" style="margin:12px 0 0;box-shadow:none;border:1px solid var(--line)"><button class="set" id="shWeak"><div class="si" style="background:var(--amber-l)">${Q("locate",20,"#9A6A0E")}</div><div style="flex:1;text-align:left"><div>Simulate a weak signal</div><div class="muted" style="font-size:12px;font-weight:600">See how an uncertain position is shown</div></div><span class="sw ${bi?"on":""}"></span></button><button class="set" id="shRe"><div class="si" style="background:var(--blue-l)">${Q("locate",20,"var(--blue)")}</div>Re-centre the map on me</button></div>`,C("shClose").onclick=md,C("shQr").onclick=Yp,C("shRe").onclick=()=>ue?.recenter(),C("shStart").onclick=()=>{if(Ve==="mall"){Qe("where");return}vi(s=>{s.resetUser(),s.recenter()}),Ir(!1),Le("Start set at the entrance"),Qe("loc")},C("shWeak").onclick=()=>{Ir(!bi),Qe("loc"),bi&&ue?.recenter()};else if(i==="floor")t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button><h3>Floors</h3>
    <div class="rows" style="margin:10px 0 0;box-shadow:none;border:1px solid var(--line)"><div class="set"><div class="si" style="background:var(--ink);color:#fff;font-weight:800">G</div>Ground floor<span class="v">You are here</span></div></div>
    <div class="infoRow">${Q("info",20,"var(--sub)")}<div><b>This demo venue has one floor,</b> so every route here is step-free. Routes across floors by stairs, escalator or lift, with a step-free option, are planned but not built in this demo.</div></div>`,C("shClose").onclick=md;else if(i==="done"){let s=Li,r=s?s.name:$p?.name||"your stop";t.innerHTML=`<button class="closeX" id="shClose">${Q("x",18)}</button>${Ia?`<div class="ok">${Q("check",18,"var(--mint-d)",3)} Run finished</div>`:""}<h3>${Ia?s?.kind==="car"?"You are at your car":"You are at "+Ht(r):"Run stopped \xB7 you are near "+Ht(Ap(ue.user.x,ue.user.z))}</h3><div class="muted" style="font-size:13.5px">The next route starts from here.</div>
    <div class="btnrow" style="margin-top:14px"><button class="btn line" id="shEnt">${Q("locate",20)} From entrance</button><button class="btn primary" id="shAgain">${Q("replay",20,"#fff")} Run again</button></div>`,C("shClose").onclick=js,C("shEnt").onclick=()=>{ue.resetUser(),js(),ue.overview()},C("shAgain").onclick=()=>{if(!dn)return;let a=dn.stops;ue.resetUser(),dn=ue.setRoute(a,{optimize:a.length>2}),cs()}}t.querySelectorAll("[data-pid]").forEach(s=>s.onclick=()=>{let r=yi[s.dataset.pid];if(s.dataset.go){Pa(r,!0);return}if(Hi==="route"){ue.focusPoint(r.stand[0],r.stand[1],14);return}Pa(r)}),C("shReal")&&(C("shReal").onclick=Q1),requestAnimationFrame(Lr)}function cc(i){mt.car=i.id;let t=new Date;mt.carTime=`today ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`,sn(),oc=null,vi(e=>e.setMyCar(i),"mall"),Le(`Saved \xB7 Zone ${i.zone} \xB7 spot ${i.id}`),Qe("parking")}function Ap(i,t){if(Ve==="mall"||ue&&ue===Sn.mall){for(let[o,l]of Object.entries(us))if(Math.hypot(i-l.at[0],t-l.at[1])<6)return"the "+l.name;let s=mt.car?tr(mt.car):null;if(s&&Math.hypot(i-s.x-s.w/2,t-s.y-s.d/2)<6)return"your car";if(!hc(i,t,we.footprint)){let o=we.parking.zones.find(l=>i>=l.x0&&i<=l.x1&&t>=l.y0&&t<=l.y1);return o?`the car park \xB7 ${o.name}`:"outside the mall"}let r=null,a=1e9;for(let o of we.units){let l=Math.hypot(o.door[0]-i,o.door[1]-t);l<a&&(a=l,r=o)}return r?r.name:"the mall"}if(Math.hypot(i-Ne.entrance.door[0],t-Ne.entrance.door[1])<3)return"the entrance";let e=Ne.aisles.find(s=>i>s.x0-.2&&i<s.x1+.2&&t>6&&t<25.5);if(e)return`Aisle ${e.n} \xB7 ${t<15.75?e.halves.N:e.halves.S}`;let n=Ne.zones.find(s=>s.poly&&hc(i,t,s.poly));return n?n.name:"the store"}function hc(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[a,o]=e[s],[l,c]=e[r];o>t!=c>t&&i<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}var Y1={fridge:"Fridges",freezer:"Freezers",chest:"Chest freezer",produceWall:"Produce wall",produceTable:"Produce table",counter:"Fresh counter",bakeryCounter:"Bakery counter",breadRack:"Bread rack",checkout:"Checkout",selfCheckout:"Self-checkout",serviceDesk:"Customer service",endcap:"Promo end",promoIsland:"Offers island",pharmacyShelf:"Pharmacy shelf",cafeCounter:"Caf\xE9 counter",cafeTable:"Caf\xE9 seating",trolleys:"Trolleys"};function Z1(i){if(i.kind==="gondola"){let n=i.g,s=Ne.products.filter(h=>h.aisle&&Math.abs(h.x-n.x)<.8&&h.y>=n.y0-.2&&h.y<=n.y1+.2),r=Ne.aisles.find(h=>Math.abs(h.x1-(n.x-.6))<.3),a=Ne.aisles.find(h=>Math.abs(h.x0-(n.x+.6))<.3),o=n.y1<16?"N":"S",l=[r,a].filter(Boolean).map(h=>`${h.halves[o]} (Aisle ${h.n})`),c=[n.x+(a?.6+.7:-1.3),Math.min(n.y1-1,Math.max(n.y0+1,i.z))];return{title:l.join(" \xB7 ")||"Shelf unit",sub:"Shelf unit \xB7 both sides",items:s,at:c}}if(i.kind==="fixture"){let n=i.f,s=Ne.zones.find(l=>l.id===n.zone),r=Ne.products.filter(l=>l.zone&&l.zone===n.zone&&Math.hypot(l.x-n.x,l.y-n.y)<Math.max(n.w,n.d)/2+1.5);!r.length&&n.zone&&(r=Ne.products.filter(l=>l.zone===n.zone));let a=n.label||Y1[n.type]||"Fixture",o=n.lane?` ${n.lane}`:"";return{title:a+o,sub:s?s.name:n.promo?"This week's offers":"Store service",items:n.promo?Object.keys(ji).map(l=>yi[l]).slice(0,8):r,at:[n.x,n.y]}}let t=Ne.aisles.find(n=>i.x>n.x0&&i.x<n.x1&&i.z>6&&i.z<25.5);if(t){let n=i.z<15.75?"N":"S";return{title:`Aisle ${t.n} \xB7 ${t.halves[n]}`,sub:n==="N"?"Back half of the aisle":"Front half of the aisle",items:Ne.products.filter(s=>s.aisle===t.n&&s.half===n),at:[t.x,i.z]}}let e=Ne.zones.find(n=>n.poly&&hc(i.x,i.z,n.poly));return e?{title:e.name,sub:"Department",items:Ne.products.filter(n=>n.zone===e.id),at:[i.x,i.z]}:null}function J1(i,t){if(t===Ve){if(i.type==="frame"){let e=C("fCompass").firstChild;if(e&&(e.style.transform=`rotate(${i.yaw}deg)`),ue&&ue.mode==="map"&&performance.now()>Xp){let n=ue.style?"3d":i.pitch<8?"2d":"25d";n!==Mo&&(Mo=n,mt.set.view=n,qp(n))}return}if(i.type==="pick"){if(ue.mode!=="map"||Hi==="route")return;if(t==="mall"){let n=i.hit;if(n.kind==="unit"){if(n.u.supermarket&&Hi==="target"&&Li?.kind==="super"){Ei("market");return}Rn(ci(n.u));return}if(n.kind==="fac"){Rn(gc(n.f));return}if(n.kind==="spot"){ue.clearRoute(),Li=null,hs={spot:n.spot},Qe("spot");return}return}let e=Z1(i.hit);if(!e)return;hs=e,ue.clearRoute(),Li=null,Qe("place");return}if(i.type==="orbit"){C("rRecenter").classList.toggle("on",i.active),Ql();return}if(i.type==="mode")return e_(i.mode);if(i.type==="guide"){if(pd)return;let e=i.text;C("gt").textContent!==e&&(C("gt").textContent=e),C("ga").dataset.d!==i.dir&&(C("ga").dataset.d=i.dir,C("ga").innerHTML=G1(i.dir)),C("guide").classList.toggle("arrive",i.dir==="arrive");let n=(bi?"\u2248 Approximate position \xB7 ":"")+(i.dir==="arrive"&&i.left<1?i.p.label:`${Math.round(i.left)} m to ${i.p.name}`);C("gs").textContent!==n&&(C("gs").textContent=n),C("rLeft").textContent=`${Math.round(i.total)} m left`,C("wLeft").textContent=C("rLeft").textContent,C("rSub").textContent=i.legs>1?`Stop ${i.leg+1} of ${i.legs} \xB7 ${i.p.name}`:`${i.p.name} \xB7 ${i.p.label}`,C("wSub").textContent=C("rSub").textContent,C("prog").style.width=100*(1-i.total/Math.max(1,dn?.total||1))+"%";return}if(i.type==="arrive"){let e=i.p;$p=e,C("runbar").classList.remove("on");let n=t==="mall",s=C("arriveCard"),r=C("tag");if(n){r.innerHTML=e.kind==="mktFor"?`<b>Wayzy Demo Market</b><span>${Ht(e.product.name)} is inside</span>`:e.kind==="car"?`<b>My car</b><span>${Ht(e.label)}</span>`:`<b>${Ht(e.name)}</b><span>${Ht(e.category||"")}</span>`;let a=e.kind==="mktFor"?`<button class="btn primary" id="aIn">${Q("store",20,"#fff")} Continue inside</button>`:e.kind==="super"?`<button class="btn primary" id="aIn">${Q("store",20,"#fff")} Open aisle map</button>`:e.kind==="spot"?`<button class="btn primary" id="aSave">${Q("check",20,"#fff")} Save as my spot</button>`:`<button class="btn primary" id="aDone">${Q("map",20,"#fff")} Back to map</button>`;s.innerHTML=`<div class="ok">${Q("check",18,"var(--mint-d)",3)} ${e.kind==="car"?"You found your car":"You've arrived"}</div>
      <div style="display:flex;gap:12px;align-items:center">${e.kind==="mktFor"?Di(e.product,"",56):Dr(e,56)}<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:16px">${Ht(e.kind==="mktFor"?"Wayzy Demo Market":e.name)}</div><div class="muted" style="font-size:13px">${Ht(e.kind==="mktFor"?`Next: ${e.product.name} \xB7 ${e.product.aisle?"Aisle "+e.product.aisle:e.product.label}`:e.label)}</div></div></div>
      <div class="btnrow" style="margin-top:14px">${a}</div>
      <div style="display:flex;justify-content:center;gap:22px;margin-top:10px;font-size:13.5px;font-weight:700;color:var(--blue-d)"><button id="aReplay">Replay</button>${e.kind==="mktFor"||e.kind==="super"||e.kind==="spot"?'<button id="aDone2">Back to map</button>':""}</div>`,s.classList.add("on"),requestAnimationFrame(Lr),Ql(),C("aIn")&&(C("aIn").onclick=()=>{let o=e.product;dd(),ue.exitNow(),ue.clearRoute(),o?Pa(o,!0):Ei("market")}),C("aSave")&&(C("aSave").onclick=()=>{Ks(!0),cc(e.spot)}),C("aDone")&&(C("aDone").onclick=()=>Ks(!0)),C("aDone2")&&(C("aDone2").onclick=()=>Ks(!0)),C("aReplay").onclick=()=>{s.classList.remove("on"),C("runbar").classList.add("on"),ue.replay()},mt.runs++,sn();return}r.innerHTML=e.place?`<b>${Ht(e.name)}</b><span>${Ht(e.label)}</span>`:`<b>${Ht(e.name)}</b><span>${Qs(e).replace('class="was"','class="was" style="color:#AFC0D4"')}</span><em>${e.shelf?"Shelf "+e.shelf+" \xB7 bay "+e.bay:Ht(e.label)}</em>`,s.innerHTML=`<div class="ok">${Q("check",18,"var(--mint-d)",3)} You've arrived${i.legs>1?` \xB7 stop ${i.leg+1} of ${i.legs}`:""}</div>
    <div style="display:flex;gap:12px;align-items:center">${e.place?`<div class="pimg" style="width:56px;height:56px;background:var(--blue-l)">${Q("pin",26,"var(--blue)")}</div>`:Di(e,"",56)}<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:16px">${Ht(e.name)}</div><div class="muted" style="font-size:13px">${Ht(e.label)}</div></div>${e.place?"":`<div style="font-weight:800">${Qs(e)}</div>`}</div>
    <div class="btnrow" style="margin-top:14px">${e.place?"":`<button class="btn ghost" id="aTrolley">${Q("cart",20)} Add</button>`}${i.last?`<button class="btn primary" id="aDone">${Q("map",20,"#fff")} Back to map</button>`:`<button class="btn primary" id="aNext">Next stop ${Q("next",20,"#fff")}</button>`}</div>
    <div style="display:flex;justify-content:center;gap:22px;margin-top:10px;font-size:13.5px;font-weight:700;color:var(--blue-d)"><button id="aReplay">Replay</button>${i.last?'<button id="aMall">Back to the mall</button>':'<button id="aEnd">End run</button>'}</div>`,s.classList.add("on"),requestAnimationFrame(Lr),Ql(),C("aTrolley")&&(C("aTrolley").onclick=()=>{Lp(e),C("aTrolley").innerHTML=Q("check",20)+" Added"}),C("aNext")&&(C("aNext").onclick=()=>{s.classList.remove("on"),C("runbar").classList.add("on"),ue.nextLeg()}),C("aDone")&&(C("aDone").onclick=()=>Ks(!0)),C("aEnd")&&(C("aEnd").onclick=()=>Ks(!0)),C("aMall")&&(C("aMall").onclick=()=>{dd(),ue.exitNow(),ue.clearRoute(),Ei("mall")}),C("aReplay").onclick=()=>{s.classList.remove("on"),C("runbar").classList.add("on"),ue.replay()},i.last&&(mt.runs++,sn())}}}var Ia=!1,$p=null;function cs(){if(!ue||!dn){Le("Pick a place first");return}ue.mode==="map"&&(Ia=!1,Ts=mt.set.speed*(Ve==="mall"?2:1),ue.setSpeed(Ts),C("rSpeed").textContent=Ts+"\xD7",C("rPause").innerHTML=Q("pause",20),ue.startRun())}function Ks(i=!1){Ia=i,C("arriveCard").classList.remove("on"),C("runbar").classList.remove("on"),ue.toMap(!1)}var Mo=mt.set.view||"25d",Xp=0,fd="browse",bi=!1,pd=!1;function vc(i,t=!1){Mo=i,mt.set.view=i,sn(),qp(i),Xp=performance.now()+1100;let e=ue;!e||e.mode!=="map"||(i==="2d"?(e.setStyle(!1),e.set2D(!0)):i==="25d"?(e.setStyle(!1),e.set2D(!1)):e.setStyle(!0),t||Le(i==="2d"?"2D \xB7 top-down plan":i==="25d"?"2.5D \xB7 tilted plan with low walls":Ve==="mall"?"3D \xB7 full-height shops and signs":"3D \xB7 realistic shelves"))}function qp(i){C("viewSeg").querySelectorAll("[data-v]").forEach(t=>{t.classList.toggle("on",t.dataset.v===i),t.setAttribute("aria-pressed",String(t.dataset.v===i))})}var yd=()=>Ve==="mall"?6:2.5;function _d(){let i=C("demoTag");i.classList.toggle("approx",bi),i.innerHTML=bi?`<i></i>Location approximate \xB7 \xB1${yd()} m <b class="fix">Fix</b>`:"<i></i>Demo position <em>\xB7 not live tracking</em>"}function Ir(i){bi=i;for(let[t,e]of Object.entries(Sn))e?.setConfidence(i?t==="mall"?6:2.5:0);_d()}function md(){Qe(dn&&["target","product","route"].includes(fd)?fd:"browse")}function Yp(){let i=document.createElement("div");i.style.cssText="position:absolute;inset:0;background:rgba(10,18,30,.78);z-index:850;display:grid;place-items:center;color:#fff;text-align:center;animation:fadeIn .2s";let t="";for(let e=0;e<49;e++)((e*37+(e>>3)*11)%5<2||[0,1,7,8,5,6,12,13,35,36,42,43].includes(e))&&(t+=`<rect x="${e%7*14}" y="${Math.floor(e/7)*14}" width="14" height="14" fill="#fff"/>`);i.innerHTML=`<div><div style="width:190px;height:190px;border-radius:24px;border:3px solid rgba(255,255,255,.85);margin:0 auto 16px;position:relative;overflow:hidden;display:grid;place-items:center"><svg width="98" height="98" viewBox="0 0 98 98" opacity=".9">${t}</svg><div class="scanLine"></div></div><b style="font-size:17px">Reading a venue checkpoint\u2026</b><div style="opacity:.8;font-size:13px;margin-top:4px">Simulated \xB7 no camera is used</div></div>`,gd.appendChild(i),setTimeout(()=>{i.remove();let e=ue;if(!e)return;let n=Ve==="mall"?Object.values(us):[{name:"the entrance",at:null}],s=n[0],r=1e9;for(let a of n){if(!a.at)continue;let o=Math.hypot(a.at[0]-e.user.x,a.at[1]-e.user.z);o<r&&(r=o,s=a)}s.at?e.setUser(s.at[0],s.at[1],s.yaw):e.resetUser(),Ir(!1),e.recenter(),dn&&(dn=e.setRoute(dn.stops,{optimize:dn.stops.length>2})),md(),Le(`Checkpoint read \xB7 you are at ${s.name} (simulated)`)},1500)}var j1={drag:'<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',pinch:'<path d="M4 4l6 6M20 20l-6-6M4 4h5M4 4v5M20 20h-5M20 20v-5"/>',rotate:'<path d="M20 12a8 8 0 11-2.6-5.9M20 4v5h-5"/>',tilt:'<path d="M3 16l9 4 9-4M12 4l9 4-9 4-9-4z"/>'},K1=i=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" style="stroke:var(--blue)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${j1[i]}</svg>`;function Zp(){let i=C("coach"),t=dc?[["drag","Drag with one finger","Move around"],["pinch","Pinch","Zoom in and out"],["rotate","Twist with two fingers","Rotate \xB7 tap the compass for north up"],["tilt","Slide two fingers up or down","Tilt the view (2.5D and 3D)"]]:[["drag","Drag","Move around"],["pinch","Scroll or + / \u2212","Zoom in and out"],["rotate","Right-drag or Shift-drag","Rotate and tilt \xB7 compass = north up"],["tilt","2D \xB7 2.5D \xB7 3D","Switch the view, top left"]];i.innerHTML=`<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px"><b style="font-size:17px">Moving the map</b><span class="badge-demo">Tip</span></div>
    ${t.map(([e,n,s])=>`<div class="cr"><div class="gi">${K1(e)}</div><div><b>${n}</b><span>${s}</span></div></div>`).join("")}
    <button class="btn primary full" id="coachOk" style="margin-top:8px;height:46px">Got it</button>`,i.style.bottom=C("sheet").offsetHeight+C("tabs").offsetHeight-64+"px",i.classList.add("on"),C("coachOk").onclick=()=>{i.classList.remove("on"),mt.set.coach=!0,sn()}}function uc(i){let t=C("demoMenu"),e=i??!t.classList.contains("on");t.classList.toggle("on",e),e&&(t.innerHTML=`<div class="dh">Try a situation \xB7 simulated</div><button id="dmOff">${Q("walk",20,"var(--coral-d)")} Go off the route</button><button id="dmWeak">${Q("locate",20,"#9A6A0E")} ${bi?"Get a good signal back":"Weak position signal"}</button>`,C("dmOff").onclick=()=>{uc(!1),Jp()},C("dmWeak").onclick=()=>{uc(!1),Ir(!bi),Le(bi?"Position approximate \xB7 the amber circle shows where you might be":"Good signal again")})}function Jp(){if(!ue||ue.mode!=="run"){Le("Start a run first");return}ue.driftOff(Ve==="mall"?3:1.6)&&(pd=!0,C("guide").classList.add("warn"),C("gt").textContent="You seem to be off the route",C("gs").textContent="Finding a new way from where you are\u2026",C("ga").dataset.d="warn",C("ga").innerHTML=Q("replay",28,"#fff",2.4),setTimeout(()=>{let i=ue.rerouteHere();pd=!1,C("guide").classList.remove("warn"),C("ga").dataset.d="",i&&(dn=i,Le(`New route \xB7 ${Math.round(i.total)} m to go`))},2300))}var li=null,Kl=null,Ye={steps:0,heading:null,got:!1,lp:null,base:null,up:!1,last:0,onStep:null,onHead:null,motion(i){let t=i.accelerationIncludingGravity;if(!t||t.x==null)return;Ye.got=!0;let e=Math.hypot(t.x,t.y,t.z),n=performance.now();Ye.lp=Ye.lp==null?e:Ye.lp*.75+e*.25,Ye.base=Ye.base==null?e:Ye.base*.985+e*.015;let s=Ye.lp-Ye.base;!Ye.up&&s>1.1&&n-Ye.last>300?(Ye.up=!0,Ye.last=n,Ye.steps++,Ye.onStep?.()):Ye.up&&s<.3&&(Ye.up=!1)},orient(i){let t=null;i.webkitCompassHeading!=null&&!isNaN(i.webkitCompassHeading)?t=i.webkitCompassHeading:i.alpha!=null&&(t=(360-i.alpha)%360),t!=null&&(Ye.heading=t,Ye.onHead?.(t))},start(){if(!window.isSecureContext||typeof DeviceMotionEvent>"u")return Promise.resolve("This browser can't read the motion sensors here.");let i=[];try{typeof DeviceMotionEvent.requestPermission=="function"&&i.push(DeviceMotionEvent.requestPermission()),typeof DeviceOrientationEvent<"u"&&typeof DeviceOrientationEvent.requestPermission=="function"&&i.push(DeviceOrientationEvent.requestPermission().catch(()=>"denied"))}catch{return Promise.resolve("Motion access is blocked on this page.")}return Promise.all(i).then(t=>t[0]==="denied"?"Motion access was not allowed. To try again, close and reopen the page and tap Allow.":(Object.assign(Ye,{steps:0,got:!1,lp:null,base:null,up:!1,heading:null}),addEventListener("devicemotion",Ye.motion),addEventListener("ondeviceorientationabsolute"in window?"deviceorientationabsolute":"deviceorientation",Ye.orient),new Promise(e=>setTimeout(()=>{Ye.got?e(!0):(Ye.stop(),e("No motion data from this device or page."))},1600)))).catch(()=>"Motion access is blocked on this page.")},stop(){removeEventListener("devicemotion",Ye.motion),removeEventListener("deviceorientationabsolute",Ye.orient),removeEventListener("deviceorientation",Ye.orient)}};function Q1(){if(!ue||!dn){Le("Pick a place first");return}if(ue.mode!=="map"||li)return;let i=ue,t=Ye.start();li={mode:"starting"},Le("Starting real walk\u2026",1400),t.then(e=>{li={mode:e===!0?"sensor":"tap",h0:null,y0:null},document.body.classList.add("walking"),Ia=!1,Ir(!1),i.setManual(!0),i.startRun(),Ye.onStep=()=>{i.stepBy(mt.set.stepLen||.7),Rp()},Ye.onHead=n=>{li?.mode!=="sensor"||i.mode!=="run"||(li.h0==null&&(li.h0=n,li.y0=i.routeYaw),i.setWalkYaw(li.y0+(n-li.h0)))},Rp(),e!==!0?Le(e+" Using tap-as-you-walk instead.",4500):Le("Hold the phone flat in front of you, facing the way you walk",3600)})}function Rp(){let i=li;!i||i.mode==="starting"||(C("wStat").innerHTML=i.mode==="sensor"?`${Q("walk",16,"var(--mint-d)")}<span><b style="color:var(--ink)">${Ye.steps} steps</b> \xB7 compass ${Ye.heading!=null?"on":"off"} \xB7 ${(mt.set.stepLen||.7).toFixed(1)} m a step \xB7 demo accuracy</span>`:`${Q("info",16,"var(--sub)")}<span>Tap mode \xB7 your phone isn't being tracked. Tap <b style="color:var(--ink)">Next turn</b> each time you reach a turn.</span>`,C("wAlign").style.display=i.mode==="sensor"?"":"none",C("wNext").textContent=i.mode==="sensor"?"I'm at the turn":"Next turn")}function t_(){if(li){li=null,Ye.stop(),Ye.onStep=Ye.onHead=null,document.body.classList.remove("walking");for(let i of Object.values(Sn))i?.setManual(!1)}}function Ql(){let i=C("arriveCard");C("rRecenter").style.bottom=i.classList.contains("on")?i.offsetHeight+28+"px":""}function e_(i){let t=i!=="map";if(t||C("rRecenter").classList.remove("on"),Ql(),i==="toRun"&&!mt.lookTip&&(mt.lookTip=!0,setTimeout(()=>Le("Tip: drag to look around \xB7 pinch to zoom \xB7 it snaps back by itself",3600),2600)),C("mapTop").style.display=t?"none":"",C("fabs").style.opacity=t?0:1,C("fabs").style.pointerEvents=t?"none":"",C("mapCtl").style.opacity=t?0:1,C("mapCtl").style.pointerEvents=t?"none":"",C("demoTag").style.display=t?"none":"",C("coach").classList.remove("on"),(!t||i==="toMap")&&uc(!1),_d(),C("sheet").classList.toggle("hide",t),C("tabs").classList.toggle("on",!t&&xi==="store"),C("guide").classList.toggle("on",i==="run"||i==="toRun"||i==="arrive"||i==="leave"),i==="toRun"&&(C("runbar").classList.add("on"),C("arriveCard").classList.remove("on")),i==="toMap"&&(C("guide").classList.remove("on"),C("runbar").classList.remove("on"),C("arriveCard").classList.remove("on")),i==="map")if(t_(),Kl){let e=Kl;Kl=null,Qe(e)}else(Ia||["route","product","target"].includes(Hi))&&(ue.clearRoute(),Qe("done"));requestAnimationFrame(Lr)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
