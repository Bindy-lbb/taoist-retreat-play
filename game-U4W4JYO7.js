var Je=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};function vn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[s&255]+Ht[s>>8&255]+Ht[s>>16&255]+Ht[s>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function He(s,e,t){return Math.max(e,Math.min(t,s))}function wf(s,e){return(s%e+e)%e}function y0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function E0(s,e,t){return s!==e?(t-s)/(e-s):0}function Gr(s,e,t){return(1-t)*s+t*e}function T0(s,e,t,n){return Gr(s,e,1-Math.exp(-t*n))}function S0(s,e=1){return e-Math.abs(wf(s,e*2)-e)}function v0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function b0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function I0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function M0(s,e){return s+Math.random()*(e-s)}function R0(s){return s*(.5-Math.random())}function N0(s){s!==void 0&&(th=s);let e=th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function w0(s){return s*Kr}function O0(s){return s*fs}function U0(s){return(s&s-1)===0&&s!==0}function A0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function C0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),f=o((e+n)/2),P=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*f,l*P,l*h,a*c);break;case"YZY":s.set(l*h,a*f,l*P,a*c);break;case"ZXZ":s.set(l*P,l*h,a*f,a*c);break;case"XZX":s.set(a*f,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*f,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function Of(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Bs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wd(){let s=Bs("canvas");return s.style.display="block",s}function js(s){s in ih||(ih[s]=!0,console.warn(s))}function Od(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function J0(){let s={enabled:!0,workingColorSpace:Vt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?Vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Vt]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),s}function gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Sc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function bc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ns.fromArray(s,r);let a=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),f=n.dot(ns);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}function kc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function W0(s,e,t,n,i,r,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===kn,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:s}}function ha(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,aa),s.getVertexPosition(l,la),s.getVertexPosition(c,ca);let f=W0(s,e,t,n,aa,la,ca,mh);if(f){let P=new M;Gi.getBarycoord(mh,aa,la,ca,P),i&&(f.uv=Gi.getInterpolatedAttribute(i,a,l,c,P,new B)),r&&(f.uv1=Gi.getInterpolatedAttribute(r,a,l,c,P,new B)),o&&(f.normal=Gi.getInterpolatedAttribute(o,a,l,c,P,new M),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new M,materialIndex:0};Gi.getNormal(aa,la,ca,h.normal),f.face=h,f.barycoord=P}return f}function Ss(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Wt(s){let e={};for(let t=0;t<s.length;t++){let n=Ss(s[t]);for(let i in n)e[i]=n[i]}return e}function B0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Uf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}function _a(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Aa.fromBufferAttribute(a,i),Ca.fromBufferAttribute(a,r),t.distanceSqToSegment(Aa,Ca,Fc,Rh)>n)return;Fc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Fc);if(!(c<e.near||c>e.far))return{distance:c,point:Rh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function Uh(s,e,t,n,i,r,o){let a=nf.distanceSqToPoint(s);if(a<t){let l=new M;nf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Af(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,P){let h=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+P)+(l-a)/P;h*=f,d*=f,i(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}function Ah(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function o3(s,e){let t=1-s;return t*t*e}function a3(s,e){return 2*(1-s)*s*e}function l3(s,e){return s*s*e}function Lr(s,e,t,n){return o3(s,e)+a3(s,t)+l3(s,n)}function c3(s,e){let t=1-s;return t*t*t*e}function f3(s,e){let t=1-s;return 3*t*t*s*e}function P3(s,e){return 3*(1-s)*s*s*e}function h3(s,e){return s*s*s*e}function Xr(s,e,t,n,i){return c3(s,e)+f3(s,t)+P3(s,n)+h3(s,i)}function d3(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ad(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=g3(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let f=-1/0,P=-1/0;for(let h=t;h<i;h+=t){let d=s[h],p=s[h+1];d<a&&(a=d),p<l&&(l=p),d>f&&(f=d),p>P&&(P=p)}c=Math.max(f-a,P-l),c=c!==0?32767/c:0}return Po(r,o,t,a,l,c,0),o}function Ad(s,e,t,n,i){let r;if(i===N3(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ch(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ch(o/n|0,s[o],s[o+1],r);return r&&ar(r,r.next)&&(uo(r),r=r.next),r}function us(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ar(t,t.next)||bt(t.prev,t,t.next)===0)){if(uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Po(s,e,t,n,i,r,o){if(!s)return;!o&&r&&S3(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?p3(s,n,i,r):u3(s)){e.push(l.i,s.i,c.i),uo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=m3(us(s),e),Po(s,e,t,n,i,r,2)):o===2&&_3(s,e,t,n,i,r):Po(us(s),e,t,n,i,r,1);break}}}function u3(s){let e=s.prev,t=s,n=s.next;if(bt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,f=Math.min(i,r,o),P=Math.min(a,l,c),h=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=f&&p.x<=h&&p.y>=P&&p.y<=d&&kr(i,a,r,l,o,c,p.x,p.y)&&bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function p3(s,e,t,n){let i=s.prev,r=s,o=s.next;if(bt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,f=i.y,P=r.y,h=o.y,d=Math.min(a,l,c),p=Math.min(f,P,h),_=Math.max(a,l,c),m=Math.max(f,P,h),u=sf(d,p,e,t,n),y=sf(_,m,e,t,n),x=s.prevZ,g=s.nextZ;for(;x&&x.z>=u&&g&&g.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&kr(a,f,l,P,c,h,x.x,x.y)&&bt(x.prev,x,x.next)>=0||(x=x.prevZ,g.x>=d&&g.x<=_&&g.y>=p&&g.y<=m&&g!==i&&g!==o&&kr(a,f,l,P,c,h,g.x,g.y)&&bt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;x&&x.z>=u;){if(x.x>=d&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&kr(a,f,l,P,c,h,x.x,x.y)&&bt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;g&&g.z<=y;){if(g.x>=d&&g.x<=_&&g.y>=p&&g.y<=m&&g!==i&&g!==o&&kr(a,f,l,P,c,h,g.x,g.y)&&bt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function m3(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ar(n,i)&&$d(n,t,t.next,i)&&ho(n,i)&&ho(i,n)&&(e.push(n.i,t.i,i.i),uo(t),uo(t.next),t=s=i),t=t.next}while(t!==s);return us(t)}function _3(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I3(o,a)){let l=Jd(o,a);o=us(o,o.next),l=us(l,l.next),Po(o,e,t,n,i,r,0),Po(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function g3(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Ad(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(b3(c))}i.sort(x3);for(let r=0;r<i.length;r++)t=y3(i[r],t);return t}function x3(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function y3(s,e){let t=E3(s,e);if(!t)return e;let n=Jd(t,s);return us(n,n.next),us(t,t.next)}function E3(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(ar(s,t))return t;do{if(ar(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let P=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(P<=n&&P>r&&(r=P,o=t.x<t.next.x?t:t.next,P===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Cd(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let P=Math.abs(i-t.y)/(n-t.x);ho(t,s)&&(P<f||P===f&&(t.x>o.x||t.x===o.x&&T3(o,t)))&&(o=t,f=P)}t=t.next}while(t!==a);return o}function T3(s,e){return bt(s.prev,s,e.prev)<0&&bt(e.next,s,s.next)<0}function S3(s,e,t,n){let i=s;do i.z===0&&(i.z=sf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,v3(i)}function v3(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function sf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function b3(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Cd(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function kr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Cd(s,e,t,n,i,r,o,a)}function I3(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!M3(s,e)&&(ho(s,e)&&ho(e,s)&&R3(s,e)&&(bt(s.prev,s,e.prev)||bt(s,e.prev,e))||ar(s,e)&&bt(s.prev,s,s.next)>0&&bt(e.prev,e,e.next)>0)}function bt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ar(s,e){return s.x===e.x&&s.y===e.y}function $d(s,e,t,n){let i=Ta(bt(s,e,t)),r=Ta(bt(s,e,n)),o=Ta(bt(t,n,s)),a=Ta(bt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ea(s,t,e)||r===0&&Ea(s,n,e)||o===0&&Ea(t,s,n)||a===0&&Ea(t,e,n))}function Ea(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ta(s){return s>0?1:s<0?-1:0}function M3(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&$d(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ho(s,e){return bt(s.prev,s,s.next)<0?bt(s,e,s.next)>=0&&bt(s,s.prev,e)>=0:bt(s,e,s.prev)<0||bt(s,s.next,e)<0}function R3(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Jd(s,e){let t=rf(s.i,s.x,s.y),n=rf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ch(s,e,t,n){let i=rf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function uo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function rf(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N3(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function $h(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Jh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function O3(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function U3(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}function Sa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function A3(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function C3(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function zh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function zd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function $3(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ni;case"vector":case"vector2":case"vector3":case"vector4":return si;case"color":return yo;case"quaternion":return ii;case"bool":case"boolean":return yi;case"string":return Ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function J3(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$3(s.type);if(s.times===void 0){let t=[],n=[];zd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}function Xh(s,e){return s.distance-e.distance}function hf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)hf(r[o],e,t,!0)}}function Jf(s,e,t,n){let i=H3(n);switch(t){case Sf:return s*e;case cl:return s*e/i.components*i.byteLength;case fl:return s*e/i.components*i.byteLength;case bf:return s*e*2/i.components*i.byteLength;case Pl:return s*e*2/i.components*i.byteLength;case vf:return s*e*3/i.components*i.byteLength;case yn:return s*e*4/i.components*i.byteLength;case hl:return s*e*4/i.components*i.byteLength;case wo:case Oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ul:case ml:return Math.max(s,16)*Math.max(e,8)/4;case dl:case pl:return Math.max(s,8)*Math.max(e,8)/2;case _l:case gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Cl:case $l:case Jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case zl:case kl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Kl:case Gl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function H3(s){switch(s){case Vn:case xf:return{byteLength:1,components:1};case hr:case yf:case Wi:return{byteLength:2,components:1};case al:case ll:return{byteLength:2,components:4};case qi:case ol:case Rn:return{byteLength:4,components:1};case Ef:case Tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Qi,Di,Vh,df,Fh,Ro,Hh,oi,kn,nn,Tt,vi,os,uf,pf,mf,Qh,Li,Dh,qh,Wh,Bh,jh,Yh,Zh,ed,ba,Ia,td,nd,id,sd,rd,od,ad,ld,cd,Ba,ja,Ya,as,Za,el,tl,nl,_f,fd,Pd,bi,hd,dd,ud,il,pd,md,_d,jc,gd,gf,ys,Es,fr,sl,No,Kn,Bn,qs,Xt,rl,Ts,Zt,Pr,Xn,Vn,xf,yf,hr,ol,qi,Rn,Wi,al,ll,dr,Ef,Tf,Sf,vf,yn,Ws,ur,cl,fl,bf,Pl,hl,wo,Oo,Uo,Ao,dl,ul,pl,ml,_l,gl,xl,yl,El,Tl,Sl,vl,bl,Il,Ml,Rl,Nl,wl,Ol,Ul,Al,Cl,$l,Jl,zl,kl,Kl,Gl,ls,cs,va,Yc,Zc,ef,xd,If,Co,pr,yd,Ed,Mf,Td,Ii,Et,Vt,Vr,ft,rs,tf,Sd,vd,bd,Rf,Id,Md,Rd,Nd,Ma,Nf,zn,Fr,Zn,Ht,th,Kr,fs,Fn,B,pt,M,Ec,nh,Qe,Tc,ih,sh,rh,Ye,As,Ra,z0,Ys,k0,vc,At,Ze,Na,bn,Hr,wa,_n,hi,An,jo,Cs,$s,Js,Ci,$i,ts,wr,Yo,Zo,ns,K0,Or,Ic,an,di,Mc,ea,Ji,Rc,ta,Nc,ei,Ue,zs,Cn,G0,L0,zi,na,pn,oh,ah,en,Zs,X0,lh,ks,ui,ia,Ur,V0,F0,ch,fh,Ph,hh,H0,Ks,wc,gt,$n,pi,Oc,mi,Gs,Ls,dh,Uc,Ac,Cc,$c,Jc,zc,Gi,Ud,ki,sa,Te,Qt,Q0,ln,qt,wt,ra,D0,ot,Qr,Dr,Le,q0,Sn,Kc,Xs,mn,Ar,zt,nt,uh,is,oa,ph,aa,la,ca,Gc,fa,mh,Pa,rt,cn,Ll,j0,Y0,gn,qr,Ki,_h,gh,Nt,Vs,Fs,Oa,Wr,Ua,It,Z0,er,Br,jr,tr,Yt,nr,xh,yh,Eh,e3,Th,da,Lc,Sh,Xc,Yr,ir,Zr,vh,t3,eo,Xi,Hs,bh,ua,Ih,n3,Cr,$r,In,Vc,i3,s3,Dt,ss,r3,pa,sr,Vi,Aa,Ca,Mh,Jr,ma,Fc,Rh,Ps,Nh,wh,hs,to,rr,Oh,nf,ga,xa,no,ti,io,so,ro,tn,$a,xn,or,Ja,ya,Hc,Qc,Dc,Gn,oo,za,ao,ka,lo,co,fo,Ka,Ga,ds,Mn,of,jn,Fi,w3,po,ps,Ln,mo,_o,Hi,go,xo,Ot,fn,La,Xa,xi,Va,Fa,Ha,Pn,yi,yo,ni,Qa,ii,Ei,si,Eo,Yn,Da,kd,ri,_i,af,lr,Qs,qa,Ti,ms,To,qc,kh,Kh,So,lf,vo,Gh,zr,Wc,cf,_s,gs,ff,xs,Si,Bc,bo,Wa,Cf,z3,$f,k3,K3,G3,L3,X3,V3,F3,Pf,ut,tx,Lh,Io,cr,Mo,zf=Je(()=>{Qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vh=0,df=1,Fh=2,Ro=1,Hh=2,oi=3,kn=0,nn=1,Tt=2,vi=0,os=1,uf=2,pf=3,mf=4,Qh=5,Li=100,Dh=101,qh=102,Wh=103,Bh=104,jh=200,Yh=201,Zh=202,ed=203,ba=204,Ia=205,td=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,Ba=0,ja=1,Ya=2,as=3,Za=4,el=5,tl=6,nl=7,_f=0,fd=1,Pd=2,bi=0,hd=1,dd=2,ud=3,il=4,pd=5,md=6,_d=7,jc="attached",gd="detached",gf=300,ys=301,Es=302,fr=303,sl=304,No=306,Kn=1e3,Bn=1001,qs=1002,Xt=1003,rl=1004,Ts=1005,Zt=1006,Pr=1007,Xn=1008,Vn=1009,xf=1010,yf=1011,hr=1012,ol=1013,qi=1014,Rn=1015,Wi=1016,al=1017,ll=1018,dr=1020,Ef=35902,Tf=35899,Sf=1021,vf=1022,yn=1023,Ws=1026,ur=1027,cl=1028,fl=1029,bf=1030,Pl=1031,hl=1033,wo=33776,Oo=33777,Uo=33778,Ao=33779,dl=35840,ul=35841,pl=35842,ml=35843,_l=36196,gl=37492,xl=37496,yl=37808,El=37809,Tl=37810,Sl=37811,vl=37812,bl=37813,Il=37814,Ml=37815,Rl=37816,Nl=37817,wl=37818,Ol=37819,Ul=37820,Al=37821,Cl=36492,$l=36494,Jl=36495,zl=36283,kl=36284,Kl=36285,Gl=36286,ls=2300,cs=2301,va=2302,Yc=2400,Zc=2401,ef=2402,xd=2500,If=0,Co=1,pr=2,yd=3200,Ed=3201,Mf=0,Td=1,Ii="",Et="srgb",Vt="srgb-linear",Vr="linear",ft="srgb",rs=7680,tf=519,Sd=512,vd=513,bd=514,Rf=515,Id=516,Md=517,Rd=518,Nd=519,Ma=35044,Nf="300 es",zn=2e3,Fr=2001,Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=1234567,Kr=Math.PI/180,fs=180/Math.PI;Fn={DEG2RAD:Kr,RAD2DEG:fs,generateUUID:vn,clamp:He,euclideanModulo:wf,mapLinear:y0,inverseLerp:E0,lerp:Gr,damp:T0,pingpong:S0,smoothstep:v0,smootherstep:b0,randInt:I0,randFloat:M0,randFloatSpread:R0,seededRandom:N0,degToRad:w0,radToDeg:O0,isPowerOfTwo:U0,ceilPowerOfTwo:A0,floorPowerOfTwo:C0,setQuaternionFromProperEuler:$0,normalize:ct,denormalize:Jn},B=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],P=n[i+3],h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=P;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(P!==_||l!==h||c!==d||f!==p){let m=1-a,u=l*h+c*d+f*p+P*_,y=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let S=Math.sqrt(x),v=Math.atan2(S,u*y);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S}let g=a*y;if(l=l*m+h*g,c=c*m+d*g,f=f*m+p*g,P=P*m+_*g,m===1-a){let S=1/Math.sqrt(l*l+c*c+f*f+P*P);l*=S,c*=S,f*=S,P*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=P}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],P=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+f*P+l*d-c*h,e[t+1]=l*p+f*h+c*P-a*d,e[t+2]=c*p+f*d+a*h-l*P,e[t+3]=f*p-a*P-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),P=a(r/2),h=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*f*P+c*d*p,this._y=c*d*P-h*f*p,this._z=c*f*p+h*d*P,this._w=c*f*P-h*d*p;break;case"YXZ":this._x=h*f*P+c*d*p,this._y=c*d*P-h*f*p,this._z=c*f*p-h*d*P,this._w=c*f*P+h*d*p;break;case"ZXY":this._x=h*f*P-c*d*p,this._y=c*d*P+h*f*p,this._z=c*f*p+h*d*P,this._w=c*f*P-h*d*p;break;case"ZYX":this._x=h*f*P-c*d*p,this._y=c*d*P+h*f*p,this._z=c*f*p-h*d*P,this._w=c*f*P+h*d*p;break;case"YZX":this._x=h*f*P+c*d*p,this._y=c*d*P+h*f*p,this._z=c*f*p-h*d*P,this._w=c*f*P-h*d*p;break;case"XZY":this._x=h*f*P-c*d*p,this._y=c*d*P-h*f*p,this._z=c*f*p+h*d*P,this._w=c*f*P+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],P=t[10],h=n+a+P;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>P){let d=2*Math.sqrt(1+n-a-P);this._w=(f-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>P){let d=2*Math.sqrt(1+a-n-P);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+P-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+o*a+i*c-r*l,this._y=i*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),P=Math.sin((1-t)*f)/c,h=Math.sin(t*f)/c;return this._w=o*P+this._w*h,this._x=n*P+this._x*h,this._y=i*P+this._y*h,this._z=r*P+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),f=2*(a*t-r*i),P=2*(r*n-o*t);return this.x=t+l*c+o*P-a*f,this.y=n+l*f+a*c-r*P,this.z=i+l*P+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ec.copy(this).projectOnVector(e),this.sub(Ec)}reflect(e){return this.sub(Ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ec=new M,nh=new pt,Qe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=i,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],P=n[7],h=n[2],d=n[5],p=n[8],_=i[0],m=i[3],u=i[6],y=i[1],x=i[4],g=i[7],S=i[2],v=i[5],N=i[8];return r[0]=o*_+a*y+l*S,r[3]=o*m+a*x+l*v,r[6]=o*u+a*g+l*N,r[1]=c*_+f*y+P*S,r[4]=c*m+f*x+P*v,r[7]=c*u+f*g+P*N,r[2]=h*_+d*y+p*S,r[5]=h*m+d*x+p*v,r[8]=h*u+d*g+p*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-n*r*f+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],P=f*o-a*c,h=a*l-f*r,d=c*r-o*l,p=t*P+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=P*_,e[1]=(i*c-f*n)*_,e[2]=(a*n-i*o)*_,e[3]=h*_,e[4]=(f*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tc=new Qe;ih={};sh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye=J0();Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Bs("canvas")),As.width=e.width,As.height=e.height;let i=As.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z0=0,Ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Sc(i[o].image)):r.push(Sc(i[o]))}else r=Sc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};k0=0,vc=new M,At=class s extends Zn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Bn,i=Bn,r=Zt,o=Xn,a=yn,l=Vn,c=s.DEFAULT_ANISOTROPY,f=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=vn(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=gf;At.DEFAULT_ANISOTROPY=1;Ze=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],f=l[4],P=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(P-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(P+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,g=(d+1)/2,S=(u+1)/2,v=(f+h)/4,N=(P+_)/4,w=(p+m)/4;return x>g&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=v/n,r=N/n):g>S?g<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(g),n=v/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=N/r,i=w/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(P-_)*(P-_)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(P-_)/y,this.z=(h-f)/y,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new At(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends At{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wa=class extends At{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_n=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),Yo.subVectors(this.max,wr),Cs.subVectors(e.a,wr),$s.subVectors(e.b,wr),Js.subVectors(e.c,wr),Ci.subVectors($s,Cs),$i.subVectors(Js,$s),ts.subVectors(Cs,Js);let t=[0,-Ci.z,Ci.y,0,-$i.z,$i.y,0,-ts.z,ts.y,Ci.z,0,-Ci.x,$i.z,0,-$i.x,ts.z,0,-ts.x,-Ci.y,Ci.x,0,-$i.y,$i.x,0,-ts.y,ts.x,0];return!bc(t,Cs,$s,Js,Yo)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,Cs,$s,Js,Yo))?!1:(Zo.crossVectors(Ci,$i),t=[Zo.x,Zo.y,Zo.z],bc(t,Cs,$s,Js,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new M,new M,new M,new M,new M,new M,new M,new M],An=new M,jo=new _n,Cs=new M,$s=new M,Js=new M,Ci=new M,$i=new M,ts=new M,wr=new M,Yo=new M,Zo=new M,ns=new M;K0=new _n,Or=new M,Ic=new M,an=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):K0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Or,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(Ic)),this.expandByPoint(Or.copy(e.center).sub(Ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},di=new M,Mc=new M,ea=new M,Ji=new M,Rc=new M,ta=new M,Nc=new M,ei=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Mc.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Mc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=Ji.dot(this.direction),l=-Ji.dot(ea),c=Ji.lengthSq(),f=Math.abs(1-o*o),P,h,d,p;if(f>0)if(P=o*l-a,h=o*a-l,p=r*f,P>=0)if(h>=-p)if(h<=p){let _=1/f;P*=_,h*=_,d=P*(P+o*h+2*a)+h*(o*P+h+2*l)+c}else h=r,P=Math.max(0,-(o*h+a)),d=-P*P+h*(h+2*l)+c;else h=-r,P=Math.max(0,-(o*h+a)),d=-P*P+h*(h+2*l)+c;else h<=-p?(P=Math.max(0,-(-o*r+a)),h=P>0?-r:Math.min(Math.max(-r,-l),r),d=-P*P+h*(h+2*l)+c):h<=p?(P=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(P=Math.max(0,-(o*r+a)),h=P>0?r:Math.min(Math.max(-r,-l),r),d=-P*P+h*(h+2*l)+c);else h=o>0?-r:r,P=Math.max(0,-(o*h+a)),d=-P*P+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,P),i&&i.copy(Mc).addScaledVector(ea,h),d}intersectSphere(e,t){di.subVectors(e.center,this.origin);let n=di.dot(this.direction),i=di.dot(di)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,P=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),f>=0?(r=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),P>=0?(a=(e.min.z-h.z)*P,l=(e.max.z-h.z)*P):(a=(e.max.z-h.z)*P,l=(e.min.z-h.z)*P),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,i,r){Rc.subVectors(t,e),ta.subVectors(n,e),Nc.crossVectors(Rc,ta);let o=this.direction.dot(Nc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let l=a*this.direction.dot(ta.crossVectors(Ji,ta));if(l<0)return null;let c=a*this.direction.dot(Rc.cross(Ji));if(c<0||l+c>o)return null;let f=-a*Ji.dot(Nc);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class s{constructor(e,t,n,i,r,o,a,l,c,f,P,h,d,p,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,f,P,h,d,p,_,m)}set(e,t,n,i,r,o,a,l,c,f,P,h,d,p,_,m){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=i,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=P,u[14]=h,u[3]=d,u[7]=p,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),o=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(r),P=Math.sin(r);if(e.order==="XYZ"){let h=o*f,d=o*P,p=a*f,_=a*P;t[0]=l*f,t[4]=-l*P,t[8]=c,t[1]=d+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*f,d=l*P,p=c*f,_=c*P;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*P,t[5]=o*f,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*f,d=l*P,p=c*f,_=c*P;t[0]=h-_*a,t[4]=-o*P,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*f,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*f,d=o*P,p=a*f,_=a*P;t[0]=l*f,t[4]=p*c-d,t[8]=h*c+_,t[1]=l*P,t[5]=_*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*f,t[4]=_-h*P,t[8]=p*P+d,t[1]=P,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*P+p,t[10]=h-_*P}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*f,t[4]=-P,t[8]=c*f,t[1]=h*P+_,t[5]=o*f,t[9]=d*P-p,t[2]=p*P-d,t[6]=a*f,t[10]=_*P+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G0,e,L0)}lookAt(e,t,n){let i=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),zi.crossVectors(n,pn),zi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),zi.crossVectors(n,pn)),zi.normalize(),na.crossVectors(pn,zi),i[0]=zi.x,i[4]=na.x,i[8]=pn.x,i[1]=zi.y,i[5]=na.y,i[9]=pn.y,i[2]=zi.z,i[6]=na.z,i[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],P=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],u=n[14],y=n[3],x=n[7],g=n[11],S=n[15],v=i[0],N=i[4],w=i[8],b=i[12],T=i[1],U=i[5],C=i[9],k=i[13],V=i[2],H=i[6],L=i[10],ne=i[14],F=i[3],Pe=i[7],_e=i[11],ye=i[15];return r[0]=o*v+a*T+l*V+c*F,r[4]=o*N+a*U+l*H+c*Pe,r[8]=o*w+a*C+l*L+c*_e,r[12]=o*b+a*k+l*ne+c*ye,r[1]=f*v+P*T+h*V+d*F,r[5]=f*N+P*U+h*H+d*Pe,r[9]=f*w+P*C+h*L+d*_e,r[13]=f*b+P*k+h*ne+d*ye,r[2]=p*v+_*T+m*V+u*F,r[6]=p*N+_*U+m*H+u*Pe,r[10]=p*w+_*C+m*L+u*_e,r[14]=p*b+_*k+m*ne+u*ye,r[3]=y*v+x*T+g*V+S*F,r[7]=y*N+x*U+g*H+S*Pe,r[11]=y*w+x*C+g*L+S*_e,r[15]=y*b+x*k+g*ne+S*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],P=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],u=e[15];return p*(+r*l*P-i*c*P-r*a*h+n*c*h+i*a*d-n*l*d)+_*(+t*l*d-t*c*h+r*o*h-i*o*d+i*c*f-r*l*f)+m*(+t*c*P-t*a*d-r*o*P+n*o*d+r*a*f-n*c*f)+u*(-i*a*f-t*l*P+t*a*h+i*o*P-n*o*h+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],P=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],u=e[15],y=P*m*c-_*h*c+_*l*d-a*m*d-P*l*u+a*h*u,x=p*h*c-f*m*c-p*l*d+o*m*d+f*l*u-o*h*u,g=f*_*c-p*P*c+p*a*d-o*_*d-f*a*u+o*P*u,S=p*P*l-f*_*l-p*a*h+o*_*h+f*a*m-o*P*m,v=t*y+n*x+i*g+r*S;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/v;return e[0]=y*N,e[1]=(_*h*r-P*m*r-_*i*d+n*m*d+P*i*u-n*h*u)*N,e[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*u+n*l*u)*N,e[3]=(P*l*r-a*h*r-P*i*c+n*h*c+a*i*d-n*l*d)*N,e[4]=x*N,e[5]=(f*m*r-p*h*r+p*i*d-t*m*d-f*i*u+t*h*u)*N,e[6]=(p*l*r-o*m*r-p*i*c+t*m*c+o*i*u-t*l*u)*N,e[7]=(o*h*r-f*l*r+f*i*c-t*h*c-o*i*d+t*l*d)*N,e[8]=g*N,e[9]=(p*P*r-f*_*r-p*n*d+t*_*d+f*n*u-t*P*u)*N,e[10]=(o*_*r-p*a*r+p*n*c-t*_*c-o*n*u+t*a*u)*N,e[11]=(f*a*r-o*P*r-f*n*c+t*P*c+o*n*d-t*a*d)*N,e[12]=S*N,e[13]=(f*_*i-p*P*i+p*n*h-t*_*h-f*n*m+t*P*m)*N,e[14]=(p*a*i-o*_*i-p*n*l+t*_*l+o*n*m-t*a*m)*N,e[15]=(o*P*i-f*a*i+f*n*l-t*P*l-o*n*h+t*a*h)*N,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,P=a+a,h=r*c,d=r*f,p=r*P,_=o*f,m=o*P,u=a*P,y=l*c,x=l*f,g=l*P,S=n.x,v=n.y,N=n.z;return i[0]=(1-(_+u))*S,i[1]=(d+g)*S,i[2]=(p-x)*S,i[3]=0,i[4]=(d-g)*v,i[5]=(1-(h+u))*v,i[6]=(m+y)*v,i[7]=0,i[8]=(p+x)*N,i[9]=(m-y)*N,i[10]=(1-(h+_))*N,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=zs.set(i[0],i[1],i[2]).length(),o=zs.set(i[4],i[5],i[6]).length(),a=zs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Cn.copy(this);let c=1/r,f=1/o,P=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=f,Cn.elements[5]*=f,Cn.elements[6]*=f,Cn.elements[8]*=P,Cn.elements[9]*=P,Cn.elements[10]*=P,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=zn,l=!1){let c=this.elements,f=2*r/(t-e),P=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===zn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Fr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=P,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=zn,l=!1){let c=this.elements,f=2/(t-e),P=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===zn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Fr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=P,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zs=new M,Cn=new Ue,G0=new M(0,0,0),L0=new M(1,1,1),zi=new M,na=new M,pn=new M,oh=new Ue,ah=new pt,en=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],P=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-P,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-P,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(P,-1,1)),Math.abs(P)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-P,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ah.setFromEuler(this),this.setFromQuaternion(ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},X0=0,lh=new M,ks=new pt,ui=new Ue,ia=new M,Ur=new M,V0=new M,F0=new pt,ch=new M(1,0,0),fh=new M(0,1,0),Ph=new M(0,0,1),hh={type:"added"},H0={type:"removed"},Ks={type:"childadded",child:null},wc={type:"childremoved",child:null},gt=class s extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new M,t=new en,n=new pt,i=new M(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Qe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(ch,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return lh.copy(e).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ch,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Ur,ia,this.up):ui.lookAt(ia,Ur,this.up),this.quaternion.setFromRotationMatrix(ui),i&&(ui.extractRotation(i.matrixWorld),ks.setFromRotationMatrix(ui),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,V0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,F0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let P=l[c];r(e.shapes,P)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),P=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),P.length>0&&(n.shapes=P),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};gt.DEFAULT_UP=new M(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$n=new M,pi=new M,Oc=new M,mi=new M,Gs=new M,Ls=new M,dh=new M,Uc=new M,Ac=new M,Cc=new M,$c=new Ze,Jc=new Ze,zc=new Ze,Gi=class s{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$n.subVectors(e,t),i.cross($n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){$n.subVectors(i,t),pi.subVectors(n,t),Oc.subVectors(e,t);let o=$n.dot($n),a=$n.dot(pi),l=$n.dot(Oc),c=pi.dot(pi),f=pi.dot(Oc),P=o*c-a*a;if(P===0)return r.set(0,0,0),null;let h=1/P,d=(c*l-a*f)*h,p=(o*f-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return $c.setScalar(0),Jc.setScalar(0),zc.setScalar(0),$c.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),zc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(Jc,r.y),o.addScaledVector(zc,r.z),o}static isFrontFacing(e,t,n,i){return $n.subVectors(n,t),pi.subVectors(e,t),$n.cross(pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),$n.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Gs.subVectors(i,n),Ls.subVectors(r,n),Uc.subVectors(e,n);let l=Gs.dot(Uc),c=Ls.dot(Uc);if(l<=0&&c<=0)return t.copy(n);Ac.subVectors(e,i);let f=Gs.dot(Ac),P=Ls.dot(Ac);if(f>=0&&P<=f)return t.copy(i);let h=l*P-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(Gs,o);Cc.subVectors(e,r);let d=Gs.dot(Cc),p=Ls.dot(Cc);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ls,a);let m=f*p-d*P;if(m<=0&&P-f>=0&&d-p>=0)return dh.subVectors(r,i),a=(P-f)/(P-f+(d-p)),t.copy(i).addScaledVector(dh,a);let u=1/(m+_+h);return o=_*u,a=h*u,t.copy(n).addScaledVector(Gs,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},sa={h:0,s:0,l:0};Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=wf(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=kc(o,r,e+1/3),this.g=kc(o,r,e),this.b=kc(o,r,e-1/3)}return Ye.colorSpaceToWorking(this,i),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=Ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Ye.workingToColorSpace(Qt.copy(this),e),Math.round(He(Qt.r*255,0,255))*65536+Math.round(He(Qt.g*255,0,255))*256+Math.round(He(Qt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,i=Qt.g,r=Qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let P=o-a;switch(c=f<=.5?P/(o+a):P/(2-o-a),o){case n:l=(i-r)/P+(i<r?6:0);break;case i:l=(r-n)/P+2;break;case r:l=(n-i)/P+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Et){Ye.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,i=Qt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(sa);let n=Gr(ki.h,sa.h,t),i=Gr(ki.s,sa.s,t),r=Gr(ki.l,sa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Te;Te.NAMES=Ud;Q0=0,ln=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=os,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=Ia,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ba&&(n.blendSrc=this.blendSrc),this.blendDst!==Ia&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=_f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wt=new M,ra=new B,D0=0,ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ma,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ma&&(e.usage=this.usage),e}},Qr=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Dr=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Le=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},q0=0,Sn=new Ue,Kc=new gt,Xs=new M,mn=new _n,Ar=new _n,zt=new M,nt=class s extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Of(e)?Dr:Qr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(mn.min,Ar.min),mn.expandByPoint(zt),zt.addVectors(mn.max,Ar.max),mn.expandByPoint(zt)):(mn.expandByPoint(Ar.min),mn.expandByPoint(Ar.max))}mn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)zt.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(e,c),zt.add(Xs)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new M,l[w]=new M;let c=new M,f=new M,P=new M,h=new B,d=new B,p=new B,_=new M,m=new M;function u(w,b,T){c.fromBufferAttribute(n,w),f.fromBufferAttribute(n,b),P.fromBufferAttribute(n,T),h.fromBufferAttribute(r,w),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,T),f.sub(c),P.sub(c),d.sub(h),p.sub(h);let U=1/(d.x*p.y-p.x*d.y);isFinite(U)&&(_.copy(f).multiplyScalar(p.y).addScaledVector(P,-d.y).multiplyScalar(U),m.copy(P).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(U),a[w].add(_),a[b].add(_),a[T].add(_),l[w].add(m),l[b].add(m),l[T].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,b=y.length;w<b;++w){let T=y[w],U=T.start,C=T.count;for(let k=U,V=U+C;k<V;k+=3)u(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new M,g=new M,S=new M,v=new M;function N(w){S.fromBufferAttribute(i,w),v.copy(S);let b=a[w];x.copy(b),x.sub(S.multiplyScalar(S.dot(b))).normalize(),g.crossVectors(v,b);let U=g.dot(l[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,U)}for(let w=0,b=y.length;w<b;++w){let T=y[w],U=T.start,C=T.count;for(let k=U,V=U+C;k<V;k+=3)N(e.getX(k+0)),N(e.getX(k+1)),N(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new M,r=new M,o=new M,a=new M,l=new M,c=new M,f=new M,P=new M;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),f.subVectors(o,r),P.subVectors(i,r),f.cross(P),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,r),P.subVectors(i,r),f.cross(P),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,P=a.normalized,h=new c.constructor(l.length*f),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*f;for(let u=0;u<f;u++)h[p++]=c[d++]}return new ot(h,f,P)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,P=c.length;f<P;f++){let h=c[f],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let P=0,h=c.length;P<h;P++){let d=c[P];f.push(d.toJSON(e.data))}f.length>0&&(i[l]=f,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],P=r[c];for(let h=0,d=P.length;h<d;h++)f.push(P[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let P=o[c];this.addGroup(P.start,P.count,P.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uh=new Ue,is=new ei,oa=new an,ph=new M,aa=new M,la=new M,ca=new M,Gc=new M,fa=new M,mh=new M,Pa=new M,rt=class extends gt{constructor(e=new nt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],P=r[l];f!==0&&(Gc.fromBufferAttribute(P,e),o?fa.addScaledVector(Gc,f):fa.addScaledVector(Gc.sub(t),f))}t.add(fa)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(oa.containsPoint(is.origin)===!1&&(is.intersectSphere(oa,ph)===null||is.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(uh.copy(r).invert(),is.copy(e.ray).applyMatrix4(uh),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,P=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],u=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let g=y,S=x;g<S;g+=3){let v=a.getX(g),N=a.getX(g+1),w=a.getX(g+2);i=ha(this,u,e,n,c,f,P,v,N,w),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,u=_;m<u;m+=3){let y=a.getX(m),x=a.getX(m+1),g=a.getX(m+2);i=ha(this,o,e,n,c,f,P,y,x,g),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],u=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let g=y,S=x;g<S;g+=3){let v=g,N=g+1,w=g+2;i=ha(this,u,e,n,c,f,P,v,N,w),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,u=_;m<u;m+=3){let y=m,x=m+1,g=m+2;i=ha(this,o,e,n,c,f,P,y,x,g),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};cn=class s extends nt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],P=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(P,2));function p(_,m,u,y,x,g,S,v,N,w,b){let T=g/N,U=S/w,C=g/2,k=S/2,V=v/2,H=N+1,L=w+1,ne=0,F=0,Pe=new M;for(let _e=0;_e<L;_e++){let ye=_e*U-k;for(let Fe=0;Fe<H;Fe++){let et=Fe*T-C;Pe[_]=et*y,Pe[m]=ye*x,Pe[u]=V,c.push(Pe.x,Pe.y,Pe.z),Pe[_]=0,Pe[m]=0,Pe[u]=v>0?1:-1,f.push(Pe.x,Pe.y,Pe.z),P.push(Fe/N),P.push(1-_e/w),ne+=1}}for(let _e=0;_e<w;_e++)for(let ye=0;ye<N;ye++){let Fe=h+ye+H*_e,et=h+ye+H*(_e+1),lt=h+(ye+1)+H*(_e+1),tt=h+(ye+1)+H*_e;l.push(Fe,et,tt),l.push(et,lt,tt),F+=6}a.addGroup(d,F,b),d+=F,h+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ll={clone:Ss,merge:Wt},j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=B0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qr=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new M,_h=new B,gh=new B,Nt=class extends qr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,_h,gh),t.subVectors(gh,_h)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vs=-90,Fs=1,Oa=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Nt(Vs,Fs,e,t);i.layers=this.layers,this.add(i);let r=new Nt(Vs,Fs,e,t);r.layers=this.layers,this.add(r);let o=new Nt(Vs,Fs,e,t);o.layers=this.layers,this.add(o);let a=new Nt(Vs,Fs,e,t);a.layers=this.layers,this.add(a);let l=new Nt(Vs,Fs,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Vs,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,P=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(P,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wr=class extends At{constructor(e=[],t=ys,n,i,r,o,a,l,c,f){super(e,t,n,i,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new cn(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:vi});r.uniforms.tEquirect.value=t;let o=new rt(i,r),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Zt),new Oa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},It=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new M,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new M),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new M,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new M),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),u=this._getHandJoint(c,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=c.joints["index-finger-tip"],P=c.joints["thumb-tip"],h=f.position.distanceTo(P.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Br=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},jr=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ma,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new M,nr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xh=new M,yh=new Ze,Eh=new Ze,e3=new M,Th=new Ue,da=new M,Lc=new an,Sh=new Ue,Xc=new ei,Yr=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jc,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,da),this.boundingBox.expandByPoint(da)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new an),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,da),this.boundingSphere.expandByPoint(da)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lc.copy(this.boundingSphere),Lc.applyMatrix4(i),e.ray.intersectsSphere(Lc)!==!1&&(Sh.copy(i).invert(),Xc.copy(e.ray).applyMatrix4(Sh),!(this.boundingBox!==null&&Xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===jc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;yh.fromBufferAttribute(i.attributes.skinIndex,e),Eh.fromBufferAttribute(i.attributes.skinWeight,e),xh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Eh.getComponent(r);if(o!==0){let a=yh.getComponent(r);Th.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(e3.copy(xh).applyMatrix4(Th),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ir=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zr=class extends At{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Xt,f=Xt,P,h){super(null,o,a,l,c,f,i,r,P,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vh=new Ue,t3=new Ue,eo=class s{constructor(e=[],t=[]){this.uuid=vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:t3;vh.multiplyMatrices(a,t[r]),vh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zr(t,e,e,yn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ir),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Xi=class extends ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new Ue,bh=new Ue,ua=[],Ih=new _n,n3=new Ue,Cr=new rt,$r=new an,In=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,n3)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Ih.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),$r.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hs),bh.multiplyMatrices(n,Hs),Cr.matrixWorld=bh,Cr.raycast(e,ua);for(let o=0,a=ua.length;o<a;o++){let l=ua[o];l.instanceId=r,l.object=this,t.push(l)}ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(i*this.count),i,this.count,cl,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vc=new M,i3=new M,s3=new Qe,Dt=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Vc.subVectors(n,t).cross(i3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||s3.getNormalMatrix(e),i=this.coplanarPoint(Vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new an,r3=new B(.5,.5),pa=new M,sr=class{constructor(e=new Dt,t=new Dt,n=new Dt,i=new Dt,r=new Dt,o=new Dt){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],P=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],u=r[11],y=r[12],x=r[13],g=r[14],S=r[15];if(i[0].setComponents(c-o,d-f,u-p,S-y).normalize(),i[1].setComponents(c+o,d+f,u+p,S+y).normalize(),i[2].setComponents(c+a,d+P,u+_,S+x).normalize(),i[3].setComponents(c-a,d-P,u-_,S-x).normalize(),n)i[4].setComponents(l,h,m,g).normalize(),i[5].setComponents(c-l,d-h,u-m,S-g).normalize();else if(i[4].setComponents(c-l,d-h,u-m,S-g).normalize(),t===zn)i[5].setComponents(c+l,d+h,u+m,S+g).normalize();else if(t===Fr)i[5].setComponents(l,h,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=r3.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(pa.x=i.normal.x>0?e.max.x:e.min.x,pa.y=i.normal.y>0?e.max.y:e.min.y,pa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vi=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Aa=new M,Ca=new M,Mh=new Ue,Jr=new ei,ma=new an,Fc=new M,Rh=new M,Ps=class extends gt{constructor(e=new nt,t=new Vi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Aa.fromBufferAttribute(t,i-1),Ca.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Aa.distanceTo(Ca);e.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(i),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;Mh.copy(i).invert(),Jr.copy(e.ray).applyMatrix4(Mh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let u=f.getX(_),y=f.getX(_+1),x=_a(this,e,Jr,l,u,y,_);x&&t.push(x)}if(this.isLineLoop){let _=f.getX(p-1),m=f.getX(d),u=_a(this,e,Jr,l,_,m,p-1);u&&t.push(u)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let u=_a(this,e,Jr,l,_,_+1,_);u&&t.push(u)}if(this.isLineLoop){let _=_a(this,e,Jr,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Nh=new M,wh=new M,hs=class extends Ps{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Nh.fromBufferAttribute(t,i),wh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nh.distanceTo(wh);e.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},to=class extends Ps{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rr=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oh=new Ue,nf=new ei,ga=new an,xa=new M,no=class extends gt{constructor(e=new nt,t=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(i),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Oh.copy(i).invert(),nf.copy(e.ray).applyMatrix4(Oh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,P=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,_=d;p<_;p++){let m=c.getX(p);xa.fromBufferAttribute(P,m),Uh(xa,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(P.count,o.start+o.count);for(let p=h,_=d;p<_;p++)xa.fromBufferAttribute(P,p),Uh(xa,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ti=class extends At{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},io=class extends At{constructor(e,t,n=qi,i,r,o,a=Xt,l=Xt,c,f=Ws,P=1){if(f!==Ws&&f!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:P};super(h,i,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},so=class extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ro=class s extends nt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new M,f=new B;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let P=0,h=3;P<=t;P++,h+=3){let d=n+P/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/e+1)/2,f.y=(o[h+1]/e+1)/2,l.push(f.x,f.y)}for(let P=1;P<=t;P++)r.push(P,P+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tn=class s extends nt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let f=[],P=[],h=[],d=[],p=0,_=[],m=n/2,u=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new Le(P,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function y(){let g=new M,S=new M,v=0,N=(t-e)/n;for(let w=0;w<=r;w++){let b=[],T=w/r,U=T*(t-e)+e;for(let C=0;C<=i;C++){let k=C/i,V=k*l+a,H=Math.sin(V),L=Math.cos(V);S.x=U*H,S.y=-T*n+m,S.z=U*L,P.push(S.x,S.y,S.z),g.set(H,N,L).normalize(),h.push(g.x,g.y,g.z),d.push(k,1-T),b.push(p++)}_.push(b)}for(let w=0;w<i;w++)for(let b=0;b<r;b++){let T=_[b][w],U=_[b+1][w],C=_[b+1][w+1],k=_[b][w+1];(e>0||b!==0)&&(f.push(T,U,k),v+=3),(t>0||b!==r-1)&&(f.push(U,C,k),v+=3)}c.addGroup(u,v,0),u+=v}function x(g){let S=p,v=new B,N=new M,w=0,b=g===!0?e:t,T=g===!0?1:-1;for(let C=1;C<=i;C++)P.push(0,m*T,0),h.push(0,T,0),d.push(.5,.5),p++;let U=p;for(let C=0;C<=i;C++){let V=C/i*l+a,H=Math.cos(V),L=Math.sin(V);N.x=b*L,N.y=m*T,N.z=b*H,P.push(N.x,N.y,N.z),h.push(0,T,0),v.x=H*.5+.5,v.y=L*.5*T+.5,d.push(v.x,v.y),p++}for(let C=0;C<i;C++){let k=S+C,V=U+C;g===!0?f.push(V,V+1,k):f.push(V+1,V,k),w+=3}c.addGroup(u,w,g===!0?1:2),u+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$a=class s extends nt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),f(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new M,g=new M,S=new M;for(let v=0;v<t.length;v+=3)d(t[v+0],x),d(t[v+1],g),d(t[v+2],S),l(x,g,S,y)}function l(y,x,g,S){let v=S+1,N=[];for(let w=0;w<=v;w++){N[w]=[];let b=y.clone().lerp(g,w/v),T=x.clone().lerp(g,w/v),U=v-w;for(let C=0;C<=U;C++)C===0&&w===v?N[w][C]=b:N[w][C]=b.clone().lerp(T,C/U)}for(let w=0;w<v;w++)for(let b=0;b<2*(v-w)-1;b++){let T=Math.floor(b/2);b%2===0?(h(N[w][T+1]),h(N[w+1][T]),h(N[w][T])):(h(N[w][T+1]),h(N[w+1][T+1]),h(N[w+1][T]))}}function c(y){let x=new M;for(let g=0;g<r.length;g+=3)x.x=r[g+0],x.y=r[g+1],x.z=r[g+2],x.normalize().multiplyScalar(y),r[g+0]=x.x,r[g+1]=x.y,r[g+2]=x.z}function f(){let y=new M;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let g=m(y)/2/Math.PI+.5,S=u(y)/Math.PI+.5;o.push(g,1-S)}p(),P()}function P(){for(let y=0;y<o.length;y+=6){let x=o[y+0],g=o[y+2],S=o[y+4],v=Math.max(x,g,S),N=Math.min(x,g,S);v>.9&&N<.1&&(x<.2&&(o[y+0]+=1),g<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,x){let g=y*3;x.x=e[g+0],x.y=e[g+1],x.z=e[g+2]}function p(){let y=new M,x=new M,g=new M,S=new M,v=new B,N=new B,w=new B;for(let b=0,T=0;b<r.length;b+=9,T+=6){y.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),g.set(r[b+6],r[b+7],r[b+8]),v.set(o[T+0],o[T+1]),N.set(o[T+2],o[T+3]),w.set(o[T+4],o[T+5]),S.copy(y).add(x).add(g).divideScalar(3);let U=m(S);_(v,T+0,y,U),_(N,T+2,x,U),_(w,T+4,g,U)}}function _(y,x,g,S){S<0&&y.x===1&&(o[x]=y.x-1),g.x===0&&g.z===0&&(o[x]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let f=n[i],h=n[i+1]-f,d=(o-f)/h;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new B:new M);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new M,i=[],r=[],o=[],a=new M,l=new Ue;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new M)}r[0]=new M,o[0]=new M;let c=Number.MAX_VALUE,f=Math.abs(i[0].x),P=Math.abs(i[0].y),h=Math.abs(i[0].z);f<=c&&(c=f,n.set(1,0,0)),P<=c&&(c=P,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(He(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(He(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},or=class extends xn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new B){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),P=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*P+this.aX,c=h*P+d*f+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends or{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};ya=new M,Hc=new Af,Qc=new Af,Dc=new Af,Gn=class extends xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new M){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=i[(a-1)%r]:(ya.subVectors(i[0],i[1]).add(i[0]),c=ya);let P=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?f=i[(a+2)%r]:(ya.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(P),d),_=Math.pow(P.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Hc.initNonuniformCatmullRom(c.x,P.x,h.x,f.x,p,_,m),Qc.initNonuniformCatmullRom(c.y,P.y,h.y,f.y,p,_,m),Dc.initNonuniformCatmullRom(c.z,P.z,h.z,f.z,p,_,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(c.x,P.x,h.x,f.x,this.tension),Qc.initCatmullRom(c.y,P.y,h.y,f.y,this.tension),Dc.initCatmullRom(c.z,P.z,h.z,f.z,this.tension));return n.set(Hc.calc(l),Qc.calc(l),Dc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new M().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};oo=class extends xn{constructor(e=new B,t=new B,n=new B,i=new B){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new B){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(e,i.x,r.x,o.x,a.x),Xr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends xn{constructor(e=new M,t=new M,n=new M,i=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new M){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(e,i.x,r.x,o.x,a.x),Xr(e,i.y,r.y,o.y,a.y),Xr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends xn{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends xn{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new M){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends xn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Lr(e,i.x,r.x,o.x),Lr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends xn{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Lr(e,i.x,r.x,o.x),Lr(e,i.y,r.y,o.y),Lr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new B){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],f=i[o>i.length-2?i.length-1:o+1],P=i[o>i.length-3?i.length-1:o+2];return n.set(Ah(a,l.x,c.x,f.x,P.x),Ah(a,l.y,c.y,f.y,P.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new B().fromArray(i))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Gn,CubicBezierCurve:oo,CubicBezierCurve3:za,EllipseCurve:or,LineCurve:ao,LineCurve3:ka,QuadraticBezierCurve:lo,QuadraticBezierCurve3:co,SplineCurve:fo}),Ga=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ka[i.type]().fromJSON(i))}return this}},ds=class extends Ga{constructor(e){super(),this.type="Path",this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ao(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new lo(this.currentPoint.clone(),new B(e,t),new B(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new oo(this.currentPoint.clone(),new B(e,t),new B(n,i),new B(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new or(e,t,n,i,r,o,a,l);if(this.curves.length>0){let P=c.getPoint(0);P.equals(this.currentPoint)||this.lineTo(P.x,P.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mn=class extends ds{constructor(e){super(e),this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ds().fromJSON(i))}return this}};of=class{static triangulate(e,t,n=2){return d3(e,t,n)}},jn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];$h(e),Jh(n,e);let o=e.length;t.forEach($h);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Jh(n,t[l]);let a=of.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Fi=class s extends nt{constructor(e=new Mn([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Le(i,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,P=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:w3,x,g=!1,S,v,N,w;u&&(x=u.getSpacedPoints(f),g=!0,h=!1,S=u.computeFrenetFrames(f,!1),v=new M,N=new M,w=new M),h||(m=0,d=0,p=0,_=0);let b=a.extractPoints(c),T=b.shape,U=b.holes;if(!jn.isClockWise(T)){T=T.reverse();for(let ee=0,j=U.length;ee<j;ee++){let W=U[ee];jn.isClockWise(W)&&(U[ee]=W.reverse())}}function k(ee){let W=10000000000000001e-36,q=ee[0];for(let ce=1;ce<=ee.length;ce++){let ie=ce%ee.length,fe=ee[ie],Xe=fe.x-q.x,Ge=fe.y-q.y,R=Xe*Xe+Ge*Ge,E=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(q.x),Math.abs(q.y)),z=W*E*E;if(R<=z){ee.splice(ie,1),ce--;continue}q=fe}}k(T),U.forEach(k);let V=U.length,H=T;for(let ee=0;ee<V;ee++){let j=U[ee];T=T.concat(j)}function L(ee,j,W){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(j,W)}let ne=T.length;function F(ee,j,W){let q,ce,ie,fe=ee.x-j.x,Xe=ee.y-j.y,Ge=W.x-ee.x,R=W.y-ee.y,E=fe*fe+Xe*Xe,z=fe*R-Xe*Ge;if(Math.abs(z)>Number.EPSILON){let X=Math.sqrt(E),Z=Math.sqrt(Ge*Ge+R*R),Q=j.x-Xe/X,Re=j.y+fe/X,le=W.x-R/Z,be=W.y+Ge/Z,Ie=((le-Q)*R-(be-Re)*Ge)/(fe*R-Xe*Ge);q=Q+fe*Ie-ee.x,ce=Re+Xe*Ie-ee.y;let se=q*q+ce*ce;if(se<=2)return new B(q,ce);ie=Math.sqrt(se/2)}else{let X=!1;fe>Number.EPSILON?Ge>Number.EPSILON&&(X=!0):fe<-Number.EPSILON?Ge<-Number.EPSILON&&(X=!0):Math.sign(Xe)===Math.sign(R)&&(X=!0),X?(q=-Xe,ce=fe,ie=Math.sqrt(E)):(q=fe,ce=Xe,ie=Math.sqrt(E/2))}return new B(q/ie,ce/ie)}let Pe=[];for(let ee=0,j=H.length,W=j-1,q=ee+1;ee<j;ee++,W++,q++)W===j&&(W=0),q===j&&(q=0),Pe[ee]=F(H[ee],H[W],H[q]);let _e=[],ye,Fe=Pe.concat();for(let ee=0,j=V;ee<j;ee++){let W=U[ee];ye=[];for(let q=0,ce=W.length,ie=ce-1,fe=q+1;q<ce;q++,ie++,fe++)ie===ce&&(ie=0),fe===ce&&(fe=0),ye[q]=F(W[q],W[ie],W[fe]);_e.push(ye),Fe=Fe.concat(ye)}let et;if(m===0)et=jn.triangulateShape(H,U);else{let ee=[],j=[];for(let W=0;W<m;W++){let q=W/m,ce=d*Math.cos(q*Math.PI/2),ie=p*Math.sin(q*Math.PI/2)+_;for(let fe=0,Xe=H.length;fe<Xe;fe++){let Ge=L(H[fe],Pe[fe],ie);we(Ge.x,Ge.y,-ce),q===0&&ee.push(Ge)}for(let fe=0,Xe=V;fe<Xe;fe++){let Ge=U[fe];ye=_e[fe];let R=[];for(let E=0,z=Ge.length;E<z;E++){let X=L(Ge[E],ye[E],ie);we(X.x,X.y,-ce),q===0&&R.push(X)}q===0&&j.push(R)}}et=jn.triangulateShape(ee,j)}let lt=et.length,tt=p+_;for(let ee=0;ee<ne;ee++){let j=h?L(T[ee],Fe[ee],tt):T[ee];g?(N.copy(S.normals[0]).multiplyScalar(j.x),v.copy(S.binormals[0]).multiplyScalar(j.y),w.copy(x[0]).add(N).add(v),we(w.x,w.y,w.z)):we(j.x,j.y,0)}for(let ee=1;ee<=f;ee++)for(let j=0;j<ne;j++){let W=h?L(T[j],Fe[j],tt):T[j];g?(N.copy(S.normals[ee]).multiplyScalar(W.x),v.copy(S.binormals[ee]).multiplyScalar(W.y),w.copy(x[ee]).add(N).add(v),we(w.x,w.y,w.z)):we(W.x,W.y,P/f*ee)}for(let ee=m-1;ee>=0;ee--){let j=ee/m,W=d*Math.cos(j*Math.PI/2),q=p*Math.sin(j*Math.PI/2)+_;for(let ce=0,ie=H.length;ce<ie;ce++){let fe=L(H[ce],Pe[ce],q);we(fe.x,fe.y,P+W)}for(let ce=0,ie=U.length;ce<ie;ce++){let fe=U[ce];ye=_e[ce];for(let Xe=0,Ge=fe.length;Xe<Ge;Xe++){let R=L(fe[Xe],ye[Xe],q);g?we(R.x,R.y+x[f-1].y,x[f-1].x+W):we(R.x,R.y,P+W)}}}D(),te();function D(){let ee=i.length/3;if(h){let j=0,W=ne*j;for(let q=0;q<lt;q++){let ce=et[q];ve(ce[2]+W,ce[1]+W,ce[0]+W)}j=f+m*2,W=ne*j;for(let q=0;q<lt;q++){let ce=et[q];ve(ce[0]+W,ce[1]+W,ce[2]+W)}}else{for(let j=0;j<lt;j++){let W=et[j];ve(W[2],W[1],W[0])}for(let j=0;j<lt;j++){let W=et[j];ve(W[0]+ne*f,W[1]+ne*f,W[2]+ne*f)}}n.addGroup(ee,i.length/3-ee,0)}function te(){let ee=i.length/3,j=0;xe(H,j),j+=H.length;for(let W=0,q=U.length;W<q;W++){let ce=U[W];xe(ce,j),j+=ce.length}n.addGroup(ee,i.length/3-ee,1)}function xe(ee,j){let W=ee.length;for(;--W>=0;){let q=W,ce=W-1;ce<0&&(ce=ee.length-1);for(let ie=0,fe=f+m*2;ie<fe;ie++){let Xe=ne*ie,Ge=ne*(ie+1),R=j+q+Xe,E=j+ce+Xe,z=j+ce+Ge,X=j+q+Ge;Be(R,E,z,X)}}}function we(ee,j,W){l.push(ee),l.push(j),l.push(W)}function ve(ee,j,W){mt(ee),mt(j),mt(W);let q=i.length/3,ce=y.generateTopUV(n,i,q-3,q-2,q-1);O(ce[0]),O(ce[1]),O(ce[2])}function Be(ee,j,W,q){mt(ee),mt(j),mt(q),mt(j),mt(W),mt(q);let ce=i.length/3,ie=y.generateSideWallUV(n,i,ce-6,ce-3,ce-2,ce-1);O(ie[0]),O(ie[1]),O(ie[3]),O(ie[1]),O(ie[2]),O(ie[3])}function mt(ee){i.push(l[ee*3+0]),i.push(l[ee*3+1]),i.push(l[ee*3+2])}function O(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return O3(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ka[i.type]().fromJSON(i)),new s(n,e.options)}},w3={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],f=e[i*3+1];return[new B(r,o),new B(a,l),new B(c,f)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],f=e[n*3+1],P=e[n*3+2],h=e[i*3],d=e[i*3+1],p=e[i*3+2],_=e[r*3],m=e[r*3+1],u=e[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new B(o,1-l),new B(c,1-P),new B(h,1-p),new B(_,1-u)]:[new B(a,1-l),new B(f,1-P),new B(d,1-p),new B(m,1-u)]}};po=class s extends $a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ps=class s extends nt{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=He(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/t,P=new M,h=new B,d=new M,p=new M,_=new M,m=0,u=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,d.x=u*1,d.y=-m,d.z=u*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,d.x=u*1,d.y=-m,d.z=u*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let y=0;y<=t;y++){let x=n+y*f*i,g=Math.sin(x),S=Math.cos(x);for(let v=0;v<=e.length-1;v++){P.x=e[v].x*g,P.y=e[v].y,P.z=e[v].x*S,o.push(P.x,P.y,P.z),h.x=y/t,h.y=v/(e.length-1),a.push(h.x,h.y);let N=l[3*v+0]*g,w=l[3*v+1],b=l[3*v+0]*S;c.push(N,w,b)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let g=x+y*e.length,S=g,v=g+e.length,N=g+e.length+1,w=g+1;r.push(S,v,w),r.push(N,w,v)}this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("uv",new Le(a,2)),this.setAttribute("normal",new Le(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ln=class s extends nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,P=e/a,h=t/l,d=[],p=[],_=[],m=[];for(let u=0;u<f;u++){let y=u*h-o;for(let x=0;x<c;x++){let g=x*P-r;p.push(g,-y,0),_.push(0,0,1),m.push(x/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<a;y++){let x=y+c*u,g=y+c*(u+1),S=y+1+c*(u+1),v=y+1+c*u;d.push(x,g,v),d.push(g,S,v)}this.setIndex(d),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},mo=class s extends nt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],f=[],P=e,h=(t-e)/i,d=new M,p=new B;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let u=r+m/n*o;d.x=P*Math.cos(u),d.y=P*Math.sin(u),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,f.push(p.x,p.y)}P+=h}for(let _=0;_<i;_++){let m=_*(n+1);for(let u=0;u<n;u++){let y=u+m,x=y,g=y+n+1,S=y+n+2,v=y+1;a.push(x,g,v),a.push(g,S,v)}}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_o=class s extends nt{constructor(e=new Mn([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(i,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(o,2));function c(f){let P=i.length/3,h=f.extractPoints(t),d=h.shape,p=h.holes;jn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,u=p.length;m<u;m++){let y=p[m];jn.isClockWise(y)===!0&&(p[m]=y.reverse())}let _=jn.triangulateShape(d,p);for(let m=0,u=p.length;m<u;m++){let y=p[m];d=d.concat(y)}for(let m=0,u=d.length;m<u;m++){let y=d[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,u=_.length;m<u;m++){let y=_[m],x=y[0]+P,g=y[1]+P,S=y[2]+P;n.push(x,g,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return U3(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};Hi=class s extends nt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],P=new M,h=new M,d=[],p=[],_=[],m=[];for(let u=0;u<=n;u++){let y=[],x=u/n,g=0;u===0&&o===0?g=.5/t:u===n&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let v=S/t;P.x=-e*Math.cos(i+v*r)*Math.sin(o+x*a),P.y=e*Math.cos(o+x*a),P.z=e*Math.sin(i+v*r)*Math.sin(o+x*a),p.push(P.x,P.y,P.z),h.copy(P).normalize(),_.push(h.x,h.y,h.z),m.push(v+g,1-x),y.push(c++)}f.push(y)}for(let u=0;u<n;u++)for(let y=0;y<t;y++){let x=f[u][y+1],g=f[u][y],S=f[u+1][y],v=f[u+1][y+1];(u!==0||o>0)&&d.push(x,g,v),(u!==n-1||l<Math.PI)&&d.push(g,S,v)}this.setIndex(d),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(_,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},go=class s extends nt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],f=new M,P=new M,h=new M;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let _=p/i*r,m=d/n*Math.PI*2;P.x=(e+t*Math.cos(m))*Math.cos(_),P.y=(e+t*Math.cos(m))*Math.sin(_),P.z=t*Math.sin(m),a.push(P.x,P.y,P.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),h.subVectors(P,f).normalize(),l.push(h.x,h.y,h.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let _=(i+1)*d+p-1,m=(i+1)*(d-1)+p-1,u=(i+1)*(d-1)+p,y=(i+1)*d+p;o.push(_,m,y),o.push(m,u,y)}this.setIndex(o),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},xo=class s extends nt{constructor(e=new co(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new M,l=new M,c=new B,f=new M,P=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Le(P,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(d,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),y(),u()}function m(x){f=e.getPointAt(x/t,f);let g=o.normals[x],S=o.binormals[x];for(let v=0;v<=i;v++){let N=v/i*Math.PI*2,w=Math.sin(N),b=-Math.cos(N);l.x=b*g.x+w*S.x,l.y=b*g.y+w*S.y,l.z=b*g.z+w*S.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+n*l.x,a.y=f.y+n*l.y,a.z=f.z+n*l.z,P.push(a.x,a.y,a.z)}}function u(){for(let x=1;x<=t;x++)for(let g=1;g<=i;g++){let S=(i+1)*(x-1)+(g-1),v=(i+1)*x+(g-1),N=(i+1)*x+g,w=(i+1)*(x-1)+g;p.push(S,v,w),p.push(v,N,w)}}function y(){for(let x=0;x<=t;x++)for(let g=0;g<=i;g++)c.x=x/t,c.y=g/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ot=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mf,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},La=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};xi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends xi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=e,a=2*t-n;break;case ef:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:o=e,l=2*n-t;break;case ef:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,P=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,u=-h*m+2*h*_-h*p,y=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,x=(-1-d)*m+(1.5+d)*_+.5*p,g=d*m-d*_;for(let S=0;S!==a;++S)r[S]=u*o[f+S]+y*o[c+S]+x*o[l+S]+g*o[P+S];return r}},Fa=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(n-t)/(i-t),P=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*P+o[l+h]*f;return r}},Ha=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case cs:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return cs;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&A3(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===va,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(i)l=!0;else{let P=a*n,h=P-n,d=P+n;for(let p=0;p!==n;++p){let _=t[P+p];if(_!==t[h+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let P=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[P+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=cs;yi=class extends Pn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=ls;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;yo=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};yo.prototype.ValueTypeName="color";ni=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};ni.prototype.ValueTypeName="number";Qa=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let f=c+a;c!==f;c+=4)pt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ii=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;Ei=class extends Pn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ls;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;si=class extends Pn{constructor(e,t,n,i){super(e,t,n,i)}};si.prototype.ValueTypeName="vector";Eo=class{constructor(e="",t=-1,n=[],i=xd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(J3(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let f=C3(l);l=zh(l,1,f),c=zh(c,1,f),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ni(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],f=c.name.match(r);if(f&&f.length>1){let P=f[1],h=i[P];h||(i[P]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(P,h,d,p,_){if(d.length!==0){let m=[],u=[];zd(d,m,u,p),m.length!==0&&_.push(new P(h,m,u))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let P=0;P<c.length;P++){let h=c[P].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let d={},p;for(p=0;p<h.length;p++)if(h[p].morphTargets)for(let _=0;_<h[p].morphTargets.length;_++)d[h[p].morphTargets[_]]=-1;for(let _ in d){let m=[],u=[];for(let y=0;y!==h[p].morphTargets.length;++y){let x=h[p];m.push(x.time),u.push(x.morphTarget===_?1:0)}i.push(new ni(".morphTargetInfluence["+_+"]",m,u))}l=d.length*o}else{let d=".bones["+t[P].name+"]";n(si,d+".position",h,"pos",i),n(ii,d+".quaternion",h,"rot",i),n(si,d+".scale",h,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Yn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Da=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&i.onStart!==void 0&&i.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,P){return c.push(f,P),this},this.removeHandler=function(f){let P=c.indexOf(f);return P!==-1&&c.splice(P,2),this},this.getHandler=function(f){for(let P=0,h=c.length;P<h;P+=2){let d=c[P],p=c[P+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kd=new Da,ri=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ri.DEFAULT_MATERIAL_NAME="__DEFAULT";_i={},af=class extends Error{constructor(e,t){super(e),this.response=t}},lr=class extends ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(_i[e]!==void 0){_i[e].push({onLoad:t,onProgress:n,onError:i});return}_i[e]=[],_i[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=_i[e],P=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,_=0,m=new ReadableStream({start(u){y();function y(){P.read().then(({done:x,value:g})=>{if(x)u.close();else{_+=g.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let v=0,N=f.length;v<N;v++){let w=f[v];w.onProgress&&w.onProgress(S)}u.enqueue(g),y()}},x=>{u.error(x)})}}});return new Response(m)}else throw new af(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return c.json();default:if(a==="")return c.text();{let P=/charset="?([^;"\s]*)"?/i.exec(a),h=P&&P[1]?P[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Yn.add(`file:${e}`,c);let f=_i[e];delete _i[e];for(let P=0,h=f.length;P<h;P++){let d=f[P];d.onLoad&&d.onLoad(c)}}).catch(c=>{let f=_i[e];if(f===void 0)throw this.manager.itemError(e),c;delete _i[e];for(let P=0,h=f.length;P<h;P++){let d=f[P];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Qs=new WeakMap,qa=class extends ri{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let P=Qs.get(o);P===void 0&&(P=[],Qs.set(o,P)),P.push({onLoad:t,onError:i})}return o}let a=Bs("img");function l(){f(),t&&t(this);let P=Qs.get(this)||[];for(let h=0;h<P.length;h++){let d=P[h];d.onLoad&&d.onLoad(this)}Qs.delete(this),r.manager.itemEnd(e)}function c(P){f(),i&&i(P),Yn.remove(`image:${e}`);let h=Qs.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(P)}Qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Ti=class extends ri{constructor(e){super(e)}load(e,t,n,i){let r=new At,o=new qa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ms=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},To=class extends ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qc=new Ue,kh=new M,Kh=new M,So=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),Kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kh),t.updateMatrixWorld(),qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lf=class extends So{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},vo=class extends ms{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new lf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gh=new Ue,zr=new M,Wc=new M,cf=class extends So{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new B(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new M(1,0,0),new M(-1,0,0),new M(0,0,1),new M(0,0,-1),new M(0,1,0),new M(0,-1,0)],this._cubeUps=[new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,1,0),new M(0,0,1),new M(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zr.setFromMatrixPosition(e.matrixWorld),n.position.copy(zr),Wc.copy(n.position),Wc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wc),n.updateMatrixWorld(),i.makeTranslation(-zr.x,-zr.y,-zr.z),Gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh,n.coordinateSystem,n.reversedDepth)}},_s=class extends ms{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gs=class extends qr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ff=class extends So{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new ff}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Si=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Bc=new WeakMap,bo=class extends ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Bc.has(o)===!0)i&&i(Bc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Bc.set(l,c),Yn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Wa=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Cf="\\[\\]\\.:\\/",z3=new RegExp("["+Cf+"]","g"),$f="[^"+Cf+"]",k3="[^"+Cf.replace("\\.","")+"]",K3=/((?:WC+[\/:])*)/.source.replace("WC",$f),G3=/(WCOD+)?/.source.replace("WCOD",k3),L3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$f),X3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$f),V3=new RegExp("^"+K3+G3+L3+X3+"$"),F3=["material","materials","bones","map"],Pf=class{constructor(e,t,n){let i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z3,"")}static parseTrackName(e){let t=V3.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);F3.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Pf;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];tx=new Float32Array(1),Lh=new Ue,Io=class{constructor(e,t,n=0,i=1/0){this.ray=new ei(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lh),this}intersectObject(e,t=!0,n=[]){return hf(e,this,n,t),n.sort(Xh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)hf(e[i],this,n,t);return n.sort(Xh),n}};cr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Mo=class extends Zn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function lu(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function D3(s){let e=new WeakMap;function t(a,l){let c=a.array,f=a.usage,P=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:P}}function n(a,l,c){let f=l.array,P=l.updateRanges;if(s.bindBuffer(c,a),P.length===0)s.bufferSubData(c,0,f);else{P.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<P.length;d++){let p=P[h],_=P[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,P[h]=_)}P.length=h+1;for(let d=0,p=P.length;d<p;d++){let _=P[d];s.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}function R9(s,e,t,n,i,r,o){let a=new Te(0),l=r===!0?0:1,c,f,P=null,h=0,d=null;function p(x){let g=x.isScene===!0?x.background:null;return g&&g.isTexture&&(g=(x.backgroundBlurriness>0?t:e).get(g)),g}function _(x){let g=!1,S=p(x);S===null?u(a,l):S&&S.isColor&&(u(S,1),g=!0);let v=s.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,g){let S=p(g);S&&(S.isCubeTexture||S.mapping===No)?(f===void 0&&(f=new rt(new cn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Ss(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(v,N,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),vs.copy(g.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(M9.makeRotationFromEuler(vs)),f.material.toneMapped=Ye.getTransfer(S.colorSpace)!==ft,(P!==S||h!==S.version||d!==s.toneMapping)&&(f.material.needsUpdate=!0,P=S,h=S.version,d=s.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new rt(new Ln(2,2),new gn({name:"BackgroundMaterial",uniforms:Ss(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(S.colorSpace)!==ft,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(P!==S||h!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,P=S,h=S.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,g){x.getRGB(Xl,Uf(s)),n.buffers.color.setClear(Xl.r,Xl.g,Xl.b,g,o)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,g=1){a.set(x),l=g,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(a,l)},render:_,addToRenderList:m,dispose:y}}function N9(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(T,U,C,k,V){let H=!1,L=P(k,C,U);r!==L&&(r=L,c(r.object)),H=d(T,k,C,V),H&&p(T,k,C,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,g(T,U,C,k),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(T){return s.bindVertexArray(T)}function f(T){return s.deleteVertexArray(T)}function P(T,U,C){let k=C.wireframe===!0,V=n[T.id];V===void 0&&(V={},n[T.id]=V);let H=V[U.id];H===void 0&&(H={},V[U.id]=H);let L=H[k];return L===void 0&&(L=h(l()),H[k]=L),L}function h(T){let U=[],C=[],k=[];for(let V=0;V<t;V++)U[V]=0,C[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:k,object:T,attributes:{},index:null}}function d(T,U,C,k){let V=r.attributes,H=U.attributes,L=0,ne=C.getAttributes();for(let F in ne)if(ne[F].location>=0){let _e=V[F],ye=H[F];if(ye===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(ye=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(ye=T.instanceColor)),_e===void 0||_e.attribute!==ye||ye&&_e.data!==ye.data)return!0;L++}return r.attributesNum!==L||r.index!==k}function p(T,U,C,k){let V={},H=U.attributes,L=0,ne=C.getAttributes();for(let F in ne)if(ne[F].location>=0){let _e=H[F];_e===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(_e=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(_e=T.instanceColor));let ye={};ye.attribute=_e,_e&&_e.data&&(ye.data=_e.data),V[F]=ye,L++}r.attributes=V,r.attributesNum=L,r.index=k}function _(){let T=r.newAttributes;for(let U=0,C=T.length;U<C;U++)T[U]=0}function m(T){u(T,0)}function u(T,U){let C=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;C[T]=1,k[T]===0&&(s.enableVertexAttribArray(T),k[T]=1),V[T]!==U&&(s.vertexAttribDivisor(T,U),V[T]=U)}function y(){let T=r.newAttributes,U=r.enabledAttributes;for(let C=0,k=U.length;C<k;C++)U[C]!==T[C]&&(s.disableVertexAttribArray(C),U[C]=0)}function x(T,U,C,k,V,H,L){L===!0?s.vertexAttribIPointer(T,U,C,V,H):s.vertexAttribPointer(T,U,C,k,V,H)}function g(T,U,C,k){_();let V=k.attributes,H=C.getAttributes(),L=U.defaultAttributeValues;for(let ne in H){let F=H[ne];if(F.location>=0){let Pe=V[ne];if(Pe===void 0&&(ne==="instanceMatrix"&&T.instanceMatrix&&(Pe=T.instanceMatrix),ne==="instanceColor"&&T.instanceColor&&(Pe=T.instanceColor)),Pe!==void 0){let _e=Pe.normalized,ye=Pe.itemSize,Fe=e.get(Pe);if(Fe===void 0)continue;let et=Fe.buffer,lt=Fe.type,tt=Fe.bytesPerElement,D=lt===s.INT||lt===s.UNSIGNED_INT||Pe.gpuType===ol;if(Pe.isInterleavedBufferAttribute){let te=Pe.data,xe=te.stride,we=Pe.offset;if(te.isInstancedInterleavedBuffer){for(let ve=0;ve<F.locationSize;ve++)u(F.location+ve,te.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<F.locationSize;ve++)m(F.location+ve);s.bindBuffer(s.ARRAY_BUFFER,et);for(let ve=0;ve<F.locationSize;ve++)x(F.location+ve,ye/F.locationSize,lt,_e,xe*tt,(we+ye/F.locationSize*ve)*tt,D)}else{if(Pe.isInstancedBufferAttribute){for(let te=0;te<F.locationSize;te++)u(F.location+te,Pe.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let te=0;te<F.locationSize;te++)m(F.location+te);s.bindBuffer(s.ARRAY_BUFFER,et);for(let te=0;te<F.locationSize;te++)x(F.location+te,ye/F.locationSize,lt,_e,ye*tt,ye/F.locationSize*te*tt,D)}}else if(L!==void 0){let _e=L[ne];if(_e!==void 0)switch(_e.length){case 2:s.vertexAttrib2fv(F.location,_e);break;case 3:s.vertexAttrib3fv(F.location,_e);break;case 4:s.vertexAttrib4fv(F.location,_e);break;default:s.vertexAttrib1fv(F.location,_e)}}}}y()}function S(){w();for(let T in n){let U=n[T];for(let C in U){let k=U[C];for(let V in k)f(k[V].object),delete k[V];delete U[C]}delete n[T]}}function v(T){if(n[T.id]===void 0)return;let U=n[T.id];for(let C in U){let k=U[C];for(let V in k)f(k[V].object),delete k[V];delete U[C]}delete n[T.id]}function N(T){for(let U in n){let C=n[U];if(C[T.id]===void 0)continue;let k=C[T.id];for(let V in k)f(k[V].object),delete k[V];delete C[T.id]}}function w(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:v,releaseStatesOfProgram:N,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function w9(s,e,t){let n;function i(c){n=c}function r(c,f){s.drawArrays(n,c,f),t.update(f,n,1)}function o(c,f,P){P!==0&&(s.drawArraysInstanced(n,c,f,P),t.update(f,n,P))}function a(c,f,P){if(P===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,P);let d=0;for(let p=0;p<P;p++)d+=f[p];t.update(d,n,1)}function l(c,f,P,h){if(P===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],f[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,f,0,h,0,P);let p=0;for(let _=0;_<P;_++)p+=f[_]*h[_];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function O9(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(N){return!(N!==yn&&n.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let w=N===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Vn&&n.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Rn&&!w)}function l(N){if(N==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let P=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),g=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,v=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:P,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:S,maxSamples:v}}function U9(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Dt,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(P,h){let d=P.length!==0||h||n!==0||i;return i=h,n=P.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(P,h){t=f(P,h,0)},this.setState=function(P,h,d){let p=P.clippingPlanes,_=P.clipIntersection,m=P.clipShadows,u=s.get(P);if(!i||p===null||p.length===0||r&&!m)r?f(null):c();else{let y=r?0:n,x=y*4,g=u.clippingState||null;l.value=g,g=f(p,h,x,d);for(let S=0;S!==x;++S)g[S]=t[S];u.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(P,h,d,p){let _=P!==null?P.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let u=d+_*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let x=0,g=d;x!==_;++x,g+=4)o.copy(P[x]).applyMatrix4(y,a),o.normal.toArray(m,g),m[g+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function A9(s){let e=new WeakMap;function t(o,a){return a===fr?o.mapping=ys:a===sl&&(o.mapping=Es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fr||a===sl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ua(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function $9(s){let e=[],t=[],n=[],i=s,r=s-_r+1+Kd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-_r?l=Kd[o-s+_r-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),f=-c,P=1+c,h=[f,f,P,f,P,P,f,f,P,P,f,P],d=6,p=6,_=3,m=2,u=1,y=new Float32Array(_*p*d),x=new Float32Array(m*p*d),g=new Float32Array(u*p*d);for(let v=0;v<d;v++){let N=v%3*2/3-1,w=v>2?0:-1,b=[N,w,0,N+2/3,w,0,N+2/3,w+1,0,N,w,0,N+2/3,w+1,0,N,w+1,0];y.set(b,_*p*v),x.set(h,m*p*v);let T=[v,v,v,v,v,v];g.set(T,u*p*v)}let S=new nt;S.setAttribute("position",new ot(y,_)),S.setAttribute("uv",new ot(x,m)),S.setAttribute("faceIndex",new ot(g,u)),e.push(S),i>_r&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xd(s,e,t){let n=new bn(s,e,t);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function J9(s,e,t){let n=new Float32Array(Ms),i=new M(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yf(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Vd(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yf(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Fd(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Yf(){return`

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
	`}function z9(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===fr||l===sl,f=l===ys||l===Es;if(c||f){let P=e.get(a),h=P!==void 0?P.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Hl(s)),P=c?t.fromEquirectangular(a,P):t.fromCubemap(a,P),P.texture.pmremVersion=a.pmremVersion,e.set(a,P),P.texture;if(P!==void 0)return P.texture;{let d=a.image;return c&&d&&d.height>0||f&&d&&i(d)?(t===null&&(t=new Hl(s)),P=c?t.fromEquirectangular(a):t.fromCubemap(a),P.texture.pmremVersion=a.pmremVersion,e.set(a,P),a.addEventListener("dispose",r),P.texture):null}}}return a}function i(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function k9(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function K9(s,e,t,n){let i={},r=new WeakMap;function o(P){let h=P.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete i[h.id];let d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(P,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function l(P){let h=P.attributes;for(let d in h)e.update(h[d],s.ARRAY_BUFFER)}function c(P){let h=[],d=P.index,p=P.attributes.position,_=0;if(d!==null){let y=d.array;_=d.version;for(let x=0,g=y.length;x<g;x+=3){let S=y[x+0],v=y[x+1],N=y[x+2];h.push(S,v,v,N,N,S)}}else if(p!==void 0){let y=p.array;_=p.version;for(let x=0,g=y.length/3-1;x<g;x+=3){let S=x+0,v=x+1,N=x+2;h.push(S,v,v,N,N,S)}}else return;let m=new(Of(h)?Dr:Qr)(h,1);m.version=_;let u=r.get(P);u&&e.remove(u),r.set(P,m)}function f(P){let h=r.get(P);if(h){let d=P.index;d!==null&&h.version<d.version&&c(P)}else c(P);return r.get(P)}return{get:a,update:l,getWireframeAttribute:f}}function G9(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){s.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,h*o,p),t.update(d,n,p))}function f(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let m=0;for(let u=0;u<p;u++)m+=d[u];t.update(m,n,1)}function P(h,d,p,_){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<h.length;u++)c(h[u]/o,d[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,_,0,p);let u=0;for(let y=0;y<p;y++)u+=d[y]*_[y];t.update(u,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=P}function L9(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function X9(s,e,t){let n=new WeakMap,i=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,P=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==P){let b=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let g=a.attributes.position.count*x,S=1;g>e.maxTextureSize&&(S=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let v=new Float32Array(g*S*4*P),N=new Hr(v,g,S,P);N.type=Rn,N.needsUpdate=!0;let w=x*4;for(let T=0;T<P;T++){let U=m[T],C=u[T],k=y[T],V=g*S*4*T;for(let H=0;H<U.count;H++){let L=H*w;d===!0&&(i.fromBufferAttribute(U,H),v[V+L+0]=i.x,v[V+L+1]=i.y,v[V+L+2]=i.z,v[V+L+3]=0),p===!0&&(i.fromBufferAttribute(C,H),v[V+L+4]=i.x,v[V+L+5]=i.y,v[V+L+6]=i.z,v[V+L+7]=0),_===!0&&(i.fromBufferAttribute(k,H),v[V+L+8]=i.x,v[V+L+9]=i.y,v[V+L+10]=i.z,v[V+L+11]=k.itemSize===4?i.w:1)}}h={count:P,texture:N,size:new B(g,S)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function V9(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,f=l.geometry,P=e.get(l,f);if(i.get(P)!==c&&(e.update(P),i.set(P,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return P}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function xr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Qd[i];if(r===void 0&&(r=new Float32Array(i),Qd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function $t(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Dl(s,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function F9(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function H9(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),$t(t,e)}}function Q9(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),$t(t,e)}}function D9(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),$t(t,e)}}function q9(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Ct(t,n))return;Bd.set(n),s.uniformMatrix2fv(this.addr,!1,Bd),$t(t,n)}}function W9(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Ct(t,n))return;Wd.set(n),s.uniformMatrix3fv(this.addr,!1,Wd),$t(t,n)}}function B9(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Ct(t,n))return;qd.set(n),s.uniformMatrix4fv(this.addr,!1,qd),$t(t,n)}}function j9(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Y9(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),$t(t,e)}}function Z9(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),$t(t,e)}}function e_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),$t(t,e)}}function t_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function n_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),$t(t,e)}}function i_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),$t(t,e)}}function s_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),$t(t,e)}}function r_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Hd.compareFunction=Rf,r=Hd):r=cu,t.setTexture2D(e||r,i)}function o_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Pu,i)}function a_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||hu,i)}function l_(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||fu,i)}function c_(s){switch(s){case 5126:return F9;case 35664:return H9;case 35665:return Q9;case 35666:return D9;case 35674:return q9;case 35675:return W9;case 35676:return B9;case 5124:case 35670:return j9;case 35667:case 35671:return Y9;case 35668:case 35672:return Z9;case 35669:case 35673:return e_;case 5125:return t_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}function f_(s,e){s.uniform1fv(this.addr,e)}function P_(s,e){let t=xr(e,this.size,2);s.uniform2fv(this.addr,t)}function h_(s,e){let t=xr(e,this.size,3);s.uniform3fv(this.addr,t)}function d_(s,e){let t=xr(e,this.size,4);s.uniform4fv(this.addr,t)}function u_(s,e){let t=xr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function p_(s,e){let t=xr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function m_(s,e){let t=xr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function __(s,e){s.uniform1iv(this.addr,e)}function g_(s,e){s.uniform2iv(this.addr,e)}function x_(s,e){s.uniform3iv(this.addr,e)}function y_(s,e){s.uniform4iv(this.addr,e)}function E_(s,e){s.uniform1uiv(this.addr,e)}function T_(s,e){s.uniform2uiv(this.addr,e)}function S_(s,e){s.uniform3uiv(this.addr,e)}function v_(s,e){s.uniform4uiv(this.addr,e)}function b_(s,e,t){let n=this.cache,i=e.length,r=Dl(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||cu,r[o])}function I_(s,e,t){let n=this.cache,i=e.length,r=Dl(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Pu,r[o])}function M_(s,e,t){let n=this.cache,i=e.length,r=Dl(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||hu,r[o])}function R_(s,e,t){let n=this.cache,i=e.length,r=Dl(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||fu,r[o])}function N_(s){switch(s){case 5126:return f_;case 35664:return P_;case 35665:return h_;case 35666:return d_;case 35674:return u_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return __;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return E_;case 36294:return T_;case 36295:return S_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return R_}}function jd(s,e){s.seq.push(e),s.map[e.id]=e}function w_(s,e,t){let n=s.name,i=n.length;for(Vf.lastIndex=0;;){let r=Vf.exec(n),o=Vf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){jd(t,c===void 0?new Ff(a,s,e):new Hf(a,s,e));break}else{let P=t.map[a];P===void 0&&(P=new Qf(a),jd(t,P)),t=P}}}function Yd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function A_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function C_(s){Ye._getMatrix(Zd,Ye.workingColorSpace,s);let e=`mat3( ${Zd.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(s)){case Vr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function eu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+A_(s.getShaderSource(e),a)}else return r}function $_(s,e){let t=C_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function J_(s,e){let t;switch(e){case hd:t="Linear";break;case dd:t="Reinhard";break;case ud:t="Cineon";break;case il:t="ACESFilmic";break;case md:t="AgX";break;case _d:t="Neutral";break;case pd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function z_(){Ye.getLuminanceCoefficients(Fl);let s=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function K_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function $o(s){return s!==""}function tu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Df(s){return s.replace(L_,V_)}function V_(s,e){let t=qe[e];if(t===void 0){let n=X_.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Df(t)}function iu(s){return s.replace(F_,H_)}function H_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function su(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Q_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ro?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function D_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ys:case Es:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function q_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Es&&(e="ENVMAP_MODE_REFRACTION"),e}function W_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _f:e="ENVMAP_BLENDING_MULTIPLY";break;case fd:e="ENVMAP_BLENDING_MIX";break;case Pd:e="ENVMAP_BLENDING_ADD";break}return e}function B_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Q_(t),c=D_(t),f=q_(t),P=W_(t),h=B_(t),d=k_(t),p=K_(r),_=i.createProgram(),m,u,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter($o).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter($o).join(`
`),u.length>0&&(u+=`
`)):(m=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),u=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+P:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?qe.tonemapping_pars_fragment:"",t.toneMapping!==bi?J_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,$_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=Df(o),o=tu(o,t),o=nu(o,t),a=Df(a),a=tu(a,t),a=nu(a,t),o=iu(o),a=iu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=y+m+o,g=y+u+a,S=Yd(i,i.VERTEX_SHADER,x),v=Yd(i,i.FRAGMENT_SHADER,g);i.attachShader(_,S),i.attachShader(_,v),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function N(U){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(_)||"",k=i.getShaderInfoLog(S)||"",V=i.getShaderInfoLog(v)||"",H=C.trim(),L=k.trim(),ne=V.trim(),F=!0,Pe=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,S,v);else{let _e=eu(i,S,"vertex"),ye=eu(i,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+H+`
`+_e+`
`+ye)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(L===""||ne==="")&&(Pe=!1);Pe&&(U.diagnostics={runnable:F,programLog:H,vertexShader:{log:L,prefix:m},fragmentShader:{log:ne,prefix:u}})}i.deleteShader(S),i.deleteShader(v),w=new gr(i,_),b=G_(i,_)}let w;this.getUniforms=function(){return w===void 0&&N(this),w};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(_,O_)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=v,this}function Z_(s,e,t,n,i,r,o){let a=new Zs,l=new qf,c=new Set,f=[],P=i.logarithmicDepthBuffer,h=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,T,U,C,k){let V=C.fog,H=k.geometry,L=b.isMeshStandardMaterial?C.environment:null,ne=(b.isMeshStandardMaterial?t:e).get(b.envMap||L),F=ne&&ne.mapping===No?ne.image.height:null,Pe=p[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let _e=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ye=_e!==void 0?_e.length:0,Fe=0;H.morphAttributes.position!==void 0&&(Fe=1),H.morphAttributes.normal!==void 0&&(Fe=2),H.morphAttributes.color!==void 0&&(Fe=3);let et,lt,tt,D;if(Pe){let at=ai[Pe];et=at.vertexShader,lt=at.fragmentShader}else et=b.vertexShader,lt=b.fragmentShader,l.update(b),tt=l.getVertexShaderID(b),D=l.getFragmentShaderID(b);let te=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),we=k.isInstancedMesh===!0,ve=k.isBatchedMesh===!0,Be=!!b.map,mt=!!b.matcap,O=!!ne,ee=!!b.aoMap,j=!!b.lightMap,W=!!b.bumpMap,q=!!b.normalMap,ce=!!b.displacementMap,ie=!!b.emissiveMap,fe=!!b.metalnessMap,Xe=!!b.roughnessMap,Ge=b.anisotropy>0,R=b.clearcoat>0,E=b.dispersion>0,z=b.iridescence>0,X=b.sheen>0,Z=b.transmission>0,Q=Ge&&!!b.anisotropyMap,Re=R&&!!b.clearcoatMap,le=R&&!!b.clearcoatNormalMap,be=R&&!!b.clearcoatRoughnessMap,Ie=z&&!!b.iridescenceMap,se=z&&!!b.iridescenceThicknessMap,me=X&&!!b.sheenColorMap,ze=X&&!!b.sheenRoughnessMap,Ne=!!b.specularMap,ue=!!b.specularColorMap,De=!!b.specularIntensityMap,A=Z&&!!b.transmissionMap,ae=Z&&!!b.thicknessMap,he=!!b.gradientMap,Ee=!!b.alphaMap,re=b.alphaTest>0,Y=!!b.alphaHash,Me=!!b.extensions,Ve=bi;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ve=s.toneMapping);let _t={shaderID:Pe,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:lt,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:D,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ve,batchingColor:ve&&k._colorsTexture!==null,instancing:we,instancingColor:we&&k.instanceColor!==null,instancingMorph:we&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Vt,alphaToCoverage:!!b.alphaToCoverage,map:Be,matcap:mt,envMap:O,envMapMode:O&&ne.mapping,envMapCubeUVHeight:F,aoMap:ee,lightMap:j,bumpMap:W,normalMap:q,displacementMap:h&&ce,emissiveMap:ie,normalMapObjectSpace:q&&b.normalMapType===Td,normalMapTangentSpace:q&&b.normalMapType===Mf,metalnessMap:fe,roughnessMap:Xe,anisotropy:Ge,anisotropyMap:Q,clearcoat:R,clearcoatMap:Re,clearcoatNormalMap:le,clearcoatRoughnessMap:be,dispersion:E,iridescence:z,iridescenceMap:Ie,iridescenceThicknessMap:se,sheen:X,sheenColorMap:me,sheenRoughnessMap:ze,specularMap:Ne,specularColorMap:ue,specularIntensityMap:De,transmission:Z,transmissionMap:A,thicknessMap:ae,gradientMap:he,opaque:b.transparent===!1&&b.blending===os&&b.alphaToCoverage===!1,alphaMap:Ee,alphaTest:re,alphaHash:Y,combine:b.combine,mapUv:Be&&_(b.map.channel),aoMapUv:ee&&_(b.aoMap.channel),lightMapUv:j&&_(b.lightMap.channel),bumpMapUv:W&&_(b.bumpMap.channel),normalMapUv:q&&_(b.normalMap.channel),displacementMapUv:ce&&_(b.displacementMap.channel),emissiveMapUv:ie&&_(b.emissiveMap.channel),metalnessMapUv:fe&&_(b.metalnessMap.channel),roughnessMapUv:Xe&&_(b.roughnessMap.channel),anisotropyMapUv:Q&&_(b.anisotropyMap.channel),clearcoatMapUv:Re&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:me&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ze&&_(b.sheenRoughnessMap.channel),specularMapUv:Ne&&_(b.specularMap.channel),specularColorMapUv:ue&&_(b.specularColorMap.channel),specularIntensityMapUv:De&&_(b.specularIntensityMap.channel),transmissionMapUv:A&&_(b.transmissionMap.channel),thicknessMapUv:ae&&_(b.thicknessMap.channel),alphaMapUv:Ee&&_(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(q||Ge),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Be||Ee),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:P,reversedDepthBuffer:xe,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Fe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Be&&b.map.isVideoTexture===!0&&Ye.getTransfer(b.map.colorSpace)===ft,decodeVideoTextureEmissive:ie&&b.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(b.emissiveMap.colorSpace)===ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tt,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Me&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&b.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function u(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let U in b.defines)T.push(U),T.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(y(T,b),x(T,b),T.push(s.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function y(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function x(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function g(b){let T=p[b.type],U;if(T){let C=ai[T];U=Ll.clone(C.uniforms)}else U=b.uniforms;return U}function S(b,T){let U;for(let C=0,k=f.length;C<k;C++){let V=f[C];if(V.cacheKey===T){U=V,++U.usedTimes;break}}return U===void 0&&(U=new j_(s,T,b,r),f.push(U)),U}function v(b){if(--b.usedTimes===0){let T=f.indexOf(b);f[T]=f[f.length-1],f.pop(),b.destroy()}}function N(b){l.remove(b)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:g,acquireProgram:S,releaseProgram:v,releaseShaderCache:N,programs:f,dispose:w}}function eg(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function tg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ru(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ou(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(P,h,d,p,_,m){let u=s[e];return u===void 0?(u={id:P.id,object:P,geometry:h,material:d,groupOrder:p,renderOrder:P.renderOrder,z:_,group:m},s[e]=u):(u.id=P.id,u.object=P,u.geometry=h,u.material=d,u.groupOrder=p,u.renderOrder=P.renderOrder,u.z=_,u.group=m),e++,u}function a(P,h,d,p,_,m){let u=o(P,h,d,p,_,m);d.transmission>0?n.push(u):d.transparent===!0?i.push(u):t.push(u)}function l(P,h,d,p,_,m){let u=o(P,h,d,p,_,m);d.transmission>0?n.unshift(u):d.transparent===!0?i.unshift(u):t.unshift(u)}function c(P,h){t.length>1&&t.sort(P||tg),n.length>1&&n.sort(h||ru),i.length>1&&i.sort(h||ru)}function f(){for(let P=e,h=s.length;P<h;P++){let d=s[P];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:f,sort:c}}function ng(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ou,s.set(n,[o])):i>=r.length?(o=new ou,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ig(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new M,color:new Te};break;case"SpotLight":t={position:new M,direction:new M,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new M,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new M,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new M,halfWidth:new M,halfHeight:new M};break}return s[e.id]=t,t}}}function sg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function og(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ag(s){let e=new ig,t=sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new M);let i=new M,r=new Ue,o=new Ue;function a(c){let f=0,P=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,_=0,m=0,u=0,y=0,x=0,g=0,S=0,v=0,N=0;c.sort(og);for(let b=0,T=c.length;b<T;b++){let U=c[b],C=U.color,k=U.intensity,V=U.distance,H=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=C.r*k,P+=C.g*k,h+=C.b*k;else if(U.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(U.sh.coefficients[L],k);N++}else if(U.isDirectionalLight){let L=e.get(U);if(L.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ne=U.shadow,F=t.get(U);F.shadowIntensity=ne.intensity,F.shadowBias=ne.bias,F.shadowNormalBias=ne.normalBias,F.shadowRadius=ne.radius,F.shadowMapSize=ne.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=U.shadow.matrix,y++}n.directional[d]=L,d++}else if(U.isSpotLight){let L=e.get(U);L.position.setFromMatrixPosition(U.matrixWorld),L.color.copy(C).multiplyScalar(k),L.distance=V,L.coneCos=Math.cos(U.angle),L.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),L.decay=U.decay,n.spot[_]=L;let ne=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,ne.updateMatrices(U),U.castShadow&&v++),n.spotLightMatrix[_]=ne.matrix,U.castShadow){let F=t.get(U);F.shadowIntensity=ne.intensity,F.shadowBias=ne.bias,F.shadowNormalBias=ne.normalBias,F.shadowRadius=ne.radius,F.shadowMapSize=ne.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=H,g++}_++}else if(U.isRectAreaLight){let L=e.get(U);L.color.copy(C).multiplyScalar(k),L.halfWidth.set(U.width*.5,0,0),L.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=L,m++}else if(U.isPointLight){let L=e.get(U);if(L.color.copy(U.color).multiplyScalar(U.intensity),L.distance=U.distance,L.decay=U.decay,U.castShadow){let ne=U.shadow,F=t.get(U);F.shadowIntensity=ne.intensity,F.shadowBias=ne.bias,F.shadowNormalBias=ne.normalBias,F.shadowRadius=ne.radius,F.shadowMapSize=ne.mapSize,F.shadowCameraNear=ne.camera.near,F.shadowCameraFar=ne.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=U.shadow.matrix,x++}n.point[p]=L,p++}else if(U.isHemisphereLight){let L=e.get(U);L.skyColor.copy(U.color).multiplyScalar(k),L.groundColor.copy(U.groundColor).multiplyScalar(k),n.hemi[u]=L,u++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=P,n.ambient[2]=h;let w=n.hash;(w.directionalLength!==d||w.pointLength!==p||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==u||w.numDirectionalShadows!==y||w.numPointShadows!==x||w.numSpotShadows!==g||w.numSpotMaps!==S||w.numLightProbes!==N)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=u,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=g+S-v,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=N,w.directionalLength=d,w.pointLength=p,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=u,w.numDirectionalShadows=y,w.numPointShadows=x,w.numSpotShadows=g,w.numSpotMaps=S,w.numLightProbes=N,n.version=rg++)}function l(c,f){let P=0,h=0,d=0,p=0,_=0,m=f.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let x=c[u];if(x.isDirectionalLight){let g=n.directional[P];g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(m),P++}else if(x.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let g=n.rectArea[p];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){let g=n.hemi[_];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function au(s){let e=new ag(s),t=[],n=[];function i(f){c.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function lg(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new au(s),e.set(i,[a])):r>=o.length?(a=new au(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Pg(s,e,t){let n=new sr,i=new B,r=new B,o=new Ze,a=new La({depthPacking:Ed}),l=new Xa,c={},f=t.maxTextureSize,P={[kn]:nn,[nn]:kn,[Tt]:Tt},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:cg,fragmentShader:fg}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new nt;p.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new rt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let u=this.type;this.render=function(v,N,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let b=s.getRenderTarget(),T=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),C=s.state;C.setBlending(vi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let k=u!==oi&&this.type===oi,V=u===oi&&this.type!==oi;for(let H=0,L=v.length;H<L;H++){let ne=v[H],F=ne.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let Pe=F.getFrameExtents();if(i.multiply(Pe),r.copy(F.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/Pe.x),i.x=r.x*Pe.x,F.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/Pe.y),i.y=r.y*Pe.y,F.mapSize.y=r.y)),F.map===null||k===!0||V===!0){let ye=this.type!==oi?{minFilter:Xt,magFilter:Xt}:{};F.map!==null&&F.map.dispose(),F.map=new bn(i.x,i.y,ye),F.map.texture.name=ne.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let _e=F.getViewportCount();for(let ye=0;ye<_e;ye++){let Fe=F.getViewport(ye);o.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),C.viewport(o),F.updateMatrices(ne,ye),n=F.getFrustum(),g(N,w,F.camera,ne,this.type)}F.isPointLightShadow!==!0&&this.type===oi&&y(F,w),F.needsUpdate=!1}u=this.type,m.needsUpdate=!1,s.setRenderTarget(b,T,U)};function y(v,N){let w=e.update(_);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new bn(i.x,i.y)),h.uniforms.shadow_pass.value=v.map.texture,h.uniforms.resolution.value=v.mapSize,h.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(N,null,w,h,_,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(N,null,w,d,_,null)}function x(v,N,w,b){let T=null,U=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(U!==void 0)T=U;else if(T=w.isPointLight===!0?l:a,s.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let C=T.uuid,k=N.uuid,V=c[C];V===void 0&&(V={},c[C]=V);let H=V[k];H===void 0&&(H=T.clone(),V[k]=H,N.addEventListener("dispose",S)),T=H}if(T.visible=N.visible,T.wireframe=N.wireframe,b===oi?T.side=N.shadowSide!==null?N.shadowSide:N.side:T.side=N.shadowSide!==null?N.shadowSide:P[N.side],T.alphaMap=N.alphaMap,T.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,T.map=N.map,T.clipShadows=N.clipShadows,T.clippingPlanes=N.clippingPlanes,T.clipIntersection=N.clipIntersection,T.displacementMap=N.displacementMap,T.displacementScale=N.displacementScale,T.displacementBias=N.displacementBias,T.wireframeLinewidth=N.wireframeLinewidth,T.linewidth=N.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=s.properties.get(T);C.light=w}return T}function g(v,N,w,b,T){if(v.visible===!1)return;if(v.layers.test(N.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&T===oi)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let k=e.update(v),V=v.material;if(Array.isArray(V)){let H=k.groups;for(let L=0,ne=H.length;L<ne;L++){let F=H[L],Pe=V[F.materialIndex];if(Pe&&Pe.visible){let _e=x(v,Pe,b,T);v.onBeforeShadow(s,v,N,w,k,_e,F),s.renderBufferDirect(w,null,k,_e,v,F),v.onAfterShadow(s,v,N,w,k,_e,F)}}}else if(V.visible){let H=x(v,V,b,T);v.onBeforeShadow(s,v,N,w,k,H,null),s.renderBufferDirect(w,null,k,H,v,null),v.onAfterShadow(s,v,N,w,k,H,null)}}let C=v.children;for(let k=0,V=C.length;k<V;k++)g(C[k],N,w,b,T)}function S(v){v.target.removeEventListener("dispose",S);for(let w in c){let b=c[w],T=v.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function dg(s,e){function t(){let A=!1,ae=new Ze,he=null,Ee=new Ze(0,0,0,0);return{setMask:function(re){he!==re&&!A&&(s.colorMask(re,re,re,re),he=re)},setLocked:function(re){A=re},setClear:function(re,Y,Me,Ve,_t){_t===!0&&(re*=Ve,Y*=Ve,Me*=Ve),ae.set(re,Y,Me,Ve),Ee.equals(ae)===!1&&(s.clearColor(re,Y,Me,Ve),Ee.copy(ae))},reset:function(){A=!1,he=null,Ee.set(-1,0,0,0)}}}function n(){let A=!1,ae=!1,he=null,Ee=null,re=null;return{setReversed:function(Y){if(ae!==Y){let Me=e.get("EXT_clip_control");Y?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),ae=Y;let Ve=re;re=null,this.setClear(Ve)}},getReversed:function(){return ae},setTest:function(Y){Y?te(s.DEPTH_TEST):xe(s.DEPTH_TEST)},setMask:function(Y){he!==Y&&!A&&(s.depthMask(Y),he=Y)},setFunc:function(Y){if(ae&&(Y=hg[Y]),Ee!==Y){switch(Y){case Ba:s.depthFunc(s.NEVER);break;case ja:s.depthFunc(s.ALWAYS);break;case Ya:s.depthFunc(s.LESS);break;case as:s.depthFunc(s.LEQUAL);break;case Za:s.depthFunc(s.EQUAL);break;case el:s.depthFunc(s.GEQUAL);break;case tl:s.depthFunc(s.GREATER);break;case nl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ee=Y}},setLocked:function(Y){A=Y},setClear:function(Y){re!==Y&&(ae&&(Y=1-Y),s.clearDepth(Y),re=Y)},reset:function(){A=!1,he=null,Ee=null,re=null,ae=!1}}}function i(){let A=!1,ae=null,he=null,Ee=null,re=null,Y=null,Me=null,Ve=null,_t=null;return{setTest:function(at){A||(at?te(s.STENCIL_TEST):xe(s.STENCIL_TEST))},setMask:function(at){ae!==at&&!A&&(s.stencilMask(at),ae=at)},setFunc:function(at,Pi,Wn){(he!==at||Ee!==Pi||re!==Wn)&&(s.stencilFunc(at,Pi,Wn),he=at,Ee=Pi,re=Wn)},setOp:function(at,Pi,Wn){(Y!==at||Me!==Pi||Ve!==Wn)&&(s.stencilOp(at,Pi,Wn),Y=at,Me=Pi,Ve=Wn)},setLocked:function(at){A=at},setClear:function(at){_t!==at&&(s.clearStencil(at),_t=at)},reset:function(){A=!1,ae=null,he=null,Ee=null,re=null,Y=null,Me=null,Ve=null,_t=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,f={},P={},h=new WeakMap,d=[],p=null,_=!1,m=null,u=null,y=null,x=null,g=null,S=null,v=null,N=new Te(0,0,0),w=0,b=!1,T=null,U=null,C=null,k=null,V=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,ne=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=ne>=1):F.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=ne>=2);let Pe=null,_e={},ye=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),et=new Ze().fromArray(ye),lt=new Ze().fromArray(Fe);function tt(A,ae,he,Ee){let re=new Uint8Array(4),Y=s.createTexture();s.bindTexture(A,Y),s.texParameteri(A,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(A,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Me=0;Me<he;Me++)A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY?s.texImage3D(ae,0,s.RGBA,1,1,Ee,0,s.RGBA,s.UNSIGNED_BYTE,re):s.texImage2D(ae+Me,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,re);return Y}let D={};D[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),D[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),D[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(s.DEPTH_TEST),o.setFunc(as),W(!1),q(df),te(s.CULL_FACE),ee(vi);function te(A){f[A]!==!0&&(s.enable(A),f[A]=!0)}function xe(A){f[A]!==!1&&(s.disable(A),f[A]=!1)}function we(A,ae){return P[A]!==ae?(s.bindFramebuffer(A,ae),P[A]=ae,A===s.DRAW_FRAMEBUFFER&&(P[s.FRAMEBUFFER]=ae),A===s.FRAMEBUFFER&&(P[s.DRAW_FRAMEBUFFER]=ae),!0):!1}function ve(A,ae){let he=d,Ee=!1;if(A){he=h.get(ae),he===void 0&&(he=[],h.set(ae,he));let re=A.textures;if(he.length!==re.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Y=0,Me=re.length;Y<Me;Y++)he[Y]=s.COLOR_ATTACHMENT0+Y;he.length=re.length,Ee=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,Ee=!0);Ee&&s.drawBuffers(he)}function Be(A){return p!==A?(s.useProgram(A),p=A,!0):!1}let mt={[Li]:s.FUNC_ADD,[Dh]:s.FUNC_SUBTRACT,[qh]:s.FUNC_REVERSE_SUBTRACT};mt[Wh]=s.MIN,mt[Bh]=s.MAX;let O={[jh]:s.ZERO,[Yh]:s.ONE,[Zh]:s.SRC_COLOR,[ba]:s.SRC_ALPHA,[rd]:s.SRC_ALPHA_SATURATE,[id]:s.DST_COLOR,[td]:s.DST_ALPHA,[ed]:s.ONE_MINUS_SRC_COLOR,[Ia]:s.ONE_MINUS_SRC_ALPHA,[sd]:s.ONE_MINUS_DST_COLOR,[nd]:s.ONE_MINUS_DST_ALPHA,[od]:s.CONSTANT_COLOR,[ad]:s.ONE_MINUS_CONSTANT_COLOR,[ld]:s.CONSTANT_ALPHA,[cd]:s.ONE_MINUS_CONSTANT_ALPHA};function ee(A,ae,he,Ee,re,Y,Me,Ve,_t,at){if(A===vi){_===!0&&(xe(s.BLEND),_=!1);return}if(_===!1&&(te(s.BLEND),_=!0),A!==Qh){if(A!==m||at!==b){if((u!==Li||g!==Li)&&(s.blendEquation(s.FUNC_ADD),u=Li,g=Li),at)switch(A){case os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uf:s.blendFunc(s.ONE,s.ONE);break;case pf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case uf:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case pf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}y=null,x=null,S=null,v=null,N.set(0,0,0),w=0,m=A,b=at}return}re=re||ae,Y=Y||he,Me=Me||Ee,(ae!==u||re!==g)&&(s.blendEquationSeparate(mt[ae],mt[re]),u=ae,g=re),(he!==y||Ee!==x||Y!==S||Me!==v)&&(s.blendFuncSeparate(O[he],O[Ee],O[Y],O[Me]),y=he,x=Ee,S=Y,v=Me),(Ve.equals(N)===!1||_t!==w)&&(s.blendColor(Ve.r,Ve.g,Ve.b,_t),N.copy(Ve),w=_t),m=A,b=!1}function j(A,ae){A.side===Tt?xe(s.CULL_FACE):te(s.CULL_FACE);let he=A.side===nn;ae&&(he=!he),W(he),A.blending===os&&A.transparent===!1?ee(vi):ee(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),r.setMask(A.colorWrite);let Ee=A.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ie(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function W(A){T!==A&&(A?s.frontFace(s.CW):s.frontFace(s.CCW),T=A)}function q(A){A!==Vh?(te(s.CULL_FACE),A!==U&&(A===df?s.cullFace(s.BACK):A===Fh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xe(s.CULL_FACE),U=A}function ce(A){A!==C&&(L&&s.lineWidth(A),C=A)}function ie(A,ae,he){A?(te(s.POLYGON_OFFSET_FILL),(k!==ae||V!==he)&&(s.polygonOffset(ae,he),k=ae,V=he)):xe(s.POLYGON_OFFSET_FILL)}function fe(A){A?te(s.SCISSOR_TEST):xe(s.SCISSOR_TEST)}function Xe(A){A===void 0&&(A=s.TEXTURE0+H-1),Pe!==A&&(s.activeTexture(A),Pe=A)}function Ge(A,ae,he){he===void 0&&(Pe===null?he=s.TEXTURE0+H-1:he=Pe);let Ee=_e[he];Ee===void 0&&(Ee={type:void 0,texture:void 0},_e[he]=Ee),(Ee.type!==A||Ee.texture!==ae)&&(Pe!==he&&(s.activeTexture(he),Pe=he),s.bindTexture(A,ae||D[A]),Ee.type=A,Ee.texture=ae)}function R(){let A=_e[Pe];A!==void 0&&A.type!==void 0&&(s.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function X(){try{s.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Z(){try{s.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Q(){try{s.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Re(){try{s.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function le(){try{s.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function be(){try{s.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ie(){try{s.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function se(){try{s.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function me(A){et.equals(A)===!1&&(s.scissor(A.x,A.y,A.z,A.w),et.copy(A))}function ze(A){lt.equals(A)===!1&&(s.viewport(A.x,A.y,A.z,A.w),lt.copy(A))}function Ne(A,ae){let he=c.get(ae);he===void 0&&(he=new WeakMap,c.set(ae,he));let Ee=he.get(A);Ee===void 0&&(Ee=s.getUniformBlockIndex(ae,A.name),he.set(A,Ee))}function ue(A,ae){let Ee=c.get(ae).get(A);l.get(ae)!==Ee&&(s.uniformBlockBinding(ae,Ee,A.__bindingPointIndex),l.set(ae,Ee))}function De(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},Pe=null,_e={},P={},h=new WeakMap,d=[],p=null,_=!1,m=null,u=null,y=null,x=null,g=null,S=null,v=null,N=new Te(0,0,0),w=0,b=!1,T=null,U=null,C=null,k=null,V=null,et.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:xe,bindFramebuffer:we,drawBuffers:ve,useProgram:Be,setBlending:ee,setMaterial:j,setFlipSided:W,setCullFace:q,setLineWidth:ce,setPolygonOffset:ie,setScissorTest:fe,activeTexture:Xe,bindTexture:Ge,unbindTexture:R,compressedTexImage2D:E,compressedTexImage3D:z,texImage2D:Ie,texImage3D:se,updateUBOMapping:Ne,uniformBlockBinding:ue,texStorage2D:le,texStorage3D:be,texSubImage2D:X,texSubImage3D:Z,compressedTexSubImage2D:Q,compressedTexSubImage3D:Re,scissor:me,viewport:ze,reset:De}}function ug(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new B,f=new WeakMap,P,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,E){return d?new OffscreenCanvas(R,E):Bs("canvas")}function _(R,E,z){let X=1,Z=Ge(R);if((Z.width>z||Z.height>z)&&(X=z/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(X*Z.width),Re=Math.floor(X*Z.height);P===void 0&&(P=p(Q,Re));let le=E?p(Q,Re):P;return le.width=Q,le.height=Re,le.getContext("2d").drawImage(R,0,0,Q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Q+"x"+Re+")."),le}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function m(R){return R.generateMipmaps}function u(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(R,E,z,X,Z=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=E;if(E===s.RED&&(z===s.FLOAT&&(Q=s.R32F),z===s.HALF_FLOAT&&(Q=s.R16F),z===s.UNSIGNED_BYTE&&(Q=s.R8)),E===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.R8UI),z===s.UNSIGNED_SHORT&&(Q=s.R16UI),z===s.UNSIGNED_INT&&(Q=s.R32UI),z===s.BYTE&&(Q=s.R8I),z===s.SHORT&&(Q=s.R16I),z===s.INT&&(Q=s.R32I)),E===s.RG&&(z===s.FLOAT&&(Q=s.RG32F),z===s.HALF_FLOAT&&(Q=s.RG16F),z===s.UNSIGNED_BYTE&&(Q=s.RG8)),E===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.RG8UI),z===s.UNSIGNED_SHORT&&(Q=s.RG16UI),z===s.UNSIGNED_INT&&(Q=s.RG32UI),z===s.BYTE&&(Q=s.RG8I),z===s.SHORT&&(Q=s.RG16I),z===s.INT&&(Q=s.RG32I)),E===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),z===s.UNSIGNED_INT&&(Q=s.RGB32UI),z===s.BYTE&&(Q=s.RGB8I),z===s.SHORT&&(Q=s.RGB16I),z===s.INT&&(Q=s.RGB32I)),E===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),z===s.UNSIGNED_INT&&(Q=s.RGBA32UI),z===s.BYTE&&(Q=s.RGBA8I),z===s.SHORT&&(Q=s.RGBA16I),z===s.INT&&(Q=s.RGBA32I)),E===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),E===s.RGBA){let Re=Z?Vr:Ye.getTransfer(X);z===s.FLOAT&&(Q=s.RGBA32F),z===s.HALF_FLOAT&&(Q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Q=Re===ft?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(R,E){let z;return R?E===null||E===qi||E===dr?z=s.DEPTH24_STENCIL8:E===Rn?z=s.DEPTH32F_STENCIL8:E===hr&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qi||E===dr?z=s.DEPTH_COMPONENT24:E===Rn?z=s.DEPTH_COMPONENT32F:E===hr&&(z=s.DEPTH_COMPONENT16),z}function S(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Xt&&R.minFilter!==Zt?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function v(R){let E=R.target;E.removeEventListener("dispose",v),w(E),E.isVideoTexture&&f.delete(E)}function N(R){let E=R.target;E.removeEventListener("dispose",N),T(E)}function w(R){let E=n.get(R);if(E.__webglInit===void 0)return;let z=R.source,X=h.get(z);if(X){let Z=X[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(R),Object.keys(X).length===0&&h.delete(z)}n.remove(R)}function b(R){let E=n.get(R);s.deleteTexture(E.__webglTexture);let z=R.source,X=h.get(z);delete X[E.__cacheKey],o.memory.textures--}function T(R){let E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let Z=0;Z<E.__webglFramebuffer[X].length;Z++)s.deleteFramebuffer(E.__webglFramebuffer[X][Z]);else s.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)s.deleteFramebuffer(E.__webglFramebuffer[X]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let z=R.textures;for(let X=0,Z=z.length;X<Z;X++){let Q=n.get(z[X]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(z[X])}n.remove(R)}let U=0;function C(){U=0}function k(){let R=U;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),U+=1,R}function V(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function H(R,E){let z=n.get(R);if(R.isVideoTexture&&fe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(z,R,E);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+E)}function L(R,E){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){D(z,R,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+E)}function ne(R,E){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){D(z,R,E);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+E)}function F(R,E){let z=n.get(R);if(R.version>0&&z.__version!==R.version){te(z,R,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+E)}let Pe={[Kn]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[qs]:s.MIRRORED_REPEAT},_e={[Xt]:s.NEAREST,[rl]:s.NEAREST_MIPMAP_NEAREST,[Ts]:s.NEAREST_MIPMAP_LINEAR,[Zt]:s.LINEAR,[Pr]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},ye={[Sd]:s.NEVER,[Nd]:s.ALWAYS,[vd]:s.LESS,[Rf]:s.LEQUAL,[bd]:s.EQUAL,[Rd]:s.GEQUAL,[Id]:s.GREATER,[Md]:s.NOTEQUAL};function Fe(R,E){if(E.type===Rn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Zt||E.magFilter===Pr||E.magFilter===Ts||E.magFilter===Xn||E.minFilter===Zt||E.minFilter===Pr||E.minFilter===Ts||E.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Pe[E.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Pe[E.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Pe[E.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,_e[E.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,_e[E.minFilter]),E.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ye[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xt||E.minFilter!==Ts&&E.minFilter!==Xn||E.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function et(R,E){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",v));let X=E.source,Z=h.get(X);Z===void 0&&(Z={},h.set(X,Z));let Q=V(E);if(Q!==R.__cacheKey){Z[Q]===void 0&&(Z[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Z[Q].usedTimes++;let Re=Z[R.__cacheKey];Re!==void 0&&(Z[R.__cacheKey].usedTimes--,Re.usedTimes===0&&b(E)),R.__cacheKey=Q,R.__webglTexture=Z[Q].texture}return z}function lt(R,E,z){return Math.floor(Math.floor(R/z)/E)}function tt(R,E,z,X){let Q=R.updateRanges;if(Q.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,z,X,E.data);else{Q.sort((se,me)=>se.start-me.start);let Re=0;for(let se=1;se<Q.length;se++){let me=Q[Re],ze=Q[se],Ne=me.start+me.count,ue=lt(ze.start,E.width,4),De=lt(me.start,E.width,4);ze.start<=Ne+1&&ue===De&&lt(ze.start+ze.count-1,E.width,4)===ue?me.count=Math.max(me.count,ze.start+ze.count-me.start):(++Re,Q[Re]=ze)}Q.length=Re+1;let le=s.getParameter(s.UNPACK_ROW_LENGTH),be=s.getParameter(s.UNPACK_SKIP_PIXELS),Ie=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let se=0,me=Q.length;se<me;se++){let ze=Q[se],Ne=Math.floor(ze.start/4),ue=Math.ceil(ze.count/4),De=Ne%E.width,A=Math.floor(Ne/E.width),ae=ue,he=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,De),s.pixelStorei(s.UNPACK_SKIP_ROWS,A),t.texSubImage2D(s.TEXTURE_2D,0,De,A,ae,he,z,X,E.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,le),s.pixelStorei(s.UNPACK_SKIP_PIXELS,be),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ie)}}function D(R,E,z){let X=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=s.TEXTURE_3D);let Z=et(R,E),Q=E.source;t.bindTexture(X,R.__webglTexture,s.TEXTURE0+z);let Re=n.get(Q);if(Q.version!==Re.__version||Z===!0){t.activeTexture(s.TEXTURE0+z);let le=Ye.getPrimaries(Ye.workingColorSpace),be=E.colorSpace===Ii?null:Ye.getPrimaries(E.colorSpace),Ie=E.colorSpace===Ii||le===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let se=_(E.image,!1,i.maxTextureSize);se=Xe(E,se);let me=r.convert(E.format,E.colorSpace),ze=r.convert(E.type),Ne=x(E.internalFormat,me,ze,E.colorSpace,E.isVideoTexture);Fe(X,E);let ue,De=E.mipmaps,A=E.isVideoTexture!==!0,ae=Re.__version===void 0||Z===!0,he=Q.dataReady,Ee=S(E,se);if(E.isDepthTexture)Ne=g(E.format===ur,E.type),ae&&(A?t.texStorage2D(s.TEXTURE_2D,1,Ne,se.width,se.height):t.texImage2D(s.TEXTURE_2D,0,Ne,se.width,se.height,0,me,ze,null));else if(E.isDataTexture)if(De.length>0){A&&ae&&t.texStorage2D(s.TEXTURE_2D,Ee,Ne,De[0].width,De[0].height);for(let re=0,Y=De.length;re<Y;re++)ue=De[re],A?he&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,ue.width,ue.height,me,ze,ue.data):t.texImage2D(s.TEXTURE_2D,re,Ne,ue.width,ue.height,0,me,ze,ue.data);E.generateMipmaps=!1}else A?(ae&&t.texStorage2D(s.TEXTURE_2D,Ee,Ne,se.width,se.height),he&&tt(E,se,me,ze)):t.texImage2D(s.TEXTURE_2D,0,Ne,se.width,se.height,0,me,ze,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){A&&ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ee,Ne,De[0].width,De[0].height,se.depth);for(let re=0,Y=De.length;re<Y;re++)if(ue=De[re],E.format!==yn)if(me!==null)if(A){if(he)if(E.layerUpdates.size>0){let Me=Jf(ue.width,ue.height,E.format,E.type);for(let Ve of E.layerUpdates){let _t=ue.data.subarray(Ve*Me/ue.data.BYTES_PER_ELEMENT,(Ve+1)*Me/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,Ve,ue.width,ue.height,1,me,_t)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,ue.width,ue.height,se.depth,me,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,Ne,ue.width,ue.height,se.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?he&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,ue.width,ue.height,se.depth,me,ze,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,Ne,ue.width,ue.height,se.depth,0,me,ze,ue.data)}else{A&&ae&&t.texStorage2D(s.TEXTURE_2D,Ee,Ne,De[0].width,De[0].height);for(let re=0,Y=De.length;re<Y;re++)ue=De[re],E.format!==yn?me!==null?A?he&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,ue.width,ue.height,me,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,re,Ne,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?he&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,ue.width,ue.height,me,ze,ue.data):t.texImage2D(s.TEXTURE_2D,re,Ne,ue.width,ue.height,0,me,ze,ue.data)}else if(E.isDataArrayTexture)if(A){if(ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ee,Ne,se.width,se.height,se.depth),he)if(E.layerUpdates.size>0){let re=Jf(se.width,se.height,E.format,E.type);for(let Y of E.layerUpdates){let Me=se.data.subarray(Y*re/se.data.BYTES_PER_ELEMENT,(Y+1)*re/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,se.width,se.height,1,me,ze,Me)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,ze,se.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,se.width,se.height,se.depth,0,me,ze,se.data);else if(E.isData3DTexture)A?(ae&&t.texStorage3D(s.TEXTURE_3D,Ee,Ne,se.width,se.height,se.depth),he&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,ze,se.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,se.width,se.height,se.depth,0,me,ze,se.data);else if(E.isFramebufferTexture){if(ae)if(A)t.texStorage2D(s.TEXTURE_2D,Ee,Ne,se.width,se.height);else{let re=se.width,Y=se.height;for(let Me=0;Me<Ee;Me++)t.texImage2D(s.TEXTURE_2D,Me,Ne,re,Y,0,me,ze,null),re>>=1,Y>>=1}}else if(De.length>0){if(A&&ae){let re=Ge(De[0]);t.texStorage2D(s.TEXTURE_2D,Ee,Ne,re.width,re.height)}for(let re=0,Y=De.length;re<Y;re++)ue=De[re],A?he&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,me,ze,ue):t.texImage2D(s.TEXTURE_2D,re,Ne,me,ze,ue);E.generateMipmaps=!1}else if(A){if(ae){let re=Ge(se);t.texStorage2D(s.TEXTURE_2D,Ee,Ne,re.width,re.height)}he&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,ze,se)}else t.texImage2D(s.TEXTURE_2D,0,Ne,me,ze,se);m(E)&&u(X),Re.__version=Q.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function te(R,E,z){if(E.image.length!==6)return;let X=et(R,E),Z=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);let Q=n.get(Z);if(Z.version!==Q.__version||X===!0){t.activeTexture(s.TEXTURE0+z);let Re=Ye.getPrimaries(Ye.workingColorSpace),le=E.colorSpace===Ii?null:Ye.getPrimaries(E.colorSpace),be=E.colorSpace===Ii||Re===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ie=E.isCompressedTexture||E.image[0].isCompressedTexture,se=E.image[0]&&E.image[0].isDataTexture,me=[];for(let Y=0;Y<6;Y++)!Ie&&!se?me[Y]=_(E.image[Y],!0,i.maxCubemapSize):me[Y]=se?E.image[Y].image:E.image[Y],me[Y]=Xe(E,me[Y]);let ze=me[0],Ne=r.convert(E.format,E.colorSpace),ue=r.convert(E.type),De=x(E.internalFormat,Ne,ue,E.colorSpace),A=E.isVideoTexture!==!0,ae=Q.__version===void 0||X===!0,he=Z.dataReady,Ee=S(E,ze);Fe(s.TEXTURE_CUBE_MAP,E);let re;if(Ie){A&&ae&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ee,De,ze.width,ze.height);for(let Y=0;Y<6;Y++){re=me[Y].mipmaps;for(let Me=0;Me<re.length;Me++){let Ve=re[Me];E.format!==yn?Ne!==null?A?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me,0,0,Ve.width,Ve.height,Ne,Ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me,De,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me,0,0,Ve.width,Ve.height,Ne,ue,Ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me,De,Ve.width,Ve.height,0,Ne,ue,Ve.data)}}}else{if(re=E.mipmaps,A&&ae){re.length>0&&Ee++;let Y=Ge(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ee,De,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(se){A?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,me[Y].width,me[Y].height,Ne,ue,me[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,De,me[Y].width,me[Y].height,0,Ne,ue,me[Y].data);for(let Me=0;Me<re.length;Me++){let _t=re[Me].image[Y].image;A?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me+1,0,0,_t.width,_t.height,Ne,ue,_t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me+1,De,_t.width,_t.height,0,Ne,ue,_t.data)}}else{A?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ne,ue,me[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,De,Ne,ue,me[Y]);for(let Me=0;Me<re.length;Me++){let Ve=re[Me];A?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me+1,0,0,Ne,ue,Ve.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Me+1,De,Ne,ue,Ve.image[Y])}}}m(E)&&u(s.TEXTURE_CUBE_MAP),Q.__version=Z.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function xe(R,E,z,X,Z,Q){let Re=r.convert(z.format,z.colorSpace),le=r.convert(z.type),be=x(z.internalFormat,Re,le,z.colorSpace),Ie=n.get(E),se=n.get(z);if(se.__renderTarget=E,!Ie.__hasExternalTextures){let me=Math.max(1,E.width>>Q),ze=Math.max(1,E.height>>Q);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,Q,be,me,ze,E.depth,0,Re,le,null):t.texImage2D(Z,Q,be,me,ze,0,Re,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ie(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,Z,se.__webglTexture,0,ce(E)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,Z,se.__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(R,E,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),E.depthBuffer){let X=E.depthTexture,Z=X&&X.isDepthTexture?X.type:null,Q=g(E.stencilBuffer,Z),Re=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=ce(E);ie(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,Q,E.width,E.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,Q,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Q,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,R)}else{let X=E.textures;for(let Z=0;Z<X.length;Z++){let Q=X[Z],Re=r.convert(Q.format,Q.colorSpace),le=r.convert(Q.type),be=x(Q.internalFormat,Re,le,Q.colorSpace),Ie=ce(E);z&&ie(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,be,E.width,E.height):ie(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie,be,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,be,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(E.depthTexture);X.__renderTarget=E,(!X.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);let Z=X.__webglTexture,Q=ce(E);if(E.depthTexture.format===Ws)ie(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(E.depthTexture.format===ur)ie(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Be(R){let E=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let X=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=X}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let X=R.texture.mipmaps;X&&X.length>0?ve(E.__webglFramebuffer[0],R):ve(E.__webglFramebuffer,R)}else if(z){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=s.createRenderbuffer(),we(E.__webglDepthbuffer[X],R,!1);else{let Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,Q)}}else{let X=R.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),we(E.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,Q)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(R,E,z){let X=n.get(R);E!==void 0&&xe(X.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Be(R)}function O(R){let E=R.texture,z=n.get(R),X=n.get(E);R.addEventListener("dispose",N);let Z=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Re=Z.length>1;if(Re||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=E.version,o.memory.textures++),Q){z.__webglFramebuffer=[];for(let le=0;le<6;le++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[le]=[];for(let be=0;be<E.mipmaps.length;be++)z.__webglFramebuffer[le][be]=s.createFramebuffer()}else z.__webglFramebuffer[le]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let le=0;le<E.mipmaps.length;le++)z.__webglFramebuffer[le]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Re)for(let le=0,be=Z.length;le<be;le++){let Ie=n.get(Z[le]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&ie(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let le=0;le<Z.length;le++){let be=Z[le];z.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[le]);let Ie=r.convert(be.format,be.colorSpace),se=r.convert(be.type),me=x(be.internalFormat,Ie,se,be.colorSpace,R.isXRRenderTarget===!0),ze=ce(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,ze,me,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,z.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),we(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,E);for(let le=0;le<6;le++)if(E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)xe(z.__webglFramebuffer[le][be],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,be);else xe(z.__webglFramebuffer[le],R,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(E)&&u(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let le=0,be=Z.length;le<be;le++){let Ie=Z[le],se=n.get(Ie),me=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,se.__webglTexture),Fe(me,Ie),xe(z.__webglFramebuffer,R,Ie,s.COLOR_ATTACHMENT0+le,me,0),m(Ie)&&u(me)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,X.__webglTexture),Fe(le,E),E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)xe(z.__webglFramebuffer[be],R,E,s.COLOR_ATTACHMENT0,le,be);else xe(z.__webglFramebuffer,R,E,s.COLOR_ATTACHMENT0,le,0);m(E)&&u(le),t.unbindTexture()}R.depthBuffer&&Be(R)}function ee(R){let E=R.textures;for(let z=0,X=E.length;z<X;z++){let Z=E[z];if(m(Z)){let Q=y(R),Re=n.get(Z).__webglTexture;t.bindTexture(Q,Re),u(Q),t.unbindTexture()}}}let j=[],W=[];function q(R){if(R.samples>0){if(ie(R)===!1){let E=R.textures,z=R.width,X=R.height,Z=s.COLOR_BUFFER_BIT,Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(R),le=E.length>1;if(le)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let be=R.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ie]);let se=n.get(E[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,se,0)}s.blitFramebuffer(0,0,z,X,0,0,z,X,Z,s.NEAREST),l===!0&&(j.length=0,W.length=0,j.push(s.COLOR_ATTACHMENT0+Ie),R.depthBuffer&&R.resolveDepthBuffer===!1&&(j.push(Q),W.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,W)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Ie]);let se=n.get(E[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,se,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function ce(R){return Math.min(i.maxSamples,R.samples)}function ie(R){let E=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function fe(R){let E=o.render.frame;f.get(R)!==E&&(f.set(R,E),R.update())}function Xe(R,E){let z=R.colorSpace,X=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Vt&&z!==Ii&&(Ye.getTransfer(z)===ft?(X!==yn||Z!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=C,this.setTexture2D=H,this.setTexture2DArray=L,this.setTexture3D=ne,this.setTextureCube=F,this.rebindTextures=mt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ie}function pg(s,e){function t(n,i=Ii){let r,o=Ye.getTransfer(i);if(n===Vn)return s.UNSIGNED_BYTE;if(n===al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ef)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Tf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return s.BYTE;if(n===yf)return s.SHORT;if(n===hr)return s.UNSIGNED_SHORT;if(n===ol)return s.INT;if(n===qi)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===Wi)return s.HALF_FLOAT;if(n===Sf)return s.ALPHA;if(n===vf)return s.RGB;if(n===yn)return s.RGBA;if(n===Ws)return s.DEPTH_COMPONENT;if(n===ur)return s.DEPTH_STENCIL;if(n===cl)return s.RED;if(n===fl)return s.RED_INTEGER;if(n===bf)return s.RG;if(n===Pl)return s.RG_INTEGER;if(n===hl)return s.RGBA_INTEGER;if(n===wo||n===Oo||n===Uo||n===Ao)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===ul||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===gl||n===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===gl)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===El||n===Tl||n===Sl||n===vl||n===bl||n===Il||n===Ml||n===Rl||n===Nl||n===wl||n===Ol||n===Ul||n===Al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===$l||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===Kl||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function xg(s,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Uf(s)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function i(m,u,y,x,g){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),P(m,u)):u.isMeshPhongMaterial?(r(m,u),f(m,u)):u.isMeshStandardMaterial?(r(m,u),h(m,u),u.isMeshPhysicalMaterial&&d(m,u,g)):u.isMeshMatcapMaterial?(r(m,u),p(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,y,x):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===nn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===nn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=e.get(u),x=y.envMap,g=y.envMapRotation;x&&(m.envMap.value=x,bs.copy(g),bs.x*=-1,bs.y*=-1,bs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),m.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(bs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,y,x){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=x*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function P(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function h(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,y){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===nn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){let y=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function yg(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let g=x.program;n.uniformBlockBinding(y,g)}function c(y,x){let g=i[y.id];g===void 0&&(p(y),g=f(y),i[y.id]=g,y.addEventListener("dispose",m));let S=x.program;n.updateUBOMapping(y,S);let v=e.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function f(y){let x=P();y.__bindingPointIndex=x;let g=s.createBuffer(),S=y.__size,v=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,g),s.bufferData(s.UNIFORM_BUFFER,S,v),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,g),g}function P(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let x=i[y.id],g=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let v=0,N=g.length;v<N;v++){let w=Array.isArray(g[v])?g[v]:[g[v]];for(let b=0,T=w.length;b<T;b++){let U=w[b];if(d(U,v,b,S)===!0){let C=U.__offset,k=Array.isArray(U.value)?U.value:[U.value],V=0;for(let H=0;H<k.length;H++){let L=k[H],ne=_(L);typeof L=="number"||typeof L=="boolean"?(U.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,C+V,U.__data)):L.isMatrix3?(U.__data[0]=L.elements[0],U.__data[1]=L.elements[1],U.__data[2]=L.elements[2],U.__data[3]=0,U.__data[4]=L.elements[3],U.__data[5]=L.elements[4],U.__data[6]=L.elements[5],U.__data[7]=0,U.__data[8]=L.elements[6],U.__data[9]=L.elements[7],U.__data[10]=L.elements[8],U.__data[11]=0):(L.toArray(U.__data,V),V+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,g,S){let v=y.value,N=x+"_"+g;if(S[N]===void 0)return typeof v=="number"||typeof v=="boolean"?S[N]=v:S[N]=v.clone(),!0;{let w=S[N];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[N]=v,!0}else if(w.equals(v)===!1)return w.copy(v),!0}return!1}function p(y){let x=y.uniforms,g=0,S=16;for(let N=0,w=x.length;N<w;N++){let b=Array.isArray(x[N])?x[N]:[x[N]];for(let T=0,U=b.length;T<U;T++){let C=b[T],k=Array.isArray(C.value)?C.value:[C.value];for(let V=0,H=k.length;V<H;V++){let L=k[V],ne=_(L),F=g%S,Pe=F%ne.boundary,_e=F+Pe;g+=Pe,_e!==0&&S-_e<ne.storage&&(g+=S-_e),C.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=g,g+=ne.storage}}}let v=g%S;return v>0&&(g+=S-v),y.__size=g,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let g=o.indexOf(x.__bindingPointIndex);o.splice(g,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function u(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:u}}var q3,W3,B3,j3,Y3,Z3,em,tm,nm,im,sm,rm,om,am,lm,cm,fm,Pm,hm,dm,um,pm,mm,_m,gm,xm,ym,Em,Tm,Sm,vm,bm,Im,Mm,Rm,Nm,wm,Om,Um,Am,Cm,$m,Jm,zm,km,Km,Gm,Lm,Xm,Vm,Fm,Hm,Qm,Dm,qm,Wm,Bm,jm,Ym,Zm,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,f1,P1,h1,d1,u1,p1,m1,_1,g1,x1,y1,E1,T1,S1,v1,b1,I1,M1,R1,N1,w1,O1,U1,A1,C1,$1,J1,z1,k1,K1,G1,L1,X1,V1,F1,H1,Q1,D1,q1,W1,B1,j1,Y1,Z1,e9,t9,n9,i9,s9,r9,o9,a9,l9,c9,f9,P9,h9,d9,u9,p9,m9,_9,g9,x9,y9,E9,T9,S9,v9,b9,I9,qe,de,ai,Xl,vs,M9,_r,Kd,Ms,kf,Gd,Kf,Gf,Lf,Xf,Is,mr,Ld,C9,Hl,cu,Hd,fu,Pu,hu,Qd,Dd,qd,Wd,Bd,Ff,Hf,Qf,Vf,gr,O_,U_,Zd,Fl,L_,X_,F_,Y_,qf,Wf,rg,cg,fg,hg,mg,_g,Bf,jf,bs,gg,Ql,Nn=Je(()=>{zf();zf();q3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W3=`#ifdef USE_ALPHAHASH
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
#endif`,B3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,Dm=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`#ifdef USE_MORPHTARGETS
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
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U1=`float getShadowMask() {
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
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`#include <common>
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
}`,e9=`#if DEPTH_PACKING == 3200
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
}`,t9=`#define DISTANCE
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
}`,n9=`#define DISTANCE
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
}`,i9=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s9=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r9=`uniform float scale;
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
}`,o9=`uniform vec3 diffuse;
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
}`,a9=`#include <common>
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
}`,l9=`uniform vec3 diffuse;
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
}`,c9=`#define LAMBERT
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
}`,f9=`#define LAMBERT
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
}`,P9=`#define MATCAP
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
}`,h9=`#define MATCAP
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
}`,d9=`#define NORMAL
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
}`,u9=`#define NORMAL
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
}`,p9=`#define PHONG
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
}`,m9=`#define PHONG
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
}`,_9=`#define STANDARD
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
}`,g9=`#define STANDARD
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
}`,x9=`#define TOON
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
}`,y9=`#define TOON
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
}`,E9=`uniform float size;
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
}`,T9=`uniform vec3 diffuse;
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
}`,S9=`#include <common>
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
}`,v9=`uniform vec3 color;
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
}`,b9=`uniform float rotation;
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
}`,I9=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:q3,alphahash_pars_fragment:W3,alphamap_fragment:B3,alphamap_pars_fragment:j3,alphatest_fragment:Y3,alphatest_pars_fragment:Z3,aomap_fragment:em,aomap_pars_fragment:tm,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:am,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:hm,color_fragment:dm,color_pars_fragment:um,color_pars_vertex:pm,color_vertex:mm,common:_m,cube_uv_reflection_fragment:gm,defaultnormal_vertex:xm,displacementmap_pars_vertex:ym,displacementmap_vertex:Em,emissivemap_fragment:Tm,emissivemap_pars_fragment:Sm,colorspace_fragment:vm,colorspace_pars_fragment:bm,envmap_fragment:Im,envmap_common_pars_fragment:Mm,envmap_pars_fragment:Rm,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:Gm,envmap_vertex:wm,fog_vertex:Om,fog_pars_vertex:Um,fog_fragment:Am,fog_pars_fragment:Cm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Jm,lights_lambert_fragment:zm,lights_lambert_pars_fragment:km,lights_pars_begin:Km,lights_toon_fragment:Lm,lights_toon_pars_fragment:Xm,lights_phong_fragment:Vm,lights_phong_pars_fragment:Fm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Qm,lights_fragment_begin:Dm,lights_fragment_maps:qm,lights_fragment_end:Wm,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:Zm,map_fragment:e1,map_pars_fragment:t1,map_particle_fragment:n1,map_particle_pars_fragment:i1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:r1,morphinstance_vertex:o1,morphcolor_vertex:a1,morphnormal_vertex:l1,morphtarget_pars_vertex:c1,morphtarget_vertex:f1,normal_fragment_begin:P1,normal_fragment_maps:h1,normal_pars_fragment:d1,normal_pars_vertex:u1,normal_vertex:p1,normalmap_pars_fragment:m1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:g1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:y1,opaque_fragment:E1,packing:T1,premultiplied_alpha_fragment:S1,project_vertex:v1,dithering_fragment:b1,dithering_pars_fragment:I1,roughnessmap_fragment:M1,roughnessmap_pars_fragment:R1,shadowmap_pars_fragment:N1,shadowmap_pars_vertex:w1,shadowmap_vertex:O1,shadowmask_pars_fragment:U1,skinbase_vertex:A1,skinning_pars_vertex:C1,skinning_vertex:$1,skinnormal_vertex:J1,specularmap_fragment:z1,specularmap_pars_fragment:k1,tonemapping_fragment:K1,tonemapping_pars_fragment:G1,transmission_fragment:L1,transmission_pars_fragment:X1,uv_pars_fragment:V1,uv_pars_vertex:F1,uv_vertex:H1,worldpos_vertex:Q1,background_vert:D1,background_frag:q1,backgroundCube_vert:W1,backgroundCube_frag:B1,cube_vert:j1,cube_frag:Y1,depth_vert:Z1,depth_frag:e9,distanceRGBA_vert:t9,distanceRGBA_frag:n9,equirect_vert:i9,equirect_frag:s9,linedashed_vert:r9,linedashed_frag:o9,meshbasic_vert:a9,meshbasic_frag:l9,meshlambert_vert:c9,meshlambert_frag:f9,meshmatcap_vert:P9,meshmatcap_frag:h9,meshnormal_vert:d9,meshnormal_frag:u9,meshphong_vert:p9,meshphong_frag:m9,meshphysical_vert:_9,meshphysical_frag:g9,meshtoon_vert:x9,meshtoon_frag:y9,points_vert:E9,points_frag:T9,shadow_vert:S9,shadow_frag:v9,sprite_vert:b9,sprite_frag:I9},de={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ai={basic:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Te(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Wt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Wt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Te(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Wt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Wt([de.points,de.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Wt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Wt([de.common,de.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Wt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Wt([de.sprite,de.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Wt([de.common,de.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Wt([de.lights,de.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ai.physical={uniforms:Wt([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};Xl={r:0,b:0,g:0},vs=new en,M9=new Ue;_r=4,Kd=[.125,.215,.35,.446,.526,.582],Ms=20,kf=new gs,Gd=new Te,Kf=null,Gf=0,Lf=0,Xf=!1,Is=(1+Math.sqrt(5))/2,mr=1/Is,Ld=[new M(-Is,mr,0),new M(Is,mr,0),new M(-mr,0,Is),new M(mr,0,Is),new M(0,Is,-mr),new M(0,Is,mr),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)],C9=new M,Hl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=C9}=r;Kf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kf,Gf,Lf),this._renderer.xr.enabled=Xf,e.scissorTest=!1,Vl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Lf=this._renderer.getActiveMipmapLevel(),Xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Wi,format:yn,colorSpace:Vt,depthBuffer:!1},i=Xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$9(r)),this._blurMaterial=J9(r,e,t)}return i}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,kf)}_sceneToCubeUV(e,t,n,i,r){let l=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],P=this._renderer,h=P.autoClear,d=P.toneMapping;P.getClearColor(Gd),P.toneMapping=bi,P.autoClear=!1,P.state.buffers.depth.getReversed()&&(P.setRenderTarget(i),P.clearDepth(),P.setRenderTarget(null));let _=new qt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new rt(new cn,_),u=!1,y=e.background;y?y.isColor&&(_.color.copy(y),e.background=null,u=!0):(_.color.copy(Gd),u=!0);for(let x=0;x<6;x++){let g=x%3;g===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[x],r.y,r.z)):g===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[x]));let S=this._cubeSize;Vl(i,g*S,x>2?S:0,S,S),P.setRenderTarget(i),u&&P.render(m,l),P.render(e,l)}m.geometry.dispose(),m.material.dispose(),P.toneMapping=d,P.autoClear=h,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ys||e.mapping===Es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Vl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,kf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ld[(i-r-1)%Ld.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,P=new rt(this._lodPlanes[i],c),h=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ms-1),_=r/p,m=isFinite(r)?1+Math.floor(f*_):Ms;m>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let u=[],y=0;for(let N=0;N<Ms;++N){let w=N/_,b=Math.exp(-w*w/2);u.push(b),N===0?y+=b:N<m&&(y+=2*b)}for(let N=0;N<u.length;N++)u[N]=u[N]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=u,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:x}=this;h.dTheta.value=p,h.mipInt.value=x-n;let g=this._sizeLods[i],S=3*g*(i>x-_r?i-x+_r:0),v=4*(this._cubeSize-g);Vl(t,S,v,3*g,2*g),l.setRenderTarget(t),l.render(P,kf)}};cu=new At,Hd=new io(1,1),fu=new Hr,Pu=new wa,hu=new Wr,Qd=[],Dd=[],qd=new Float32Array(16),Wd=new Float32Array(9),Bd=new Float32Array(4);Ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c_(t.type)}},Hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N_(t.type)}},Qf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Vf=/(\w+)(\])?(\[|\.)?/g;gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);w_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};O_=37297,U_=0;Zd=new Qe;Fl=new M;L_=/^[ \t]*#include +<([\w\d./]+)>/gm;X_=new Map;F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Y_=0,qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wf(e),t.set(e,n)),n}},Wf=class{constructor(e){this.id=Y_++,this.code=e,this.usedTimes=0}};rg=0;cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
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
}`;hg={[Ba]:ja,[Ya]:tl,[Za]:nl,[as]:el,[ja]:Ba,[tl]:Ya,[nl]:Za,[el]:as};mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_g=`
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

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new so(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:mg,fragmentShader:_g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jf=class extends Zn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,P=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Bf,u={},y=t.getContextAttributes(),x=null,g=null,S=[],v=[],N=new B,w=null,b=new Nt;b.viewport=new Ze;let T=new Nt;T.viewport=new Ze;let U=[b,T],C=new Wa,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let te=S[D];return te===void 0&&(te=new er,S[D]=te),te.getTargetRaySpace()},this.getControllerGrip=function(D){let te=S[D];return te===void 0&&(te=new er,S[D]=te),te.getGripSpace()},this.getHand=function(D){let te=S[D];return te===void 0&&(te=new er,S[D]=te),te.getHandSpace()};function H(D){let te=v.indexOf(D.inputSource);if(te===-1)return;let xe=S[te];xe!==void 0&&(xe.update(D.inputSource,D.frame,c||o),xe.dispatchEvent({type:D.type,data:D.inputSource}))}function L(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",ne);for(let D=0;D<S.length;D++){let te=v[D];te!==null&&(v[D]=null,S[D].disconnect(te))}k=null,V=null,m.reset();for(let D in u)delete u[D];e.setRenderTarget(x),d=null,h=null,P=null,i=null,g=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return P===null&&_&&(P=new XRWebGLBinding(i,t)),P},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(D){if(i=D,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",L),i.addEventListener("inputsourceschange",ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(N),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,we=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=y.stencil?ur:Ws,we=y.stencil?dr:qi);let Be={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};P=this.getBinding(),h=P.createProjectionLayer(Be),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new bn(h.textureWidth,h.textureHeight,{format:yn,type:Vn,depthTexture:new io(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let xe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new bn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(D){for(let te=0;te<D.removed.length;te++){let xe=D.removed[te],we=v.indexOf(xe);we>=0&&(v[we]=null,S[we].disconnect(xe))}for(let te=0;te<D.added.length;te++){let xe=D.added[te],we=v.indexOf(xe);if(we===-1){for(let Be=0;Be<S.length;Be++)if(Be>=v.length){v.push(xe),we=Be;break}else if(v[Be]===null){v[Be]=xe,we=Be;break}if(we===-1)break}let ve=S[we];ve&&ve.connect(xe)}}let F=new M,Pe=new M;function _e(D,te,xe){F.setFromMatrixPosition(te.matrixWorld),Pe.setFromMatrixPosition(xe.matrixWorld);let we=F.distanceTo(Pe),ve=te.projectionMatrix.elements,Be=xe.projectionMatrix.elements,mt=ve[14]/(ve[10]-1),O=ve[14]/(ve[10]+1),ee=(ve[9]+1)/ve[5],j=(ve[9]-1)/ve[5],W=(ve[8]-1)/ve[0],q=(Be[8]+1)/Be[0],ce=mt*W,ie=mt*q,fe=we/(-W+q),Xe=fe*-W;if(te.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Xe),D.translateZ(fe),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),ve[10]===-1)D.projectionMatrix.copy(te.projectionMatrix),D.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ge=mt+fe,R=O+fe,E=ce-Xe,z=ie+(we-Xe),X=ee*O/R*Ge,Z=j*O/R*Ge;D.projectionMatrix.makePerspective(E,z,X,Z,Ge,R),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function ye(D,te){te===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(te.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(i===null)return;let te=D.near,xe=D.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),C.near=T.near=b.near=te,C.far=T.far=b.far=xe,(k!==C.near||V!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,V=C.far),C.layers.mask=D.layers.mask|6,b.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let we=D.parent,ve=C.cameras;ye(C,we);for(let Be=0;Be<ve.length;Be++)ye(ve[Be],we);ve.length===2?_e(C,b,T):C.projectionMatrix.copy(b.projectionMatrix),Fe(D,C,we)};function Fe(D,te,xe){xe===null?D.matrix.copy(te.matrixWorld):(D.matrix.copy(xe.matrixWorld),D.matrix.invert(),D.matrix.multiply(te.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(te.projectionMatrix),D.projectionMatrixInverse.copy(te.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=fs*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(D){l=D,h!==null&&(h.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(D){return u[D]};let et=null;function lt(D,te){if(f=te.getViewerPose(c||o),p=te,f!==null){let xe=f.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let we=!1;xe.length!==C.cameras.length&&(C.cameras.length=0,we=!0);for(let O=0;O<xe.length;O++){let ee=xe[O],j=null;if(d!==null)j=d.getViewport(ee);else{let q=P.getViewSubImage(h,ee);j=q.viewport,O===0&&(e.setRenderTargetTextures(g,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(g))}let W=U[O];W===void 0&&(W=new Nt,W.layers.enable(O),W.viewport=new Ze,U[O]=W),W.matrix.fromArray(ee.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(ee.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(j.x,j.y,j.width,j.height),O===0&&(C.matrix.copy(W.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),we===!0&&C.cameras.push(W)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){P=n.getBinding();let O=P.getDepthInformation(xe[0]);O&&O.isValid&&O.texture&&m.init(O,i.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),P=n.getBinding();for(let O=0;O<xe.length;O++){let ee=xe[O].camera;if(ee){let j=u[ee];j||(j=new so,u[ee]=j);let W=P.getCameraImage(ee);j.sourceTexture=W}}}}for(let xe=0;xe<S.length;xe++){let we=v[xe],ve=S[xe];we!==null&&ve!==void 0&&ve.update(we,te,c||o)}et&&et(D,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),p=null}let tt=new lu;tt.setAnimationLoop(lt),this.setAnimationLoop=function(D){et=D},this.dispose=function(){}}},bs=new en,gg=new Ue;Ql=class{constructor(e={}){let{canvas:t=wd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:P=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),_=new Int32Array(4),m=null,u=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,S=!1;this._outputColorSpace=Et;let v=0,N=0,w=null,b=-1,T=null,U=new Ze,C=new Ze,k=null,V=new Te(0),H=0,L=t.width,ne=t.height,F=1,Pe=null,_e=null,ye=new Ze(0,0,L,ne),Fe=new Ze(0,0,L,ne),et=!1,lt=new sr,tt=!1,D=!1,te=new Ue,xe=new M,we=new Ze,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function mt(){return w===null?F:1}let O=n;function ee(I,$){return t.getContext(I,$)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:P};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",re,!1),O===null){let $="webgl2";if(O=ee($,I),O===null)throw ee($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let j,W,q,ce,ie,fe,Xe,Ge,R,E,z,X,Z,Q,Re,le,be,Ie,se,me,ze,Ne,ue,De;function A(){j=new k9(O),j.init(),Ne=new pg(O,j),W=new O9(O,j,e,Ne),q=new dg(O,j),W.reversedDepthBuffer&&h&&q.buffers.depth.setReversed(!0),ce=new L9(O),ie=new eg,fe=new ug(O,j,q,ie,W,Ne,ce),Xe=new A9(g),Ge=new z9(g),R=new D3(O),ue=new N9(O,R),E=new K9(O,R,ce,ue),z=new V9(O,E,R,ce),se=new X9(O,W,fe),le=new U9(ie),X=new Z_(g,Xe,Ge,j,W,ue,le),Z=new xg(g,ie),Q=new ng,Re=new lg(j),Ie=new R9(g,Xe,Ge,q,z,d,l),be=new Pg(g,z,W),De=new yg(O,ce,W,q),me=new w9(O,j,ce),ze=new G9(O,j,ce),ce.programs=X.programs,g.capabilities=W,g.extensions=j,g.properties=ie,g.renderLists=Q,g.shadowMap=be,g.state=q,g.info=ce}A();let ae=new jf(g,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let I=j.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=j.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(I){I!==void 0&&(F=I,this.setSize(L,ne,!1))},this.getSize=function(I){return I.set(L,ne)},this.setSize=function(I,$,K=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=I,ne=$,t.width=Math.floor(I*F),t.height=Math.floor($*F),K===!0&&(t.style.width=I+"px",t.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(L*F,ne*F).floor()},this.setDrawingBufferSize=function(I,$,K){L=I,ne=$,F=K,t.width=Math.floor(I*K),t.height=Math.floor($*K),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(U)},this.getViewport=function(I){return I.copy(ye)},this.setViewport=function(I,$,K,G){I.isVector4?ye.set(I.x,I.y,I.z,I.w):ye.set(I,$,K,G),q.viewport(U.copy(ye).multiplyScalar(F).round())},this.getScissor=function(I){return I.copy(Fe)},this.setScissor=function(I,$,K,G){I.isVector4?Fe.set(I.x,I.y,I.z,I.w):Fe.set(I,$,K,G),q.scissor(C.copy(Fe).multiplyScalar(F).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(I){q.setScissorTest(et=I)},this.setOpaqueSort=function(I){Pe=I},this.setTransparentSort=function(I){_e=I},this.getClearColor=function(I){return I.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,K=!0){let G=0;if(I){let J=!1;if(w!==null){let oe=w.texture.format;J=oe===hl||oe===Pl||oe===fl}if(J){let oe=w.texture.type,pe=oe===Vn||oe===qi||oe===hr||oe===dr||oe===al||oe===ll,Se=Ie.getClearColor(),ge=Ie.getClearAlpha(),$e=Se.r,ke=Se.g,Oe=Se.b;pe?(p[0]=$e,p[1]=ke,p[2]=Oe,p[3]=ge,O.clearBufferuiv(O.COLOR,0,p)):(_[0]=$e,_[1]=ke,_[2]=Oe,_[3]=ge,O.clearBufferiv(O.COLOR,0,_))}else G|=O.COLOR_BUFFER_BIT}$&&(G|=O.DEPTH_BUFFER_BIT),K&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ie.dispose(),Q.dispose(),Re.dispose(),ie.dispose(),Xe.dispose(),Ge.dispose(),z.dispose(),ue.dispose(),De.dispose(),X.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Wn),ae.removeEventListener("sessionend",WP),Zi.stop()};function he(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let I=ce.autoReset,$=be.enabled,K=be.autoUpdate,G=be.needsUpdate,J=be.type;A(),ce.autoReset=I,be.enabled=$,be.autoUpdate=K,be.needsUpdate=G,be.type=J}function re(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Y(I){let $=I.target;$.removeEventListener("dispose",Y),Me($)}function Me(I){Ve(I),ie.remove(I)}function Ve(I){let $=ie.get(I).programs;$!==void 0&&($.forEach(function(K){X.releaseProgram(K)}),I.isShaderMaterial&&X.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,K,G,J,oe){$===null&&($=ve);let pe=J.isMesh&&J.matrixWorld.determinant()<0,Se=u0(I,$,K,G,J);q.setMaterial(G,pe);let ge=K.index,$e=1;if(G.wireframe===!0){if(ge=E.getWireframeAttribute(K),ge===void 0)return;$e=2}let ke=K.drawRange,Oe=K.attributes.position,je=ke.start*$e,Pt=(ke.start+ke.count)*$e;oe!==null&&(je=Math.max(je,oe.start*$e),Pt=Math.min(Pt,(oe.start+oe.count)*$e)),ge!==null?(je=Math.max(je,0),Pt=Math.min(Pt,ge.count)):Oe!=null&&(je=Math.max(je,0),Pt=Math.min(Pt,Oe.count));let Rt=Pt-je;if(Rt<0||Rt===1/0)return;ue.setup(J,G,Se,K,ge);let yt,dt=me;if(ge!==null&&(yt=R.get(ge),dt=ze,dt.setIndex(yt)),J.isMesh)G.wireframe===!0?(q.setLineWidth(G.wireframeLinewidth*mt()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(J.isLine){let Ae=G.linewidth;Ae===void 0&&(Ae=1),q.setLineWidth(Ae*mt()),J.isLineSegments?dt.setMode(O.LINES):J.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else J.isPoints?dt.setMode(O.POINTS):J.isSprite&&dt.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))dt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ae=J._multiDrawStarts,St=J._multiDrawCounts,st=J._multiDrawCount,dn=ge?R.get(ge).bytesPerElement:1,Us=ie.get(G).currentProgram.getUniforms();for(let un=0;un<st;un++)Us.setValue(O,"_gl_DrawID",un),dt.render(Ae[un]/dn,St[un])}else if(J.isInstancedMesh)dt.renderInstances(je,Rt,J.count);else if(K.isInstancedBufferGeometry){let Ae=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,St=Math.min(K.instanceCount,Ae);dt.renderInstances(je,Rt,St)}else dt.render(je,Rt)};function _t(I,$,K){I.transparent===!0&&I.side===Tt&&I.forceSinglePass===!1?(I.side=nn,I.needsUpdate=!0,Bo(I,$,K),I.side=kn,I.needsUpdate=!0,Bo(I,$,K),I.side=Tt):Bo(I,$,K)}this.compile=function(I,$,K=null){K===null&&(K=I),u=Re.get(K),u.init($),x.push(u),K.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(u.pushLight(J),J.castShadow&&u.pushShadow(J))}),I!==K&&I.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(u.pushLight(J),J.castShadow&&u.pushShadow(J))}),u.setupLights();let G=new Set;return I.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let oe=J.material;if(oe)if(Array.isArray(oe))for(let pe=0;pe<oe.length;pe++){let Se=oe[pe];_t(Se,K,J),G.add(Se)}else _t(oe,K,J),G.add(oe)}),u=x.pop(),G},this.compileAsync=function(I,$,K=null){let G=this.compile(I,$,K);return new Promise(J=>{function oe(){if(G.forEach(function(pe){ie.get(pe).currentProgram.isReady()&&G.delete(pe)}),G.size===0){J(I);return}setTimeout(oe,10)}j.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let at=null;function Pi(I){at&&at(I)}function Wn(){Zi.stop()}function WP(){Zi.start()}let Zi=new lu;Zi.setAnimationLoop(Pi),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(I){at=I,ae.setAnimationLoop(I),I===null?Zi.stop():Zi.start()},ae.addEventListener("sessionstart",Wn),ae.addEventListener("sessionend",WP),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera($),$=ae.getCamera()),I.isScene===!0&&I.onBeforeRender(g,I,$,w),u=Re.get(I,x.length),u.init($),x.push(u),te.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),lt.setFromProjectionMatrix(te,zn,$.reversedDepth),D=this.localClippingEnabled,tt=le.init(this.clippingPlanes,D),m=Q.get(I,y.length),m.init(),y.push(m),ae.enabled===!0&&ae.isPresenting===!0){let oe=g.xr.getDepthSensingMesh();oe!==null&&xc(oe,$,-1/0,g.sortObjects)}xc(I,$,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(Pe,_e),Be=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Be&&Ie.addToRenderList(m,I),this.info.render.frame++,tt===!0&&le.beginShadows();let K=u.state.shadowsArray;be.render(K,I,$),tt===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,J=m.transmissive;if(u.setupLights(),$.isArrayCamera){let oe=$.cameras;if(J.length>0)for(let pe=0,Se=oe.length;pe<Se;pe++){let ge=oe[pe];jP(G,J,I,ge)}Be&&Ie.render(I);for(let pe=0,Se=oe.length;pe<Se;pe++){let ge=oe[pe];BP(m,I,ge,ge.viewport)}}else J.length>0&&jP(G,J,I,$),Be&&Ie.render(I),BP(m,I,$);w!==null&&N===0&&(fe.updateMultisampleRenderTarget(w),fe.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(g,I,$),ue.resetDefaultState(),b=-1,T=null,x.pop(),x.length>0?(u=x[x.length-1],tt===!0&&le.setGlobalState(g.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function xc(I,$,K,G){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)K=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)u.pushLight(I),I.castShadow&&u.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||lt.intersectsSprite(I)){G&&we.setFromMatrixPosition(I.matrixWorld).applyMatrix4(te);let pe=z.update(I),Se=I.material;Se.visible&&m.push(I,pe,Se,K,we.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||lt.intersectsObject(I))){let pe=z.update(I),Se=I.material;if(G&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),we.copy(I.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),we.copy(pe.boundingSphere.center)),we.applyMatrix4(I.matrixWorld).applyMatrix4(te)),Array.isArray(Se)){let ge=pe.groups;for(let $e=0,ke=ge.length;$e<ke;$e++){let Oe=ge[$e],je=Se[Oe.materialIndex];je&&je.visible&&m.push(I,pe,je,K,we.z,Oe)}}else Se.visible&&m.push(I,pe,Se,K,we.z,null)}}let oe=I.children;for(let pe=0,Se=oe.length;pe<Se;pe++)xc(oe[pe],$,K,G)}function BP(I,$,K,G){let J=I.opaque,oe=I.transmissive,pe=I.transparent;u.setupLightsView(K),tt===!0&&le.setGlobalState(g.clippingPlanes,K),G&&q.viewport(U.copy(G)),J.length>0&&Wo(J,$,K),oe.length>0&&Wo(oe,$,K),pe.length>0&&Wo(pe,$,K),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function jP(I,$,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new bn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Wi:Vn,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let oe=u.state.transmissionRenderTarget[G.id],pe=G.viewport||U;oe.setSize(pe.z*g.transmissionResolutionScale,pe.w*g.transmissionResolutionScale);let Se=g.getRenderTarget(),ge=g.getActiveCubeFace(),$e=g.getActiveMipmapLevel();g.setRenderTarget(oe),g.getClearColor(V),H=g.getClearAlpha(),H<1&&g.setClearColor(16777215,.5),g.clear(),Be&&Ie.render(K);let ke=g.toneMapping;g.toneMapping=bi;let Oe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),tt===!0&&le.setGlobalState(g.clippingPlanes,G),Wo(I,K,G),fe.updateMultisampleRenderTarget(oe),fe.updateRenderTargetMipmap(oe),j.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Pt=0,Rt=$.length;Pt<Rt;Pt++){let yt=$[Pt],dt=yt.object,Ae=yt.geometry,St=yt.material,st=yt.group;if(St.side===Tt&&dt.layers.test(G.layers)){let dn=St.side;St.side=nn,St.needsUpdate=!0,YP(dt,K,G,Ae,St,st),St.side=dn,St.needsUpdate=!0,je=!0}}je===!0&&(fe.updateMultisampleRenderTarget(oe),fe.updateRenderTargetMipmap(oe))}g.setRenderTarget(Se,ge,$e),g.setClearColor(V,H),Oe!==void 0&&(G.viewport=Oe),g.toneMapping=ke}function Wo(I,$,K){let G=$.isScene===!0?$.overrideMaterial:null;for(let J=0,oe=I.length;J<oe;J++){let pe=I[J],Se=pe.object,ge=pe.geometry,$e=pe.group,ke=pe.material;ke.allowOverride===!0&&G!==null&&(ke=G),Se.layers.test(K.layers)&&YP(Se,$,K,ge,ke,$e)}}function YP(I,$,K,G,J,oe){I.onBeforeRender(g,$,K,G,J,oe),I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(g,$,K,G,I,oe),J.transparent===!0&&J.side===Tt&&J.forceSinglePass===!1?(J.side=nn,J.needsUpdate=!0,g.renderBufferDirect(K,$,G,J,I,oe),J.side=kn,J.needsUpdate=!0,g.renderBufferDirect(K,$,G,J,I,oe),J.side=Tt):g.renderBufferDirect(K,$,G,J,I,oe),I.onAfterRender(g,$,K,G,J,oe)}function Bo(I,$,K){$.isScene!==!0&&($=ve);let G=ie.get(I),J=u.state.lights,oe=u.state.shadowsArray,pe=J.state.version,Se=X.getParameters(I,J.state,oe,$,K),ge=X.getProgramCacheKey(Se),$e=G.programs;G.environment=I.isMeshStandardMaterial?$.environment:null,G.fog=$.fog,G.envMap=(I.isMeshStandardMaterial?Ge:Xe).get(I.envMap||G.environment),G.envMapRotation=G.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,$e===void 0&&(I.addEventListener("dispose",Y),$e=new Map,G.programs=$e);let ke=$e.get(ge);if(ke!==void 0){if(G.currentProgram===ke&&G.lightsStateVersion===pe)return eh(I,Se),ke}else Se.uniforms=X.getUniforms(I),I.onBeforeCompile(Se,g),ke=X.acquireProgram(Se,ge),$e.set(ge,ke),G.uniforms=Se.uniforms;let Oe=G.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Oe.clippingPlanes=le.uniform),eh(I,Se),G.needsLights=m0(I),G.lightsStateVersion=pe,G.needsLights&&(Oe.ambientLightColor.value=J.state.ambient,Oe.lightProbe.value=J.state.probe,Oe.directionalLights.value=J.state.directional,Oe.directionalLightShadows.value=J.state.directionalShadow,Oe.spotLights.value=J.state.spot,Oe.spotLightShadows.value=J.state.spotShadow,Oe.rectAreaLights.value=J.state.rectArea,Oe.ltc_1.value=J.state.rectAreaLTC1,Oe.ltc_2.value=J.state.rectAreaLTC2,Oe.pointLights.value=J.state.point,Oe.pointLightShadows.value=J.state.pointShadow,Oe.hemisphereLights.value=J.state.hemi,Oe.directionalShadowMap.value=J.state.directionalShadowMap,Oe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Oe.spotShadowMap.value=J.state.spotShadowMap,Oe.spotLightMatrix.value=J.state.spotLightMatrix,Oe.spotLightMap.value=J.state.spotLightMap,Oe.pointShadowMap.value=J.state.pointShadowMap,Oe.pointShadowMatrix.value=J.state.pointShadowMatrix),G.currentProgram=ke,G.uniformsList=null,ke}function ZP(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=gr.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function eh(I,$){let K=ie.get(I);K.outputColorSpace=$.outputColorSpace,K.batching=$.batching,K.batchingColor=$.batchingColor,K.instancing=$.instancing,K.instancingColor=$.instancingColor,K.instancingMorph=$.instancingMorph,K.skinning=$.skinning,K.morphTargets=$.morphTargets,K.morphNormals=$.morphNormals,K.morphColors=$.morphColors,K.morphTargetsCount=$.morphTargetsCount,K.numClippingPlanes=$.numClippingPlanes,K.numIntersection=$.numClipIntersection,K.vertexAlphas=$.vertexAlphas,K.vertexTangents=$.vertexTangents,K.toneMapping=$.toneMapping}function u0(I,$,K,G,J){$.isScene!==!0&&($=ve),fe.resetTextureUnits();let oe=$.fog,pe=G.isMeshStandardMaterial?$.environment:null,Se=w===null?g.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Vt,ge=(G.isMeshStandardMaterial?Ge:Xe).get(G.envMap||pe),$e=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ke=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Oe=!!K.morphAttributes.position,je=!!K.morphAttributes.normal,Pt=!!K.morphAttributes.color,Rt=bi;G.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Rt=g.toneMapping);let yt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dt=yt!==void 0?yt.length:0,Ae=ie.get(G),St=u.state.lights;if(tt===!0&&(D===!0||I!==T)){let jt=I===T&&G.id===b;le.setState(G,I,jt)}let st=!1;G.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==St.state.version||Ae.outputColorSpace!==Se||J.isBatchedMesh&&Ae.batching===!1||!J.isBatchedMesh&&Ae.batching===!0||J.isBatchedMesh&&Ae.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ae.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ae.instancing===!1||!J.isInstancedMesh&&Ae.instancing===!0||J.isSkinnedMesh&&Ae.skinning===!1||!J.isSkinnedMesh&&Ae.skinning===!0||J.isInstancedMesh&&Ae.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ae.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ae.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ae.instancingMorph===!1&&J.morphTexture!==null||Ae.envMap!==ge||G.fog===!0&&Ae.fog!==oe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==le.numPlanes||Ae.numIntersection!==le.numIntersection)||Ae.vertexAlphas!==$e||Ae.vertexTangents!==ke||Ae.morphTargets!==Oe||Ae.morphNormals!==je||Ae.morphColors!==Pt||Ae.toneMapping!==Rt||Ae.morphTargetsCount!==dt)&&(st=!0):(st=!0,Ae.__version=G.version);let dn=Ae.currentProgram;st===!0&&(dn=Bo(G,$,J));let Us=!1,un=!1,Nr=!1,vt=dn.getUniforms(),En=Ae.uniforms;if(q.useProgram(dn.program)&&(Us=!0,un=!0,Nr=!0),G.id!==b&&(b=G.id,un=!0),Us||T!==I){q.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),vt.setValue(O,"projectionMatrix",I.projectionMatrix),vt.setValue(O,"viewMatrix",I.matrixWorldInverse);let on=vt.map.cameraPosition;on!==void 0&&on.setValue(O,xe.setFromMatrixPosition(I.matrixWorld)),W.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&vt.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),T!==I&&(T=I,un=!0,Nr=!0)}if(J.isSkinnedMesh){vt.setOptional(O,J,"bindMatrix"),vt.setOptional(O,J,"bindMatrixInverse");let jt=J.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),vt.setValue(O,"boneTexture",jt.boneTexture,fe))}J.isBatchedMesh&&(vt.setOptional(O,J,"batchingTexture"),vt.setValue(O,"batchingTexture",J._matricesTexture,fe),vt.setOptional(O,J,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",J._indirectTexture,fe),vt.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",J._colorsTexture,fe));let Tn=K.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&se.update(J,K,dn),(un||Ae.receiveShadow!==J.receiveShadow)&&(Ae.receiveShadow=J.receiveShadow,vt.setValue(O,"receiveShadow",J.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(En.envMap.value=ge,En.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&$.environment!==null&&(En.envMapIntensity.value=$.environmentIntensity),un&&(vt.setValue(O,"toneMappingExposure",g.toneMappingExposure),Ae.needsLights&&p0(En,Nr),oe&&G.fog===!0&&Z.refreshFogUniforms(En,oe),Z.refreshMaterialUniforms(En,G,F,ne,u.state.transmissionRenderTarget[I.id]),gr.upload(O,ZP(Ae),En,fe)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(gr.upload(O,ZP(Ae),En,fe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&vt.setValue(O,"center",J.center),vt.setValue(O,"modelViewMatrix",J.modelViewMatrix),vt.setValue(O,"normalMatrix",J.normalMatrix),vt.setValue(O,"modelMatrix",J.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let jt=G.uniformsGroups;for(let on=0,yc=jt.length;on<yc;on++){let es=jt[on];De.update(es,dn),De.bind(es,dn)}}return dn}function p0(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function m0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,$,K){let G=ie.get(I);G.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ie.get(I.texture).__webglTexture=$,ie.get(I.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let K=ie.get(I);K.__webglFramebuffer=$,K.__useDefaultFramebuffer=$===void 0};let _0=O.createFramebuffer();this.setRenderTarget=function(I,$=0,K=0){w=I,v=$,N=K;let G=!0,J=null,oe=!1,pe=!1;if(I){let ge=ie.get(I);if(ge.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(O.FRAMEBUFFER,null),G=!1;else if(ge.__webglFramebuffer===void 0)fe.setupRenderTarget(I);else if(ge.__hasExternalTextures)fe.rebindTextures(I,ie.get(I.texture).__webglTexture,ie.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Oe=I.depthTexture;if(ge.__boundDepthTexture!==Oe){if(Oe!==null&&ie.has(Oe)&&(I.width!==Oe.image.width||I.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(I)}}let $e=I.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(pe=!0);let ke=ie.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ke[$])?J=ke[$][K]:J=ke[$],oe=!0):I.samples>0&&fe.useMultisampledRTT(I)===!1?J=ie.get(I).__webglMultisampledFramebuffer:Array.isArray(ke)?J=ke[K]:J=ke,U.copy(I.viewport),C.copy(I.scissor),k=I.scissorTest}else U.copy(ye).multiplyScalar(F).floor(),C.copy(Fe).multiplyScalar(F).floor(),k=et;if(K!==0&&(J=_0),q.bindFramebuffer(O.FRAMEBUFFER,J)&&G&&q.drawBuffers(I,J),q.viewport(U),q.scissor(C),q.setScissorTest(k),oe){let ge=ie.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge.__webglTexture,K)}else if(pe){let ge=$;for(let $e=0;$e<I.textures.length;$e++){let ke=ie.get(I.textures[$e]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+$e,ke.__webglTexture,K,ge)}}else if(I!==null&&K!==0){let ge=ie.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ge.__webglTexture,K)}b=-1},this.readRenderTargetPixels=function(I,$,K,G,J,oe,pe,Se=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=ie.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge){q.bindFramebuffer(O.FRAMEBUFFER,ge);try{let $e=I.textures[Se],ke=$e.format,Oe=$e.type;if(!W.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-G&&K>=0&&K<=I.height-J&&(I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se),O.readPixels($,K,G,J,Ne.convert(ke),Ne.convert(Oe),oe))}finally{let $e=w!==null?ie.get(w).__webglFramebuffer:null;q.bindFramebuffer(O.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(I,$,K,G,J,oe,pe,Se=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=ie.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge)if($>=0&&$<=I.width-G&&K>=0&&K<=I.height-J){q.bindFramebuffer(O.FRAMEBUFFER,ge);let $e=I.textures[Se],ke=$e.format,Oe=$e.type;if(!W.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,je),O.bufferData(O.PIXEL_PACK_BUFFER,oe.byteLength,O.STREAM_READ),I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se),O.readPixels($,K,G,J,Ne.convert(ke),Ne.convert(Oe),0);let Pt=w!==null?ie.get(w).__webglFramebuffer:null;q.bindFramebuffer(O.FRAMEBUFFER,Pt);let Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Od(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,je),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,oe),O.deleteBuffer(je),O.deleteSync(Rt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,K=0){let G=Math.pow(2,-K),J=Math.floor(I.image.width*G),oe=Math.floor(I.image.height*G),pe=$!==null?$.x:0,Se=$!==null?$.y:0;fe.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,pe,Se,J,oe),q.unbindTexture()};let g0=O.createFramebuffer(),x0=O.createFramebuffer();this.copyTextureToTexture=function(I,$,K=null,G=null,J=0,oe=null){oe===null&&(J!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=J,J=0):oe=0);let pe,Se,ge,$e,ke,Oe,je,Pt,Rt,yt=I.isCompressedTexture?I.mipmaps[oe]:I.image;if(K!==null)pe=K.max.x-K.min.x,Se=K.max.y-K.min.y,ge=K.isBox3?K.max.z-K.min.z:1,$e=K.min.x,ke=K.min.y,Oe=K.isBox3?K.min.z:0;else{let Tn=Math.pow(2,-J);pe=Math.floor(yt.width*Tn),Se=Math.floor(yt.height*Tn),I.isDataArrayTexture?ge=yt.depth:I.isData3DTexture?ge=Math.floor(yt.depth*Tn):ge=1,$e=0,ke=0,Oe=0}G!==null?(je=G.x,Pt=G.y,Rt=G.z):(je=0,Pt=0,Rt=0);let dt=Ne.convert($.format),Ae=Ne.convert($.type),St;$.isData3DTexture?(fe.setTexture3D($,0),St=O.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(fe.setTexture2DArray($,0),St=O.TEXTURE_2D_ARRAY):(fe.setTexture2D($,0),St=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,$.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,$.unpackAlignment);let st=O.getParameter(O.UNPACK_ROW_LENGTH),dn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Us=O.getParameter(O.UNPACK_SKIP_PIXELS),un=O.getParameter(O.UNPACK_SKIP_ROWS),Nr=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,yt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,$e),O.pixelStorei(O.UNPACK_SKIP_ROWS,ke),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Oe);let vt=I.isDataArrayTexture||I.isData3DTexture,En=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let Tn=ie.get(I),jt=ie.get($),on=ie.get(Tn.__renderTarget),yc=ie.get(jt.__renderTarget);q.bindFramebuffer(O.READ_FRAMEBUFFER,on.__webglFramebuffer),q.bindFramebuffer(O.DRAW_FRAMEBUFFER,yc.__webglFramebuffer);for(let es=0;es<ge;es++)vt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.get(I).__webglTexture,J,Oe+es),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ie.get($).__webglTexture,oe,Rt+es)),O.blitFramebuffer($e,ke,pe,Se,je,Pt,pe,Se,O.DEPTH_BUFFER_BIT,O.NEAREST);q.bindFramebuffer(O.READ_FRAMEBUFFER,null),q.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||I.isRenderTargetTexture||ie.has(I)){let Tn=ie.get(I),jt=ie.get($);q.bindFramebuffer(O.READ_FRAMEBUFFER,g0),q.bindFramebuffer(O.DRAW_FRAMEBUFFER,x0);for(let on=0;on<ge;on++)vt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Tn.__webglTexture,J,Oe+on):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tn.__webglTexture,J),En?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.__webglTexture,oe,Rt+on):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jt.__webglTexture,oe),J!==0?O.blitFramebuffer($e,ke,pe,Se,je,Pt,pe,Se,O.COLOR_BUFFER_BIT,O.NEAREST):En?O.copyTexSubImage3D(St,oe,je,Pt,Rt+on,$e,ke,pe,Se):O.copyTexSubImage2D(St,oe,je,Pt,$e,ke,pe,Se);q.bindFramebuffer(O.READ_FRAMEBUFFER,null),q.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else En?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(St,oe,je,Pt,Rt,pe,Se,ge,dt,Ae,yt.data):$.isCompressedArrayTexture?O.compressedTexSubImage3D(St,oe,je,Pt,Rt,pe,Se,ge,dt,yt.data):O.texSubImage3D(St,oe,je,Pt,Rt,pe,Se,ge,dt,Ae,yt):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,oe,je,Pt,pe,Se,dt,Ae,yt.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,oe,je,Pt,yt.width,yt.height,dt,yt.data):O.texSubImage2D(O.TEXTURE_2D,oe,je,Pt,pe,Se,dt,Ae,yt);O.pixelStorei(O.UNPACK_ROW_LENGTH,st),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Us),O.pixelStorei(O.UNPACK_SKIP_ROWS,un),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Nr),oe===0&&$.generateMipmaps&&O.generateMipmap(St),q.unbindTexture()},this.initRenderTarget=function(I){ie.get(I).__webglFramebuffer===void 0&&fe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?fe.setTextureCube(I,0):I.isData3DTexture?fe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?fe.setTexture2DArray(I,0):fe.setTexture2D(I,0),q.unbindTexture()},this.resetState=function(){v=0,N=0,w=null,q.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}});function Tg(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Sg(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function vg(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pu),this.state=ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function bg(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ht.DOLLY;break;case Qi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ht.ROTATE}break;case Qi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(eP)}function Ig(s){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Mg(s){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(s.preventDefault(),this.dispatchEvent(eP),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(pu))}function Rg(s){this.enabled!==!1&&this._handleKeyDown(s)}function Ng(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ht.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ht.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(eP)}function wg(s){switch(this._trackPointer(s),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ht.NONE}}function Og(s){this.enabled!==!1&&s.preventDefault()}function Ug(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ag(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var du,eP,pu,ql,uu,Eg,Jt,hn,ht,Zf,Wl,mu=Je(()=>{Nn();du={type:"change"},eP={type:"start"},pu={type:"end"},ql=new ei,uu=new Dt,Eg=Math.cos(70*Fn.DEG2RAD),Jt=new M,hn=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zf=1e-6,Wl=class extends Mo{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.target=new M,this.cursor=new M,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new M,this._lastQuaternion=new pt,this._lastTargetPosition=new M,this._quat=new pt().setFromUnitVectors(e.up,new M(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cr,this._sphericalDelta=new cr,this._scale=1,this._panOffset=new M,this._rotateStart=new B,this._rotateEnd=new B,this._rotateDelta=new B,this._panStart=new B,this._panEnd=new B,this._panDelta=new B,this._dollyStart=new B,this._dollyEnd=new B,this._dollyDelta=new B,this._dollyDirection=new M,this._mouse=new B,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sg.bind(this),this._onPointerDown=Tg.bind(this),this._onPointerUp=vg.bind(this),this._onContextMenu=Og.bind(this),this._onMouseWheel=Mg.bind(this),this._onKeyDown=Rg.bind(this),this._onTouchStart=Ng.bind(this),this._onTouchMove=wg.bind(this),this._onMouseDown=bg.bind(this),this._onMouseMove=Ig.bind(this),this._interceptControlDown=Ug.bind(this),this._interceptControlUp=Ag.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(du),this.update(),this.state=ht.NONE}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=hn:n>Math.PI&&(n-=hn),i<-Math.PI?i+=hn:i>Math.PI&&(i-=hn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Jt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new M(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new M(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ql.origin.copy(this.object.position),ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ql.direction))<Eg?this.object.lookAt(this.target):(uu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ql.intersectPlane(uu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Zf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zf||this._lastTargetPosition.distanceToSquared(this.target)>Zf?(this.dispatchEvent(du),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hn/60*this.autoRotateSpeed*e:hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Jt.copy(i).sub(this.target);let r=Jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new B,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function gu(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new nt,c=0;for(let f=0;f<s.length;++f){let P=s[f],h=0;if(t!==(P.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in P.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(P.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==P.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in P.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(P.morphAttributes[d])}if(e){let d;if(t)d=P.index.count;else if(P.attributes.position!==void 0)d=P.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(t){let f=0,P=[];for(let h=0;h<s.length;++h){let d=s[h].index;for(let p=0;p<d.count;++p)P.push(d.getX(p)+f);f+=s[h].attributes.position.count}l.setIndex(P)}for(let f in r){let P=_u(r[f]);if(!P)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,P)}for(let f in o){let P=o[f][0].length;if(P===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<P;++h){let d=[];for(let _=0;_<o[f].length;++_)d.push(o[f][_][h]);let p=_u(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}return l}function _u(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let f=s[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let o=new e(r),a=new ot(o,t,n),l=0;for(let c=0;c<s.length;++c){let f=s[c];if(f.isInterleavedBufferAttribute){let P=l/t;for(let h=0,d=f.count;h<d;h++)for(let p=0;p<t;p++){let _=f.getComponent(h,p);a.setComponent(h+P,p,_)}}else o.set(f.array,l);l+=f.count*t}return i!==void 0&&(a.gpuType=i),a}function tP(s,e){if(e===If)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===pr||e===Co){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===pr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var nP=Je(()=>{Nn()});function Cg(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function zg(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),s.DefaultMaterial}function Rs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function li(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kg(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,f=e.length;c<f;c++){let P=e[c];if(P.POSITION!==void 0&&(n=!0),P.NORMAL!==void 0&&(i=!0),P.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,f=e.length;c<f;c++){let P=e[c];if(n){let h=P.POSITION!==void 0?t.getDependency("accessor",P.POSITION):s.attributes.position;o.push(h)}if(i){let h=P.NORMAL!==void 0?t.getDependency("accessor",P.NORMAL):s.attributes.normal;a.push(h)}if(r){let h=P.COLOR_0!==void 0?t.getDependency("accessor",P.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let f=c[0],P=c[1],h=c[2];return n&&(s.morphAttributes.position=f),i&&(s.morphAttributes.normal=P),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function Kg(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gg(s){let e,t=s.extensions&&s.extensions[We.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+rP(t.attributes):e=s.indices+":"+rP(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+rP(s.targets[n]);return e}function rP(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function wP(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Lg(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function Vg(s,e,t){let n=e.attributes,i=new _n;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new M(l[0],l[1],l[2]),new M(c[0],c[1],c[2])),a.normalized){let f=wP(Er[a.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new M,l=new M;for(let c=0,f=r.length;c<f;c++){let P=r[c];if(P.POSITION!==void 0){let h=t.json.accessors[P.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let _=wP(Er[h.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new an;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Tu(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=NP[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ye.workingColorSpace!==Vt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),li(s,e),Vg(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?kg(s,e.targets,t):s})}var Tr,We,oP,aP,lP,cP,fP,PP,hP,dP,uP,pP,mP,_P,gP,xP,yP,EP,TP,SP,Su,Jo,xu,vP,bP,IP,MP,Bl,$g,RP,wn,Er,yu,Eu,iP,NP,Bi,Jg,sP,Xg,OP,UP=Je(()=>{Nn();nP();Tr=class extends ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new cP(t)}),this.register(function(t){return new fP(t)}),this.register(function(t){return new xP(t)}),this.register(function(t){return new yP(t)}),this.register(function(t){return new EP(t)}),this.register(function(t){return new hP(t)}),this.register(function(t){return new dP(t)}),this.register(function(t){return new uP(t)}),this.register(function(t){return new pP(t)}),this.register(function(t){return new lP(t)}),this.register(function(t){return new mP(t)}),this.register(function(t){return new PP(t)}),this.register(function(t){return new gP(t)}),this.register(function(t){return new _P(t)}),this.register(function(t){return new oP(t)}),this.register(function(t){return new TP(t)}),this.register(function(t){return new SP(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Si.extractUrlBase(e);o=Si.resolveURL(c,this.path)}else o=Si.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new lr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(f){t(f),r.manager.itemEnd(e)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Su){try{o[We.KHR_BINARY_GLTF]=new vP(e)}catch(P){i&&i(P);return}r=JSON.parse(o[We.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new OP(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let P=this.pluginCallbacks[f](c);P.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[P.name]=P,o[P.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){let P=r.extensionsUsed[f],h=r.extensionsRequired||[];switch(P){case We.KHR_MATERIALS_UNLIT:o[P]=new aP;break;case We.KHR_DRACO_MESH_COMPRESSION:o[P]=new bP(r,this.dracoLoader);break;case We.KHR_TEXTURE_TRANSFORM:o[P]=new IP;break;case We.KHR_MESH_QUANTIZATION:o[P]=new MP;break;default:h.indexOf(P)>=0&&a[P]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+P+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};We={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},oP=class{constructor(e){this.parser=e,this.name=We.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,f=new Te(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],Vt);let P=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new xs(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new _s(f),c.distance=P;break;case"spot":c=new vo(f),c.distance=P,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},aP=class{constructor(){this.name=We.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(e,t,n){let i=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Vt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(i)}},lP=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},cP=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(a,a)}return Promise.all(r)}},fP=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},PP=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},hP=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Vt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Et)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},dP=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},uP=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(a[0],a[1],a[2],Vt),Promise.all(r)}},pP=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},mP=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(a[0],a[1],a[2],Vt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Et)),Promise.all(r)}},_P=class{constructor(e){this.parser=e,this.name=We.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},gP=class{constructor(e){this.parser=e,this.name=We.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},xP=class{constructor(e){this.parser=e,this.name=We.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},yP=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},EP=class{constructor(e){this.parser=e,this.name=We.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},TP=class{constructor(e){this.name=We.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,f=i.count,P=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,P,h,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(f*P);return o.decodeGltfBuffer(new Uint8Array(d),f,P,h,i.mode,i.filter),d})})}else return null}},SP=class{constructor(e){this.name=We.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(f=>(l[c]=f,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let f=c.pop(),P=f.isGroup?f.children:[f],h=c[0].count,d=[];for(let p of P){let _=new Ue,m=new M,u=new pt,y=new M(1,1,1),x=new In(p.geometry,p.material,h);for(let g=0;g<h;g++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,g),l.ROTATION&&u.fromBufferAttribute(l.ROTATION,g),l.SCALE&&y.fromBufferAttribute(l.SCALE,g),x.setMatrixAt(g,_.compose(m,u,y));for(let g in l)if(g==="_COLOR_0"){let S=l[g];x.instanceColor=new Xi(S.array,S.itemSize,S.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&p.geometry.setAttribute(g,l[g]);gt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),d.push(x)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}},Su="glTF",Jo=12,xu={JSON:1313821514,BIN:5130562},vP=class{constructor(e){this.name=We.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Su)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Jo,r=new DataView(e,Jo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===xu.JSON){let c=new Uint8Array(e,Jo+o,a);this.content=n.decode(c)}else if(l===xu.BIN){let c=Jo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bP=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=We.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let f in o){let P=NP[f]||f.toLowerCase();a[P]=o[f]}for(let f in e.attributes){let P=NP[f]||f.toLowerCase();if(o[f]!==void 0){let h=n.accessors[e.attributes[f]],d=Er[h.componentType];c[P]=d.name,l[P]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(P,h){i.decodeDracoFile(f,function(d){for(let p in d.attributes){let _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}P(d)},a,c,Vt,h)})})}},IP=class{constructor(){this.name=We.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},MP=class{constructor(){this.name=We.KHR_MESH_QUANTIZATION}},Bl=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,f=i-t,P=(n-t)/f,h=P*P,d=h*P,p=e*c,_=p-c,m=-2*d+3*h,u=d-h,y=1-m,x=u-h+P;for(let g=0;g!==a;g++){let S=o[_+g+a],v=o[_+g+l]*f,N=o[p+g+a],w=o[p+g]*f;r[g]=y*S+x*v+m*N+u*w}return r}},$g=new pt,RP=class extends Bl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return $g.fromArray(r).normalize().toArray(r),r}},wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yu={9728:Xt,9729:Zt,9984:rl,9985:Pr,9986:Ts,9987:Xn},Eu={33071:Bn,33648:qs,10497:Kn},iP={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},NP={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Jg={CUBICSPLINE:void 0,LINEAR:cs,STEP:ls},sP={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};Xg=new Ue,OP=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ti(this.options.manager):this.textureLoader=new bo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Rs(r,a,i),li(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,f]of o.children.entries())r(f,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[We.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Si.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=iP[i.type],a=Er[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ot(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=iP[i.type],c=Er[i.componentType],f=c.BYTES_PER_ELEMENT,P=f*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,_,m;if(d&&d!==P){let u=Math.floor(h/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+u+":"+i.count,x=t.cache.get(y);x||(_=new c(a,u*d,i.count*d/f),x=new tr(_,d/f),t.cache.add(y,x)),m=new nr(x,l,h%d/f,p)}else a===null?_=new c(i.count*l):_=new c(a,h,i.count*l),m=new ot(_,l,p);if(i.sparse!==void 0){let u=iP.SCALAR,y=Er[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,g=i.sparse.values.byteOffset||0,S=new y(o[1],x,i.sparse.count*u),v=new c(o[2],g,i.sparse.count*l);a!==null&&(m=new ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let N=0,w=S.length;N<w;N++){let b=S[N];if(m.setX(b,v[N*l]),l>=2&&m.setY(b,v[N*l+1]),l>=3&&m.setZ(b,v[N*l+2]),l>=4&&m.setW(b,v[N*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return f.magFilter=yu[h.magFilter]||Zt,f.minFilter=yu[h.minFilter]||Xn,f.wrapS=Eu[h.wrapS]||Kn,f.wrapT=Eu[h.wrapT]||Kn,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Xt&&f.minFilter!==Zt,i.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(P=>P.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(P){c=!0;let h=new Blob([P],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(l).then(function(P){return new Promise(function(h,d){let p=h;t.isImageBitmapLoader===!0&&(p=function(_){let m=new At(_);m.needsUpdate=!0,h(m)}),t.load(Si.resolveURL(P,r.path),p,void 0,d)})}).then(function(P){return c===!0&&a.revokeObjectURL(l),li(P,o),P.userData.mimeType=o.mimeType||Lg(o.uri),P}).catch(function(P){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),P});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[We.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[We.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[We.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new rr,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Vi,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ot}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[We.KHR_MATERIALS_UNLIT]){let P=i[We.KHR_MATERIALS_UNLIT];o=P.getMaterialType(),c.push(P.extendParams(a,r,t))}else{let P=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(P.baseColorFactor)){let h=P.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Vt),a.opacity=h[3]}P.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",P.baseColorTexture,Et)),a.metalness=P.metallicFactor!==void 0?P.metallicFactor:1,a.roughness=P.roughnessFactor!==void 0?P.roughnessFactor:1,P.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",P.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",P.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Tt);let f=r.alphaMode||sP.OPAQUE;if(f===sP.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===sP.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==qt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new B(1,1),r.normalTexture.scale!==void 0)){let P=r.normalTexture.scale;a.normalScale.set(P,P)}if(r.occlusionTexture!==void 0&&o!==qt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==qt){let P=r.emissiveFactor;a.emissive=new Te().setRGB(P[0],P[1],P[2],Vt)}return r.emissiveTexture!==void 0&&o!==qt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let P=new o(a);return r.name&&(P.name=r.name),li(P,r),t.associations.set(P,{materials:e}),r.extensions&&Rs(i,P,r),P})}createUniqueName(e){let t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[We.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Tu(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],f=Gg(c),P=i[f];if(P)o.push(P.promise);else{let h;c.extensions&&c.extensions[We.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Tu(new nt,c,t),i[f]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let f=o[l].material===void 0?zg(this.cache):this.getDependency("material",o[l].material);a.push(f)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],P=[];for(let d=0,p=f.length;d<p;d++){let _=f[d],m=o[d],u,y=c[d];if(m.mode===wn.TRIANGLES||m.mode===wn.TRIANGLE_STRIP||m.mode===wn.TRIANGLE_FAN||m.mode===void 0)u=r.isSkinnedMesh===!0?new Yr(_,y):new rt(_,y),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),m.mode===wn.TRIANGLE_STRIP?u.geometry=tP(u.geometry,Co):m.mode===wn.TRIANGLE_FAN&&(u.geometry=tP(u.geometry,pr));else if(m.mode===wn.LINES)u=new hs(_,y);else if(m.mode===wn.LINE_STRIP)u=new Ps(_,y);else if(m.mode===wn.LINE_LOOP)u=new to(_,y);else if(m.mode===wn.POINTS)u=new no(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(u.geometry.morphAttributes).length>0&&Kg(u,r),u.name=t.createUniqueName(r.name||"mesh_"+e),li(u,r),m.extensions&&Rs(i,u,m),t.assignFinalMaterial(u),P.push(u)}for(let d=0,p=P.length;d<p;d++)t.associations.set(P[d],{meshes:e,primitives:d});if(P.length===1)return r.extensions&&Rs(i,P[0],r),P[0];let h=new It;r.extensions&&Rs(i,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=P.length;d<p;d++)h.add(P[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nt(Fn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new gs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),li(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,f=o.length;c<f;c++){let P=o[c];if(P){a.push(P);let h=new Ue;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new eo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],f=[];for(let P=0,h=i.channels.length;P<h;P++){let d=i.channels[P],p=i.samplers[d.sampler],_=d.target,m=_.node,u=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",u)),l.push(this.getDependency("accessor",y)),c.push(p),f.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(P){let h=P[0],d=P[1],p=P[2],_=P[3],m=P[4],u=[];for(let x=0,g=h.length;x<g;x++){let S=h[x],v=d[x],N=p[x],w=_[x],b=m[x];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let T=n._createAnimationTracks(S,v,N,w,b);if(T)for(let U=0;U<T.length;U++)u.push(T[U])}let y=new Eo(r,void 0,u);return li(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,f=a.length;c<f;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let f=c[0],P=c[1],h=c[2];h!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Xg)});for(let d=0,p=P.length;d<p;d++)f.add(P[d]);return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let f;if(r.isBone===!0?f=new ir:c.length>1?f=new It:c.length===1?f=c[0]:f=new gt,f!==c[0])for(let P=0,h=c.length;P<h;P++)f.add(c[P]);if(r.name&&(f.userData.name=r.name,f.name=o),li(f,r),r.extensions&&Rs(n,f,r),r.matrix!==void 0){let P=new Ue;P.fromArray(r.matrix),f.applyMatrix4(P)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!i.associations.has(f))i.associations.set(f,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let P=i.associations.get(f);i.associations.set(f,{...P})}return i.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new It;n.name&&(r.name=i.createUniqueName(n.name)),li(r,n),n.extensions&&Rs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let f=0,P=l.length;f<P;f++)r.add(l[f]);let c=f=>{let P=new Map;for(let[h,d]of i.associations)(h instanceof ln||h instanceof At)&&P.set(h,d);return f.traverse(h=>{let d=i.associations.get(h);d!=null&&P.set(h,d)}),P};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Bi[r.path]===Bi.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(Bi[r.path]){case Bi.weights:c=ni;break;case Bi.rotation:c=ii;break;case Bi.translation:case Bi.scale:c=si;break;default:n.itemSize===1?c=ni:c=si;break}let f=i.interpolation!==void 0?Jg[i.interpolation]:cs,P=this._getArrayFromAccessor(n);for(let h=0,d=l.length;h<d;h++){let p=new c(l[h]+"."+Bi[r.path],t.array,P,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wP(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ii?RP:Bl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Gt(s,e){return Math.abs(s-Kt.x)<1.3&&Math.abs(e-Kt.z)<.97?.28:Yl(s,e,-6.9,3.9,-9,-1.76)?.76:Yl(s,e,-3.48,.48,-1.77,-.42)?Math.min(.76,.23+.17*Math.floor((-.42-e)/.326)):Math.abs(s-kt.bridge)<.92&&e>kt.back-.5&&e<kt.front+.5?.09+.56*Math.sin(Math.PI*(e-kt.back+.5)/(kt.front-kt.back+1))**1.15:.08}function Ns(s,e){return Yl(s,e,-11.55,10.44,-7.95,8.25)?!bu.some(t=>Yl(s,e,...t)):!1}function jl(s,e){if(!Ns(e.x,e.z))return!1;let t=e.x-s.x,n=e.z-s.z;return!bu.some(([i,r,o,a])=>{let l=0,c=1;for(let[f,P,h,d]of[[s.x,t,i,r],[s.z,n,o,a]]){if(!P){if(f<=h||f>=d)return!1;continue}let p=(h-f)/P,_=(d-f)/P;if(l=Math.max(l,Math.min(p,_)),c=Math.min(c,Math.max(p,_)),l>=c)return!1}return!0})}function Iu(s,e){if(!Ns(e.x,e.z))return[];if(jl(s,e))return[e];let t=.37,n=62,i=46,r=new Map,o=(d,p)=>d+p*n,a=(d,p)=>({x:-11.47+d*t,z:-8.04+p*t}),l=d=>{let p=Math.round((d.x+11.47)/t),_=Math.round((d.z+8.04)/t);return[[0,0],[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]].map(([m,u])=>({i:p+m,j:_+u,...a(p+m,_+u)})).filter(m=>Ns(m.x,m.z)&&jl(d,m)).sort((m,u)=>Math.hypot(m.x-d.x,m.z-d.z)-Math.hypot(u.x-d.x,u.z-d.z))[0]},c=l(s),f=l(e);if(!c||!f)return[];let P=d=>Math.hypot(d.x-f.x,d.z-f.z);Object.assign(c,{g:0,f:P(c)});let h=[c];for(r.set(o(c.i,c.j),c);h.length;){h.sort((p,_)=>_.f-p.f);let d=h.pop();if(!d.closed){if(d.closed=!0,d.i===f.i&&d.j===f.j){let p=[e];for(let u=d;u;u=u.parent)p.push(u);p.push(s),p.reverse();let _=[],m=0;for(;m<p.length-1;){let u=p.length-1;for(;u>m+1&&!jl(p[m],p[u]);)u--;_.push(p[u]),m=u}return _}for(let[p,_]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let m=d.i+p,u=d.j+_;if(m<0||u<0||m>=n||u>=i)continue;let y=o(m,u),x=r.get(y),g=d.g+t*Math.hypot(p,_);if(x&&x.g<=g)continue;let S={...a(m,u),i:m,j:u,g,parent:d};jl(d,S)&&(S.f=g+P(S),r.set(y,S),h.push(S))}}}return[]}var ji,ci,Ut,zo,On,Ke,ko,Sr,Kt,vu,kt,Yl,bu,Hn=Je(()=>{ji={x:-1.5,z:-5.4},ci={x:-3.05,z:6.55},Ut={x:7.05,z:.55},zo={x:1.05,z:-2.7},On=[{x:-4.6,z:-2.45},{x:1.45,z:-2.45},{x:6.9,z:1.42}],Ke=Object.freeze({x:4.15,z:4.25,width:4,depth:2.5}),ko=[{x:-1.65,z:2.15},{x:.75,z:.92}],Sr={x:2.1,z:-2.34},Kt={x:-2.77,z:4.63},vu={x:.1,z:4.35},kt={left:-11.25,right:-4.6,back:1.55,front:6.25,bridge:-8.3},Yl=(s,e,t,n,i,r)=>s>t&&s<n&&e>i&&e<r;bu=[[Kt.x-1.32,Kt.x+1.32,Kt.z-.98,Kt.z-.78],[-7.05,-3.46,-2.22,-1.55],[.46,4.02,-2.22,-1.55],[-7.06,-6.59,-8.25,-1.55],[3.53,4.05,-8.25,-1.55],[-6.75,3.85,-8.1,-6.37],[-6.63,-3.45,-6.5,-4.32],[.57,3.64,-6.5,-4.32],[-2.95,-.05,-6.45,-5.63],[5.68,8.5,-1.36,-.42],[8.53,10.32,-3.28,-.25],[-4.48,-3.47,5.98,7.15],[-4.66,-3.66,-.88,.06],[kt.left-.05,kt.bridge-.7,kt.back-.08,kt.front+.08],[kt.bridge+.7,kt.right+.05,kt.back-.08,kt.front+.08],[-12,-10.16,-8,-.65],[-8.34,-6.95,-8,-.65]]});function Mu(s){let e=new Map,t=new Map,n=s.clone();return Ru(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ru(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Ru(s.children[n],e.children[n],t)}var Nu=Je(()=>{});function Zl(s){let e=new Map;return s.traverse(t=>{if(!t.isMesh)return;let n=i=>!i.color||!/cloth|robe|linen|outer|衣|袍/i.test(i.name)?i:(e.has(i)||e.set(i,i.clone()),e.get(i));t.material=Array.isArray(t.material)?t.material.map(n):n(t.material)}),t=>{let n=new Te(Fg[t]??"#ffffff");for(let[i,r]of e)r.color.copy(i.color).multiply(n)}}function AP(s,e,t){if(s.teaPose)return s.teaPose(e,t);if(!t.bones){t.bones=new Map;for(let i of["upper_armR","upper_armL","forearmR","forearmL","chest"]){let r=s.group.getObjectByName(i);r&&t.bones.set(r,r.rotation.clone())}}for(let[i,r]of t.bones)i.rotation.copy(r),i.name.startsWith("upper_arm")&&(i.rotation.x-=.8+(t.reach??0)),i.name.startsWith("forearm")&&(i.rotation.x-=1.05-(t.reach??0)*.8);s.group.updateWorldMatrix(!0,!0);let n=s.group.getObjectByName("handR");n&&e.position.copy(s.group.worldToLocal(n.getWorldPosition(new M))),s.commitExternalPose?.()}var Fg,CP=Je(()=>{Ko();Fg=["#c9d9e2","#ccd9b9","#ddcebd"]});var Ou,wu=Je(()=>{Ou="./assets/wayfarer-XGODJQPJ.glb"});var Au,Uu=Je(()=>{Au="./assets/qingxu-32RUNOIP.glb"});function vr({detail:s="young"}={}){let e=new It,t=new Map,n=[],i=s==="master",r=i?Au:Ou,o,a,l,c="idle",f=0,P=0,h=0,d=0;$P.has(r)||$P.set(r,new Tr().loadAsync(r).then(u=>u.scene));function p(u,y=0,x=0,g=0){let S=t.get(u);S&&(Cu.setFromEuler(Dg.set(y,x,g,"XYZ")),S.node.quaternion.copy(S.local).multiply(qg.copy(S.world).invert()).multiply(Cu).multiply(S.world))}function _(u,y={}){let x=y.reach??0;p("upper_armR",.72+x,0,.05),p("forearmR",1.18-x*.64,0,-.38),p("upper_armL",.42,0,-.11),p("forearmL",1.02,0,.62);let g=t.get("handR");g&&(g.node.getWorldPosition($u),u.position.copy(e.worldToLocal($u)),u.position.y+=.028)}let m={group:e,ready:$P.get(r).then(u=>{o=Mu(u),o.scale.setScalar(i?1.3:1.32),e.add(o),o.updateMatrix(),o.updateMatrixWorld(!0);let y=new pt;e.getWorldQuaternion(y).invert(),e.updateWorldMatrix(!0,!0),o.traverse(x=>{if(x.isBone){let g=x.getWorldQuaternion(new pt).premultiply(y);t.set(x.name,{node:x,local:x.quaternion.clone(),world:g}),x.name==="hips"&&(a={node:x,rest:x.position.y})}x.isMesh&&(x.castShadow=!0,x.receiveShadow=!0,x.frustumCulled=!1,x.morphTargetDictionary&&n.push(x))}),l=Zl(e),l(d),m.update(0,.1,0)}),setMode(u){c=u},setRobe(u){d=u,l?.(u)},greet(u){P=u+1.1},update(u,y,x=0){if(!o)return;h=Fn.damp(h,c==="kneel"?1:0,13,y),f+=x*y*8.1;let g=Math.sin(f),S=Math.sin(u*1.65)*.011;a.node.position.y=a.rest-.46*h+.01*Math.abs(g)*x,p("spine",S+(c==="sweep"?-.11:0)+.12*h),p("chest",S+(P>u?-.17*Math.sin((P-u)*2.85):0),.035*g*x),p("neck",-.045*h,Math.sin(u*.53)*.052),p("head",S*.5,Math.sin(u*.31)*.038);for(let[v,N]of[["R",1],["L",-1]]){let w=g*N*x;p("thigh"+v,1.24*h+.53*w,0,N*-.22*h),p("shin"+v,-2.69*h-.5*Math.max(0,-w)),p("foot"+v,.6*h-.11*w),p("upper_arm"+v,.46*h-.37*w+.035,0,N*(.18*h+.025)),p("forearm"+v,.91*h+.11,0,-N*.46*h)}if(c==="sweep"){let v=Math.sin(u*4.1);p("upper_armR",.74,0,.08+.25*v),p("forearmR",.66,0,-.39),p("upper_armL",.94,0,-.1+.15*v),p("forearmL",.74,0,.58)}for(let v of n)for(let[N,w]of Object.entries(v.morphTargetDictionary))v.morphTargetInfluences[w]=N==="restingFold"||N==="kneelingCover"?h:0},hand(u){return e.worldToLocal(t.get("handR").node.getWorldPosition(u))},teaPose:_,destroy(){e.removeFromParent()}};return m}function Ju(){let s=new It,e=[[.039,0],[.043,.012],[.049,.018],[.076,.085],[.074,.09],[.067,.088],[.041,.025]],t=new Ot({color:11911598,roughness:.3,side:Tt}),n=new rt(new ps(e.map(r=>new B(...r)),22),t),i=new rt(new ro(.065,22),new Ot({color:9461806,roughness:.22}));return i.rotation.x=-Math.PI/2,i.position.y=.08,s.add(n,i),s.visible=!1,s}function zu(){let s=new It,e=new rt(new tn(.015,.021,1.36,12),new Ot({color:8939335}));e.position.y=.87,s.add(e);let t=new Ot({color:11770212}),n=new Ot({color:5784884}),i=337,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),o=new In(new tn(.007,.012,1,5),t,72),a=new gt;for(let l=0;l<o.count;l++){let c=new M((r()-.5)*.44,r()*.055,(r()-.5)*.115),f=new M(c.x*.19,.38+r()*.09,c.z*.36);a.position.copy(c).lerp(f,.5),a.quaternion.setFromUnitVectors(new M(0,1,0),f.clone().sub(c).normalize()),a.scale.set(1,f.distanceTo(c),1),a.updateMatrix(),o.setMatrixAt(l,a.matrix)}s.add(o);for(let l of[.24,.28,.33]){let c=new rt(new tn(.064,.069,.018,14),n);c.position.y=l,c.scale.z=.55,s.add(c)}return s.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),s.visible=!1,s}var $P,Dg,Cu,qg,$u,JP=Je(()=>{Nn();UP();Nu();CP();wu();Uu();$P=new Map,Dg=new en,Cu=new pt,qg=new pt,$u=new M});var Ko=Je(()=>{Nn();Hn();JP()});function zP(){let s=72,e=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),t=[];for(let n of ko)for(let i=0;i<48;i++)t.push({id:t.length,x:n.x+(e()-.5)*2.6,z:n.z+(e()-.5)*1.3,angle:e()*6.28,scale:.65+e()*.7,vx:0,vz:0,hop:0});return t}function ec(s,e,t,n){let i=n.x-t.x,r=n.z-t.z,o=i*i+r*r,a=o?Math.max(0,Math.min(1,((s-t.x)*i+(e-t.z)*r)/o)):0;return Math.hypot(s-t.x-i*a,e-t.z-r*a)}function ku(s,e,t,n){return s.x+=s.vx*n,s.z+=s.vz*n,s.angle+=(s.vx+s.vz)*2*n,s.vx*=t,s.vz*=t,s.hop=Math.max(0,s.hop-e*.35),Math.hypot(s.vx,s.vz)<.006&&!s.hop?(s.vx=0,s.vz=0,!1):!0}function Ku(s,e,t,n,i,r){if(!n||!i||ec(e,t,n,i)>=.27)return!1;let o=(i.x-n.x)/Math.max(r,.008),a=(i.z-n.z)/Math.max(r,.008),l=Math.hypot(o,a);if(l<=.08)return!1;s.vx+=o*.55,s.vz+=a*.55;let c=Math.max(1,Math.hypot(s.vx,s.vz)/2);return s.vx/=c,s.vz/=c,s.hop=Math.min(.1,l*.015),!0}var tc=Je(()=>{Hn();Hn()});var nc,Gu=Je(()=>{Ko();tc();tc();nc=class{constructor(e){this.world=e,this.leaves=zP(),this.moving=new Set,this.touched=new Set,this.previous=null,this.sample=new M,this.transform=new It,this.roomCount=0;let t=new nt;t.setAttribute("position",new ot(new Float32Array([0,0,-.14,-.075,.014,-.02,0,.028,0,0,0,-.14,0,.028,0,.075,.014,-.02,-.075,.014,-.02,-.05,.008,.09,0,.028,0,.075,.014,-.02,0,.028,0,.05,.008,.09,-.05,.008,.09,0,0,.15,0,.028,0,.05,.008,.09,0,.028,0,0,0,.15]),3)),t.computeVertexNormals();let n=["#a46a2e","#ad843f","#746443","#80522b","#bc9550"].map(i=>new Te(i));this.batch=new In(t,new Ot({roughness:.95,side:2}),this.leaves.length),this.batch.name="\u53EF\u626B\u52A8\u7684\u5EAD\u9662\u843D\u53F6",this.batch.castShadow=!0,this.batch.receiveShadow=!0;for(let i of this.leaves)this.batch.setColorAt(i.id,n[i.id%48%n.length]),this.writeMatrix(i);this.batch.instanceMatrix.needsUpdate=!0,this.batch.computeBoundingSphere(),e.scene.add(this.batch)}writeMatrix(e){let t=this.transform;t.position.set(e.x,Gt(e.x,e.z)+.025+e.hop,e.z),t.rotation.set(0,e.angle,Math.sin(e.hop*20)*.2),t.scale.setScalar(e.scale),t.updateMatrix(),this.batch.setMatrixAt(e.id,t.matrix);let n=this.batch.boundingSphere;n&&(n.radius=Math.max(n.radius,n.center.distanceTo(t.position)+.2))}resetRoom(){this.touched.clear(),this.moving.clear(),this.previous=null,this.lastCount=-1,this.roomCount=0,this.leaves=zP();for(let e of this.leaves)this.writeMatrix(e);this.batch.instanceMatrix.needsUpdate=!0,this.world.engine.wake()}applyRoom(e){for(let[t,n,i,r,o]of e){let a=this.leaves[t];Object.assign(a,{x:n,z:i,angle:r,hop:o,vx:0,vz:0}),o?this.moving.add(a):this.moving.delete(a),this.writeMatrix(a)}e.length&&(this.batch.instanceMatrix.needsUpdate=!0,this.world.engine.wake())}nearest(){let e=this.world.engine.self.group.position;return ko.reduce((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)<Math.hypot(n.x-e.x,n.z-e.z)?t:n)}start(){this.previous=null,this.lastCount=-1}update(e){let t=this.world,n=t.localAction,i=n?.kind==="sweep"&&!n.painting;if(i){let l=t.online?.id?this.roomCount:this.touched.size;this.lastCount!==l&&(this.lastCount=l,t.onStatus("\u5DF2\u62E2\u52A8 "+l+" \u7247\u843D\u53F6 \xB7 "+(t.online?.id?"\u540C\u5EAD\u73A9\u5BB6\u53EF\u89C1":"\u518D\u70B9\u626B\u53F6\u6536\u5E1A\uFF0C\u70B9\u51FB\u5730\u9762\u6362\u4F4D\u7F6E")))}if(t.online?.id)return;let r=i&&t.sweepContact?.grounded?t.sweepContact.point:null;if(r&&this.previous&&r.distanceToSquared(this.previous)>1e-7)for(let l of this.leaves)Ku(l,l.x,l.z,this.previous,r,e)&&(this.touched.add(l.id),this.moving.add(l));if(this.previous=r?this.sample.copy(r):null,!this.moving.size)return;let o=Math.exp(-7*e),a=(1-o)/7;for(let l of this.moving)ku(l,e,o,a)||this.moving.delete(l),this.writeMatrix(l);this.batch.instanceMatrix.needsUpdate=!0,t.engine.wake()}dispose(){this.batch.removeFromParent(),this.batch.dispose(),this.batch.geometry.dispose(),this.batch.material.dispose()}}});var Xu,Lu=Je(()=>{Xu="./assets/stone_tiles_02-color-DYZUATBS.webp"});var Fu,Vu=Je(()=>{Fu="./assets/stone_tiles_02-normal-GGJDPXJH.webp"});var Qu,Hu=Je(()=>{Qu="./assets/wood_planks-color-5CCR5JMO.webp"});var qu,Du=Je(()=>{qu="./assets/wood_planks-normal-S2XHSSVO.webp"});var Bu,Wu=Je(()=>{Bu="./assets/plastered_wall_04-color-P3QXS7UF.webp"});var Yu,ju=Je(()=>{Yu="./assets/plastered_wall_04-normal-S2E5Z73L.webp"});var ep,Zu=Je(()=>{ep="./assets/forest_floor-color-FLBMUE37.webp"});var np,tp=Je(()=>{np="./assets/forest_floor-normal-GN3IKH7V.webp"});var sp,ip=Je(()=>{sp="./assets/mossy_rock-color-ZJ2TCXKZ.webp"});var op,rp=Je(()=>{op="./assets/mossy_rock-normal-7SJFVD2J.webp"});var lp,ap=Je(()=>{lp="./assets/granite_tile-color-EKTQ7KLO.webp"});var fp,cp=Je(()=>{fp="./assets/granite_tile-normal-NDRTU7QW.webp"});var hp,Pp=Je(()=>{hp="./assets/cedar-grain-color-JHGW6AXM.webp"});var up,dp=Je(()=>{up="./assets/cedar-grain-normal-QE222JP4.webp"});var mp,pp=Je(()=>{mp="./assets/pine-bark-IN7VRZI2.webp"});function Un(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}function Go(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new ti(n);return i.colorSpace=Et,i.anisotropy=4,i}async function yp(s){let e=new Ti,t=Math.min(s.capabilities.getMaxAnisotropy(),8);async function n(d,p,_,m,u=.9){let[y,x]=await Promise.all([p,_].map(g=>e.loadAsync(g)));y.colorSpace=Et;for(let g of[y,x])g.wrapS=g.wrapT=Kn,g.anisotropy=t;return it(d,{map:y,normalMap:x,normalScale:new B(m,m),roughness:u})}let[i,r,o,a,l,c,f,P]=await Promise.all([n(15197400,Xu,Fu,.75),n(15975833,Qu,qu,.34),n(16776435,Bu,Yu,.37),n(11776396,ep,np,.65),n(13816505,sp,op,1.1),n(13422269,lp,fp,.48),n(14333084,hp,up,.28,.68),e.loadAsync(mp)]),h=c.clone();return h.color.set(15131604),P.colorSpace=Et,P.wrapS=P.wrapT=Kn,P.anisotropy=t,{paving:i,wood:r,cedar:f,plaster:o,earth:a,rock:l,granite:c,cut:h,joint:it(5593430),charcoal:it(3753027,{roughness:.67}),tile:it(5463648,{roughness:.61}),tileLip:it(8159869,{roughness:.63}),lacquer:it(7552050,{roughness:.55}),ink:it(2504501),blue:it(3430225),gold:it(11637849,{metalness:.38,roughness:.53}),bronze:it(8549205,{metalness:.48,roughness:.48}),paper:it(15912594,{emissive:15245386,emissiveIntensity:.2,side:Tt}),bark:it(13748926,{map:P}),reed:it(7832655,{side:Tt})}}function sn(s,e=!1){let t=new nt,n=[],i=[],r=[],o=s[0].length;for(let a=0;a<s.length;a++)for(let l=0;l<o;l++){let c=s[a][l];if(n.push(...c.slice(0,3)),i.push(...c.length>=5?c.slice(3,5):[l/(o-1),a/(s.length-1)]),l&&a){let f=a*o+l,P=f-o-1,h=P+1,d=f-1;r.push(...e?[P,d,h,h,d,f]:[P,h,d,h,f,d])}}return t.setAttribute("position",new Le(n,3)),t.setAttribute("uv",new Le(i,2)),t.setIndex(r),t.computeVertexNormals(),t}var it,_p,gp,f2,P2,xp,Mi,h2,d2,br,Lo=Je(()=>{Nn();nP();Lu();Vu();Hu();Du();Wu();ju();Zu();tp();ip();rp();ap();cp();Pp();dp();pp();it=(s,e={})=>new Ot({color:s,roughness:.82,...e});_p=new cn,gp=new tn(1,1,1,20),f2=new Hi(1,16,10),P2=new M(0,1,0),xp=new Te(16777215),Mi=(s,e,t)=>new M(s,e,t),h2=s=>new M(...s),d2=s=>new pt().setFromEuler(new en(...s));br=class{constructor(){this.parts=new Map,this.frame=new Ue,this.shapeCache=new Map}shape(e,t){return this.shapeCache.has(e)||this.shapeCache.set(e,t()),this.shapeCache.get(e)}place(e,t,n,i,r){let o=this.frame;this.frame=o.clone().multiply(new Ue().makeTranslation(e,t,n)).multiply(new Ue().makeRotationY(i)),r(),this.frame=o}add(e,t,n=0,i=0,r=0,o=[1,1,1],a=[0,0,0],l=null){let c=this.parts.get(t);c||this.parts.set(t,c=new Map);let f=c.get(e);f||c.set(e,f=[]);let P=a.isQuaternion?a:d2(a),h=new Ue().compose(Mi(n,i,r),P,h2(o)).premultiply(this.frame);f.push({matrix:h,tone:l==null?xp:new Te(l)})}box(e,t,n,i,r,o,a,l=[0,0,0],c){this.add(_p,a,e,t,n,[i,r,o],l,c)}post(e,t,n,i,r,o){this.add(gp,o,e,t+r/2,n,[i,r,i])}oval(e,t,n,i,r,o,a,l=[0,0,0],c){this.add(f2,a,e,t,n,[i,r,o],l,c)}beam(e,t,n,i,r,o=!1,a){let l=Mi(...e),c=Mi(...t),f=c.clone().sub(l),P=f.length();if(P<1e-4)return;l.lerp(c,.5);let h=new pt().setFromUnitVectors(P2,f.normalize());this.add(o?gp:_p,r,l.x,l.y,l.z,[n,P,i],h,a)}tube(e,t,n,i=7,r=e.length*3){let o=new Gn(e.map(a=>Mi(...a)));this.add(new xo(o,r,t,i,!1),n)}turned(e,t,n,i,r,o=32){let a="lathe "+o+" "+JSON.stringify(i);this.add(this.shape(a,()=>new ps(i.map(l=>new B(...l)),o)),r,e,t,n)}ring(e,t,n,i,r,o,a=[0,0,0]){let l=this.shape("ring "+i+"/"+r,()=>new go(i,r,i<.12?5:8,i<.12?20:48));this.add(l,o,e,t,n,[1,1,1],a)}floor(e,t,n,i,r,o,a){let l=(c,f)=>[c,r,f,c/o,-f/o];this.add(sn([[l(e,i),l(n,i)],[l(e,t),l(n,t)]]),a)}finish(e){for(let[t,n]of this.parts){let i=[];for(let[r,o]of n)if(o.length>=4){let a=new In(r,t,o.length);o.forEach(({matrix:l,tone:c},f)=>{a.setMatrixAt(f,l),c.equals(xp)||a.setColorAt(f,c)}),a.castShadow=t.userData.shadow!==!1,a.receiveShadow=!0,a.computeBoundingSphere(),e.add(a)}else for(let{matrix:a,tone:l}of o){let c=r.index?r.toNonIndexed():r.clone();c.applyMatrix4(a);for(let h of Object.keys(c.attributes))["position","normal","uv"].includes(h)||c.deleteAttribute(h);let f=c.attributes.position.count,P=new Float32Array(f*3);for(let h=0;h<f;h++)l.toArray(P,h*3);c.setAttribute("color",new ot(P,3)),i.push(c)}if(i.length){let r=t.clone();r.vertexColors=!0;let o=new rt(gu(i),r);o.castShadow=t.userData.shadow!==!1,o.receiveShadow=!0,e.add(o),i.forEach(a=>a.dispose())}}this.parts.clear()}}});function u2(){let s=[-.5,-.485,-.44,-.37,-.29,-.23,-.215,-.13,0,.14,.28,.42,.5],e=[.12,.28,.38,.415,.37,.25,.085,.045,.018,.014,.04,.075,.12];return sn([[-.54,.93,0],[.36,1,.012],[.45,1.035,.045],[.5,1.035,.045],[.5,1.03,-.035]].map(([n,i,r])=>s.map((o,a)=>[o*i,e[a]+r,n])),!0)}function kP(s,e,t,n,i=!1){let r=new Gn(t.map(a=>Mi(...a))),o=[];for(let a=0;a<=24;a++){let l=a/24,c=r.getPoint(l),f=r.getTangent(l),P=new M().crossVectors(f,Mi(0,1,0)).normalize(),h=new M().crossVectors(P,f).normalize(),d=n*(i?Math.max(.008,(1-l)**.72):.89+.11*Math.sin(Math.PI*l)),p=[];for(let _=0;_<=10;_++){let m=_/10*Math.PI*2,u=c.clone().addScaledVector(P,d*Math.cos(m)).addScaledVector(h,d*.8*Math.sin(m));p.push([u.x,u.y,u.z,_/10,l])}o.push(p)}s.add(sn(o,!0),e)}function p2(s,e,t,n,i,r,o){s.place(t,n,i,r<0?Math.PI:0,()=>{let a=new Mn;a.moveTo(-.2,.045),a.bezierCurveTo(.22,.03,.49,.2,.51,.45),a.bezierCurveTo(.53,.63,.4,.83,.51,.96),a.bezierCurveTo(.28,.91,.21,.72,.29,.58),a.bezierCurveTo(.16,.61,.09,.69,.11,.78),a.bezierCurveTo(-.02,.68,0,.5,.13,.4),a.bezierCurveTo(.23,.31,.04,.28,-.12,.26),a.closePath();let l=s.shape("ridge-fish",()=>new Fi(a,{depth:.14,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2,curveSegments:10}));s.add(l,e.tile,0,0,-.07*o,[o,o,o]),s.oval(-.13*o,.21*o,0,.28*o,.16*o,.14*o,e.tile),s.oval(-.33*o,.17*o,0,.16*o,.082*o,.12*o,e.tileLip),s.oval(-.31*o,.076*o,0,.165*o,.042*o,.104*o,e.tile);for(let c of[-1,1]){let f=c*.135*o;s.oval(-.23*o,.265*o,f,.041*o,.045*o,.018*o,e.gold);for(let P=0;P<3;P++)s.tube([[-.16*o,.11*o,f],[.09*o,(.16+P*.06)*o,f],[.24*o,(.2+P*.075)*o,f]],.012*o,e.tileLip,5,8)}})}function ic(s,e,{width:t,depth:n,eave:i,rise:r,small:o=!1}){let a=t/2,l=n/2,c=a-(o?.58:1.34),f=o?.235:.225,P=o?.36:.62,h=Un(Math.round(t*385)),d=(y,x,g)=>{let S=y*(c+(a-c)*x),v=P*Math.pow(Math.abs(y),5)*x**1.6;return Mi(S,i+r*(1-x)**1.65+v,g*l*x)},p=s.shape("overlapping-pan-and-cover",u2),_=[15789540,14541019,16644591,15198695,14277332,15856108];function m(y,x,g){let S=[];for(let v=0;v<=10;v++){let N=[];for(let w=0;w<=20;w++){let b=y(w/10-1,v/10);N.push([b.x,b.y-.06,b.z])}S.push(N)}s.add(sn(S,!0),e.charcoal);for(let v=0;v<g;v++){let N=(v+.5)/g;for(let w=0;w<x;w++){let b=(w+.5)*2/x-1,T=y(b,N),U=y(b,(v+1)/g).sub(y(b,v/g)),C=y((w+1)*2/x-1,N).sub(y(w*2/x-1,N)),k=C.length(),V=U.length();if(k<.012||V<.02)continue;let H=U.normalize(),L=new M().crossVectors(H,C).normalize();L.y<0&&L.negate();let ne=new M().crossVectors(L,H).normalize(),F=new pt().setFromRotationMatrix(new Ue().makeBasis(ne,L,H));s.add(p,e.tile,T.x,T.y,T.z,[k*1.016,k*.6,V*1.035],F,_[Math.floor(h()*_.length)])}}}for(let y of[-1,1]){m((g,S)=>d(g,S,y),Math.ceil(t/f),Math.ceil(l/.36));let x=Array.from({length:23},(g,S)=>d(S/11-1,1,y).toArray());kP(s,e.charcoal,x,.052);for(let g=0;g<=Math.round(t/f);g++){let S=d(g/Math.round(t/f)*2-1,1,y);s.beam([S.x,S.y+.014,S.z-.018*y],[S.x,S.y+.014,S.z+.043*y],.052,.052,e.charcoal,!0),s.ring(S.x,S.y+.014,S.z+.046*y,.043,.006,e.tile),s.oval(S.x,S.y+.014,S.z+.048*y,.017,.017,.008,e.tile)}for(let g=0;g<=Math.ceil(t/.4);g++){let S=g/Math.ceil(t/.4)*2-1,v=d(S,.58,y),N=d(S,1,y);v.y-=.19,N.y-=.17,s.beam(v.toArray(),N.toArray(),.082,.096,e.wood)}}for(let y of[-1,1]){m((g,S)=>Mi(y*(c+(a-c)*S),i+r*(1-S)**1.65+P*S**1.6*(.32+.68*Math.abs(g)**4),g*l*S),Math.ceil(n/f),Math.ceil((a-c+r)/.36));for(let g of[-1,1]){let S=Array.from({length:10},(N,w)=>d(y,w/9,g).toArray());S.forEach(N=>N[1]+=.105),kP(s,e.tile,S,.086);let v=d(y,1,g);kP(s,e.tile,[[v.x-.3*y,v.y+.075,v.z-.16*g],[v.x,v.y+.15,v.z],[v.x+.16*y,v.y+.29,v.z+.07*g],[v.x+.22*y,v.y+.44,v.z+.09*g]],.093,!0),o||(s.beam([v.x,v.y-.055,v.z],[v.x,v.y-.26,v.z],.011,.011,e.bronze,!0),s.turned(v.x,v.y-.43,v.z,[[.105,0],[.095,.035],[.064,.075],[.047,.134],[.014,.16]],e.bronze,18))}}let u=i+r;s.box(0,u+.095,0,2*c+.27,.23,.22,e.charcoal),s.beam([-c-.16,u+.242,0],[c+.16,u+.242,0],.084,.084,e.tileLip,!0);for(let y=-c+.18;y<c;y+=.36)s.box(y,u+.11,0,.028,.16,.231,e.tileLip);for(let y of[-1,1])p2(s,e,y*(c-.04),u+.18,0,y,o?.45:.76)}var Ep=Je(()=>{Nn();Lo()});function sc(s,e,t,n,i,r,o,a,l=!1){let c="inscription "+t,f=Go(l?160:768,l?728:236,(h,d,p)=>{h.fillStyle="#252e29",h.fillRect(0,0,d,p);let _=Un(13);for(let m=0;m<3100;m++)h.fillStyle=_()>.5?"#7d70561a":"#141e2029",h.fillRect(_()*d,_()*p,1+_()*10,1);h.strokeStyle="#b39c67",h.lineWidth=3,h.strokeRect(6,6,d-12,p-12),h.lineWidth=1,h.strokeRect(12,12,d-24,p-24),h.textAlign="center",h.textBaseline="middle",h.fillStyle="#e5c78c",h.font="600 "+(l?83:134)+'px "KaiTi","STKaiti","Noto Serif CJK SC","SimSun",serif',l?[...t].forEach((m,u)=>h.fillText(m,d/2,(u+.65)*p/(t.length+.3))):[...t].forEach((m,u)=>h.fillText(m,d*(u+1)/(t.length+1),p*.52))}),P=it(16777215,{map:f,roughness:.72});P.name=c,s.box(n,i,r,o+.075,a+.075,.095,e.wood),s.add(new Ln(o,a),P,n,i,r+.053)}function rc(s,e,t,n,i,r,o,a){s.box(t,n,i-.025,r+.11,o+.13,.085,e.ink);let l=m2(e);s.box(t,n,i+.021,r,o,.023,l);let c=(p,_,m=.034)=>s.beam([t+p[0],n+p[1],i+.061],[t+_[0],n+_[1],i+.061],m,.041,e.wood);for(let p of[-1,1])c([-r/2,p*o/2],[r/2,p*o/2],.066),c([p*r/2,-o/2],[p*r/2,o/2],.066);let f=a?3:2,P=a?3:2,h=r/f,d=o/P;for(let p=0;p<=f;p++)c([-r/2+p*h,-o/2],[-r/2+p*h,o/2],.031);for(let p=1;p<P;p++)c([-r/2,-o/2+p*d],[r/2,-o/2+p*d],.031);for(let p=0;p<f;p++)for(let _=0;_<P;_++){let m=-r/2+(p+.5)*h,u=-o/2+(_+.5)*d,y=[[0,-d*.47],[h*.46,0],[0,d*.47],[-h*.46,0],[0,-d*.47]];for(let x=0;x<4;x++)c([m+y[x][0],u+y[x][1]],[m+y[x+1][0],u+y[x+1][1]],.022);s.box(t+m,n+u,i+.073,.067,.067,.028,e.bronze,[0,0,Math.PI/4])}}function m2(s){return s.screen||(s.screen=it(11970695,{roughness:1})),s.screen}function _2(s,e,t,n,i){s.place(t,i,n,0,()=>{let r=new Mn;r.moveTo(-.58,.18),r.lineTo(-.58,.08),r.quadraticCurveTo(-.55,-.03,-.39,-.04),r.lineTo(-.31,-.06),r.quadraticCurveTo(-.2,-.1,-.15,-.2),r.lineTo(.15,-.2),r.quadraticCurveTo(.2,-.1,.31,-.06),r.lineTo(.39,-.04),r.quadraticCurveTo(.55,-.03,.58,.08),r.lineTo(.58,.18),r.closePath();let o=s.shape("bracket-arm",()=>new Fi(r,{depth:.13,bevelEnabled:!0,bevelThickness:.01,bevelSize:.012,bevelSegments:1,curveSegments:5}));s.box(0,-.31,0,.31,.17,.33,e.wood),s.add(o,e.blue,0,-.04,-.067),s.add(o,e.blue,0,.12,0,[1,1,1],[0,Math.PI/2,0]);for(let a of[-1,1])s.box(a*.44,.19,.02,.21,.14,.25,e.lacquer),s.box(a*.44,.255,.02,.24,.045,.29,e.gold),s.box(0,.35,a*.43,.26,.15,.22,e.cedar)})}function Xo(s,e,t,n,i,r,o=.16){s.turned(t,i,n,[[o*1.65,0],[o*1.65,.07],[o*1.35,.105],[o*1.46,.15],[o*1.32,.235],[o,.265]],e.cut),s.post(t,i+.255,n,o,r-i-.255,e.cedar),s.turned(t,i+.26,n,[[o*1.04,0],[o*1.075,.035],[o*1.03,.065]],e.bronze,24),_2(s,e,t,n,r-.1)}function Tp(s,e,t,n,i,r=1){if(!e.lanternSilk){let o=Go(512,256,(a,l,c)=>{a.fillStyle="#f1d19b",a.fillRect(0,0,l,c);for(let f=0;f<64;f++)a.fillStyle=f%8?"#ab784b28":"#93633e70",a.fillRect(f*8,0,f%8?1:3,c);for(let f=8;f<c;f+=6)a.fillStyle="#e3b7795a",a.fillRect(0,f,l,1);for(let f of[20,32,221,231])a.strokeStyle="#9e7449",a.lineWidth=2,a.beginPath(),a.moveTo(0,f),a.lineTo(l,f),a.stroke();for(let f=0;f<8;f++){let P=f*64+32;a.strokeStyle="#9e754d",a.lineWidth=2,a.beginPath(),a.moveTo(P-11,125),a.quadraticCurveTo(P-1,119,P+2,115),a.quadraticCurveTo(P+1,125,P+12,123),a.stroke()}});e.lanternSilk=it(16777215,{map:o,emissive:15050334,emissiveIntensity:.14,side:Tt})}s.place(t,n,i,0,()=>{let o=r,a=.225*o;s.beam([0,.61*o,0],[0,.31*o,0],.013,.013,e.bronze,!0),s.turned(0,0,0,[[a*.63,-.275*o],[a*.92,-.195*o],[a,.04*o],[a*.91,.19*o],[a*.58,.27*o]],e.lanternSilk,32);for(let l of[-1,1])s.turned(0,l*.225*o,0,[[a*.72,-.032*o],[a*.91,0],[a*.86,.037*o]],e.bronze,24);for(let l=0;l<12;l++){let c=l*Math.PI/6,f=[[.7,-.26],[.96,-.18],[1.03,.025],[.95,.18],[.67,.26]];s.tube(f.map(([P,h])=>[a*P*Math.cos(c),h*o,a*P*Math.sin(c)]),.006*o,e.wood,5,13)}s.beam([0,-.25*o,0],[0,-.49*o,0],.012,.012,e.gold,!0),s.turned(0,-.61*o,0,[[.043*o,0],[.035*o,.08*o],[.015*o,.125*o]],e.lacquer,10)})}function KP(s,e,t,n,i){s.box(0,n,i,t,.24,.15,e.blue);for(let r of[-1,1])s.box(0,n+r*.12,i+.04,t,.026,.105,e.gold);for(let r=-t/2+.42;r<t/2-.18;r+=.42)s.box(r,n,i+.077,.115,.115,.018,e.bronze,[0,0,Math.PI/4]),s.box(r,n,i+.088,.067,.067,.012,e.blue,[0,0,Math.PI/4])}function GP(s,e,t,n,i){s.turned(t,n,i,[[.48,0],[.55,.035],[.55,.068],[.47,.11],[.1,.135],[0,.132]],e.straw,40);for(let r=0;r<13;r++)s.ring(t,n+.124-r*.0017,i,.075+.034*r,.008,e.weave,[Math.PI/2,0,0])}function g2(s,e){s.box(0,1.01,-1.46,3.94,.19,1.27,e.cedar);for(let i of[-1.66,1.66])for(let r of[-.4,.4])s.turned(i,.012,-1.46+r,[[.135,0],[.14,.055],[.115,.094],[.105,.155],[.083,.205],[.077,.63],[.1,.7],[.108,.9]],e.cedar,12),s.box(i,.835,-1.46+r,.235,.11,.235,e.wood);s.box(0,.26,-1.46-.4,3.42,.085,.078,e.wood);for(let i of[-1.66,1.66])s.box(i,.26,-1.46,.082,.088,.85,e.wood);s.box(0,1.13,-1.46,4.1,.1,1.35,e.wood),s.box(0,.94,-1.46+.622,3.72,.23,.09,e.lacquer);for(let i=0;i<8;i++){let r=(i-3.5)*.43;s.tube([[r-.17,.938,-1.46+.674],[r-.09,.898,-1.46+.675],[r,.96,-1.46+.676],[r+.09,.984,-1.46+.676],[r+.17,.944,-1.46+.674]],.012,e.gold,5,14)}let n=Go(384,256,(i,r,o)=>{i.fillStyle="#365651",i.fillRect(0,0,r,o),i.strokeStyle="#af9968",i.lineWidth=4,i.strokeRect(9,9,r-18,o-18);for(let a=0;a<7;a++){let l=46+a*48;i.lineWidth=1.6,i.beginPath(),i.moveTo(l-21,155),i.quadraticCurveTo(l-16,137,l-4,142),i.bezierCurveTo(l-6,124,l+12,126,l+13,139),i.quadraticCurveTo(l+28,139,l+20,150),i.stroke()}i.lineWidth=2;for(let a of[87,192,297])i.beginPath(),i.arc(a,75,29,0,Math.PI*2),i.stroke(),i.save(),i.translate(a,75),i.rotate(Math.PI/4),i.strokeRect(-14,-14,28,28),i.restore();for(let a=12;a<r;a+=9)i.fillStyle=a%2?"#d3b578":"#9b805a",i.fillRect(a,o-23,2,17)});s.add(new Ln(1.42,.56),it(16777215,{map:n,side:Tt}),0,.83,-1.46+.69);for(let i of[-2.13,2.13])s.turned(i,.05,-1.46+.4,[[.21,0],[.22,.055],[.14,.1],[.075,.21],[.074,.65],[.14,.7],[.24,.72],[.24,.76],[.12,.79]],e.bronze),s.post(i,.82,-1.46+.4,.046,.24,e.paper);for(let i of[-.52,0,.52])s.turned(i,1.19,-1.46+.56,[[.048,0],[.054,.022],[.095,.08],[.093,.099]],e.porcelain,24)}function Sp(s,e){s.place(Kt.x,.08,Kt.z,0,()=>{s.box(0,.06,0,2.55,.12,1.88,e.granite);for(let t=0;t<13;t++)s.box((t-6)*.2,.16,0,.194,.08,1.94,e.wood);for(let t of[-1.17,0,1.17])s.post(t,.2,-.87,.062,.58,e.cedar),s.turned(t,.77,-.87,[[.079,0],[.081,.034],[.055,.06],[.018,.1]],e.bronze,16);for(let t of[.34,.65])s.box(0,t,-.87,2.39,.052,.068,e.cedar);for(let t=0;t<8;t++)s.box((t-3.5)*.28,.49,-.87,.16,.16,.033,e.wood,[0,0,Math.PI/4]);s.box(0,.208,0,1.49,.018,1.4,e.blue),GP(s,e,0,.22,0),s.box(.94,.32,-.28,.44,.09,.41,e.cedar);for(let t of[.8,1.08])s.box(t,.26,-.28,.055,.12,.3,e.wood);s.turned(.94,.37,-.28,[[.063,0],[.092,.025],[.11,.085],[.08,.11],[.085,.125]],e.bronze,24);for(let t=-1;t<=1;t++)s.beam([.94+t*.02,.48,-.28],[.94+t*.036,.69,-.28],.005,.005,e.wood,!0)})}function x2(s,e){let t=Go(768,512,(i,r,o)=>{let a=i.createLinearGradient(0,0,0,o);a.addColorStop(0,"#9b7559"),a.addColorStop(.52,"#baa181"),a.addColorStop(1,"#77604a"),i.fillStyle=a,i.fillRect(0,0,r,o);for(let[c,f]of["#a09376","#898771","#707969","#505f54"].entries()){i.fillStyle=f,i.beginPath(),i.moveTo(0,o);for(let P=0;P<=r;P+=4){let h=260+c*53+50*Math.sin(P*.008+c*4)+23*Math.sin(P*.022+c*.7)+9*Math.sin(P*.07+c);i.lineTo(P,h)}i.lineTo(r,o),i.closePath(),i.fill()}let l=Un(73);for(let c=0;c<7900;c++)i.fillStyle=l()>.5?"#f7e4ab17":"#3f342c16",i.fillRect(l()*r,l()*o,l()*3+1,1);for(let c of[190,384,578])i.strokeStyle="#c7ad73",i.lineWidth=3,i.beginPath(),i.arc(c,213,68,0,Math.PI*2),i.stroke(),i.lineWidth=1,i.beginPath(),i.arc(c,213,75,0,Math.PI*2),i.stroke()}),n=it(16777215,{map:t,roughness:1});s.add(new Ln(4.95,2.77),n,0,2.17,-2.17);for(let i of[-1,1])s.box(i*2.52,2.17,-2.14,.08,2.92,.1,e.gold)}function vp(s,e){e.straw=it(11309931),e.weave=it(8548172),e.porcelain=it(10137505,{roughness:.35}),s.place(ji.x,0,ji.z,0,()=>{s.box(0,.32,-.05,10.7,.57,7.12,e.joint);for(let t=0;t<2;t++){let n=t?11:12,i=10.72/n;for(let r=0;r<n;r++)s.box(-5.36+i*(r+.5),.17+t*.245,3.514,i-.018,.226,.15,e.granite,[0,0,0],r%4===1?13949134:16118247);for(let r of[-1,1])for(let o=0;o<8;o++)s.box(r*5.33,.17+t*.245,-3.55+(o+.5)*.89,.17,.226,.87,e.granite)}s.box(0,.64,-.05,10.83,.17,7.21,e.cut),s.floor(-5.35,-3.58,5.35,3.64,.76,3.3,e.paving);for(let t=0;t<4;t++){let n=4.8-t*.326,i=.23+t*.17;s.box(0,(i+.07)/2,n,3.91,i-.07,.36,e.cut),s.box(0,i-.035,n+.15,3.98,.065,.1,e.granite)}s.place(0,.76,0,0,()=>{s.floor(-4.56,-2.19,4.56,1.09,.013,2.3,e.wood),s.box(0,.04,1.15,4.79,.08,.13,e.cedar),s.box(0,1.82,-2.32,9.55,3.64,.25,e.plaster);for(let t of[-1,1]){s.box(t*4.65,1.82,-.18,.26,3.63,4.5,e.plaster),s.box(t*3.68,1.82,.95,2.18,3.63,.18,e.plaster),s.box(t*3.68,.4,1.05,2.21,.76,.12,e.cedar),rc(s,e,t*3.68,1.96,1.072,1.83,1.69,!0),s.box(t*3.68,2.99,1.09,2.24,.115,.17,e.wood);for(let n of[-2.17,1,2.83])Xo(s,e,t*4.65,n,0,3.26,.156);Xo(s,e,t*2.5,2.83,0,3.26,.168),Xo(s,e,t*2.5,.98,0,3.26,.14),sc(s,e,t<0?"\u677E\u98CE\u5165\u9759\u5BA4":"\u5C71\u6708\u7167\u95F2\u5FC3",t*2.5,1.8,3.008,.225,1.67,!0),Tp(s,e,t*3.54,2.9,2.69,.96),GP(s,e,t*3.03,.014,2.22)}x2(s,e),g2(s,e);for(let t=0;t<11;t++)s.box(-4.45+t*.89,3.42,-.54,.1,.19,3.45,e.wood);for(let t of[1,2.83,-2.2])s.box(0,3.48,t,10,.24,.23,e.wood),s.box(0,3.63,t,10.29,.1,.29,e.cedar);KP(s,e,9.98,3.35,2.91),s.box(0,3.01,1.02,5.05,.64,.18,e.cedar),sc(s,e,"\u542C\u677E\u89C2",0,3.17,2.99,2.16,.62),s.box(0,3.62,-.2,9.8,.1,5.86,e.wood),ic(s,e,{width:11.7,depth:7.85,eave:3.68,rise:1.85})})})}function bp(s,e){s.place(-9.25,0,-1.67,0,()=>{let o=new Mn;o.moveTo(-6.6/2,-.12),o.lineTo(6.6/2,-.12),o.lineTo(6.6/2,2.92),o.lineTo(-6.6/2,2.92),o.closePath();let a=new ds;a.absarc(0,1.31,1.33,0,Math.PI*2,!0),o.holes.push(a),s.add(new Fi(o,{depth:.32,bevelEnabled:!1,curveSegments:48}),e.plaster);for(let l=0;l<44;l++){let c=l*Math.PI*2/44,f=1.33+.075;s.box(Math.sin(c)*f,1.31+Math.cos(c)*f,.16,.204,.155,.423,l%4===0?e.cut:e.granite,[0,0,-c])}for(let l of[-1,1])s.box(l*2.39,.28,.17,1.82,.54,.36,e.granite),s.box(l*2.39,.57,.17,1.86,.07,.4,e.cut),rc(s,e,l*2.35,1.74,.35,.81,.7,!1);for(let[l,c]of[[6.86,2.95],[4.68,3.17],[3.02,3.38]]){s.box(0,c-.095,.14,l,.22,.36,e.plaster),s.box(0,c+.025,.14,l+.12,.09,.55,e.charcoal);for(let f=-l/2;f<=l/2;f+=.2)s.beam([f,c+.08,-.1],[f,c+.08,.4],.046,.046,e.tile,!0)}sc(s,e,"\u542C\u6CC9",0,2.86,.36,.74,.26)})}function Ip(s,e){s.place(4.47,0,-4.03,0,()=>{s.box(0,.01,0,2.61,.12,2.16,e.granite),s.box(0,1.2,-.91,2.6,2.32,.19,e.plaster),rc(s,e,.02,1.43,-.78,1.57,.94,!0);for(let t of[-1,1])Xo(s,e,t*1.13,.77,.08,2.21,.1);KP(s,e,2.54,2.32,.77),ic(s,e,{width:3.13,depth:2.37,eave:2.52,rise:.57,small:!0})}),s.place(7.62,0,-1.22,0,()=>{s.box(0,.012,0,5.28,.11,4.46,e.granite),s.floor(-2.65,-2.23,2.65,2.23,.08,2.1,e.wood),s.box(0,1.46,-1.86,4.77,2.8,.21,e.plaster);for(let n of[-1,1]){rc(s,e,n*1.24,1.7,-1.74,1.64,1.18,!0);for(let i of[-1.8,1.75])Xo(s,e,n*2.3,i,.08,2.65,.12);Tp(s,e,n*1.66,2.27,1.62,.68)}KP(s,e,4.89,2.75,1.75),sc(s,e,"\u542C\u96E8\u8336\u5BEE",0,2.49,1.82,1.16,.32),ic(s,e,{width:5.85,depth:4.84,eave:3,rise:1.05,small:!0}),s.box(-.58,.6,.38,2.36,.115,.77,e.wood),s.box(-.58,.51,.38,2.15,.1,.61,e.cedar);for(let n of[-1.57,.41])for(let i of[.09,.67])s.box(n,.29,i,.095,.47,.095,e.cedar);let t=it(6374195,{roughness:.55});s.turned(-.5,.67,.38,[[.1,0],[.16,.05],[.18,.14],[.13,.21],[.095,.23],[.096,.246],[.03,.267],[0,.28]],t),s.ring(-.3,.8,.38,.092,.023,t),s.tube([[-.66,.76,.38],[-.735,.79,.38],[-.774,.865,.38]],.028,t,8);for(let n=0;n<3;n++)s.turned(-1.28+n*.37,.665,.59,[[.048,0],[.044,.018],[.081,.071],[.074,.087],[.045,.031]],e.porcelain,18);s.turned(1.39,.08,.46,[[.27,0],[.3,.095],[.32,.45],[.35,.5],[.31,.55]],e.charcoal),s.turned(1.39,.62,.46,[[.16,0],[.25,.1],[.23,.25],[.135,.29],[.15,.31],[.056,.34]],e.bronze),s.ring(1.39,.96,.46,.18,.024,e.ink),GP(s,e,Ut.x-1-7.62,.08,Ut.z+1.22)})}function Mp(s,e){s.place(-4.16,.08,-.4,0,()=>{s.box(0,.045,0,.98,.09,.9,e.granite),s.box(0,.108,0,.85,.045,.78,e.cut),s.place(0,.128,0,0,()=>{for(let t=0;t<3;t++){let n=t*2.094;s.beam([.32*Math.cos(n),0,.32*Math.sin(n)],[.19*Math.cos(n),.4,.19*Math.sin(n)],.048,.06,e.bronze)}s.turned(0,.29,0,[[.16,0],[.25,.045],[.32,.14],[.36,.25],[.34,.31],[.38,.33],[.38,.36],[.28,.37]],e.bronze),s.post(0,.635,0,.29,.014,e.granite);for(let t of[-1,1])s.tube([[t*.27,.48,0],[t*.44,.5,0],[t*.49,.69,0],[t*.42,.73,0],[t*.36,.64,0]],.034,e.bronze);for(let t=0;t<5;t++){let n=(t-2)*.045;s.beam([n,.63,.032*Math.sin(t)],[n*1.3,1.02+t%2*.08,.07*Math.cos(t)],.008,.008,e.wood,!0)}})})}var Rp=Je(()=>{Nn();Lo();Ep();Hn()});var Ir,Np=Je(()=>{Nn();Ir=class s extends rt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Nt;let n=this,i=t.color!==void 0?new Te(t.color):new Te(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,f=new Dt,P=new M,h=new M,d=new M,p=new Ue,_=new M(0,0,-1),m=new Ze,u=new M,y=new M,x=new Ze,g=new Ue,S=this.camera,v=new bn(r,o,{samples:c,type:Wi}),N=new gn({name:l.name!==void 0?l.name:"unspecified",uniforms:Ll.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});N.uniforms.tDiffuse.value=v.texture,N.uniforms.color.value=i,N.uniforms.textureMatrix.value=g,this.material=N,this.onBeforeRender=function(w,b,T){if(h.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(T.matrixWorld),p.extractRotation(n.matrixWorld),P.set(0,0,1),P.applyMatrix4(p),u.subVectors(h,d),u.dot(P)>0===!0&&this.forceUpdate===!1)return;u.reflect(P).negate(),u.add(h),p.extractRotation(T.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(d),y.subVectors(h,_),y.reflect(P).negate(),y.add(h),S.position.copy(u),S.up.set(0,1,0),S.up.applyMatrix4(p),S.up.reflect(P),S.lookAt(y),S.far=T.far,S.updateMatrixWorld(),S.projectionMatrix.copy(T.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S.projectionMatrix),g.multiply(S.matrixWorldInverse),g.multiply(n.matrixWorld),f.setFromNormalAndCoplanarPoint(P,h),f.applyMatrix4(S.matrixWorldInverse),m.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let C=S.projectionMatrix;x.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],x.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],x.z=-1,x.w=(1+C.elements[10])/C.elements[14],m.multiplyScalar(2/m.dot(x)),C.elements[2]=m.x,C.elements[6]=m.y,C.elements[10]=m.z+1-a,C.elements[14]=m.w,n.visible=!1;let k=w.getRenderTarget(),V=w.xr.enabled,H=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(v),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(b,S),w.xr.enabled=V,w.shadowMap.autoUpdate=H,w.setRenderTarget(k);let L=T.viewport;L!==void 0&&w.state.viewport(L),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return v},this.dispose=function(){v.dispose(),n.material.dispose()}}};Ir.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});var Op,wp=Je(()=>{Op="./assets/alps-field-L6K22DSV.webp"});var Ap,Up=Je(()=>{Ap="./assets/pine-spray-LRIBAOUH.webp"});function T2(s,e){let t=[];for(let i=0;i<49;i++){let r=[];for(let o=0;o<49;o++){let a=(o-24)*2.5,l=(i-24)*2.5,c=Math.hypot(Math.max(0,Math.abs(a)-11.8),Math.max(0,Math.abs(l)-9.5)),f=Math.min(1,c/11),P=1.55+.73*Math.sin(a*.28+l*.1)+.74*Math.cos(l*.32-a*.04);r.push([a,-.4+f*(P+.058*c),l,a/4.8,-l/4.8])}t.push(r)}s.add(sn(t,!0),e.earth)}function LP(s,e,t,n){let i=new Gn(t),r=12,o=i.computeFrenetFrames(r,!1),a=[];for(let l=0;l<=r;l++){let c=l/r,f=i.getPointAt(c),P=c*(n.length-1),h=Math.min(Math.floor(P),n.length-2),d=Fn.lerp(n[h],n[h+1],P-h),p=[];for(let _=0;_<=9;_++){let m=_/9*Math.PI*2,u=d*(1+.065*Math.cos(m*5)),y=f.clone().addScaledVector(o.normals[l],Math.cos(m)*u).addScaledVector(o.binormals[l],Math.sin(m)*u);p.push([y.x,y.y,y.z,_/9,c*2])}a.push(p)}s.add(sn(a),e)}function S2(s,e,t){let n=Un(574),i=it(14016704,{map:t,alphaTest:.4,side:Tt,roughness:1});i.userData.shadow=!1;let r=sn([[[-.52,.08,.55,0,1],[0,.19,.72,.5,1],[.52,.09,.54,1,1]],[[-.39,.2,.29,0,.57],[0,.28,.36,.5,.57],[.39,.19,.28,1,.57]],[[-.13,0,0,0,0],[0,.03,0,.5,0],[.13,0,0,1,0]]]),o=[];for(let[a,l,c,f]of[[-12,-2.8,6.4,.8],[-8,-11,7.8,-.7],[-1,-13.4,7.2,1.6],[7.6,-10.3,6.2,2],[13.4,-1,7.3,-.5],[-14,6,5.8,2.6]]){let P=new br,h=new It;h.position.set(a,-.15,l),h.rotation.y=f;let d=(m,u,y)=>new M(m*c,u*c,y*c),p=[d(0,0,0),d(-.1,.23,.03),d(-.045,.42,.08),d(.13,.59,.04),d(.095,.77,0),d(.21,.97,-.04)];LP(P,e.bark,p,[.051,.04,.031,.024,.015,.003].map(m=>m*c));let _=new Gn(p);for(let m=0;m<13;m++){let u=.32+m*.053,y=_.getPoint(u),x=m*2.4+n()*.36,g=c*(.4-.22*u)*(.88+n()*.3),S=new M(Math.cos(x),0,Math.sin(x)),v=y.clone().addScaledVector(S,g*.55);v.y-=.055*c;let N=y.clone().addScaledVector(S,g);N.y+=.055*c,LP(P,e.bark,[y,v,N],[c*.021*(1.2-u),c*.014,c*.003]);for(let w=0;w<5;w++){let b=v.clone().lerp(N,.18+w*.16),T=x+(w%2?1:-1)*(.65+n()*.45),U=b.clone().add(d(Math.cos(T)*.12,.06+n()*.045,Math.sin(T)*.12));LP(P,e.bark,[b,b.clone().lerp(U,.5).add(d(0,-.016,0)),U],[c*.008,c*.005,.007]);for(let C=0;C<5;C++){let k=c*(.14+n()*.09);P.add(r,i,U.x,U.y,U.z,[k,k,k],[n()*.36-.15,T+C*1.26,n()*.28-.14],C%2?15331550:13097917)}}}P.finish(h),h.userData.height=c,s.add(h),o.push(h)}return o}function v2(s,e){let t=Un(739),n=s.shape("bamboo leaf",()=>sn([[[0,0,0,0,0],[.038,.18,-.012,.5,0],[0,.44,.01,1,0]],[[0,0,0,0,1],[-.044,.21,.008,.5,1],[0,.44,.01,1,1]]])),i=it(7897689),r=it(5267272);for(let[o,a,l]of[[-9.5,-6.2,26],[11.4,-1.7,32],[-13.5,6.8,14],[3.9,-11,13]])for(let c=0;c<l;c++){let f=o+(t()-.5)*3.6,P=a+(t()-.5)*2.6,h=2.3+t()*3.9,d=(t()-.5)*.8,p=_=>[f+d*_*_,h*_,P+.33*_*_];for(let _=0;_<8;_++){let m=_/8,u=p(m),y=p((_+1)/8),x=.035*(1-m*.65);if(s.beam(u,y,x,x,i,!0),s.post(u[0],u[1],u[2],x*1.12,.024,r),!(_<3))for(let g=0;g<2;g++){let S=t()*6.28,v=(1-m*.5)*(.48+t()*.38),N=y[0]+Math.cos(S)*v,w=y[2]+Math.sin(S)*v;s.beam(y,[N,y[1]+.21,w],.009,.009,i,!0);for(let b=0;b<6;b++)s.add(n,e.reed,N+(t()-.5)*.19,y[1]+.18,w+(t()-.5)*.19,[1,1,1],[1.45+t()*.8,S+b*.73,t()*.6])}}}}function b2(s,e){let t=Un(8801),n=it(5402196,{roughness:1});n.userData.shadow=!1;let i=[];for(let[o,a]of[[0,.12],[.09,.93],[.3,.7],[.41,.82],[.61,.45],[.67,.53],[1,.02]]){let l=[];for(let c=0;c<=14;c++){let f=c*Math.PI/7,P=a*(.89+.11*Math.cos(5*f+o*9));l.push([P*Math.cos(f),o+.029*a*Math.sin(3*f),P*Math.sin(f)])}i.push(l)}let r=sn(i,!0);for(let o=0;o<125;o++){let a=t()*Math.PI*2,l=43+t()*13,c=l*Math.cos(a),f=l*Math.sin(a),P=3.4+t()*4,h=Math.hypot(Math.max(0,Math.abs(c)-11.8),Math.max(0,Math.abs(f)-9.5)),d=-.4+1.55+.73*Math.sin(c*.28+f*.1)+.74*Math.cos(f*.32-c*.04)+.058*h;s.post(c,d-.35,f,P*.025,P*.53,e.bark),s.add(r,n,c,d+P*.2,f,[P*.24,P*.8,P*.27],[0,a,0],o%2?14609622:11979454)}}function I2(s,e){let t=Un(1102),n=sn([[[0,0,0,0,0],[-.03,.27,.07,0,.32],[-.034,.49,.23,0,.7],[0,.52,.44,0,1]],[[0,0,0,.5,0],[0,.28,.048,.5,.32],[0,.51,.216,.5,.7],[0,.52,.44,.5,1]],[[0,0,0,1,0],[.028,.27,.07,1,.32],[.03,.49,.23,1,.7],[0,.52,.44,1,1]]]),i=it(5401673,{side:Tt}),r=it(7832924,{side:Tt}),o=sn([[[0,0,0,0,0],[-.038,.023,.13,0,.5],[0,.068,.255,0,1]],[[0,0,0,.5,0],[0,.045,.13,.5,.5],[0,.068,.255,.5,1]],[[0,0,0,1,0],[.039,.023,.13,1,.5],[0,.068,.255,1,1]]]);for(let[a,l,c,f]of[[-10.9,1.5,.94,20],[-10.9,5.7,.72,12],[-5.17,1.36,.6,11],[-5.4,6.8,.56,13],[-11.24,-.06,.79,14],[-7.3,-1.26,.72,12],[4.23,-4.04,.8,16],[10.58,2.79,.86,16],[-12.9,6.2,.9,16],[11,-5.1,1.08,15]])for(let P=0;P<f;P++){let h=t()*Math.PI*2,d=Math.sqrt(t()),p=a+Math.cos(h)*d*.92,_=l+Math.sin(h)*d*.51;s.place(p,.09,_,t()*6.28,()=>{let m=c*(.46+t()*.62);for(let u=0;u<13;u++)s.add(n,u%4?r:i,0,0,0,[m,m*(.67+t()*.77),m],[t()*.4,t()*6.28,t()*.27]);if(!(P%3))for(let u=0;u<6;u++)s.place(0,.065,0,u*1.047,()=>{let y=m*(.63+t()*.25);for(let x=1;x<8;x++){let g=x/8,S=y*(.18+.59*Math.sin(g*1.91)),v=g*y,N=y*(1-.78*g)*1.23;for(let w of[-1,1])s.add(o,i,0,S,v,[N,N,N],[.22,w*(.87-g*.38),w*.22]);s.beam([0,y*(.18+.59*Math.sin((x-1)/8*1.91)),(x-1)/8*y],[0,S,v],.006,.006,e.reed,!0)}})})}}function M2(s,e){let t=kt,n=t.front-t.back+1,i=o=>.09+.56*Math.sin(Math.PI*o)**1.15,r=[];for(let o=0;o<=24;o++){let a=o/24,l=t.back-.5+n*a,c=i(a)-.055;r.push([[t.bridge-.9,c,l],[t.bridge+.9,c,l]])}s.add(sn(r,!0),e.cut);for(let o=0;o<21;o++){let a=(o+.5)/21,l=t.back-.5+n*a,c=i(a),f=-Math.atan2(i(Math.min(1,a+.005))-i(Math.max(0,a-.005)),.01*n);s.box(t.bridge,c-.042,l,1.82,.08,n/21-.013,e.granite,[f,0,0],o%4?16052970:15197916)}for(let o of[-1,1]){let a=t.bridge+o*.89,l=[];for(let c=0;c<=26;c++){let f=c/26,P=t.back-.5+n*f;l.push([[a,-.76+.99*Math.sin(f*Math.PI)**.62,P],[a,i(f)-.055,P]])}s.add(sn(l),e.cut);for(let c=0;c<=4;c++){let f=c/4,P=t.back-.5+n*f,h=i(f);if(s.box(a,h+.26,P,.13,.52,.14,e.cut),s.oval(a,h+.55,P,.087,.115,.087,e.cut),c<4){let d=(c+1)/4;for(let p of[.19,.4])s.beam([a,h+p,P],[a,i(d)+p,P+n/4],.066,.079,e.cut)}}}}function R2(s,e,t,n){let i=kt,r=Un(14),o=(i.back+i.front)/2,a=(i.left+i.right)/2;for(let y of[i.left,i.right])s.box(y,-.09,o,.22,.39,i.front-i.back+.18,e.rock),s.box(y,.075,o,.29,.105,i.front-i.back+.3,e.cut);for(let y of[i.back,i.front])s.box(a,-.09,y,i.right-i.left,.39,.22,e.rock),s.box(a,.075,y,i.right-i.left+.24,.105,.28,e.cut);let l=Ir.ReflectorShader,c=new Ir(new Ln(i.right-i.left,i.front-i.back),{textureWidth:n?256:512,textureHeight:n?256:512,multisample:0,clipBias:.003,color:4812386,shader:{...l,uniforms:{...l.uniforms,time:{value:0}},vertexShader:l.vertexShader.replace("varying vec4 vUv;","varying vec4 vUv; varying vec2 xy;").replace("vUv =","xy = position.xy; vUv ="),fragmentShader:l.fragmentShader.replace("varying vec4 vUv;","varying vec4 vUv; varying vec2 xy; uniform float time;").replace("vec4 base = texture2DProj( tDiffuse, vUv );","vec2 d=vec2(sin(xy.y*17.+xy.x*2.+time*.7)+sin(xy.x*21.+time),cos(xy.y*11.-time*.48)); vec4 base=texture2D(tDiffuse,vUv.xy/vUv.w+d*.00195);").replace("blendOverlay( base.rgb, color )","mix(color*.40,base.rgb*vec3(.80,.91,.83),.56)")}});c.rotation.x=-Math.PI/2,c.position.set(a,-.055,o),t.add(c);let f=c.onBeforeRender,P=new M(999,999,999),h=new pt,d=-1;c.onBeforeRender=function(y,x,g){let S=performance.now();S-d<180||d>=0&&g.position.distanceToSquared(c.position)>400||!c.forceUpdate&&P.distanceToSquared(g.position)<.001&&h.angleTo(g.quaternion)<.003||(f.call(c,y,x,g),P.copy(g.position),h.copy(g.quaternion),d=S)};let p=s.shape("lotus pad",()=>{let y=new Mn;y.moveTo(0,0);for(let x=0;x<=36;x++){let g=.2+x/36*5.95,S=1+.034*Math.sin(g*6);y.lineTo(S*Math.cos(g),S*Math.sin(g))}return y.closePath(),new _o(y)}),_=it(6520932,{side:Tt}),m=it(14199964),u=it(11768918);for(let y=0;y<62;y++){let x=i.left+.4+r()*(i.right-i.left-.8),g=i.back+.32+r()*(i.front-i.back-.64);if(Math.abs(x-i.bridge)<1.17)continue;let S=.075+r()*.2;if(s.add(p,_,x,-.032+r()*.018,g,[S,S*.9,S],[-Math.PI/2,0,r()*6],y%3===0?13686939:15264710),y%8===0){s.beam([x,-.06,g],[x,.17,g],.009,.009,e.reed,!0);for(let v=0;v<8;v++){let N=v*Math.PI/4;s.oval(x+.045*Math.cos(N),.18,g+.045*Math.sin(N),.034,.079,.03,m,[.53*Math.sin(N),0,-.53*Math.cos(N)])}s.oval(x,.2,g,.042,.033,.042,u)}}return M2(s,e),c}async function Cp(s,e,t,n){let i=new Ti,[r,o]=await Promise.all([Op,Ap].map(P=>i.loadAsync(P)));r.colorSpace=o.colorSpace=Et,o.anisotropy=4,r.mapping=fr,t.background=r,t.environment=r,t.backgroundRotation.y=t.environmentRotation.y=.08,t.environmentIntensity=.36,t.backgroundIntensity=.98,T2(s,e),b2(s,e);let a=kt;for(let[P,h,d,p]of[[-12.3,-9,11.2,a.back],[a.right,a.back,11.2,a.front],[-12.3,a.back,a.left,a.front],[-12.3,a.front,11.2,9.4]])s.floor(P,h,d,p,.08,3.05,e.paving);for(let P of[-4.21,2.57])s.box(P,.084,2.7,.105,.014,13.35,e.granite);for(let P of[7.96,8.15])s.box(-.58,.088,P,23.1,.015,.07,e.cut);s.box(Ke.x,.092,Ke.z,Ke.width+.07,.015,Ke.depth+.06,e.wood);for(let P of[-1,1]){let h=Ke.z+P*(Ke.depth/2+.02);s.beam([Ke.x-Ke.width/2-.12,.118,h],[Ke.x+Ke.width/2+.12,.118,h],.034,.034,e.wood,!0);for(let d of[-1,1])s.oval(Ke.x+d*(Ke.width/2+.13),.118,h,.042,.04,.04,e.bronze)}for(let P=0;P<7;P++)s.box(-9.25+.2*Math.sin(P*.62),.092,-1.83-P*.73,1.12,.08,.55,e.cut,[0,.09*Math.sin(P),0]);for(let[P,h,d]of[[-4.5,-9.2,18],[7.3,-6.05,7.3]]){s.box(P,1.22,h,d,2.48,.34,e.plaster),s.box(P,.26,h+.05,d,.55,.38,e.rock),s.box(P,2.47,h,d+.2,.14,.59,e.charcoal);for(let p=0;p<d/.28;p++)s.beam([P-d/2+p*.28,2.55,h-.26],[P-d/2+p*.28,2.55,h+.28],.068,.068,e.tile,!0)}let l=Un(55),c=new po(1,2),f=c.attributes.position;for(let P=0;P<f.count;P++){let h=f.getX(P),d=f.getY(P),p=f.getZ(P),_=1+.12*Math.sin(7*h+3*p)+.07*Math.sin(d*9-p*5);f.setXYZ(P,h*_,d*_,p*_)}c.computeVertexNormals();for(let[P,h,d]of[[-11.5,2.4,1],[-12.6,-4.15,.79],[4.08,-5,.73],[10.9,2.6,.88],[-13,7.5,.8],[-5.4,7.44,.41]])for(let p=0;p<7;p++){let _=d*(.32+l()*.65);s.add(c,e.rock,P+(l()-.5)*1.5,_*.37-.03,h+(l()-.5)*1.25,[_*1.15,_*(.7+l()*.8),_*.75],[.1+l()*.4,l()*6,l()*.21])}return I2(s,e),v2(s,e),{water:R2(s,e,t,n),pines:S2(t,e,o)}}var $p=Je(()=>{Nn();Np();Lo();Hn();wp();Up()});var zp,Jp=Je(()=>{zp="./assets/sanqing-PPKNBXAB.glb"});var Fo,XP,kp,Vo,w2,oc,ac,Kp=Je(()=>{Nn();mu();UP();Gu();Lo();Rp();$p();JP();Hn();Jp();Fo=!1,XP=null,kp="",Vo=new M(0,1,0),w2=new Set(["w","s","a","d","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),oc=(s,e=0)=>new M(s.x,Gt(s.x,s.z)+e,s.z),ac=class{constructor(e,t){Object.assign(this,{onStatus:e,onMaster:t,singlePlayer:!0,matTint:13944488,online:{visitors:new Map},mode:"idle",waypoints:[],keys:new Set}),this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.mobile=matchMedia("(pointer: coarse)").matches||innerWidth<680,this.el=document.getElementById("world"),this.ready=this.init()}async init(){this.el.style.cssText="position:absolute;inset:0;width:100%;height:100%;overflow:hidden;touch-action:none",this.renderer=new Ql({antialias:!0,powerPreference:"high-performance"});let e=this.renderer;e.setPixelRatio(Math.min(devicePixelRatio,this.mobile?1.4:1.65)),e.shadowMap.enabled=!0,e.shadowMap.type=Ro,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,e.toneMapping=il,e.toneMappingExposure=1.04;let t=e.domElement;t.style.cssText="display:block;width:100%;height:100%;touch-action:none",t.setAttribute("aria-label","\u542C\u677E\u89C2\u4E09\u7EF4\u6C34\u9662\uFF0C\u53EF\u70B9\u51FB\u77F3\u8DEF\u8D70\u52A8\u6216\u62D6\u52A8\u73AF\u987E"),this.el.prepend(t),this.scene=new jr,this.scene.background=new Te(13490125),this.scene.fog=new Br(13029575,.013),this.camera=new Nt(47,1,.12,160),this.controls=new Wl(this.camera,t),Object.assign(this.controls,{enablePan:!1,enableDamping:!0,dampingFactor:.1,minDistance:2.7,maxDistance:27,minPolarAngle:.32,maxPolarAngle:1.53,rotateSpeed:.63,zoomSpeed:.82});let n=new To(15987949,10135964,1.3);this.scene.add(n),this.sun=new xs(16772570,2.25),this.sun.position.set(-10.5,15,10),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(this.mobile?1024:2048),Object.assign(this.sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.4,far:55}),this.sun.shadow.bias=-27e-5,this.sun.shadow.normalBias=.018,this.sun.shadow.radius=2.3,this.scene.add(this.sun);let i=new _s(16768934,16,7,1.5);i.position.set(ji.x,3.48,ji.z+.73),this.scene.add(i),this.actor=vr(),this.master=vr({detail:"master"}),this.player=this.actor.group,this.player.position.copy(oc(vu)),this.player.rotation.y=-.35,this.master.group.position.copy(oc(Sr)),this.master.group.rotation.y=Math.PI*.95,this.scene.add(this.player,this.master.group);let r=this;this.engine={self:this.actor,get mode(){return r.mode==="meditate"?"kneel":"walk"},get time(){return performance.now()/1e3},get walkJourney(){return r.waypoints.length},stopWalking(){r.waypoints=[]},wake(){r.dirty=!0}};let[o,a]=await Promise.all([yp(e),new Tr().loadAsync(zp),this.actor.ready,this.master.ready]),l=new br;vp(l,o),bp(l,o),Ip(l,o),Mp(l,o),Sp(l,o),Object.assign(this,await Cp(l,o,this.scene,this.mobile)),l.finish(this.scene),a.scene.name="\u4E09\u6E05\u6BBF\u5750\u50CF",a.scene.scale.setScalar(1.38),a.scene.position.set(ji.x,1.94,ji.z-1.44),a.scene.traverse(P=>{P.isMesh&&(P.castShadow=!0,P.receiveShadow=!0)}),this.scene.add(a.scene),this.cup=Ju(),this.player.add(this.cup),this.broom=zu(),this.scene.add(this.broom),this.sweepLeaves=new nc(this),this.brushPoint=new M,this.handPos=new M,this.ring=new rt(new mo(.2,.219,40),new qt({color:12103035,transparent:!0,opacity:.83,depthWrite:!1})),this.ring.rotation.x=-Math.PI/2,this.ring.visible=!1,this.scene.add(this.ring);let c=new Float32Array((this.mobile?320:650)*6);for(let P=0;P<c.length;P+=6){let h=(Math.random()-.5)*28,d=Math.random()*12,p=(Math.random()-.5)*26;c.set([h,d,p,h-.031,d+.23,p],P)}let f=new nt;f.setAttribute("position",new ot(c,3)),this.rainMesh=new hs(f,new Vi({color:13623260,transparent:!0,opacity:.39,depthWrite:!1})),this.rainMesh.visible=!1,this.scene.add(this.rainMesh),this.anchors=[["master-hotspot",oc(Sr,2.05)],["tea-hotspot",oc({x:Ut.x-1,z:Ut.z},1.28)]],this.masterAnchor=document.getElementById("master-hotspot"),this.teaAnchor=document.getElementById("tea-hotspot");for(let P of[this.masterAnchor,this.teaAnchor])document.getElementById("game").append(P),P.style.zIndex="3",P.style.transform="translate(-50%,-100%)";this.masterAnchor.onclick=()=>this.visitMaster(),this.teaAnchor.onclick=()=>this.act("tea"),this.mobile&&(document.getElementById("mood-copy").textContent="\u8F7B\u70B9\u8D70\u52A8 \xB7 \u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E"),this.bindInput(t),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(this.el),this.resize(),this.dirty=!0,this.last=performance.now(),this.shadowAt=0,this.look=new M,e.setAnimationLoop(P=>this.tick(P))}makeMesh(e,t,n,i=0,r=0,o=0){let a=new rt(t,n);return a.position.set(i,r,o),a.castShadow=!0,a.receiveShadow=!0,e.add(a),a}bindInput(e){let t=new Io,n=new B,i=new Dt(Vo,-.08),r=new M,o=new Map,a=!1;e.addEventListener("pointerdown",l=>{o.set(l.pointerId,[l.clientX,l.clientY]),o.size>1&&(a=!0)}),e.addEventListener("pointercancel",l=>{o.delete(l.pointerId),o.size||(a=!1)}),e.addEventListener("pointerup",l=>{let c=o.get(l.pointerId),f=a;if(o.delete(l.pointerId),o.size||(a=!1),!c||f||l.button!==0||Math.hypot(c[0]-l.clientX,c[1]-l.clientY)>7)return;let P=e.getBoundingClientRect();if(n.set(2*(l.clientX-P.left)/P.width-1,1-2*(l.clientY-P.top)/P.height),t.setFromCamera(n,this.camera),t.intersectObject(this.master.group,!0).length){this.visitMaster();return}if(i.constant=-(Gt(Kt.x,Kt.z)+.15),t.ray.intersectPlane(i,r)&&Math.hypot(r.x-Kt.x,r.z-Kt.z)<.55){this.act("meditate");return}if(i.constant=-.08,!t.ray.intersectPlane(i,r))return;let h=Gt(r.x,r.z);i.constant=-h,t.ray.intersectPlane(i,r),Math.hypot(r.x-Kt.x,r.z-Kt.z)<.62?this.act("meditate"):this.walk(r.x,r.z)}),addEventListener("keydown",l=>{!w2.has(l.key)||document.querySelector("dialog[open]")||l.target.closest('input,textarea,select,[contenteditable="true"]')||(l.preventDefault(),this.keys.size||this.cancelAction(),this.keys.add(l.key))}),addEventListener("keyup",l=>this.keys.delete(l.key)),addEventListener("blur",()=>this.keys.clear())}resize(){let e=this.el.clientWidth,t=this.el.clientHeight;if(!e||!t)return;let n=e/t<.82;this.camera.aspect=e/t,this.camera.fov=n?63:47,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),n!==this.portrait&&(this.portrait=n,this.resetCamera())}resetCamera(){let e=this.player.position,t=this.portrait;this.lookOffset=new M(t?-.85:-.58,t?2.19:2.07,t?-6.12:-6.4),this.controls.maxPolarAngle=1.53,this.controls.target.copy(e).add(this.lookOffset),this.camera.position.copy(e).add(t?new M(1.85,3.05,9.35):new M(3.22,3.13,7.3)),this.controls.update()}rotateCamera(e){let t=this.camera.position.clone().sub(this.controls.target).applyAxisAngle(Vo,e);this.camera.position.copy(this.controls.target).add(t),this.controls.update()}setRobe(e){this.actor?.setRobe(e)}setRain(e){this.rainMesh.visible=e,this.scene.fog.color.set(e?10991539:13029575),this.scene.fog.density=e?.028:.013,this.sun.intensity=e?.78:2.25,this.renderer.toneMappingExposure=e?.92:1.04,this.water.forceUpdate=!0,this.dirty=!0}setMode(e){this.mode==="meditate"&&e!=="meditate"&&this.resetCamera(),clearTimeout(this.actionTimer),this.mode=e,this.actor.setMode(e==="meditate"?"kneel":e),this.cup.visible=e==="drink",this.broom.visible=e==="sweep",this.dirty=!0,e!=="sweep"&&(this.sweepContact=null,this.localAction=null),document.querySelectorAll("[data-action]").forEach(t=>t.classList.toggle("active",t.dataset.action===e||t.dataset.action==="tea"&&e==="drink")),e==="idle"&&this.onStatus("")}cancelAction(){this.engine.stopWalking(),this.setMode("idle")}walk(e,t,n){let i=Iu(this.player.position,{x:e,z:t});if(!i.length){this.onStatus("\u8BF7\u70B9\u77F3\u8DEF\u3001\u77F3\u6865\u6216\u6B63\u6BBF\u7684\u53F0\u9636\u3002");return}let r=!n&&this.localAction?.kind==="sweep"&&!this.localAction.painting;this.setMode("idle"),this.keys.clear(),this.waypoints=i.slice(),this.arrival=n??(r?()=>this.startSweep(!1):null),this.ring.position.set(e,Gt(e,t)+.035,t),this.ring.visible=!0,this.ringAt=performance.now()}visitMaster(){this.walk(Sr.x-.74,Sr.z-.26,()=>{this.face(Sr),this.onMaster()})}face(e){let t=this.player.position;this.player.rotation.y=Math.atan2(t.x-e.x,t.z-e.z)}startSweep(e=!1){this.engine.stopWalking(),e||(this.player.rotation.y=0),this.setMode("sweep"),this.localAction={kind:"sweep",painting:e,started:performance.now()},this.sweepLeaves.start()}act(e){if(e==="fortune")return this.visitMaster();if(e==="tea")return this.activities?.menu();if(e==="painting")return this.leafArt?.visit();if(e==="meditate")return this.walk(Kt.x,Kt.z,()=>{this.player.rotation.y=1.38,this.player.position.y+=.15,this.setMode("meditate"),this.lookOffset.set(0,.79,0),this.controls.target.copy(this.player.position).add(this.lookOffset),this.camera.position.copy(this.controls.target).add(new M(-2.7,1.55,3.35)),this.controls.maxPolarAngle=1.53,this.controls.update(),this.onStatus("\u677E\u98CE\u5165\u5B9A \xB7 \u70B9\u51FB\u5EAD\u9662\u5373\u53EF\u8D77\u8EAB")});if(e==="sweep"){if(this.localAction?.kind==="sweep")return this.cancelAction();let t=this.sweepLeaves.nearest();return this.walk(t.x,t.z+.67,()=>this.startSweep(!1))}if(e==="sip")return this.walk(Ut.x,Ut.z,()=>{this.face({x:Ut.x,z:Ut.z-1}),this.setMode("tea"),this.onStatus("\u5C0F\u7089\u716E\u6C34\uFF0C\u7A0D\u5019\u4E00\u76CF\u8336\u2026\u2026"),this.actionTimer=setTimeout(()=>{this.setMode("drink"),this.localAction={kind:"tea"},this.onStatus("\u8336\u597D\u4E86\u3002\u6162\u6162\u559D\uFF0C\u4E0D\u5FC5\u8D76\u8DEF\u3002")},3200)})}move(e){let t=this.player.position;if(this.keys.size){let r=(P,h)=>this.keys.has(P)||this.keys.has(h),o=Number(r("d","ArrowRight"))-Number(r("a","ArrowLeft")),a=Number(r("s","ArrowDown"))-Number(r("w","ArrowUp")),l=this.look.set(o,0,a).normalize().applyAxisAngle(Vo,this.controls.getAzimuthalAngle()),c=t.x+l.x*e*2.65,f=t.z+l.z*e*2.65;if(Ns(c,f))t.x=c,t.z=f;else if(Ns(c,t.z))t.x=c;else if(Ns(t.x,f))t.z=f;else return 0;return this.player.rotation.y=Math.atan2(-l.x,-l.z),t.y=Gt(t.x,t.z),l.lengthSq()?1:0}let n=e*3.05,i=this.waypoints.length>0;for(;n>0&&this.waypoints.length;){let r=this.waypoints[0],o=r.x-t.x,a=r.z-t.z,l=Math.hypot(o,a);l>.01&&(this.player.rotation.y=Math.atan2(-o,-a)),l<=n?(t.x=r.x,t.z=r.z,n-=l,this.waypoints.shift()):(t.x+=o/l*n,t.z+=a/l*n,n=0),t.y=Gt(t.x,t.z)}if(i&&!this.waypoints.length){let r=this.arrival;this.arrival=null,r?.()}return i?1:0}updateBroom(e){let t=(e-this.localAction.started)/1530%1,n=t<.6,i=n?t/.6:(t-.6)/.4,r=Math.cos(Math.PI*i)*(n?1:-1);this.brushPoint.set(.1+r*.62,n?.031:.031+.19*Math.sin(Math.PI*i),-.68),this.player.localToWorld(this.brushPoint),this.broom.position.copy(this.brushPoint),this.actor.hand(this.handPos),this.player.localToWorld(this.handPos),this.handPos.sub(this.brushPoint),this.broom.scale.set(1,this.handPos.length()/1.03,1),this.broom.quaternion.setFromUnitVectors(Vo,this.handPos.normalize()),this.sweepContact={point:this.brushPoint,grounded:n}}tick(e){let t=Math.min(.18,Math.max(0,(e-this.last)/1e3));this.last=e;let n=document.getElementById("panel").open;this.controls.enabled=!n,n&&this.keys.clear();let i=n?0:this.move(t),r=e/1e3;if(this.actor.update(this.reduced?0:r,t,i),this.master.update(this.reduced?0:r+.83,t,0),this.mode==="sweep"&&this.updateBroom(e),this.mode==="drink"&&this.actor.teaPose(this.cup),this.sweepLeaves.update(t),this.activities?.tick(e,t),this.activities?.applyPoses(),this.leafArt?.tick(e),this.ring.visible&&e-this.ringAt>1100&&(this.ring.visible=!1),this.water.material.uniforms.time.value=this.reduced?0:r,this.rainMesh.visible&&!this.reduced){let P=this.rainMesh.geometry.attributes.position,h=P.array;for(let d=1;d<h.length;d+=6)h[d]-=t*7.7,h[d]<-.3&&(h[d]+=12),h[d+3]=h[d]+.23;P.needsUpdate=!0}let o=this.look.copy(this.player.position).add(this.lookOffset).sub(this.controls.target).multiplyScalar(Math.min(1,t*7));this.controls.target.add(o),this.camera.position.add(o),this.controls.enableDamping=!this.reduced,this.controls.update();let a=this.controls.getDistance(),l=a>(this.farView?18:20);l!==this.farView&&(this.farView=l,this.renderer.setPixelRatio(Math.min(devicePixelRatio,l?.85:this.mobile?1.4:1.65))),this.controls.maxPolarAngle=1.53-.5*Fn.smoothstep(a,15,26);let c=this.look.copy(this.player.position).sub(this.camera.position),f=c.lengthSq();for(let P of this.pines){let h=P.userData.center??=P.position.clone().addScaledVector(Vo,P.userData.height*.64),d=this.handPos.copy(h).sub(this.camera.position),p=d.dot(c)/f;P.visible=p<0||p>1||d.addScaledVector(c,-p).lengthSq()>(P.userData.height*.4)**2}this.camera.updateMatrixWorld();for(let[P,h]of this.anchors){let d=document.getElementById(P),p=this.look.copy(h).project(this.camera);d.style.left="clamp(56px, "+(p.x*.5+.5)*100+"%, calc(100% - 56px))",d.style.top=(.5-p.y*.5)*100+"%",d.style.visibility=Math.abs(p.x)>.93||Math.abs(p.y)>.83||p.z>1||p.z<0?"hidden":"visible"}(this.dirty||(i||this.mode==="sweep")&&e-this.shadowAt>(l?500:190))&&(this.renderer.shadowMap.needsUpdate=!0,this.shadowAt=e,this.dirty=!1),this.renderer.render(this.scene,this.camera)}}});function Gp(s=Math.random){return Ri[Math.min(35,Math.max(0,Math.floor(s()*Ri.length)))]}function Ho(s){return U2.has(Ri[s-1]?.title)?"tea":"listen"}function VP(s){if(!Array.isArray(s))return[];let e=new Set,t=[];for(let n of s){if(!n||typeof n!="object"||Array.isArray(n))continue;let{id:i,topic:r,date:o}=n;if(!Number.isInteger(i)||i<1||i>Ri.length||typeof r!="string"||!Object.hasOwn(lc,r)||typeof o!="string"||Number.isNaN(Date.parse(o)))continue;let a=`${i}:${r}`;if(e.has(a))continue;e.add(a);let l={id:i,topic:r,date:o};if(typeof n.stamp=="string"&&Number.isFinite(Date.parse(n.stamp))&&(l.stamp=new Date(n.stamp).toISOString()),t.push(l),t.length===60)break}return t}var O2,Ri,lc,U2,Lp=Je(()=>{O2=[["\u677E\u98CE","\u677E\u98CE\u4E0D\u95EE\u6765\u65F6\u8DEF\uFF0C\u4E14\u628A\u95F2\u6101\u653E\u77F3\u8FB9\u3002","\u6709\u4E9B\u95EE\u9898\uFF0C\u6682\u65F6\u6CA1\u6709\u7B54\u6848\u4E5F\u65E0\u59A8\u3002\u5148\u628A\u81EA\u5DF1\u7684\u8282\u594F\u627E\u56DE\u6765\uFF0C\u8DEF\u4F1A\u6162\u6162\u6E05\u695A\u3002","\u7ED9\u81EA\u5DF1\u7559\u5341\u5206\u949F\uFF0C\u4E0D\u5B89\u6392\u4EFB\u4F55\u4EFB\u52A1\u3002"],["\u65B0\u82BD","\u65E7\u679D\u672A\u6539\u9752\u5C71\u8272\uFF0C\u4E00\u70B9\u65B0\u82BD\u5DF2\u62A5\u6625\u3002","\u53D8\u5316\u5F80\u5F80\u4ECE\u4E0D\u8D77\u773C\u7684\u5730\u65B9\u5F00\u59CB\u3002\u522B\u56E0\u6210\u679C\u8FD8\u5C0F\uFF0C\u5C31\u5426\u5B9A\u5DF2\u7ECF\u4ED8\u51FA\u7684\u52AA\u529B\u3002","\u8BB0\u4E0B\u4E00\u4EF6\u6700\u8FD1\u6BD4\u4EE5\u524D\u505A\u5F97\u66F4\u597D\u7684\u5C0F\u4E8B\u3002"],["\u6E21\u6EAA","\u6EAA\u6D45\u4E5F\u987B\u770B\u843D\u811A\uFF0C\u6B65\u7A33\u81EA\u7136\u5230\u5CB8\u8FB9\u3002","\u4E0D\u5FC5\u4E00\u4E0B\u8D70\u5230\u7EC8\u70B9\u3002\u770B\u6E05\u773C\u524D\u8FD9\u4E00\u6B65\uFF0C\u6BD4\u53CD\u590D\u62C5\u5FC3\u6574\u6761\u8DEF\u66F4\u6709\u5E2E\u52A9\u3002","\u628A\u4E00\u4EF6\u5927\u4E8B\u62C6\u6210\u4E00\u4E2A\u4ECA\u5929\u80FD\u5B8C\u6210\u7684\u5C0F\u6B65\u9AA4\u3002"],["\u5019\u96E8","\u6A90\u4E0B\u542C\u6765\u4E09\u4E24\u6EF4\uFF0C\u6EE1\u5C71\u8349\u6728\u5404\u8212\u7709\u3002","\u4F11\u606F\u4E0D\u662F\u803D\u8BEF\u3002\u6709\u65F6\u505C\u4E0B\u6765\uFF0C\u624D\u80FD\u542C\u89C1\u81EA\u5DF1\u771F\u6B63\u9700\u8981\u4EC0\u4E48\u3002","\u6682\u505C\u4E00\u4E2A\u4E0D\u7D27\u6025\u7684\u5B89\u6392\uFF0C\u7ED9\u81EA\u5DF1\u5598\u53E3\u6C14\u3002"],["\u5F52\u821F","\u8FDC\u5E06\u6536\u5C3D\u6C5F\u5929\u9614\uFF0C\u4E00\u53F6\u5F52\u821F\u5411\u665A\u706F\u3002","\u5411\u5916\u8D70\u4E86\u5F88\u4E45\uFF0C\u4E5F\u53EF\u4EE5\u56DE\u5934\u7167\u987E\u81EA\u5DF1\u7684\u65E5\u5E38\u3002\u719F\u6089\u7684\u5730\u65B9\u80FD\u8BA9\u4EBA\u91CD\u65B0\u7AD9\u7A33\u3002","\u6574\u7406\u4E00\u4E2A\u4F60\u6BCF\u5929\u90FD\u4F1A\u7528\u5230\u7684\u89D2\u843D\u3002"],["\u716E\u8336","\u5C0F\u7089\u6162\u706B\u6E29\u6CC9\u6C34\uFF0C\u8336\u5230\u6E05\u65F6\u8BDD\u4EA6\u8F7B\u3002","\u6709\u4E9B\u8BDD\u9700\u8981\u6162\u4E00\u70B9\u8BF4\u3002\u5148\u542C\u6E05\u695A\u5BF9\u65B9\uFF0C\u4E5F\u7ED9\u81EA\u5DF1\u7684\u60C5\u7EEA\u7559\u4E00\u70B9\u964D\u6E29\u7684\u65F6\u95F4\u3002","\u6C9F\u901A\u524D\u5148\u5199\u4E0B\u4F60\u771F\u6B63\u60F3\u8868\u8FBE\u7684\u4E00\u53E5\u8BDD\u3002"],["\u7559\u767D","\u7EB8\u4E0A\u534A\u5C71\u85CF\u672A\u5C3D\uFF0C\u7A7A\u5904\u8FD8\u5BB9\u4E00\u7247\u4E91\u3002","\u5B89\u6392\u4E0D\u5FC5\u586B\u6EE1\u3002\u7ED9\u8BA1\u5212\u7559\u4E00\u4E9B\u7A7A\u9699\uFF0C\u610F\u5916\u51FA\u73B0\u65F6\u624D\u4E0D\u4F1A\u624B\u5FD9\u811A\u4E71\u3002","\u4ECE\u660E\u5929\u7684\u5B89\u6392\u91CC\u7559\u51FA\u4E00\u6BB5\u7A7A\u767D\u3002"],["\u95EE\u8DEF","\u4E0D\u8BC6\u524D\u5CF0\u4E91\u5916\u5F84\uFF0C\u4E14\u8BE2\u6A35\u5BA2\u8FC7\u6865\u4EBA\u3002","\u8BF7\u6559\u522B\u4EBA\u4E0D\u4F1A\u51CF\u635F\u4F60\u7684\u80FD\u529B\u3002\u4E00\u4E2A\u5177\u4F53\u7684\u95EE\u9898\uFF0C\u5E38\u6BD4\u72EC\u81EA\u7ED5\u8DEF\u66F4\u6709\u6548\u3002","\u627E\u4E00\u4F4D\u5408\u9002\u7684\u4EBA\uFF0C\u95EE\u4E00\u4E2A\u660E\u786E\u7684\u95EE\u9898\u3002"],["\u542C\u6CC9","\u77F3\u95F4\u7EC6\u6C34\u58F0\u58F0\u5728\uFF0C\u9759\u4E0B\u6765\u65F6\u59CB\u5165\u8033\u3002","\u5F53\u592A\u591A\u58F0\u97F3\u6DF7\u5728\u4E00\u8D77\uFF0C\u81EA\u5DF1\u7684\u60F3\u6CD5\u5C31\u5BB9\u6613\u88AB\u6DF9\u6CA1\u3002\u5148\u51CF\u5C11\u5E72\u6270\uFF0C\u518D\u505A\u5224\u65AD\u3002","\u6682\u65F6\u5173\u6389\u4E00\u9879\u4E0D\u5FC5\u8981\u7684\u901A\u77E5\u3002"],["\u4FEE\u7BF1","\u4E0D\u7FA1\u90BB\u56ED\u82B1\u4F3C\u9526\uFF0C\u5148\u5C06\u5C0F\u9662\u7AF9\u7BF1\u4FEE\u3002","\u628A\u6CE8\u610F\u529B\u6536\u56DE\u81EA\u5DF1\u7684\u751F\u6D3B\u3002\u522B\u4EBA\u7684\u8FDB\u5EA6\u65E0\u6CD5\u66FF\u4F60\u51B3\u5B9A\u4EC0\u4E48\u624D\u503C\u5F97\u6295\u5165\u3002","\u5B8C\u6210\u4E00\u4EF6\u5BF9\u81EA\u5DF1\u6709\u7528\u3001\u5374\u4E0D\u9700\u8981\u5C55\u793A\u7684\u5C0F\u4E8B\u3002"],["\u591C\u706F","\u957F\u591C\u672A\u987B\u50AC\u65E5\u51FA\uFF0C\u6848\u5934\u4E00\u76CF\u4EA6\u80FD\u660E\u3002","\u770B\u4E0D\u6E05\u8FDC\u5904\u7684\u65F6\u5019\uFF0C\u53EF\u4EE5\u5148\u501F\u773C\u524D\u7684\u5149\u3002\u4E00\u4E2A\u53EF\u9760\u7684\u5C0F\u4E60\u60EF\u4E5F\u80FD\u5E26\u6765\u652F\u6491\u3002","\u9009\u62E9\u4E00\u4E2A\u7B80\u5355\u4E60\u60EF\uFF0C\u4ECA\u5929\u505A\u4E00\u6B21\u5C31\u597D\u3002"],["\u62C2\u5C18","\u5C18\u843D\u51E0\u56DE\u7686\u53EF\u62C2\uFF0C\u5FC3\u5934\u83AB\u628A\u65E7\u75D5\u7559\u3002","\u4E00\u6B21\u5931\u8BEF\u4E0D\u5FC5\u53D8\u6210\u5BF9\u81EA\u5DF1\u7684\u5B9A\u8BBA\u3002\u4FEE\u6B63\u80FD\u4FEE\u6B63\u7684\uFF0C\u5269\u4E0B\u7684\u6162\u6162\u653E\u4E0B\u3002","\u5C06\u4E00\u6B21\u5931\u8BEF\u6539\u5199\u4E3A\u4E00\u6761\u4E0B\u6B21\u53EF\u7528\u7684\u63D0\u9192\u3002"],["\u671B\u5C71","\u8FDC\u770B\u9752\u5C71\u6D51\u4E00\u8272\uFF0C\u884C\u6765\u5404\u6709\u4E0D\u540C\u5CF0\u3002","\u60F3\u8C61\u91CC\u7684\u9009\u62E9\u5E38\u663E\u5F97\u76F8\u4F3C\u3002\u9760\u8FD1\u4E00\u70B9\uFF0C\u4E86\u89E3\u5177\u4F53\u60C5\u51B5\uFF0C\u5DEE\u522B\u624D\u4F1A\u663E\u51FA\u6765\u3002","\u4E3A\u4E00\u4E2A\u72B9\u8C6B\u7684\u9009\u62E9\u8865\u5145\u4E00\u9879\u771F\u5B9E\u4FE1\u606F\u3002"],["\u7167\u6C34","\u6C34\u9759\u65B9\u80FD\u7559\u6708\u5F71\uFF0C\u98CE\u6765\u4E0D\u5FC5\u602A\u6CE2\u7EB9\u3002","\u60C5\u7EEA\u8D77\u4F0F\u5F88\u81EA\u7136\u3002\u5148\u627F\u8BA4\u6B64\u523B\u7684\u611F\u53D7\uFF0C\u518D\u51B3\u5B9A\u5982\u4F55\u884C\u52A8\uFF0C\u4E0D\u7528\u6025\u7740\u538B\u4F4F\u5B83\u3002","\u7528\u4E00\u53E5\u4E0D\u5E26\u8BC4\u4EF7\u7684\u8BDD\u63CF\u8FF0\u73B0\u5728\u7684\u5FC3\u60C5\u3002"],["\u501F\u4F1E","\u4E00\u4F1E\u80FD\u906E\u53CC\u5BA2\u96E8\uFF0C\u540C\u9014\u672A\u5FC5\u8981\u540C\u8A00\u3002","\u966A\u4F34\u53EF\u4EE5\u5F88\u8F7B\u3002\u65E0\u9700\u628A\u4E00\u5207\u89E3\u91CA\u6E05\u695A\uFF0C\u4E5F\u53EF\u4EE5\u5411\u4FE1\u4EFB\u7684\u4EBA\u5BFB\u6C42\u4E00\u70B9\u652F\u6301\u3002","\u7ED9\u4E00\u4E2A\u719F\u6089\u7684\u4EBA\u53D1\u4E00\u53E5\u771F\u8BDA\u7684\u95EE\u5019\u3002"],["\u7F13\u884C","\u5C71\u5F84\u5F2F\u65F6\u4F11\u62A2\u6B65\uFF0C\u8F6C\u8FC7\u5E7D\u7BC1\u53C8\u89C1\u5929\u3002","\u6682\u65F6\u653E\u6162\u4E0D\u7B49\u4E8E\u540E\u9000\u3002\u7ED5\u8FC7\u963B\u788D\u4E5F\u7B97\u524D\u8FDB\uFF0C\u4E0D\u5FC5\u53EA\u8BA4\u5B9A\u4E00\u79CD\u8DEF\u5F84\u3002","\u7ED9\u773C\u524D\u7684\u95EE\u9898\u5199\u51FA\u7B2C\u4E8C\u79CD\u505A\u6CD5\u3002"],["\u62FE\u77F3","\u6EAA\u5934\u62FE\u5F97\u5BFB\u5E38\u77F3\uFF0C\u7F6E\u5728\u7A97\u524D\u4EA6\u53EF\u89C2\u3002","\u6709\u4EF7\u503C\u7684\u4E1C\u897F\u4E0D\u4E00\u5B9A\u8000\u773C\u3002\u7559\u610F\u65E5\u5E38\u7684\u5C0F\u6EE1\u8DB3\uFF0C\u751F\u6D3B\u4F1A\u591A\u4E00\u4E9B\u843D\u811A\u4E4B\u5904\u3002","\u8BB0\u4E0B\u4ECA\u5929\u4E00\u4EF6\u8BA9\u4F60\u89C9\u5F97\u8212\u670D\u7684\u5C0F\u4E8B\u3002"],["\u5F00\u7A97","\u4E00\u5BA4\u4E45\u5C01\u5C18\u81EA\u805A\uFF0C\u63A8\u7A97\u5148\u8BA9\u6653\u98CE\u6765\u3002","\u65B0\u7684\u89D2\u5EA6\u5E38\u6765\u81EA\u4E00\u6B21\u5C0F\u5C0F\u7684\u6539\u53D8\u3002\u5148\u8BD5\u7740\u6253\u5F00\u4E00\u70B9\uFF0C\u518D\u770B\u662F\u5426\u9002\u5408\u81EA\u5DF1\u3002","\u6362\u4E2A\u73AF\u5883\uFF0C\u91CD\u65B0\u770B\u770B\u540C\u4E00\u4E2A\u95EE\u9898\u3002"],["\u79CD\u7AF9","\u7AF9\u6839\u6DF1\u5904\u65E0\u4EBA\u89C1\uFF0C\u96E8\u540E\u65B0\u7AFF\u81EA\u6709\u8282\u3002","\u770B\u4E0D\u89C1\u7684\u79EF\u7D2F\u4E5F\u6709\u610F\u4E49\u3002\u4E0D\u5FC5\u4E3A\u4E86\u5FEB\u901F\u5C55\u793A\u6210\u679C\uFF0C\u6253\u4E71\u9002\u5408\u81EA\u5DF1\u7684\u8282\u594F\u3002","\u4E3A\u4E00\u9879\u57FA\u7840\u80FD\u529B\u7559\u5341\u4E94\u5206\u949F\u7EC3\u4E60\u3002"],["\u77E5\u6B62","\u6EE1\u676F\u518D\u6CE8\u7EC8\u987B\u6EA2\uFF0C\u7559\u5F97\u4E09\u5206\u597D\u7EED\u8336\u3002","\u77E5\u9053\u81EA\u5DF1\u7684\u5BB9\u91CF\uFF0C\u662F\u7167\u987E\u81EA\u5DF1\u7684\u4E00\u90E8\u5206\u3002\u80FD\u505A\u591A\u5C11\uFF0C\u5C31\u5148\u8BDA\u5B9E\u5730\u627F\u8BA4\u591A\u5C11\u3002","\u4E3A\u4E00\u4E2A\u989D\u5916\u8BF7\u6C42\u8BBE\u5B9A\u6E05\u695A\u7684\u8FB9\u754C\u3002"],["\u8BBF\u53CB","\u67F4\u95E8\u4E0D\u4E3A\u6625\u98CE\u95ED\uFF0C\u6545\u53CB\u6765\u65F6\u6DFB\u4E00\u676F\u3002","\u5173\u7CFB\u9700\u8981\u7EC6\u5C0F\u800C\u771F\u5B9E\u7684\u7167\u6599\u3002\u4E00\u53E5\u95EE\u5019\u6BD4\u4E00\u76F4\u7B49\u5F85\u5408\u9002\u7684\u65F6\u673A\u66F4\u5BB9\u6613\u5F00\u59CB\u3002","\u8054\u7CFB\u4E00\u4F4D\u4F60\u6700\u8FD1\u60F3\u8D77\u7684\u4EBA\u3002"],["\u8BD5\u58A8","\u521D\u7B14\u672A\u5706\u4F55\u788D\u4E8B\uFF0C\u51E0\u884C\u5199\u7F62\u6E10\u4ECE\u5BB9\u3002","\u5F00\u59CB\u65F6\u4E0D\u719F\u7EC3\uFF0C\u662F\u5B66\u4E60\u7684\u4E00\u90E8\u5206\u3002\u8BA9\u7B2C\u4E00\u904D\u7B80\u5355\u4E9B\uFF0C\u7ED9\u7B2C\u4E8C\u904D\u7559\u4E0B\u7A7A\u95F4\u3002","\u505A\u4E00\u4E2A\u4E0D\u8FFD\u6C42\u5B8C\u7F8E\u7684\u521D\u7A3F\u3002"],["\u8FC7\u6865","\u6865\u5934\u4E24\u5CB8\u7686\u98CE\u666F\uFF0C\u62E9\u5B9A\u4E00\u8FB9\u4FBF\u7F13\u884C\u3002","\u9009\u62E9\u603B\u6709\u53D6\u820D\u3002\u5148\u5206\u6E05\u81EA\u5DF1\u6700\u770B\u91CD\u7684\u662F\u4EC0\u4E48\uFF0C\u518D\u63A5\u53D7\u6682\u65F6\u65E0\u6CD5\u517C\u5F97\u7684\u90E8\u5206\u3002","\u4E3A\u4E00\u4E2A\u9009\u62E9\u5217\u51FA\u6700\u91CD\u8981\u7684\u4E24\u9879\u6761\u4EF6\u3002"],["\u6652\u4E66","\u65E7\u5377\u644A\u5F00\u8FCE\u65E5\u6696\uFF0C\u91CD\u8BFB\u53C8\u89C1\u4E00\u884C\u65B0\u3002","\u4EE5\u524D\u7684\u7ECF\u9A8C\u4E5F\u8BB8\u85CF\u7740\u53EF\u7528\u7684\u529E\u6CD5\u3002\u56DE\u770B\u4E0D\u662F\u5012\u9000\uFF0C\u800C\u662F\u91CD\u65B0\u7406\u89E3\u8D70\u8FC7\u7684\u8DEF\u3002","\u7FFB\u770B\u4E00\u4EFD\u65E7\u7B14\u8BB0\uFF0C\u627E\u4E00\u6761\u4ECD\u7136\u6709\u7528\u7684\u7ECF\u9A8C\u3002"],["\u5BFB\u5F84","\u91CE\u8349\u6DF1\u65F6\u8E2A\u8FF9\u6D45\uFF0C\u62E8\u5F00\u4E00\u6B65\u4FBF\u6210\u9014\u3002","\u4E0D\u786E\u5B9A\u65F6\uFF0C\u53EF\u4EE5\u7528\u5C0F\u5C1D\u8BD5\u4EE3\u66FF\u53CD\u590D\u731C\u60F3\u3002\u8BA9\u771F\u5B9E\u53CD\u9988\u5E2E\u52A9\u4F60\u51B3\u5B9A\u4E0B\u4E00\u6B65\u3002","\u8BBE\u8BA1\u4E00\u6B21\u6210\u672C\u5F88\u5C0F\u3001\u968F\u65F6\u80FD\u505C\u4E0B\u7684\u5C1D\u8BD5\u3002"],["\u665A\u7167","\u65E5\u659C\u672A\u51CF\u5EAD\u524D\u6696\uFF0C\u5750\u770B\u5F52\u9E1F\u5165\u6797\u95F4\u3002","\u4E00\u5929\u4E0D\u5FC5\u7528\u505A\u4E86\u591A\u5C11\u6765\u8861\u91CF\u3002\u5E73\u7A33\u5730\u5EA6\u8FC7\uFF0C\u4E5F\u503C\u5F97\u88AB\u597D\u597D\u627F\u8BA4\u3002","\u7761\u524D\u8BB0\u4E0B\u4E00\u4EF6\u5DF2\u7ECF\u5B8C\u6210\u7684\u4E8B\uFF0C\u7136\u540E\u6536\u5DE5\u3002"],["\u7406\u5F26","\u5F26\u7D27\u5F26\u677E\u7686\u6709\u5EA6\uFF0C\u8C03\u5300\u65B9\u5F97\u4E00\u58F0\u6E05\u3002","\u6301\u7EED\u7528\u529B\u672A\u5FC5\u66F4\u6709\u6548\u3002\u68C0\u67E5\u65B9\u6CD5\u548C\u8282\u594F\uFF0C\u5F80\u5F80\u6BD4\u518D\u903C\u81EA\u5DF1\u4E00\u628A\u66F4\u91CD\u8981\u3002","\u8C03\u6574\u4E00\u9879\u8BA9\u4F60\u75B2\u60EB\u7684\u5DE5\u4F5C\u6216\u5B66\u4E60\u5B89\u6392\u3002"],["\u542C\u96E8","\u96E8\u6253\u82AD\u8549\u5404\u6709\u58F0\uFF0C\u4E0D\u987B\u4E07\u53F6\u4E00\u822C\u9F50\u3002","\u4E0D\u540C\u7684\u4EBA\u53EF\u4EE5\u6709\u4E0D\u540C\u7684\u8282\u594F\u3002\u7406\u89E3\u5DEE\u5F02\uFF0C\u4E0D\u5FC5\u6025\u7740\u4E89\u51FA\u8C01\u624D\u662F\u6B63\u786E\u7684\u3002","\u5728\u56DE\u5E94\u4E0D\u540C\u610F\u89C1\u524D\uFF0C\u5148\u590D\u8FF0\u5BF9\u65B9\u7684\u610F\u601D\u3002"],["\u6536\u5E06","\u98CE\u6025\u6682\u5C06\u5E06\u534A\u5377\uFF0C\u821F\u8F7B\u597D\u8FC7\u4E00\u6E7E\u6D41\u3002","\u6761\u4EF6\u6539\u53D8\u65F6\uFF0C\u8C03\u6574\u8BA1\u5212\u662F\u81EA\u7136\u7684\u3002\u4FDD\u62A4\u5DF2\u6709\u7684\u7CBE\u529B\uFF0C\u4E5F\u662F\u5728\u4E3A\u4EE5\u540E\u7559\u4F59\u5730\u3002","\u786E\u8BA4\u4E00\u9879\u8BA1\u5212\u662F\u5426\u9700\u8981\u7F29\u5C0F\u8303\u56F4\u3002"],["\u6625\u6CE5","\u843D\u82B1\u5165\u571F\u975E\u65E0\u7528\uFF0C\u6765\u5C81\u65B0\u679D\u4EA6\u53D7\u6069\u3002","\u4E00\u6BB5\u7ECF\u5386\u7ED3\u675F\u540E\uFF0C\u4ECD\u80FD\u7559\u4E0B\u7ECF\u9A8C\u3002\u5141\u8BB8\u81EA\u5DF1\u9057\u61BE\uFF0C\u4E5F\u7559\u5FC3\u5176\u4E2D\u5B66\u5230\u4E86\u4EC0\u4E48\u3002","\u5199\u4E0B\u8FD9\u6BB5\u7ECF\u5386\u8BA9\u4F60\u66F4\u4E86\u89E3\u81EA\u5DF1\u7684\u54EA\u4E00\u70B9\u3002"],["\u72EC\u5750","\u72EC\u5750\u677E\u9634\u975E\u5BC2\u5BDE\uFF0C\u4E00\u5C71\u98CE\u6708\u53EF\u76F8\u4EB2\u3002","\u72EC\u5904\u53EF\u4EE5\u662F\u4E3B\u52A8\u9009\u62E9\u7684\u7A7A\u95F4\u3002\u4E0D\u5FC5\u65F6\u65F6\u56DE\u5E94\u5916\u754C\uFF0C\u5148\u628A\u6CE8\u610F\u529B\u4EA4\u8FD8\u7ED9\u81EA\u5DF1\u3002","\u5B89\u6392\u4E00\u6BB5\u4E0D\u9700\u8981\u5411\u522B\u4EBA\u89E3\u91CA\u7684\u72EC\u5904\u65F6\u95F4\u3002"],["\u9012\u706F","\u6B64\u706F\u5206\u4E0E\u884C\u4EBA\u540E\uFF0C\u6848\u4E0A\u5FAE\u5149\u672A\u51CF\u660E\u3002","\u529B\u6240\u80FD\u53CA\u7684\u5E2E\u52A9\u53EF\u4EE5\u5F88\u5C0F\u3002\u5206\u4EAB\u7ECF\u9A8C\u6216\u8BA4\u771F\u503E\u542C\uFF0C\u90FD\u80FD\u8BA9\u5173\u7CFB\u591A\u4E00\u70B9\u6E29\u5EA6\u3002","\u505A\u4E00\u4EF6\u4E0D\u8D85\u51FA\u81EA\u5DF1\u8D1F\u62C5\u7684\u5C0F\u5C0F\u5584\u610F\u4E4B\u4E8B\u3002"],["\u6536\u62FE","\u6742\u7269\u79FB\u5F00\u7A97\u4E0B\u6848\uFF0C\u6E05\u98CE\u624D\u597D\u843D\u4E66\u8FB9\u3002","\u6709\u65F6\u56F0\u4F4F\u4EBA\u7684\u4E0D\u662F\u4E8B\u60C5\u592A\u96BE\uFF0C\u800C\u662F\u7EBF\u7D22\u592A\u4E71\u3002\u5148\u6574\u7406\uFF0C\u518D\u51B3\u5B9A\u3002","\u628A\u5FC3\u5934\u7684\u5F85\u529E\u5199\u4E0B\u6765\uFF0C\u53EA\u9009\u4E00\u4EF6\u5148\u505A\u3002"],["\u89C1\u6708","\u6D6E\u4E91\u6682\u63A9\u5C71\u5934\u6708\uFF0C\u83AB\u5411\u957F\u7A7A\u6025\u95EE\u671F\u3002","\u7B49\u5F85\u4F1A\u8BA9\u4EBA\u7126\u8651\uFF0C\u4F46\u53CD\u590D\u8FFD\u95EE\u672A\u5FC5\u5E26\u6765\u65B0\u4FE1\u606F\u3002\u628A\u6CE8\u610F\u529B\u653E\u56DE\u80FD\u638C\u63E1\u7684\u4E8B\u60C5\u3002","\u8BBE\u5B9A\u4E0B\u4E00\u6B21\u67E5\u770B\u8FDB\u5C55\u7684\u65F6\u95F4\uFF0C\u671F\u95F4\u505A\u522B\u7684\u4E8B\u3002"],["\u5B88\u62D9","\u6728\u7897\u7C97\u6210\u80FD\u76DB\u6C34\uFF0C\u5DE7\u96D5\u672A\u5FC5\u8981\u4E89\u5148\u3002","\u5408\u7528\u6BD4\u770B\u8D77\u6765\u6F02\u4EAE\u66F4\u91CD\u8981\u3002\u4FDD\u7559\u7B80\u5355\u7684\u529E\u6CD5\uFF0C\u4E5F\u662F\u4E00\u79CD\u8E0F\u5B9E\u7684\u5224\u65AD\u3002","\u68C0\u67E5\u4E00\u4EF6\u4E8B\u662F\u5426\u5DF2\u7ECF\u8DB3\u591F\u597D\uFF0C\u53EF\u4EE5\u4EA4\u4ED8\u4E86\u3002"],["\u81EA\u5728","\u884C\u5230\u677E\u95F4\u65E0\u522B\u4E8B\uFF0C\u95F2\u4E91\u4E00\u7247\u53BB\u8FD8\u6765\u3002","\u751F\u6D3B\u91CC\u53EF\u4EE5\u6709\u4E0D\u4E3A\u7ED3\u679C\u800C\u505A\u7684\u4E8B\u3002\u559C\u6B22\u4E00\u9635\u98CE\u3001\u4E00\u676F\u8336\uFF0C\u5DF2\u7ECF\u662F\u5145\u5206\u7684\u7406\u7531\u3002","\u4ECA\u5929\u505A\u4E00\u4EF6\u7EAF\u7CB9\u56E0\u4E3A\u559C\u6B22\u7684\u5C0F\u4E8B\u3002"]],Ri=O2.map(([s,e,t,n],i)=>Object.freeze({id:i+1,title:s,poem:e,meaning:t,action:n})),lc={\u968F\u7F18:"\u4E0D\u59A8\u4ECE\u6B64\u523B\u6700\u6302\u5FC3\u7684\u4E00\u4EF6\u5C0F\u4E8B\u8BFB\u8D77\uFF0C\u4E0D\u5FC5\u5F3A\u6C42\u6BCF\u4E00\u53E5\u90FD\u9002\u5408\u81EA\u5DF1\u3002",\u5DE5\u4F5C:"\u653E\u5230\u5DE5\u4F5C\u4E2D\uFF0C\u53EF\u4EE5\u60F3\u4E00\u60F3\uFF1A\u54EA\u4E9B\u4E8B\u7531\u4F60\u638C\u63E1\uFF0C\u54EA\u4E9B\u9700\u8981\u6C9F\u901A\u548C\u534F\u4F5C\u3002",\u5B66\u4E1A:"\u653E\u5230\u5B66\u4E60\u4E2D\uFF0C\u53EF\u4EE5\u60F3\u4E00\u60F3\uFF1A\u773C\u524D\u9700\u8981\u8865\u7684\u662F\u65B9\u6CD5\u3001\u7EC3\u4E60\uFF0C\u8FD8\u662F\u9002\u5F53\u7684\u4F11\u606F\u3002",\u4EBA\u9645:"\u653E\u5230\u5173\u7CFB\u4E2D\uFF0C\u53EF\u4EE5\u60F3\u4E00\u60F3\uFF1A\u81EA\u5DF1\u7684\u9700\u8981\u548C\u5BF9\u65B9\u7684\u8FB9\u754C\uFF0C\u662F\u5426\u90FD\u88AB\u597D\u597D\u770B\u89C1\u3002",\u751F\u6D3B:"\u653E\u5230\u65E5\u5E38\u91CC\uFF0C\u53EF\u4EE5\u60F3\u4E00\u60F3\uFF1A\u4EC0\u4E48\u80FD\u8BA9\u63A5\u4E0B\u6765\u7684\u4E00\u5929\u66F4\u4ECE\u5BB9\u4E00\u70B9\u3002"};U2=new Set(["\u716E\u8336","\u8BBF\u53CB","\u501F\u4F1E","\u9012\u706F","\u77E5\u6B62"])});var Xp,Lt,cc,FP=Je(()=>{Hn();Hn();Xp="\u6284\u4E66\u4EBA\u628A\u8336\u6367\u4E86\u597D\u4E00\u4F1A\u513F\uFF0C\u624D\u4ECE\u8896\u4E2D\u5C55\u5F00\u4E00\u9875\u6E7F\u5730\u56FE\u3002\u201C\u8FD9\u91CC\u539F\u6765\u753B\u7740\u4E00\u5EA7\u6865\u3002\u6628\u591C\u6865\u51B2\u8D70\u4E86\uFF0C\u5BF9\u5CB8\u7684\u4EBA\u5374\u628A\u5C0F\u8239\u5212\u4E86\u8FC7\u6765\u3002\u6211\u60F3\u5728\u56FE\u4E0A\u8BB0\u4E0B\u4ED6\u7684\u540D\u5B57\u3002\u201D",Lt=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),cc=class{constructor(e=Math.random){this.random=e,this.serial=0,this.pairs=[],this.seats=new Set,this.guest={water:!1,fire:!1,boilsAt:0,ready:!1,served:!1},this.leak={site:null,fixed:!1}}snapshot(){return{pairs:this.pairs.map(e=>({...e})),seats:[...this.seats],guest:{...this.guest},leak:{...this.leak}}}leave(e){this.seats.delete(e),this.pairs=this.pairs.filter(t=>t.from!==e&&t.to!==e)}advance(e,t){let n=[];for(let r of[...this.pairs]){let o=e.get(r.from)?.state,a=e.get(r.to)?.state;(!o||!a||Lt(o,a)>3||r.until<=t)&&(this.pairs.splice(this.pairs.indexOf(r),1),n.push({kind:"end",from:r.from,to:r.to}))}for(let r of this.seats)e.get(r)?.state.pose!=="meditate"&&(this.seats.delete(r),n.push({kind:"unseat",from:r}));let i=this.guest;return i.boilsAt&&t>=i.boilsAt&&!i.ready&&(i.ready=!0,n.push({kind:"boiled"})),n}act(e,t,n,i){let r=n.get(e)?.state;if(!r)return{error:"\u8BF7\u5148\u8FDB\u5165\u5EAD\u9662\u3002"};let o=t.kind,a=c=>this.pairs.find(f=>f.from===c||f.to===c),l={kind:o,from:e};if(o==="offer"){let c=n.get(t.to)?.state;if(!c||e===t.to||Lt(r,c)>2.5)return{error:"\u8BF7\u8D70\u5230\u540C\u4F34\u8EAB\u8FB9\u518D\u9012\u8336\u3002"};if(a(e)||a(t.to))return{error:"\u5148\u7B49\u624B\u4E0A\u7684\u8FD9\u76CF\u8336\u559D\u5B8C\u5427\u3002"};let f={token:++this.serial,from:e,to:t.to,stage:"offered",until:i+3e4};return this.pairs.push(f),{...l,to:f.to}}if(["accept","decline","cancel","clink"].includes(o)){let c=a(e);if(!c||c.token!==t.token||c.until<=i)return{error:"\u8FD9\u76CF\u8336\u5DF2\u7ECF\u6536\u8D77\u4E86\u3002"};if(o==="cancel"&&e!==c.from)return{error:"\u53EA\u6709\u9012\u8336\u4EBA\u53EF\u4EE5\u6536\u76CF\u3002"};if(["accept","decline"].includes(o)&&(e!==c.to||c.stage!=="offered"))return{error:"\u8FD9\u76CF\u8336\u5DF2\u6709\u4EBA\u7167\u5E94\u3002"};if(o==="clink"&&c.stage!=="accepted")return{error:"\u8BF7\u5148\u63A5\u8FC7\u8336\u76CF\u3002"};let f=n.get(e===c.from?c.to:c.from)?.state;return!f||Lt(r,f)>3?{error:"\u540C\u4F34\u5DF2\u7ECF\u8D70\u8FDC\u4E86\u3002"}:o==="clink"&&Lt(r,f)>1.35?{error:"\u518D\u9760\u8FD1\u540C\u4F34\u4E00\u4E9B\uFF0C\u8336\u76CF\u624D\u78B0\u5F97\u5230\u3002"}:(o==="accept"?(c.stage="accepted",c.until=i+3e4):this.pairs.splice(this.pairs.indexOf(c),1),{...l,from:c.from,to:c.to})}if(o==="invite")return r.pose!=="meditate"?{error:"\u5148\u5728\u84B2\u56E2\u4E0A\u5750\u7A33\uFF0C\u518D\u6446\u8336\u9080\u5750\u3002"}:(this.seats.add(e),l);if(o==="bow"||o==="tap")return l;if(o==="refill")return!this.guest.served||Lt(r,Ut)>2?{error:"\u5148\u5728\u8336\u5BEE\u7ED9\u5C71\u5BA2\u5949\u4E0A\u7B2C\u4E00\u76CF\u8336\u3002"}:l;if(o==="water"||o==="fire"||o==="serve"){let c=this.guest;if(Lt(r,o==="water"?ci:Ut)>2)return{error:"\u8D70\u8FD1\u6C34\u4E95\u6216\u8336\u7089\u540E\u518D\u8BD5\u3002"};if(c.served)return{error:"\u5C71\u5BA2\u5DF2\u559D\u8FC7\u8336\u4E86\u3002"};if(o==="serve"){if(!c.ready)return{error:"\u7B49\u58F6\u76D6\u8F7B\u54CD\uFF0C\u518D\u659F\u8336\u3002"};c.served=!0}else{if(c[o])return{error:"\u8FD9\u4E00\u6B65\u5DF2\u6709\u540C\u4F34\u505A\u597D\u4E86\u3002"};c[o]=!0,c.water&&c.fire&&(c.boilsAt=i+3e3)}return l}if(o==="seek"){if(this.leak.site!==null&&!this.leak.fixed)return{error:"\u6A90\u4E0B\u5DF2\u7ECF\u6709\u4EBA\u5728\u627E\u4E86\u3002"};let c=this.leak.site,f=On.map((P,h)=>h).filter(P=>P!==c);return this.leak={site:f[Math.floor(this.random()*f.length)],fixed:!1},l}return o==="bell"||o==="repair"?this.leak.site===null||this.leak.fixed?{error:"\u6B64\u523B\u6A90\u4E0B\u6CA1\u6709\u6F0F\u96E8\u3002"}:Lt(r,On[this.leak.site])>1.8?{error:"\u8FD8\u8981\u518D\u9760\u8FD1\u4E00\u4E9B\u3002"}:(o==="repair"&&(this.leak.fixed=!0),l):{error:"\u5EAD\u9662\u91CC\u6CA1\u6709\u8FD9\u9879\u6D3B\u52A8\u3002"}}}});var fc,Vp=Je(()=>{Ko();CP();FP();fc=class{constructor(e){this.world=e,this.poses=new Map,this.markers=new Map,this.root=new It,e.scene.add(this.root);let t=(c,f,P,h,d,p)=>e.makeMesh(c,f,new Ot({color:P,roughness:.8}),h,d,p),n=new It;n.name="\u9662\u4E2D\u77F3\u4E95",n.position.set(ci.x-.85,Gt(ci.x-.85,ci.z),ci.z),this.root.add(n),t(n,new tn(.52,.55,.54,12,1,!0),"#858578",0,.27,0),t(n,new tn(.48,.48,.02,24),"#546e6b",0,.34,0);for(let c of[-1,1])t(n,new cn(.07,.92,.08),"#76614e",c*.47,.61,0);t(n,new cn(1.18,.09,.1),"#715c47",0,1.08,0),t(n,new tn(.012,.012,.42,8),"#a3916f",.1,.84,0),t(n,new tn(.14,.11,.19,12),"#8b7256",.1,.58,0),this.guest=vr({detail:"young"}),this.guest.group.name="\u907F\u96E8\u7684\u6284\u4E66\u4EBA";let i=Ut.x-1,r=Ut.z;this.guest.group.position.set(i,Gt(i,r),r),this.guest.group.rotation.y=-Math.PI/2,this.root.add(this.guest.group),this.guest.group.visible=!1,this.guest.ready.then(()=>{this.disposed||(Zl(this.guest.group)(2),this.guest.setMode("kneel"),this.guest.group.visible=!0,e.engine.wake())});let o=t(this.root,new cn(.32,.09,.24),"#ad9875",i+.28,Gt(i,r)+.05,r+.32);o.rotation.y=.2;let a=document.createElement("canvas");a.width=256,a.height=144;let l=a.getContext("2d");l.fillStyle="#cfbd94",l.fillRect(0,0,256,144),l.strokeStyle="#77918c",l.lineWidth=9,l.beginPath(),l.moveTo(2,112),l.bezierCurveTo(62,110,67,36,123,63),l.bezierCurveTo(180,89,172,21,256,26),l.stroke(),l.strokeStyle="#7c765d",l.lineWidth=2;for(let[c,f]of[[17,75],[32,55],[70,39],[147,119],[168,103],[202,84]])l.beginPath(),l.moveTo(c-10,f+8),l.lineTo(c,f-8),l.lineTo(c+13,f+8),l.stroke();l.fillStyle="#9c5848",l.fillRect(219,99,16,18),this.map=t(this.root,new cn(.62,.008,.37),"#ffffff",i+.34,Gt(i,r)+.105,r+.34),this.map.material.map=new ti(a),this.map.material.map.colorSpace="srgb",this.map.rotation.y=.2,this.map.visible=!1,this.guestCup=e.cup.clone(),this.guestCup.visible=!1,this.guest.group.add(this.guestCup),this.guestPose={},this.drop=t(this.root,new Hi(.044,12,10),"#8bb6bf",0,0,0),this.drop.scale.set(1,1.7,1),this.drop.visible=!1}source(e){let t=this.world,n=t.online.visitors.get(e);if(e===(t.online.id??"solo"))return{actor:t.engine.self,cup:t.cup,drinking:t.localAction?.kind==="tea"};if(n?.cup)return{actor:n.actor,cup:n.cup,drinking:n.pose==="tea"}}animate(e){let t=performance.now();if(e.kind==="bow"){let n=this.source(e.from);n&&n.actor.greet(e.from===(this.world.online.id??"solo")?this.world.engine.time:t/1e3)}if(["clink","tap","serve","refill"].includes(e.kind))for(let n of[e.from,e.to].filter(Boolean)){let i=this.poses.get(n)??{};Object.assign(i,{until:t+1200,peer:e.to?n===e.from?e.to:e.from:null,clink:e.kind==="clink"}),this.poses.set(n,i)}this.world.engine.wake()}apply(e){if(this.map.visible=e.guest.served,this.guestCup.visible=e.guest.served&&this.guest.group.visible,this.guestCup.visible)AP(this.guest,this.guestCup,this.guestPose);else if(this.guestPose.bones){for(let[r,o]of this.guestPose.bones)r.rotation.copy(o);this.guestPose={}}if(!e.pairs.length&&!this.poses.size&&!e.seats.length&&!this.markers.size)return;let t=performance.now(),n=new Set,i=(r,o,a)=>{let l=this.source(r);if(!l)return;let c=this.poses.get(r)??{};n.add(r),this.poses.set(r,c),c.reach=a;let f=this.source(o)?.actor.group.position,P=l.actor.group;f&&(P.rotation.y=Math.atan2(P.position.x-f.x,P.position.z-f.z)),l.cup.visible=!0,AP(l.actor,l.cup,c)};for(let r of e.pairs)i(r.from,r.to,.4),r.stage==="accepted"&&i(r.to,r.from,.25);for(let[r,o]of this.poses)if(o.until>t)i(r,o.peer,.25+.38*Math.sin(Math.PI*(o.until-t)/1200));else if(!n.has(r)){let a=this.source(r);if(a){for(let[l,c]of o.bones??[])l.rotation.copy(c);a.cup.visible=!!a.drinking}this.poses.delete(r)}for(let[r,o]of this.poses){if(!o.clink||r>o.peer||o.until<=t)continue;let a=this.source(r),l=this.source(o.peer);if(!a||!l)continue;let c=a.cup.getWorldPosition(new M),f=l.cup.getWorldPosition(new M),P=f.clone().sub(c),h=Math.min(.13,P.length()),d=Math.sin(Math.PI*(o.until-t)/1200)*(1-h/Math.max(.001,P.length()))*.5;a.cup.position.copy(a.actor.group.worldToLocal(c.addScaledVector(P,d))),l.cup.position.copy(l.actor.group.worldToLocal(f.addScaledVector(P,-d)))}for(let r of e.seats){if(this.markers.has(r))continue;let o=this.source(r);if(!o)continue;let a=o.cup.clone();a.position.set(.35,.08,.23),a.rotation.set(0,0,0),a.visible=!0,o.actor.group.add(a),this.markers.set(r,a)}for(let[r,o]of this.markers)e.seats.includes(r)||(o.removeFromParent(),this.markers.delete(r))}tick(e,t,n){if(this.guest.update(e/1e3,t,0),this.drop.visible=n.site!==null&&!n.fixed,this.drop.visible){let{x:i,z:r}=On[n.site],o=this.world.camera.position,a=!this.world.reduced&&Math.hypot(o.x-i,o.z-r)<18,l=a?e%1150/1150:.65;this.drop.position.set(i,Gt(i,r)+1.65-1.57*l*l,r),a&&this.world.engine.wake()}this.poses.size&&this.world.engine.wake()}pan(e){let t=this.world.engine.self.group.position;return new M(e.x-t.x,0,e.z-t.z).normalize().dot(new M().setFromMatrixColumn(this.world.camera.matrixWorld,0))}dispose(){this.disposed=!0,this.guestCup.removeFromParent(),this.map.material.map.dispose(),this.guest.group.removeFromParent(),this.guest.destroy(),this.root.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),this.root.removeFromParent();for(let e of this.markers.values())e.removeFromParent()}}});var Pc,Fp=Je(()=>{FP();Vp();Pc=class{constructor(e,{open:t,close:n,toast:i,audio:r,completePractice:o}){Object.assign(this,{world:e,open:t,close:n,toast:i,audio:r,completePractice:o}),this.offline=new cc,this.state=e.online.activities??this.offline.snapshot(),this.scene=new fc(e),this.prompt=document.getElementById("courtyard-prompt"),this.prompt.onclick=()=>{this.promptPage==="bell"&&this.state.leak.site!==null?(this.tracking=!0,this.bellUntil=0,this.go(On[this.state.leak.site],()=>this.menu("leak"),"\u5FAA\u7740\u540C\u4F34\u7684\u94C3\u58F0\u53BB\u770B\u4E00\u770B\u2026\u2026")):this.menu(this.promptPage)},this.nextCheck=0,this.nextDrip=0,this.visibility=()=>{this.listenAnchor=null,this.listenStart=null,this.listenSeconds=-1},document.addEventListener("visibilitychange",this.visibility)}get me(){return this.world.online.id??"solo"}get position(){return this.world.engine.self.group.position}get pair(){return this.state.pairs.find(e=>e.from===this.me||e.to===this.me)}get panel(){return document.querySelector("dialog[open] #activity-list")}name(e){return this.world.online.visitors.get(e)?.state.name??"\u540C\u4F34"}members(){return new Map([[this.me,{state:{x:this.position.x,z:this.position.z,pose:this.world.engine.mode==="kneel"?"meditate":"idle"}}]])}send(e,t={}){let n=this.world.online,i={type:"activity",kind:e,...t};if(n.id){n.publish(),n.send(i)||this.toast("\u5EAD\u9662\u6B63\u5728\u91CD\u8FDE\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002");return}let r=this.offline.act(this.me,i,this.members(),Date.now());r.error?this.toast(r.error):this.receive(this.offline.snapshot(),r)}receive(e,t){if(this.state=e??this.offline.snapshot(),t){let{kind:n,from:i,to:r}=t,o=i===this.me,a=o||r===this.me,l=this.world.online.visitors.get(i)?.state,c=o||l&&Lt(this.position,l)<8;if(this.scene.animate(t),n==="offer"&&o&&this.panel&&this.close(),n==="offer"&&r===this.me&&this.toast(this.name(i)+"\u9012\u6765\u4E00\u76CF\u8336\u3002"),n==="accept"&&(r===this.me&&this.panel&&this.close(),o&&(this.toast(this.name(r)+"\u63A5\u8FC7\u4E86\u4F60\u7684\u8336\u3002"),this.completePractice("tea"))),n==="end"&&a&&this.toast("\u4F60\u4EEC\u5DF2\u6536\u8D77\u8336\u76CF\u3002"),n==="decline"&&o&&this.toast("\u540C\u4F34\u8F7B\u8F7B\u6446\u624B\uFF0C\u8FD9\u76CF\u8336\u5148\u6536\u4E0B\u4E86\u3002"),n==="cancel"&&r===this.me&&this.toast("\u540C\u4F34\u6536\u8D77\u4E86\u8336\u76CF\u3002"),n==="clink"&&(a||c)&&(this.audio.cup(),this.toast("\u4E24\u76CF\u8F7B\u78B0\uFF0C\u8336\u9999\u6B63\u597D\u3002")),n==="tap"&&c&&this.audio.cup(),(n==="water"||n==="fire")&&this.toast(n==="water"?"\u4E00\u6876\u6E05\u6C34\u5DF2\u6CE8\u5165\u8336\u58F6\u3002":"\u7089\u91CC\u7684\u70AD\u706B\u751F\u597D\u4E86\u3002"),n==="boiled"&&(this.audio.kettle(),this.toast("\u58F6\u76D6\u54CD\u4E86\uFF0C\u8336\u53EF\u4EE5\u659F\u4E86\u3002")),(n==="serve"||n==="refill")&&(o?(this.completePractice("tea"),this.menu("guest")):n==="serve"&&this.toast("\u5C71\u5BA2\u6367\u8D77\u8336\uFF0C\u5C55\u5F00\u4E86\u4E00\u9875\u6E7F\u5730\u56FE\u3002")),n==="bell"){let f=On[this.state.leak.site],P=this.scene.pan(f);this.audio.tone(960,950,.85,.1,P),this.audio.tone(1440,1430,1.15,.065,P),o||(this.bellUntil=performance.now()+2e4),this.toast((o?"\u4F60":this.name(i))+"\u5728\u6F0F\u74E6\u65C1\u6447\u54CD\u4E86\u94C3\u3002")}n==="repair"&&(this.toast("\u74E6\u7247\u6276\u6B63\uFF0C\u5ECA\u4E0B\u7684\u6EF4\u7B54\u58F0\u505C\u4E86\u3002"),this.tracking=!1)}this.panel&&this.render(),this.refreshPrompt(),this.world.engine.wake()}go(e,t,n){if(this.close(),this.world.cancelAction(),Lt(this.position,e)<=1.35){this.world.engine.stopWalking(),t();return}this.world.onStatus(n),this.world.walk(e.x,e.z,t)}clink(e){let t=this.world.online.visitors.get(e.from===this.me?e.to:e.from)?.state;if(!t)return this.toast("\u540C\u4F34\u5DF2\u79BB\u5F00\u3002");let n=Lt(this.position,t),i=()=>this.send("clink",{token:e.token});if(this.close(),n<=1.25){i();return}this.world.cancelAction(),this.world.walk(t.x+(this.position.x-t.x)*.75/n,t.z+(this.position.z-t.z)*.75/n,i)}menu(e="home"){this.page=e,this.open('<h2 id="panel-title" class="panel-heading"></h2><p id="activity-intro" class="panel-intro"></p><div id="activity-list" class="choice-list"></div>'),this.render()}render(){let e=this.panel;if(!e)return;let t=e.contains(document.activeElement)?document.activeElement.textContent:null;e.replaceChildren();let n=(c,f)=>{document.getElementById("panel-title").textContent=c,document.getElementById("activity-intro").textContent=f},i=(c,f,P)=>{let h=document.createElement("button");if(h.className="choice",h.textContent=c,P){let d=document.createElement("small");d.textContent=P,h.append(d)}h.onclick=f,e.append(h),h.textContent===t&&h.focus({preventScroll:!0})},r=[...this.world.online.visitors.values()].map(c=>c.state),o=this.pair,a=this.state.guest,l=this.state.leak;if(this.page==="home"){n("\u542C\u677E\u8336\u4E8B","\u5C71\u5BA2\u5728\u8336\u5BEE\u6B47\u811A\uFF0C\u5ECA\u4E0B\u5076\u6709\u6EF4\u6C34\u3002\u4ECA\u65E5\u60F3\u505A\u54EA\u4EF6\u4E8B\uFF1F"),this.world.singlePlayer||i("\u7ED9\u540C\u4F34\u9012\u8336",()=>this.menu("share"),o?"\u624B\u4E2D\u6709\u8336":r.length+" \u4F4D\u540C\u4F34"),i("\u5C71\u5BA2\u6765\u8BBF",()=>this.menu("guest"),a.served?"\u4E00\u9875\u6E7F\u5730\u56FE":"\u5171\u716E\u4E00\u58F6\u8336"),i("\u5FAA\u58F0\u5BFB\u7269",()=>this.menu("leak"),l.fixed?"\u6F0F\u74E6\u5DF2\u4FEE\u597D":"\u5ECA\u4E0B\u5BFB\u6F0F\u74E6"),this.world.singlePlayer||i("\u5EAD\u9662\u96C5\u96C6",()=>this.menu("seats"),this.state.seats.length?this.state.seats.length+" \u5E2D\u76F8\u9080":"\u84B2\u56E2\u65C1\u5019\u53CB"),i("\u81EA\u5DF1\u996E\u4E00\u76CF",()=>{this.close(),this.world.act("sip")});return}if(this.page==="share"){if(n("\u7ED9\u540C\u4F34\u9012\u8336",o?"\u4E00\u76CF\u6E05\u8336\uFF0C\u5728\u4E24\u4EBA\u624B\u4E2D\u4F20\u9012\u3002":r.length?"\u8D70\u5230\u540C\u4F34\u8EAB\u8FB9\uFF0C\u9012\u4E00\u676F\u521A\u659F\u597D\u7684\u8336\u3002":"\u5EAD\u9662\u91CC\u6682\u65F6\u53EA\u6709\u4F60\u3002\u53EF\u4ECE\u53F3\u4E0A\u89D2\u300C\u5EAD\u9662\u540C\u6E38\u300D\u9080\u8BF7\u670B\u53CB\uFF0C\u4E5F\u53EF\u4EE5\u5148\u62DB\u5F85\u5C71\u5BA2\u3002"),o){let c=o.token;o.stage==="accepted"?i("\u8F7B\u8F7B\u78B0\u676F",()=>this.clink(o)):o.to===this.me&&(i("\u63A5\u8FC7"+this.name(o.from)+"\u7684\u8336",()=>this.send("accept",{token:c})),i("\u6446\u624B\u8C22\u8FC7",()=>this.send("decline",{token:c}))),o.from===this.me&&i("\u6536\u8D77\u8336\u76CF",()=>this.send("cancel",{token:c}),o.stage==="offered"?"\u7B49\u5019\u5BF9\u65B9\u63A5\u8336":void 0)}else for(let c of r){let f=Lt(c,this.position)<=2.5;i((f?"\u9012\u8336\u7ED9":"\u8D70\u8FD1")+c.name,()=>{f?(this.world.cancelAction(),this.send("offer",{to:c.id})):this.go({x:c.x+.7,z:c.z},()=>this.menu("share"),"\u6B63\u8D70\u5411"+c.name+"\u2026\u2026")})}!o&&(!r.length||this.practice==="tea")&&i("\u53BB\u7ED9\u5C71\u5BA2\u659F\u8336",()=>this.menu("guest"))}else if(this.page==="guest"){if(n("\u5C71\u5BA2\u6765\u8BBF",a.served?Xp:a.ready?"\u8336\u6C64\u5DF2\u6E05\uFF0C\u5C71\u5BA2\u8F7B\u53E9\u684C\u9762\uFF0C\u7B49\u4F60\u659F\u8336\u3002":"\u6284\u4E66\u4EBA\u8FDB\u5C71\u65F6\u6DCB\u4E86\u96E8\uFF0C\u8896\u91CC\u8FD8\u62A4\u7740\u4E00\u5377\u7EB8\u3002\u53D6\u4E00\u6876\u4E95\u6C34\uFF0C\u6DFB\u4E00\u628A\u70AD\uFF0C\u4E3A\u4ED6\u6696\u6696\u624B\u3002"),a.water||i("\u53BB\u4E95\u8FB9\u6C72\u6C34",()=>this.go(ci,()=>this.send("water"),"\u6B63\u8D70\u5411\u9662\u4E2D\u77F3\u4E95\u2026\u2026")),a.fire||i("\u53BB\u8336\u7089\u6DFB\u70AD",()=>this.go(Ut,()=>this.send("fire"),"\u6B63\u8D70\u5411\u542C\u677E\u8336\u5BEE\u2026\u2026")),(a.ready||a.served)&&i(a.served?"\u7ED9\u5C71\u5BA2\u7EED\u4E00\u76CF":"\u4E3A\u5C71\u5BA2\u659F\u8336",()=>this.go(Ut,()=>this.send(a.served?"refill":"serve"),"\u6B63\u56DE\u8336\u5BEE\u5949\u8336\u2026\u2026")),!a.served){let c=document.createElement("p");c.className="fine-print",c.textContent=(a.water?"\u4E95\u6C34\u5DF2\u5907":"\u5C1A\u5F85\u6C72\u6C34")+" \xB7 "+(a.fire?"\u7089\u706B\u5DF2\u751F":"\u5C1A\u5F85\u6DFB\u70AD")+(a.boilsAt&&!a.ready?" \xB7 \u7B49\u5019\u6C34\u6CB8\u2026\u2026":""),e.append(c)}}else if(this.page==="leak")n("\u5FAA\u58F0\u5BFB\u7269",l.fixed?"\u6276\u6B63\u7684\u74E6\u7247\u6321\u4F4F\u4E86\u4F59\u96E8\u3002":l.site===null?"\u96E8\u540E\u5ECA\u4E0B\u6709\u4E00\u7247\u677E\u52A8\u7684\u74E6\u3002\u6CBF\u7740\u6EF4\u7B54\u58F0\u8D70\uFF0C\u7559\u610F\u6A90\u4E0B\u843D\u4E0B\u7684\u6C34\u73E0\u3002":this.leakHint()),l.site===null||l.fixed?i(l.fixed?"\u518D\u5DE1\u4E00\u6BB5\u5C4B\u6A90":"\u53BB\u5ECA\u4E0B\u542C\u4E00\u542C",()=>this.startSearch(!0)):(i("\u56DE\u5ECA\u4E0B\u5BFB\u627E",()=>this.startSearch(!1)),Lt(this.position,On[l.site])<=1.8&&(this.world.singlePlayer||i("\u6447\u94C3\u5524\u540C\u4F34",()=>this.send("bell")),i("\u6276\u6B63\u8FD9\u7247\u74E6",()=>this.send("repair"))));else if(this.page==="seats"){let c=this.world.engine.mode==="kneel";n("\u5EAD\u9662\u96C5\u96C6","\u5728\u84B2\u56E2\u65C1\u6446\u4E00\u76CF\u8336\uFF0C\u9080\u9662\u4E2D\u540C\u4F34\u6765\u90BB\u5EA7\u6B47\u811A\u3002\u8D77\u8EAB\u65F6\u4FBF\u6536\u5E2D\u3002"),c?this.state.seats.includes(this.me)||i("\u6446\u8336\u9080\u5750",()=>this.send("invite")):i("\u5BFB\u84B2\u56E2\u843D\u5EA7",()=>{this.close(),this.world.act("meditate")});for(let f of this.state.seats)f!==this.me&&this.world.online.visitors.has(f)&&i("\u8D74"+this.name(f)+"\u7684\u8336\u5E2D",()=>{let P=this.world.online.visitors.get(f);if(!P)return this.render();this.close(),this.world.act("meditate",P.state)});i("\u5411\u540C\u4F34\u884C\u793C",()=>{this.close(),this.send("bow")}),c&&i("\u8F7B\u53E9\u8336\u76CF",()=>{this.close(),this.send("tap")})}i("\u56DE\u5230\u8336\u4E8B",()=>this.menu())}startSearch(e){this.tracking=!0,e&&this.send("seek"),this.go(zo,()=>{this.refreshPrompt(),this.world.onStatus("\u6CBF\u5ECA\u6162\u8D70\uFF0C\u5BFB\u627E\u843D\u4E0B\u7684\u6C34\u73E0\u3002")},"\u6B63\u8D70\u5411\u56DE\u5ECA\u2026\u2026")}leakHint(){let e=On[this.state.leak.site],t=Lt(this.position,e);if(t<=1.8)return this.world.singlePlayer?"\u6C34\u73E0\u6B63\u843D\u5728\u811A\u8FB9\u3002\u4F38\u624B\u6276\u6B63\u677E\u74E6\u3002":"\u6C34\u73E0\u6B63\u843D\u5728\u811A\u8FB9\u3002\u53EF\u6572\u94C3\u5524\u540C\u4F34\uFF0C\u6216\u4F38\u624B\u6276\u6B63\u677E\u74E6\u3002";let n=this.scene.pan(e);return"\u6EF4\u6C34\u58F0"+(t>8?"\u5F88\u8FDC":t>3?"\u6E10\u8FD1":"\u5C31\u5728\u9644\u8FD1")+"\uFF0C"+(n<-.28?"\u5728\u89C6\u91CE\u5DE6\u4FA7\u3002":n>.28?"\u5728\u89C6\u91CE\u53F3\u4FA7\u3002":"\u6CBF\u56DE\u5ECA\u518D\u542C\u4E00\u542C\u3002")}startPractice(e){if(this.practice=e,this.visibility(),e==="tea"){this.menu(this.world.singlePlayer?"guest":"share");return}this.go(zo,()=>this.world.onStatus("\u5728\u5ECA\u4E0B\u505C\u6B65\uFF0C\u542C\u5341\u79D2\u677E\u98CE\u3002"),"\u6B63\u53BB\u5ECA\u4E0B\u542C\u98CE\u2026\u2026")}refreshPrompt(){let e=this.pair,t=this.state.seats.find(r=>r!==this.me),n="",i="home";e?(i="share",n=e.stage==="accepted"?"\u8F7B\u8F7B\u78B0\u676F":e.to===this.me?this.name(e.from)+"\u9012\u6765\u4E00\u76CF\u8336":"\u7B49\u5019\u63A5\u8336 \xB7 \u6536\u76CF"):this.bellUntil>performance.now()&&this.state.leak.site!==null&&!this.state.leak.fixed?(i="bell",n="\u540C\u4F34\u6447\u54CD\u4E86\u94C3 \xB7 \u5FAA\u58F0\u8D74\u7EA6"):this.tracking&&this.state.leak.site!==null&&!this.state.leak.fixed?(i="leak",n=this.leakHint()):this.state.guest.ready&&!this.state.guest.served?(i="guest",n="\u8336\u6C34\u5DF2\u6CB8 \xB7 \u53BB\u659F\u8336"):t&&(i="seats",n=this.name(t)+"\u6446\u8336\u9080\u5750"),this.promptPage=i,this.prompt.hidden=!n,this.prompt.textContent!==n&&(this.prompt.textContent=n)}tick(e,t){if(this.scene.tick(e,t,this.state.leak),!(e<this.nextCheck)){if(this.nextCheck=e+250,!this.world.online.id)for(let n of this.offline.advance(this.members(),Date.now()))this.receive(this.offline.snapshot(),n);if(this.practice==="listen")if(document.hidden||this.panel||document.querySelector("dialog[open]")||Lt(this.position,zo)>2||this.world.engine.walkJourney)this.visibility();else{(!this.listenAnchor||Lt(this.listenAnchor,this.position)>.06)&&(this.listenAnchor={x:this.position.x,z:this.position.z},this.listenStart=e);let n=Math.floor((e-this.listenStart)/1e3);this.listenSeconds!==n&&(this.listenSeconds=n,n<10&&this.world.onStatus("\u5ECA\u4E0B\u542C\u98CE \xB7 "+(10-n)+" \u79D2")),n>=10&&(this.practice=null,this.world.onStatus("\u5341\u79D2\u677E\u98CE\uFF0C\u5DF2\u6536\u5165\u7B7E\u518C\u3002"),this.completePractice("listen"))}if(e>=this.nextDrip&&this.state.leak.site!==null&&!this.state.leak.fixed){let n=On[this.state.leak.site],i=Lt(this.position,n);this.nextDrip=e+600+Math.min(i,10)*70,i<13&&this.audio.drip(this.scene.pan(n),.18/(1+i*.22))}if(this.refreshPrompt(),this.panel){let n=[...this.world.online.visitors.values()].map(r=>r.state.id+String(Lt(r.state,this.position)<=2.5)),i=[this.page,this.world.engine.mode,...n,this.page==="leak"&&this.state.leak.site!==null?this.leakHint():""].join("|");i!==this.signature&&(this.signature=i,this.render())}}}applyPoses(){this.scene.apply(this.state)}dispose(){document.removeEventListener("visibilitychange",this.visibility),this.scene.dispose()}}});function QP({x:s,z:e}){return Math.hypot(s-Ke.x,e-Ke.z)<=3.2}function qp(s){return Array.isArray(s)&&s.length===4&&s.every((e,t)=>Number.isFinite(e)&&e>=0&&e<=(t%2?Ke.depth:Ke.width))}function Wp(s){if(!s||typeof s.id!="string"||s.id.length>80||!s.id||!Number.isSafeInteger(s.completedAt)||s.completedAt<=0||s.completedAt>864e13||!Array.isArray(s.leaves)||s.leaves.length!==Bt.length||!Array.isArray(s.artists)||s.artists.length>Bt.length)return null;let e=new Set,t=new Set;for(let n of s.leaves){if(!Array.isArray(n)||n.length!==5)return null;let[i,r,o,a,l]=n;if(!Number.isInteger(i)||!Number.isInteger(l)||!Bt[i]||!Bt[l]||Bt[i].kind!==Bt[l].kind||e.has(i)||t.has(l)||!qp([r,o,r,o])||!Number.isFinite(a))return null;e.add(i),t.add(l)}return s.artists.every(n=>n&&typeof n.id=="string"&&n.id.length<=80&&typeof n.name=="string"&&n.name.length>=1&&n.name.length<=8&&typeof n.sealed=="boolean")?ws.from(s):null}var A2,C2,Hp,$2,Bt,J2,Qp,HP,Dp,ws,hc=Je(()=>{tc();Hn();Hn();A2=.26,C2=.24,Hp=[[.87,1.49,.37],[1.13,1.65,.37],[1.45,1.77,.22],[1.8,1.82,.08],[2.15,1.83,-.04],[2.5,1.78,-.17],[2.82,1.67,-.33],[3.1,1.5,-.47]],$2=[[2.14,.42,1.25],[2.13,.67,1.36],[2.12,.96,1.4],[2.12,1.25,1.52],[1.91,.91,1.15],[1.72,1.13,1.12],[1.88,1.28,1.4],[1.52,1.35,.04]],Bt=[...Hp,...$2].map(([s,e,t],n)=>({x:s,z:e,angle:t,kind:n<Hp.length?"hull":"sail"})),J2=[[.32,1.44],[.57,1.63],[.39,1.87],[.24,2.09],[.7,2.05],[.9,2.26],[1.18,2.14],[1.45,2.28],[2.61,.27],[2.88,.41],[3.15,.32],[3.45,.45],[2.86,.75],[3.18,.68],[3.42,.91],[3.69,.65]];Qp=(s,e)=>Math.min(e-.12,Math.max(.12,s)),HP=s=>Math.round(s*1e3)/1e3,Dp=s=>[s.id,HP(s.x),HP(s.z),HP(s.angle),s.slot],ws=class s{constructor(e){this.id=e,this.leaves=J2.map(([t,n],i)=>({id:i,x:t,z:n,kind:Bt[i].kind,angle:Math.sin(i*13)*2,slot:-1})),this.placed=new Set,this.artists=new Map,this.completedAt=0,this.dirty=new Set,this.detailsChanged=!1}sweep(e,t,n,i){if(this.completedAt||!Array.isArray(e)||!e.length||e.length>24||!e.every(qp))return;let r=this.placed.size;for(let[o,a,l,c]of e){let f=Math.hypot(l-o,c-a);if(f<.003)continue;let P=Math.ceil(f/.08),h=(l-o)/P,d=(c-a)/P,p={x:o,z:a},_={x:o,z:a};for(let m=0;m<P;m++){_.x+=h,_.z+=d;for(let u of this.leaves){if(u.slot>=0||ec(u.x,u.z,p,_)>A2)continue;let y=Qp(u.x+h,Ke.width),x=Qp(u.z+d,Ke.depth);y===u.x&&x===u.z||(u.x=y,u.z=x,u.angle+=(h+d)*1.4,this.settle(u),this.dirty.add(u.id))}p.x=_.x,p.z=_.z}}this.placed.size>r&&!this.artists.has(t)&&(this.artists.set(t,{id:t,name:n,sealed:!1}),this.detailsChanged=!0),this.placed.size===Bt.length&&(this.completedAt=i,this.detailsChanged=!0)}settle(e){let t=-1,n=C2;for(let r=0;r<Bt.length;r++){let o=Bt[r];if(e.kind!==o.kind||this.placed.has(r))continue;let a=Math.hypot(e.x-o.x,e.z-o.z);a<n&&(t=r,n=a)}if(t<0)return;let i=Bt[t];e.x=i.x+(e.x-i.x)*.25,e.z=i.z+(e.z-i.z)*.25,e.angle=i.angle+.12*Math.sin(e.angle),e.slot=t,this.placed.add(t)}seal(e){let t=this.artists.get(e);return!this.completedAt||!t?!1:(t.sealed||(t.sealed=!0,this.detailsChanged=!0),!0)}canRestart(e){return!!this.completedAt&&[...this.artists.values()].every(t=>t.sealed||!e.has(t.id))}details(){return{completedAt:this.completedAt,artists:[...this.artists.values()].map(e=>({...e}))}}snapshot(){return{id:this.id,leaves:this.leaves.map(Dp),...this.details()}}takeChanges(){if(!this.dirty.size&&!this.detailsChanged)return null;let e={id:this.id,leaves:[...this.dirty].map(t=>Dp(this.leaves[t]))};return this.detailsChanged&&Object.assign(e,this.details()),this.dirty.clear(),this.detailsChanged=!1,e}apply(e){if(e.id!==this.id)return!1;for(let[t,n,i,r,o]of e.leaves)Object.assign(this.leaves[t],{x:n,z:i,angle:r,slot:o}),o>=0&&this.placed.add(o);return e.artists&&(this.artists=new Map(e.artists.map(t=>[t.id,{...t}])),this.completedAt=e.completedAt),!0}static from(e){let t=new s(e.id);return t.apply(e),t}}});function jp(s){let e=document.createElement("canvas");e.width=s,e.height=Math.round(s*Ke.depth/Ke.width);let t=e.getContext("2d");t.scale(s/Ke.width,s/Ke.width);let n=t.createLinearGradient(0,0,0,Ke.depth);n.addColorStop(0,"#ece6cf"),n.addColorStop(.64,"#f4ecd7"),n.addColorStop(1,"#d9e1cf"),t.fillStyle=n,t.fillRect(0,0,Ke.width,Ke.depth);for(let[o,a]of[[.25,"#c9ceba"],[.16,"#d4d6c1"]]){t.beginPath(),t.moveTo(0,.48);for(let l=0;l<=80;l++){let c=l*.05,f=.42-o*Math.pow((1+Math.cos(c*3.9+o*8))*.5,2)-.02*Math.sin(c*20);t.lineTo(c,f)}t.lineTo(4,.48),t.closePath(),t.fillStyle=a,t.fill()}let i=41,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;t.strokeStyle="rgba(100,86,61,.12)",t.lineWidth=.003,t.beginPath();for(let o=0;o<900;o++){let a=r()*4,l=r()*2.5;t.moveTo(a,l),t.lineTo(a+.008+r()*.024,l+.001)}return t.stroke(),e}function Bp(s,e){s.save(),s.translate(e.x,e.z),s.rotate(e.angle);let t=e.kind==="hull"?.235:.19;s.scale(t,t),s.beginPath(),s.moveTo(-1,0),s.bezierCurveTo(-.63,-.41,.16,-.56,1,-.05),s.bezierCurveTo(.48,.38,-.28,.53,-1,0),s.fillStyle=(e.kind==="hull"?z2:k2)[e.id%4],s.fill(),s.strokeStyle=e.kind==="hull"?"#ce9d66":"#f2d98d",s.lineWidth=.037,s.lineCap="round",s.beginPath(),s.moveTo(-.94,0),s.quadraticCurveTo(.02,-.08,.87,-.05);for(let n of[-.48,-.12,.26])s.moveTo(n,-.035),s.lineTo(n+.18,-.26),s.moveTo(n,-.025),s.lineTo(n+.21,.21);s.stroke(),s.restore()}function K2(s,e){s.save(),s.strokeStyle="#72978c",s.lineWidth=.012;for(let t=0;t<3;t++){let n=(e+t/3)%1;s.globalAlpha=.18+.38*(1-n),s.beginPath(),s.ellipse(2,1.91,.44+n*1.38,.045+n*.23,0,.17,Math.PI-.17),s.stroke()}s.restore()}function Yp(s,e,t,n=.8){let i=s.getContext("2d"),r=s.width/Ke.width;if(i.drawImage(e,0,0,s.width,s.height),i.save(),i.scale(r,r),t.completedAt)K2(i,n),i.fillStyle="rgba(210,171,87,.29)",i.strokeStyle="#b89b63",i.lineWidth=.009,i.beginPath(),i.moveTo(2.16,.32),i.bezierCurveTo(2.02,.7,1.66,1.22,1.32,1.42),i.quadraticCurveTo(1.76,1.37,2.16,1.46),i.closePath(),i.fill(),i.stroke(),i.strokeStyle="#a99f81",i.beginPath(),i.moveTo(2.17,.33),i.lineTo(2.92,1.6),i.stroke(),i.fillStyle="rgba(133,92,59,.22)",i.beginPath(),i.moveTo(.7,1.43),i.quadraticCurveTo(1.97,1.78,3.27,1.43),i.quadraticCurveTo(2.08,2.24,.7,1.43),i.fill();else for(let[o,a]of Bt.entries())t.placed.has(o)||(i.save(),i.translate(a.x,a.z),i.rotate(a.angle),i.strokeStyle=a.kind==="hull"?"#936e4b":"#b08b3c",i.lineWidth=.011,i.setLineDash([.035,.026]),i.beginPath(),i.ellipse(0,0,a.kind==="hull"?.22:.18,.077,0,0,Math.PI*2),i.stroke(),i.restore());i.strokeStyle=t.completedAt?"#73624a":"rgba(115,98,74,.38)",i.lineWidth=.017,i.beginPath(),i.moveTo(2.18,1.78),i.lineTo(2.16,.27),i.stroke();for(let o of t.leaves)o.slot>=0&&Bp(i,o);for(let o of t.leaves)o.slot<0&&Bp(i,o);i.restore()}function G2(s,e,t,n,i){s.save(),s.translate(t,n),s.rotate(-.035),s.fillStyle="#9b4e3c",s.fillRect(0,0,i,i),s.strokeStyle="#edd7ae",s.lineWidth=1.5,s.strokeRect(3,3,i-6,i-6),s.font="bold "+i*.32+"px "+dc,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff0d0";let r=Array.from(e);r.length===2?(s.fillText(r[0],i/2,i*.3),s.fillText(r[1],i/2,i*.7)):s.fillText(e,i/2,i*.52,i-6),s.restore()}function Zp(s){let e=document.createElement("canvas");e.width=1440,e.height=1110;let t=e.getContext("2d");t.fillStyle="#f5efdf",t.fillRect(0,0,1440,1110),t.strokeStyle="#b99e73",t.strokeRect(26,26,1388,1058),t.fillStyle="#304b42",t.font="58px "+dc,t.fillText("\u4E00\u53F6\u821F",84,103),t.textAlign="right",t.font="24px "+dc,t.fillText("\u542C\u677E\u89C2 \xB7 \u843D\u53F6\u753B\u7B3A",1354,94),t.textAlign="left";let n=jp(1280),i=document.createElement("canvas");i.width=1280,i.height=800,Yp(i,n,s),t.drawImage(i,80,144),t.fillStyle="#686754",t.font="24px "+dc,t.fillText(new Date(s.completedAt).toLocaleDateString("zh-CN",{year:"numeric",month:"long",day:"numeric"}),82,1032);let r=[...s.artists.values()].filter(o=>o.sealed);return r.forEach((o,a)=>G2(t,o.name,1340-(r.length-a)*52,989,44)),e}var z2,k2,dc,uc,e0=Je(()=>{hc();Ko();z2=["#86512f","#975e37","#a26b3d","#805033"],k2=["#cb9b42","#d8ac50","#c18c36","#d5a24a"],dc='"KaiTi","STKaiti","Noto Serif SC",serif';uc=class{constructor(e){this.canvas=document.createElement("canvas"),this.canvas.width=800,this.canvas.height=500,this.base=jp(800),this.texture=new ti(this.canvas),this.texture.colorSpace="srgb",this.texture.generateMipmaps=!1,this.texture.minFilter=this.texture.magFilter;let t=[],n=[];for(let[r,o]of[[0,0],[0,1],[1,0],[1,0],[0,1],[1,1]]){let a=Ke.x+(r-.5)*Ke.width,l=Ke.z+(o-.5)*Ke.depth;t.push(a,Gt(a,l)+.025,l),n.push(r,1-o)}let i=new nt;i.setAttribute("position",new ot(new Float32Array(t),3)),i.setAttribute("uv",new ot(new Float32Array(n),2)),this.mesh=new rt(i,new qt({color:e.matTint??16777215,map:this.texture,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.mesh.name="\u843D\u53F6\u753B\u5E2D \xB7 \u4E00\u53F6\u821F",e.scene.add(this.mesh)}draw(e,t){Yp(this.canvas,this.base,e,t),this.texture.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose()}}});var pc,t0=Je(()=>{hc();pc=class{constructor(e,t,n){this.canvas=e,this.position={x:.45,z:1.75},this.abort=new AbortController;let i=(a,l)=>e.addEventListener(a,l,{signal:this.abort.signal}),r=a=>{let l=e.getBoundingClientRect(),c=(f,P,h)=>Math.round(Math.max(0,Math.min(h,f/P*h))*1e3)/1e3;return{x:c(a.clientX-l.left,l.width,Ke.width),z:c(a.clientY-l.top,l.height,Ke.depth)}},o=(a,l)=>{let c=this.position;l&&t()&&(c.x!==a.x||c.z!==a.z)&&n([c.x,c.z,a.x,a.z]),this.position=a,this.cursor&&(this.cursor.style.left=a.x/Ke.width*100+"%",this.cursor.style.top=a.z/Ke.depth*100+"%",this.cursor.hidden=!t())};i("pointerdown",a=>{this.pointer!=null||a.button!==0||!t()||(a.preventDefault(),e.focus({preventScroll:!0}),this.pointer=a.pointerId,e.setPointerCapture(a.pointerId),o(r(a),!1))}),i("pointermove",a=>{this.pointer!=null&&a.pointerId!==this.pointer||o(r(a),this.pointer===a.pointerId)}),i("pointerup",a=>{a.pointerId===this.pointer&&(o(r(a),!0),this.release())}),i("pointercancel",()=>this.release()),i("lostpointercapture",()=>{this.pointer=null}),i("pointerleave",()=>{this.pointer==null&&this.cursor&&(this.cursor.hidden=!0)}),i("blur",()=>this.release()),i("keydown",a=>{if(!t())return;if(a.code==="Space"){a.preventDefault(),a.stopPropagation(),this.space=!0,o(this.position,!1);return}let l={ArrowLeft:[-.09,0],ArrowRight:[.09,0],ArrowUp:[0,-.09],ArrowDown:[0,.09]}[a.key];l&&(a.preventDefault(),a.stopPropagation(),o({x:Math.max(0,Math.min(Ke.width,this.position.x+l[0])),z:Math.max(0,Math.min(Ke.depth,this.position.z+l[1]))},this.space))}),i("keyup",a=>{a.code==="Space"&&(a.preventDefault(),a.stopPropagation(),this.space=!1)})}release(){let e=this.pointer;this.pointer=null,this.space=!1,e!=null&&this.canvas.hasPointerCapture(e)&&this.canvas.releasePointerCapture(e)}dispose(){this.release(),this.abort.abort()}}});var Mt,n0,L2,Os,i0,mc,s0=Je(()=>{hc();e0();t0();Mt=s=>document.getElementById(s),n0=()=>"solo-"+Array.from(crypto.getRandomValues(new Uint32Array(3))).join("-"),L2=s=>new Date(s).toLocaleDateString("zh-CN"),Os=s=>[...s.artists.values()].filter(e=>e.sealed).map(e=>e.name).join("\u3001"),i0=Bt.filter(s=>s.kind==="hull").length,mc=class{constructor(e,{open:t,close:n,toast:i,audio:r,store:o}){Object.assign(this,{world:e,open:t,close:n,toast:i,audio:r,store:o}),this.solo=new ws(n0());let a=o.get("leaf-prints",[]);this.album=Array.isArray(a)?a.slice(0,12).map(Wp).filter(Boolean):[],this.mat=new uc(e),this.brush=new pc(this.mat.canvas,()=>this.canDraw(),l=>this.queue(l)),this.mat.canvas.tabIndex=0,this.mat.canvas.setAttribute("aria-label","\u843D\u53F6\u753B\u5E2D\uFF0C\u65B9\u5411\u952E\u79FB\u52A8\u5E1A\u5C16\uFF0C\u6309\u4F4F\u7A7A\u683C\u5E76\u7528\u65B9\u5411\u952E\u63A8\u53F6"),this.segments=[],this.nextSend=0,this.nextFrame=0,this.dirty=!0,this.closed=()=>{!this.boardOpen&&(this.mode||this.previewId)&&this.leave()},Mt("panel").addEventListener("close",this.closed)}get boardOpen(){return!!this.board?.isConnected&&Mt("panel").open}get current(){return this.mode!=="solo"&&this.world.online.painting||this.solo}get artist(){return this.mode==="room"?this.world.online.artist:"solo"}get connected(){return this.mode!=="room"||!!this.world.online.id}canDraw(){return this.boardOpen&&this.connected&&!this.current.completedAt}visit(){let e=this.world,t=e.engine.self.group.position;if(e.cancelAction(),QP(t)){this.enter();return}e.onStatus("\u6B63\u6CBF\u5EAD\u9662\u5C0F\u8DEF\u524D\u5F80\u843D\u53F6\u753B\u5E2D\u2026\u2026");let n=(e.online.name?.codePointAt(0)??0)%2?.67:-.67;e.walk(Ke.x+n,Ke.z+Ke.depth/2+.35,()=>this.enter())}enter(){let e=this.world.engine,t=e.self.group;e.stopWalking(),t.rotation.y=Math.atan2(t.position.x-Ke.x,t.position.z-Ke.z),this.mode=this.world.online.id&&this.world.online.painting?"room":"solo",this.open('<section id="leaf-board"><h2 id="panel-title" class="panel-heading">\u4E00\u53F6\u821F</h2><p id="leaf-instruction" class="panel-intro"></p><div class="leaf-pad"><span class="leaf-cursor" aria-hidden="true" hidden></span></div><div class="leaf-progress" role="status"><span id="leaf-hull"></span><span id="leaf-sail"></span></div><p id="leaf-signatures" class="leaf-signatures"></p><div class="button-row"><button id="leaf-seal" class="soft-button">\u843D\u6211\u7684\u5370</button><button id="leaf-print" class="wide-button">\u62D3\u4E3A\u753B\u7B3A</button></div><div class="leaf-links"><button id="leaf-album">\u6211\u7684\u753B\u7B3A</button><button id="leaf-again">\u518D\u94FA\u4E00\u5E45</button></div></section>'),this.board=Mt("leaf-board");let n=this.board.querySelector(".leaf-pad");n.prepend(this.mat.canvas),this.brush.cursor=n.querySelector(".leaf-cursor"),Mt("leaf-seal").onclick=()=>this.command("seal"),Mt("leaf-print").onclick=()=>this.keepPrint(),Mt("leaf-again").onclick=()=>this.command("restart"),Mt("leaf-album").onclick=()=>this.showAlbum(),this.lastComplete=this.current.completedAt,this.changed(this.mode),this.mat.canvas.focus({preventScroll:!0}),this.world.onStatus("")}queue(e){if(this.canDraw())if(this.lastInput=performance.now(),this.world.localAction?.painting||this.world.startSweep(!0),this.segments.length<24)this.segments.push(e);else{let t=this.segments.at(-1);t[2]===e[0]&&t[3]===e[1]&&(t[2]=e[2],t[3]=e[3])}}flush(){if(!this.segments.length)return;let e=this.segments;this.segments=[],this.connected&&!this.current.completedAt&&this.command("stroke",e)}command(e,t){let n=this.current;if(this.mode==="room"){let i=this.world.online;i.publish(),i.send({type:"painting",kind:e,id:n.id,segments:t})||this.note("\u6B63\u5728\u91CD\u8FDE\uFF0C\u753B\u5E2D\u5DF2\u7559\u5728\u539F\u5904\u3002");return}if(e==="stroke"&&n.sweep(t,"solo","\u95F2\u4E91",Date.now()),e==="seal"&&n.seal("solo"),e==="restart"){if(!n.canRestart(new Set(["solo"])))return this.note("\u5148\u4E3A\u8FD9\u4E00\u5E45\u753B\u843D\u5370\u3002");this.remember(n),this.solo=new ws(n0()),this.changed("solo");return}n.takeChanges()&&this.changed("solo")}beforeReplacement(e){e?.completedAt&&(e.artists.has(this.world.online.artist)||this.boardOpen&&this.mode==="room")&&this.remember(e)}roomChanged(){this.mode!=="solo"&&(this.stopBrush(),this.changed("room"))}changed(e){if(e==="room"&&this.mode==="solo")return;let t=this.current;t.completedAt&&this.lastComplete!==t.completedAt&&(this.boardOpen||QP(this.world.engine.self.group.position))&&(this.rippleStart=performance.now(),this.audio.chime()),t.completedAt||(this.rippleStart=null),this.lastComplete=t.completedAt,this.dirty=!0;let n=t.completedAt&&this.album.find(i=>i.id===t.id);n&&Os(n)!==Os(t)&&(this.remember(t),this.previewId===t.id&&Mt("leaf-preview")&&this.renderPrint(t)),this.boardOpen&&this.reflect()}note(e){this.boardOpen?Mt("leaf-instruction").textContent=e:this.toast(e)}reflect(){let e=this.current,t=e.leaves.filter(o=>o.kind==="hull"&&o.slot>=0).length,n=e.artists.get(this.artist),i=(o,a)=>{let l=Mt(o);l.textContent!==a&&(l.textContent=a)};i("leaf-hull","\u8910\u53F6 \xB7 \u8239\u8EAB "+t+" / "+i0),i("leaf-sail","\u91D1\u53F6 \xB7 \u98CE\u5E06 "+(e.placed.size-t)+" / "+(Bt.length-i0));let r="\u4ECE\u53F6\u5806\u5411\u865A\u7EBF\u8F7B\u626B\u3002\u8910\u53F6\u6210\u8239\uFF0C\u91D1\u53F6\u4F5C\u5E06\u3002";this.mode==="room"&&(r+="\u6BCF\u4F4D\u626B\u5165\u843D\u53F6\u7684\u753B\u53CB\u90FD\u53EF\u843D\u5370\u3002"),e.completedAt&&(r=n?"\u821F\u5DF2\u6210\uFF0C\u6C34\u7EB9\u521D\u8D77\u3002\u53EF\u4EE5\u843D\u5370\uFF0C\u4E5F\u53EF\u4EE5\u628A\u6B64\u523B\u62D3\u6210\u753B\u7B3A\u3002":"\u821F\u5DF2\u6210\u3002\u53EF\u4EE5\u628A\u540C\u5EAD\u753B\u53CB\u7684\u4F5C\u54C1\u62D3\u4E3A\u753B\u7B3A\u3002"),this.connected||(r="\u6B63\u5728\u91CD\u8FDE\u3002\u753B\u5E2D\u5DF2\u4FDD\u7559\uFF0C\u8FDE\u4E0A\u540E\u53EF\u7EE7\u7EED\u843D\u7B14\u3002"),i("leaf-instruction",r),i("leaf-signatures",e.completedAt?Os(e)?"\u5DF2\u843D\u5370 \xB7 "+Os(e):"\u753B\u89D2\u7559\u767D\uFF0C\u5019\u753B\u53CB\u843D\u5370\u3002":"\u952E\u76D8\u53EF\u7528\u65B9\u5411\u952E\u79FB\u5E1A\uFF0C\u6309\u4F4F\u7A7A\u683C\u626B\u53F6\u3002"),Mt("leaf-seal").hidden=!e.completedAt||!n,Mt("leaf-seal").disabled=!this.connected||!!n?.sealed,i("leaf-seal",n?.sealed?"\u5DF2\u843D\u5370 \xB7 "+n.name:"\u843D\u6211\u7684\u5370"),Mt("leaf-print").hidden=!e.completedAt,Mt("leaf-again").hidden=!e.completedAt,Mt("leaf-again").disabled=!this.connected,Mt("leaf-album").hidden=!this.album.length,(e.completedAt||!this.connected)&&(this.brush.cursor.hidden=!0,this.stopBrush())}stopBrush(){this.brush.release(),this.segments.length=0,this.world.localAction?.painting&&this.world.cancelAction()}leave(){this.flush(),this.stopBrush(),this.board=null,this.brush.cursor=null,this.mode=null,this.previewId=null,this.dirty=!0}tick(e){this.segments.length&&e>=this.nextSend&&(this.nextSend=e+100,this.flush()),this.world.localAction?.painting&&!this.segments.length&&e-this.lastInput>300&&this.world.cancelAction();let t=this.rippleStart!=null&&!this.world.reduced&&e-this.rippleStart<2400;!this.dirty&&(!t||e<this.nextFrame)||(this.nextFrame=e+66,this.mat.draw(this.current,t?Math.max(0,e-this.rippleStart)/1250:.8),this.world.engine.wake(),this.dirty=!1,t||(this.rippleStart=null))}remember(e){let t=ws.from(e.snapshot());return this.album=[t,...this.album.filter(n=>n.id!==e.id)].slice(0,12),this.store.set("leaf-prints",this.album.map(n=>n.snapshot()))}keepPrint(){let e=this.current;if(!e.completedAt)return;let t=this.remember(e);this.showPrint(this.album[0]),t||this.toast("\u672C\u6B21\u753B\u7B3A\u5DF2\u62D3\u597D\uFF0C\u53EF\u4E0B\u8F7D PNG \u7559\u5B58\u3002")}renderPrint(e){let t=Zp(e);t.setAttribute("aria-label","\u4E00\u53F6\u821F\u753B\u7B3A\uFF0C\u843D\u5370\u4EBA "+(Os(e)||"\u65E0")),Mt("leaf-preview").replaceChildren(t)}showPrint(e){this.leave(),this.open('<h2 id="panel-title" class="panel-heading">\u4E00\u53F6\u821F \xB7 \u5EAD\u9662\u753B\u7B3A</h2><div id="leaf-preview"></div><div class="button-row"><button id="leaf-back" class="soft-button">\u6211\u7684\u753B\u7B3A</button><button id="leaf-png" class="wide-button">\u4E0B\u8F7D PNG</button></div>'),this.previewId=e.id,this.renderPrint(e),Mt("leaf-back").onclick=()=>this.showAlbum(),Mt("leaf-png").onclick=()=>Mt("leaf-preview").firstElementChild.toBlob(t=>{if(!t){this.toast("\u672A\u80FD\u751F\u6210\u753B\u7B3A\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002");return}let n=URL.createObjectURL(t),i=document.createElement("a");i.href=n,i.download="\u542C\u677E\u89C2-\u4E00\u53F6\u821F-"+new Date(e.completedAt).toISOString().slice(0,10)+".png",i.click(),setTimeout(()=>URL.revokeObjectURL(n),1e4)},"image/png")}showAlbum(){this.leave(),this.open('<h2 id="panel-title" class="panel-heading">\u6211\u7684\u753B\u7B3A</h2><p class="panel-intro">\u6700\u8FD1\u62D3\u5B58\u7684\u5341\u4E8C\u5E45\u5EAD\u9662\u753B\u7B3A\u3002</p><div id="leaf-prints" class="choice-list"></div><button id="leaf-return" class="soft-button">\u524D\u5F80\u753B\u5E2D</button>');let e=Mt("leaf-prints");for(let t of this.album){let n=document.createElement("button");n.className="choice",n.textContent="\u4E00\u53F6\u821F";let i=document.createElement("small");i.textContent=L2(t.completedAt)+(Os(t)?" \xB7 "+Os(t):""),n.append(i),n.onclick=()=>this.showPrint(t),e.append(n)}Mt("leaf-return").onclick=()=>{this.close(),this.visit()}}dispose(){this.stopBrush(),Mt("panel").removeEventListener("close",this.closed),this.brush.dispose(),this.mat.dispose()}}});function Mr(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r0[s]||r0.sun}</svg>`}var r0,o0=Je(()=>{r0={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',rain:'<path d="M6 15a5 5 0 1 1 2-9 6 6 0 0 1 11 4 3 3 0 0 1-1 6H6m1 2-1 3m6-3-1 3m6-3-1 3"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM17 9l5 6m0-6-5 6"/>',settings:'<path d="m9 3-1 3-3 1v4l-2 1 2 2v4l3 1 1 3h5l1-3 3-1v-4l2-2-2-1V7l-3-1-1-3z"/><circle cx="11.5" cy="12.5" r="3"/>',meditate:'<circle cx="12" cy="5" r="2.5"/><path d="m8 11 4-3 4 3 1 5m-10 0 1-5m1 4-6 5h18l-6-5M8 12l-4 4m12-4 4 4"/>',sweep:'<path d="m17 3-7 11m-3-1 6 4-4 5-8-5zm-3 3 6 4m-4-6-3 5"/>',painting:'<path d="M3 16q9 6 18-1-7 11-18 1Zm10-2V3m-1 1-7 9h7m3-8 4 7h-4"/>',tea:'<path d="M3 11h14v4a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zm14 1h2a3 3 0 0 1 0 6h-3M7 8c-3-3 3-3 0-6m5 6c-3-3 3-3 0-6M2 22h18"/>',fortune:'<path d="m7 10-2-8m6 8V1m4 9 3-8M4 11h16l-2 11H6zM9 15h6m-3 0v4"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>'}});var _c,a0=Je(()=>{_c=class{constructor(){this.enabled=!1,this.volume=.35}async toggle(){if(!this.context){let e=window.AudioContext||window.webkitAudioContext;if(!e)throw new Error("audio unavailable");this.context=new e,this.gain=this.context.createGain(),this.gain.gain.value=0,this.gain.connect(this.context.destination);let t=this.context.createBuffer(1,this.context.sampleRate*5,this.context.sampleRate),n=t.getChannelData(0),i=0;for(let o=0;o<n.length;o++)i=(i+Math.random()*.04-.02)/1.02,n[o]=i*4;let r=this.context.createBufferSource();r.buffer=t,r.loop=!0,this.filter=this.context.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=650,r.connect(this.filter),this.filter.connect(this.gain),r.start()}return await this.context.resume(),this.enabled=!this.enabled,this.setVolume(this.volume),this.enabled}setVolume(e){this.volume=e,this.gain&&this.gain.gain.setTargetAtTime(this.enabled?e*.45:0,this.context.currentTime,.35)}setRain(e){this.filter&&this.filter.frequency.setTargetAtTime(e?1800:650,this.context.currentTime,.8)}tone(e,t,n,i,r=0){if(!this.enabled||!this.volume)return;let o=this.context,a=o.currentTime,l=o.createOscillator(),c=o.createGain();l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(t,a+n),c.gain.setValueAtTime(i*this.volume,a),c.gain.exponentialRampToValueAtTime(1e-5,a+n);let f=o.createStereoPanner?.();f?(f.pan.value=Math.max(-1,Math.min(1,r)),c.connect(f),f.connect(o.destination)):c.connect(o.destination),l.connect(c),l.onended=()=>{l.disconnect(),c.disconnect(),f?.disconnect()},l.start(a),l.stop(a+n)}chime(){for(let e of[660,990])this.tone(e,e,1.5,.045)}cup(){this.tone(1680,1540,.32,.13),this.tone(2410,2370,.19,.055)}drip(e,t){this.tone(760,380,.14,t,e)}kettle(){this.tone(790,1450,.8,.12)}}});var Z2={};function Dn(s){Ce("#toast").textContent=s,clearTimeout(l0),l0=setTimeout(()=>Ce("#toast").textContent="",3200)}function DP(){Ai.set("prefs",Ft)||Dn("\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u4FDD\u5B58\u8BBE\u7F6E\uFF0C\u672C\u6B21\u4ECD\u53EF\u4F7F\u7528\u3002")}function V2(s){Ce("#action-status").textContent=s}function gc(){fi.setVolume(Ft.volume),xt.reduced=Ft.reduced,document.body.classList.toggle("reduce-motion",Ft.reduced),xt.setRobe(Ft.robe)}function qo(){Ce("#weather").innerHTML=Mr(Ui?"rain":"sun")+`<span class="control-label">${Ui?"\u5C0F\u96E8":"\u6674\u5929"}</span>`,Ce("#weather").setAttribute("aria-label",Ui?"\u5929\u6C14\uFF1A\u5C0F\u96E8\uFF0C\u5207\u6362\u6674\u5929":"\u5929\u6C14\uFF1A\u6674\u5929\uFF0C\u5207\u6362\u5C0F\u96E8"),Ce("#sound").innerHTML=Mr(fi.enabled?"sound":"mute")+'<span class="control-label">\u58F0\u97F3</span>',Ce("#sound").setAttribute("aria-label",fi.enabled?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3"),Ce("#sound").setAttribute("aria-pressed",fi.enabled),Ce("#settings").innerHTML=Mr("settings")+'<span class="control-label">\u8BBE\u7F6E</span>',Ce("#settings").setAttribute("aria-label","\u8BBE\u7F6E");let s={meditate:"\u9759\u5750",sweep:"\u626B\u53F6",painting:"\u53F6\u753B",tea:"\u8336\u4E8B",fortune:"\u6C42\u7B7E"};document.querySelectorAll("[data-action]").forEach(e=>{e.innerHTML=Mr(e.dataset.action)+`<span>${s[e.dataset.action]}</span>`,e.classList.toggle("active",e.dataset.action===xt.mode||e.dataset.action==="tea"&&xt.mode==="drink"),e.onclick=()=>xt.act(e.dataset.action)}),Ce("#journal-count").textContent=rn.length||"\u3007"}function qn(s){clearTimeout(Do),X2.innerHTML=s,Yi.open||(f0=document.activeElement,Yi.showModal()),Yi.scrollTop=0,Ce("#close-panel").focus({preventScroll:!0})}function Rr(){clearTimeout(Do),Yi.close(),f0?.focus?.({preventScroll:!0})}function F2(){qn('<div class="master-portrait" role="img" aria-label="\u767D\u987B\u7684\u6E05\u865A\u9053\u957F"></div><h2 id="panel-title" class="panel-heading">\u6E05\u865A\u9053\u957F</h2><p class="panel-intro">\u542C\u677E\u89C2\u91CC\uFF0C\u6CA1\u6709\u8D76\u8DEF\u7684\u4EBA\u3002</p><p class="quote">\u201C\u5C0F\u53CB\u6765\u4E86\u3002\u5C71\u4E2D\u65E0\u751A\u5927\u4E8B\uFF0C<br>\u6709\u8336\uFF0C\u6709\u98CE\uFF0C\u4E5F\u6709\u51E0\u53E5\u95F2\u8BDD\u3002\u201D</p><div class="choice-list"><button class="choice" id="ask-fortune"><span>\u6C42\u4E00\u652F\u7B7E</span><small>\u501F\u4E00\u9996\u8BD7\uFF0C\u7406\u4E00\u7406\u5FC3\u4E8B \u2197</small></button><button class="choice" id="chat-master"><span>\u968F\u4FBF\u804A\u804A</span><small>\u4E0D\u95EE\u524D\u7A0B\uFF0C\u8BF4\u8BF4\u6B64\u523B \u2197</small></button><button class="choice" id="leave-master"><span>\u966A\u9053\u957F\u5750\u4E00\u4F1A\u513F</span><small>\u6B64\u65F6\u65E0\u58F0\u4E5F\u597D \u2197</small></button></div>'),Ce("#ask-fortune").onclick=h0,Ce("#chat-master").onclick=P0,Ce("#leave-master").onclick=()=>{Rr(),xt.act("meditate")}}function P0(){qn(`<h2 id="panel-title" class="panel-heading">\u4E0E\u9053\u957F\u95F2\u8C08</h2><p class="panel-intro">\u6311\u4E00\u53E5\u6B64\u523B\u60F3\u8BF4\u7684\u8BDD\u3002</p><div class="choice-list">${c0.map(([s],e)=>`<button class="choice" data-chat="${e}">${s}<span>\u2197</span></button>`).join("")}</div>`),document.querySelectorAll("[data-chat]").forEach(s=>s.onclick=()=>{let[e,t]=c0[Number(s.dataset.chat)];qn(`<div class="master-portrait" aria-hidden="true"></div><h2 id="panel-title" class="panel-heading">${e}</h2><p class="quote">${t}</p><div class="button-row"><button class="soft-button" id="chat-back">\u518D\u804A\u4E24\u53E5</button><button class="wide-button" id="chat-done">\u8C22\u8C22\u9053\u957F</button></div>`),Ce("#chat-back").onclick=P0,Ce("#chat-done").onclick=Rr})}function h0(){qn(`<h2 id="panel-title" class="panel-heading">\u5FC3\u6709\u6240\u95EE</h2><p class="panel-intro">\u4E0D\u5FC5\u8BF4\u51FA\u79D8\u5BC6\u3002\u9009\u4E00\u4E2A\u65B9\u5411\uFF0C<br>\u5E26\u7740\u5FC3\u91CC\u7684\u90A3\u4EF6\u4E8B\uFF0C\u6C42\u4E00\u652F\u7B7E\u3002</p><div class="topic-grid" role="group" aria-label="\u6240\u95EE\u4E4B\u4E8B">${Object.keys(lc).map(s=>`<button data-topic="${s}" class="${s===Qo?"selected":""}" aria-pressed="${s===Qo}">${s}</button>`).join("")}</div><div class="ritual"><div class="bamboo-cup" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div><button class="wide-button" id="start-draw">\u9759\u5FC3\u6447\u7B7E</button><p class="fine-print">\u4E09\u5341\u516D\u652F\u539F\u521B\u7B7E \xB7 \u501F\u8BD7\u89C2\u5FC3\uFF0C\u4E0D\u4F5C\u5409\u51F6\u5B9A\u8BBA</p>`),document.querySelectorAll("[data-topic]").forEach(s=>s.onclick=()=>{Qo=s.dataset.topic,document.querySelectorAll("[data-topic]").forEach(e=>{let t=e.dataset.topic===Qo;e.classList.toggle("selected",t),e.setAttribute("aria-pressed",t)})}),Ce("#start-draw").onclick=Q2}function H2(){let s=new Uint32Array(1);return crypto.getRandomValues(s),s[0]/4294967296}function Q2(){Oi={...Gp(H2),topic:Qo,date:new Date().toISOString()},wi=!1,qn('<div class="ritual shaking"><h2 id="panel-title" class="panel-heading">\u4E00\u5FF5\u968F\u98CE\uFF0C\u4E00\u7B7E\u5165\u624B</h2><p class="panel-intro">\u628A\u5FC3\u653E\u6162\u4E9B\uFF0C\u7B54\u6848\u4E0D\u5FC5\u50AC\u3002</p><div class="bamboo-cup" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p class="panel-intro" role="status">\u7B7E\u7B52\u8F7B\u54CD\uFF0C\u7AF9\u7B7E\u5C06\u843D\u2026\u2026</p><button class="skip" id="skip-draw">\u8DF3\u8FC7\u52A8\u753B\uFF0C\u5C55\u5F00\u7B7E\u7EB8</button></div>');let s=()=>{clearTimeout(Do),fi.chime(),qP()};Ce("#skip-draw").onclick=s,Do=setTimeout(s,Ft.reduced?250:2200)}function D2(s){return s.poem.split("\uFF0C").map(e=>e.replace("\u3002","")).join("<br>")}function qP(){let s=Oi;if(s){if(qn(`<h2 id="panel-title" class="panel-heading">${wi?"\u9053\u957F\u89E3\u7B7E":"\u7B7E\u5DF2\u843D\uFF0C\u6162\u6162\u8BFB"}</h2><p class="panel-intro">\u6240\u95EE \xB7 ${s.topic}</p><div class="fortune-paper"><span class="fortune-number">\u542C\u677E\u89C2 \xB7 \u7B2C ${String(s.id).padStart(2,"0")} \u7B7E</span><h3>${s.title}</h3><span class="seal">\u542C<br>\u677E</span><p class="poem">${D2(s)}</p></div>${wi?`<section class="reading"><h3>\u7B7E\u6587\u91CA\u4E49 \xB7 \u56FA\u5B9A\u89E3\u8BFB</h3><p>${s.meaning}</p><p>${lc[s.topic]}</p><p class="suggestion">\u4ECA\u65E5\u4E0D\u59A8 \xB7 ${s.action}</p></section>`:""}<div class="button-row">${wi?'<button class="soft-button" id="save-image">\u4FDD\u5B58\u7B7E\u56FE</button>':'<button class="wide-button" id="read-fortune">\u8BF7\u9053\u957F\u89E3\u7B7E</button>'}<button class="${wi?"wide-button":"soft-button"}" id="save-fortune">\u6536\u5165\u7B7E\u518C</button></div><p class="fine-print">\u539F\u521B\u6587\u5B66\u7B7E\uFF0C\u4F9B\u4F11\u95F2\u4E0E\u81EA\u7701\u3002\u524D\u8DEF\u4ECD\u7531\u81EA\u5DF1\u9009\u62E9\u3002</p>`),!wi)Ce("#read-fortune").onclick=()=>{wi=!0,qP()};else if(Ce("#save-image").onclick=j2,XP){let e=document.createElement("section");e.className="ai-reading",Ce("#panel-body").append(e),XP(e,s)}if(wi){let e=rn.find(o=>o.id===s.id&&o.topic===s.topic),t=Ho(s.id),n=document.createElement("section");n.className="practice-note";let i=document.createElement("h3");i.textContent="\u7B7E\u540E\u5C0F\u884C";let r=document.createElement("p");if(r.textContent=t==="tea"?Fo?"\u9012\u4E00\u76CF\u8336\uFF0C\u7B49\u540C\u4F34\u63A5\u8FC7\u3002\u72EC\u6E38\u65F6\u4E5F\u53EF\u4E3A\u5C71\u5BA2\u5949\u8336\u3002":"\u4E3A\u5C71\u5BA2\u6C8F\u4E00\u58F6\u8336\uFF0C\u542C\u4ED6\u8BF4\u4E00\u6BB5\u5C71\u91CC\u7684\u4E8B\u3002":"\u8D70\u5230\u5ECA\u4E0B\uFF0C\u505C\u6B65\u542C\u5341\u79D2\u677E\u98CE\u3002",n.append(i,r),e?.stamp){let o=document.createElement("span");o.className="practice-seal",o.textContent="\u5DF2\u8DF5\u884C \xB7 "+new Date(e.stamp).toLocaleDateString("zh-CN"),n.append(o)}else{let o=document.createElement("button");o.className="soft-button",o.textContent=t==="tea"?"\u53BB\u5949\u4E00\u76CF\u8336":"\u53BB\u5ECA\u4E0B\u542C\u98CE",o.onclick=()=>{Qn={id:s.id,topic:s.topic,date:s.date},Ai.set("practice",Qn),xt.activities.startPractice(t)},n.append(o)}document.querySelector(".reading").after(n)}Ce("#save-fortune").onclick=W2,rn.some(e=>e.id===s.id&&e.topic===s.topic)&&(Ce("#save-fortune").textContent="\u5DF2\u6536\u5165\u7B7E\u518C",Ce("#save-fortune").disabled=!0)}}function q2(s){if(!Qn||Ho(Qn.id)!==s)return;let{id:e,topic:t,date:n}=Qn,i=rn.find(a=>a.id===e&&a.topic===t);rn=[{id:e,topic:t,date:i?.date??n,stamp:new Date().toISOString()},...rn.filter(a=>a!==i)].slice(0,60);let o=Ai.set("journal",rn);xt.activities.practice=null,Qn=null,Ai.set("practice",null),qo(),Dn("\u300A"+Ri[e-1].title+"\u300B\u5DF2\u76D6\u4E0A\u4ECA\u65E5\u7684\u8DF5\u884C\u5370\u3002"+(o?"":"\u672C\u6B21\u7B7E\u518C\u4EC5\u6682\u5B58\u5728\u9875\u9762\u4E2D\u3002"))}function W2(){if(rn.some(e=>e.id===Oi.id&&e.topic===Oi.topic))return;rn=[{id:Oi.id,topic:Oi.topic,date:Oi.date},...rn].slice(0,60);let s=Ai.set("journal",rn);qo(),Ce("#save-fortune").textContent="\u5DF2\u6536\u5165\u7B7E\u518C",Ce("#save-fortune").disabled=!0,Dn(s?"\u8FD9\u652F\u7B7E\uFF0C\u5DF2\u59A5\u5E16\u6536\u5165\u7B7E\u518C\u3002":"\u5DF2\u6682\u5B58\u672C\u6B21\u7B7E\u518C\uFF1B\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u957F\u671F\u4FDD\u5B58\u3002")}function B2(){if(qn(`<h2 id="panel-title" class="panel-heading">\u6211\u7684\u7B7E\u518C</h2><p class="panel-intro">\u7559\u4F4F\u4E00\u7EB8\u7B7E\uFF0C\u4E5F\u7559\u4F4F\u5F53\u65F6\u7684\u5FC3\u60C5\u3002</p>${rn.length?`<div class="journal-list">${rn.map((s,e)=>{let t=Ri[s.id-1];return`<button class="journal-entry" data-entry="${e}"><span><strong>${t.title}</strong><small>\u7B2C ${String(t.id).padStart(2,"0")} \u7B7E \xB7 ${s.topic} \xB7 ${new Date(s.date).toLocaleDateString("zh-CN")}</small></span>${Mr("arrow")}</button>`}).join("")}</div>`:'<div class="empty">\u7B7E\u518C\u8FD8\u662F\u7A7A\u7684\u3002<br>\u53BB\u627E\u6E05\u865A\u9053\u957F\uFF0C\u6C42\u4E00\u652F\u4ECA\u65E5\u7684\u7B7E\u5427\u3002</div><button class="wide-button" id="journal-draw">\u53BB\u6C42\u4E00\u652F\u7B7E</button>'}<p class="fine-print">\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\uFF0C\u6700\u591A\u516D\u5341\u6761\uFF1B\u6E05\u9664\u6D4F\u89C8\u5668\u6570\u636E\u4F1A\u79FB\u9664\u8BB0\u5F55\u3002</p>`),document.querySelectorAll("[data-entry]").forEach(s=>s.onclick=()=>{let e=rn[Number(s.dataset.entry)];Oi={...Ri[e.id-1],...e},wi=!0,qP()}),document.querySelectorAll("[data-entry]").forEach(s=>{let e=rn[Number(s.dataset.entry)];if(e.stamp){let t=document.createElement("small");t.className="practice-seal",t.textContent="\u8DF5\u884C\u4E8E "+new Date(e.stamp).toLocaleDateString("zh-CN"),s.firstElementChild.append(t)}}),Qn){let s=document.createElement("button");s.className="choice",s.textContent="\u7EE7\u7EED\u7B7E\u540E\u5C0F\u884C \xB7 "+Ri[Qn.id-1].title,s.onclick=()=>xt.activities.startPractice(Ho(Qn.id)),document.getElementById("panel-title").after(s)}if(xt.leafArt.album.length){let s=document.createElement("button");s.className="choice",s.textContent="\u6211\u7684\u843D\u53F6\u753B\u7B3A \xB7 "+xt.leafArt.album.length+" \u5E45",s.onclick=()=>xt.leafArt.showAlbum(),Ce("#panel-title").after(s)}Ce("#journal-draw")&&(Ce("#journal-draw").onclick=h0)}function j2(){let s=Oi,e=document.createElement("canvas");e.width=900,e.height=1200;let t=e.getContext("2d");t.fillStyle="#f8f0df",t.fillRect(0,0,900,1200),t.strokeStyle="#b49b67",t.lineWidth=2,t.strokeRect(40,40,820,1120),t.strokeRect(50,50,800,1100),t.textAlign="center",t.fillStyle="#344e3d",t.font="36px KaiTi, serif",t.fillText("\u542C \u677E \u89C2",450,140),t.font="22px sans-serif",t.fillText(`\u7B2C ${String(s.id).padStart(2,"0")} \u7B7E \xB7 ${s.topic}`,450,205),t.font="76px KaiTi, serif",t.fillText(s.title,450,330),t.font="38px KaiTi, serif",s.poem.split("\uFF0C").forEach((i,r)=>t.fillText(i.replace("\u3002",""),450,440+r*65)),t.font="25px Microsoft YaHei, sans-serif",t.fillStyle="#5a6754";let n=630;for(let i of[s.meaning,`\u4ECA\u65E5\u4E0D\u59A8\uFF1A${s.action}`]){let r="";for(let o of i)t.measureText(r+o).width>650&&(t.fillText(r,450,n),n+=44,r=""),r+=o;t.fillText(r,450,n),n+=70}t.font="19px sans-serif",t.fillStyle="#83816c",t.fillText("\u539F\u521B\u6587\u5B66\u7B7E \xB7 \u501F\u8BD7\u89C2\u5FC3\uFF0C\u524D\u8DEF\u81EA\u62E9",450,1090),e.toBlob(i=>{if(!i){Dn("\u7B7E\u56FE\u6682\u65F6\u672A\u80FD\u751F\u6210\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002");return}let r=URL.createObjectURL(i),o=document.createElement("a");o.href=r,o.download=`\u542C\u677E\u89C2-${s.title}.png`,o.click(),setTimeout(()=>URL.revokeObjectURL(r),1e4),Dn("\u7B7E\u56FE\u5DF2\u751F\u6210\uFF0C\u53EF\u5728\u6D4F\u89C8\u5668\u4E0B\u8F7D\u4E2D\u67E5\u770B\u3002")},"image/png")}function Y2(){qn(`<h2 id="panel-title" class="panel-heading">\u6211\u7684\u9053\u58EB</h2>${kp}<label class="setting-row">\u73AF\u5883\u97F3\u91CF<input id="volume" type="range" min="0" max="1" step="0.05" value="${Ft.volume}" aria-label="\u73AF\u5883\u97F3\u91CF"></label><label class="setting-row">\u51CF\u5C11\u52A8\u6001\u6548\u679C<input id="reduce" type="checkbox" ${Ft.reduced?"checked":""}></label><div class="setting-row"><span>\u9053\u888D\u989C\u8272</span><div class="robe-options" role="group" aria-label="\u9053\u888D\u989C\u8272">${["\u9752\u7070","\u677E\u7EFF","\u6696\u8910"].map((s,e)=>`<button data-robe="${e}" class="${Ft.robe===e?"selected":""}" aria-label="${s}" aria-pressed="${Ft.robe===e}"></button>`).join("")}</div></div><p class="fine-print">${Fo?"\u540C\u4E00\u5EAD\u9662\u7684\u73A9\u5BB6\u53EF\u76F8\u4E92\u770B\u89C1\uFF0C\u6E05\u865A\u9053\u957F\u4E3A NPC":"\u5355\u4EBA\u5EAD\u9662 \xB7 \u7B7E\u518C\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668"}<br>\u70B9\u51FB\u5730\u9762\u6216\u4F7F\u7528 WASD / \u65B9\u5411\u952E\u8D70\u52A8<br>\u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E<br>\u73AF\u5883\u97F3\u9700\u70B9\u51FB\u53F3\u4E0A\u89D2\u58F0\u97F3\u6309\u94AE\u5F00\u542F</p>${Fo?"":'<p class="fine-print"><a href="./CREDITS.txt" target="_blank" rel="noopener">\u7D20\u6750\u4E0E\u8BB8\u53EF</a></p>'}`),Ce("#volume").oninput=s=>{Ft.volume=Number(s.target.value),gc()},Ce("#volume").onchange=DP,Ce("#reduce").onchange=s=>{Ft.reduced=s.target.checked,gc(),DP()},document.querySelectorAll("[data-robe]").forEach(s=>s.onclick=()=>{Ft.robe=Number(s.dataset.robe),gc(),DP(),document.querySelectorAll("[data-robe]").forEach(e=>{let t=Number(e.dataset.robe)===Ft.robe;e.classList.toggle("selected",t),e.setAttribute("aria-pressed",t)})})}var Ce,Yi,X2,fi,Ai,rn,Qn,Ni,Ft,l0,Do,Oi,Qo,wi,Ui,f0,xt,c0,d0=Je(async()=>{Kp();Lp();Fp();s0();o0();a0();Ce=s=>document.querySelector(s),Yi=Ce("#panel"),X2=Ce("#panel-body"),fi=new _c,Ai={get(s,e){try{return JSON.parse(localStorage.getItem(`tingsong:${s}`))??e}catch{return e}},set(s,e){try{return localStorage.setItem(`tingsong:${s}`,JSON.stringify(e)),!0}catch{return!1}}},rn=VP(Ai.get("journal",[])),Qn=VP([Ai.get("practice",null)])[0]??null,Ni=Ai.get("prefs",{}),Ft={volume:.35,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,robe:0};Ni&&typeof Ni=="object"&&(typeof Ni.volume=="number"&&Number.isFinite(Ni.volume)&&(Ft.volume=Math.max(0,Math.min(1,Ni.volume))),typeof Ni.reduced=="boolean"&&(Ft.reduced=Ni.reduced),[0,1,2].includes(Ni.robe)&&(Ft.robe=Ni.robe));Oi=null,Qo="\u968F\u7F18",wi=!1,Ui=!1,f0=null;xt=new ac(V2,F2);await xt.ready;xt.activities=new Pc(xt,{open:qn,close:Rr,toast:Dn,audio:fi,completePractice:q2});xt.leafArt=new mc(xt,{open:qn,close:Rr,toast:Dn,audio:fi,store:Ai});Qn&&(xt.activities.practice=Ho(Qn.id));gc();qo();Ce("#weather").onclick=()=>{Ui=!Ui,xt.setRain(Ui),fi.setRain(Ui),qo(),Dn(Ui?"\u5C71\u96E8\u6765\u4E86\uFF0C\u6A90\u4E0B\u5750\u5750\u3002":"\u96E8\u8FC7\u5929\u9752\uFF0C\u677E\u98CE\u4F9D\u65E7\u3002")};Ce("#sound").onclick=async()=>{try{await fi.toggle(),fi.setRain(Ui),qo()}catch{Dn("\u6B64\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\u58F0\u97F3\uFF0C\u4ECD\u53EF\u5B89\u9759\u6E38\u73A9\u3002")}};Ce("#settings").onclick=Y2;Ce("#journal").onclick=B2;Ce("#camera-left").onclick=()=>xt.rotateCamera(-Math.PI/8);Ce("#camera-right").onclick=()=>xt.rotateCamera(Math.PI/8);Ce("#camera-reset").onclick=()=>xt.resetCamera();Ce("#close-panel").onclick=Rr;Yi.addEventListener("cancel",()=>clearTimeout(Do));Yi.addEventListener("click",s=>{if(s.target===Yi){let e=Yi.getBoundingClientRect();(s.clientX<e.left||s.clientX>e.right||s.clientY<e.top||s.clientY>e.bottom)&&Rr()}});Fo&&(Ce("#room-control").onclick=()=>{let s=xt.online.room,e=new URL(location.origin+location.pathname);e.searchParams.set("room",s),qn(`<h2 id="panel-title" class="panel-heading">\u5EAD\u9662\u540C\u6E38</h2>
    <p class="panel-intro" id="room-description"></p>
    <label class="room-field">\u9080\u8BF7\u94FE\u63A5<input id="room-link" readonly></label>
    <button id="copy-room" class="wide-button">\u590D\u5236\u9080\u8BF7\u94FE\u63A5</button>
    <button id="new-room" class="choice">\u53E6\u5F00\u4E00\u5EA7\u5EAD\u9662</button>`),Ce("#room-description").textContent=(s==="lobby"?"\u516C\u5171\u5EAD\u9662":"\u5EAD\u9662 "+s)+" \xB7 "+Ce("#room-control").textContent+(xt.online.name?" \xB7 \u4F60\u7684\u9053\u53F7\u662F"+xt.online.name:"");let t=Ce("#room-link");t.value=e.href,Ce("#copy-room").onclick=async()=>{try{await navigator.clipboard.writeText(t.value),Dn("\u9080\u8BF7\u94FE\u63A5\u5DF2\u590D\u5236\u3002")}catch{t.focus(),t.select(),Dn("\u5DF2\u9009\u4E2D\u9080\u8BF7\u94FE\u63A5\uFF0C\u53EF\u76F4\u63A5\u590D\u5236\u3002")}},Ce("#new-room").onclick=()=>{let n=crypto.getRandomValues(new Uint8Array(8));e.searchParams.set("room",Array.from(n,i=>i.toString(16).padStart(2,"0")).join("")),location.assign(e.href)}});c0=[["\u6700\u8FD1\u6709\u4E9B\u7D2F","\u201C\u90A3\u5C31\u5148\u6B47\u6B47\u3002\u8336\u7089\u91CC\u7684\u6C34\uFF0C\u4E5F\u4E0D\u662F\u4E00\u76F4\u70E7\u7740\u5927\u706B\u7684\u3002\u4ECA\u5929\u5C11\u505A\u4E00\u4EF6\u4E0D\u7D27\u8981\u7684\u4E8B\uFF0C\u5929\u4E0D\u4F1A\u584C\u4E0B\u6765\u3002\u201D"],["\u6709\u4EF6\u4E8B\u62FF\u4E0D\u5B9A\u4E3B\u610F","\u201C\u5148\u5206\u6E05\u4EC0\u4E48\u662F\u4F60\u77E5\u9053\u7684\uFF0C\u4EC0\u4E48\u53EA\u662F\u4F60\u62C5\u5FC3\u7684\u3002\u628A\u4E24\u6837\u5199\u5F00\uFF0C\u8DEF\u6216\u8BB8\u5C31\u6CA1\u90A3\u4E48\u4E71\u4E86\u3002\u201D"],["\u603B\u89C9\u5F97\u81EA\u5DF1\u8D70\u5F97\u592A\u6162","\u201C\u4F60\u770B\u9662\u91CC\u7684\u677E\u6811\uFF0C\u5E74\u5E74\u957F\uFF0C\u5374\u4ECE\u4E0D\u6570\u65C1\u8FB9\u7684\u7AF9\u5B50\u957F\u4E86\u51E0\u8282\u3002\u77E5\u9053\u81EA\u5DF1\u5F80\u54EA\u91CC\u53BB\uFF0C\u5C31\u5F88\u597D\u3002\u201D"],["\u53EA\u662F\u6765\u770B\u770B\u4F60","\u201C\u90A3\u4FBF\u5F88\u597D\u3002\u5C71\u91CC\u98CE\u8F7B\uFF0C\u8336\u8FD8\u6E29\u7740\u3002\u4F60\u6765\uFF0C\u4FBF\u6DFB\u4E86\u4E00\u5206\u70ED\u95F9\u3002\u201D"]];await xt.ready;Ce("#loading").classList.add("done");setTimeout(()=>Ce("#loading").remove(),700)});try{await d0().then(()=>Z2)}catch(s){console.error("\u542C\u677E\u89C2\u542F\u52A8\u5931\u8D25",s);let e=document.querySelector("#loading");if(e){e.classList.remove("done"),e.replaceChildren();let t=document.createElement("span"),n=document.createElement("p");t.textContent="\u5C71\u95E8\u6682\u672A\u6253\u5F00",n.textContent="\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u786E\u8BA4\u7F51\u7EDC\u8FDE\u63A5\u540E\u5237\u65B0\u91CD\u8BD5\u3002",e.append(t,n)}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
