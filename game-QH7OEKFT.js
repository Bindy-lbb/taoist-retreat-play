var pt=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};function wn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[s&255]+Gt[s>>8&255]+Gt[s>>16&255]+Gt[s>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Fe(s,e,t){return Math.max(e,Math.min(t,s))}function Pc(s,e){return(s%e+e)%e}function up(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function fp(s,e,t){return s!==e?(t-s)/(e-s):0}function Tr(s,e,t){return(1-t)*s+t*e}function pp(s,e,t,n){return Tr(s,e,1-Math.exp(-t*n))}function mp(s,e=1){return e-Math.abs(Pc(s,e*2)-e)}function _p(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function gp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ep(s,e){return s+Math.floor(Math.random()*(e-s+1))}function yp(s,e){return s+Math.random()*(e-s)}function xp(s){return s*(.5-Math.random())}function Tp(s){s!==void 0&&(Hh=s);let e=Hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vp(s){return s*xr}function Sp(s){return s*es}function bp(s){return(s&s-1)===0&&s!==0}function Np(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Mp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),u=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*_,l*u,a*c);break;case"YXY":s.set(l*u,a*h,l*_,a*c);break;case"ZYZ":s.set(l*_,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Nn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function et(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function Oc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ls(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vu(){let s=Ls("canvas");return s.style.display="block",s}function Fs(s){s in ed||(ed[s]=!0,console.warn(s))}function Su(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ap(){let s={enabled:!0,workingColorSpace:Bt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tt&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tt&&(i.r=zs(i.r),i.g=zs(i.g),i.b=zs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bt]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:td,fromXYZ:nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:td,fromXYZ:nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),s}function hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ol(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ki.fromArray(s,r);let a=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Wl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function Dp(s,e,t,n,i,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===An,a),l===null)return null;Co.copy(a),Co.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Co);return c<t.near||c>t.far?null:{distance:c,point:Co.clone(),object:s}}function Ro(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Mo),s.getVertexPosition(l,wo),s.getVertexPosition(c,Ao);let h=Dp(s,e,t,n,Mo,wo,Ao,fd);if(h){let d=new A;Ui.getBarycoord(fd,Mo,wo,Ao,d),i&&(h.uv=Ui.getInterpolatedAttribute(i,a,l,c,d,new Te)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,a,l,c,d,new Te)),o&&(h.normal=Ui.getInterpolatedAttribute(o,a,l,c,d,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new A,materialIndex:0};Ui.getNormal(Mo,wo,Ao,f.normal),h.face=f,h.barycoord=d}return h}function us(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Kt(s){let e={};for(let t=0;t<s.length;t++){let n=us(s[t]);for(let i in n)e[i]=n[i]}return e}function Gp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}function zo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Vo.fromBufferAttribute(a,i),Qo.fromBufferAttribute(a,r),t.distanceSqToSegment(Vo,Qo,Zl,Nd)>n)return;Zl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Zl);if(!(c<e.near||c>e.far))return{distance:c,point:Nd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function Id(s,e,t,n,i,r,o){let a=lc.distanceSqToPoint(s);if(a<t){let l=new A;lc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Lo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Hp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Cd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Mu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function em(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return kn;case"vector":case"vector2":case"vector3":case"vector4":return Yn;case"color":return Gr;case"quaternion":return Wn;case"bool":case"boolean":return ui;case"string":return fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function tm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=em(s.type);if(s.times===void 0){let t=[],n=[];Mu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}function Jd(s,e){return s.distance-e.distance}function pc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)pc(r[o],e,t,!0)}}function Bc(s,e,t,n){let i=hm(n);switch(t){case Mc:return s*e;case Ta:return s*e/i.components*i.byteLength;case va:return s*e/i.components*i.byteLength;case Ac:return s*e*2/i.components*i.byteLength;case Sa:return s*e*2/i.components*i.byteLength;case wc:return s*e*3/i.components*i.byteLength;case pn:return s*e*4/i.components*i.byteLength;case ba:return s*e*4/i.components*i.byteLength;case Hr:case Zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ma:case Aa:return Math.max(s,16)*Math.max(e,8)/4;case Na:case wa:return Math.max(s,8)*Math.max(e,8)/2;case Ia:case Ca:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ra:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case za:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case $a:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case La:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case qa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ka:case Wa:case Ya:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Va:case Qa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ja:case Ha:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hm(s){switch(s){case On:case vc:return{byteLength:1,components:1};case Zs:case Sc:case er:return{byteLength:2,components:1};case ya:case xa:return{byteLength:2,components:4};case Li:case Ea:case En:return{byteLength:4,components:1};case bc:case Nc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var $i,Bi,zd,mc,$d,_c,oa,Qn,An,Ht,Lt,mi,Qi,gc,Ec,yc,Bd,Pi,Ld,Fd,Dd,Gd,Xd,qd,Kd,kd,Do,Go,Wd,Yd,Vd,Qd,jd,Hd,Zd,eu,tu,aa,la,ca,ji,ha,da,ua,fa,xc,nu,iu,_i,su,ru,ou,pa,au,lu,cu,ic,hu,Tc,cs,hs,ma,_a,jr,Dn,Ln,$s,$t,ga,ds,Vt,Hs,Pn,On,vc,Sc,Zs,Ea,Li,En,er,ya,xa,tr,bc,Nc,Mc,wc,pn,Bs,nr,Ta,va,Ac,Sa,ba,Hr,Zr,eo,to,Na,Ma,wa,Aa,Ia,Ca,Ra,Ua,Pa,Oa,Ja,za,$a,Ba,La,Fa,Da,Ga,Xa,qa,Ka,ka,Wa,Ya,Va,Qa,ja,Ha,Hi,Zi,Fo,sc,rc,oc,du,Ic,no,ir,uu,fu,Cc,pu,gi,Et,Bt,vr,tt,Vi,ac,mu,_u,gu,Rc,Eu,yu,xu,Tu,Xo,Uc,Mn,Sr,Gn,Gt,Hh,xr,es,Ei,Te,Qt,A,Cl,Zh,ze,Rl,ed,td,nd,qe,vs,qo,Ip,Ds,Cp,Pl,It,je,Ko,Xn,br,ko,un,si,vn,_o,Ss,bs,Ns,Mi,wi,Ki,ur,go,Eo,ki,Rp,fr,Jl,nn,ri,zl,yo,Ai,$l,xo,Bl,qn,Je,Ms,Sn,Up,Pp,Ii,To,hn,id,sd,In,Gs,Op,rd,ws,oi,vo,pr,Jp,zp,od,ad,ld,cd,$p,As,Ll,lt,bn,ai,Fl,li,Is,Cs,hd,Dl,Gl,Xl,ql,Kl,kl,Ui,bu,Ci,So,Ee,Xt,Bp,sn,Ct,wt,bo,Lp,it,Nr,Mr,Ye,Fp,gn,Yl,Rs,dn,mr,Jt,st,dd,Wi,No,ud,Mo,wo,Ao,Vl,Io,fd,Co,St,jt,Nu,Xp,qp,Cn,wr,Ri,pd,md,At,Us,Ps,Wo,Ar,Yo,We,Kp,Xs,Ir,Cr,qs,Yt,Ks,_d,gd,Ed,kp,yd,Uo,Ql,xd,jl,Rr,ks,Ur,Td,Wp,Pr,Oi,Os,vd,Po,Sd,Yp,_r,gr,Rn,Hl,Vp,Qp,tn,Yi,jp,Oo,Ws,Ys,Vo,Qo,bd,Er,Jo,Zl,Nd,ts,Md,wd,Or,Jr,Ji,Ad,lc,$o,Bo,ns,Un,zr,$r,Vs,fn,is,Br,Lr,Fr,zi,Dr,Kn,ss,qt,rn,jo,Ho,di,Zo,ea,ta,on,ui,Gr,kn,na,Wn,fi,Yn,Xr,Fn,ia,wu,Vn,ci,cc,Qs,Js,sa,qr,rs,Kr,ec,Rd,Ud,kr,hc,Wr,Pd,yr,tc,dc,os,as,uc,ls,pi,nc,Yr,ra,zc,nm,$c,im,sm,rm,om,am,lm,cm,fc,at,JE,Od,Vr,js,Qr,Lc=pt(()=>{$i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zd=0,mc=1,$d=2,_c=1,oa=2,Qn=3,An=0,Ht=1,Lt=2,mi=0,Qi=1,gc=2,Ec=3,yc=4,Bd=5,Pi=100,Ld=101,Fd=102,Dd=103,Gd=104,Xd=200,qd=201,Kd=202,kd=203,Do=204,Go=205,Wd=206,Yd=207,Vd=208,Qd=209,jd=210,Hd=211,Zd=212,eu=213,tu=214,aa=0,la=1,ca=2,ji=3,ha=4,da=5,ua=6,fa=7,xc=0,nu=1,iu=2,_i=0,su=1,ru=2,ou=3,pa=4,au=5,lu=6,cu=7,ic="attached",hu="detached",Tc=300,cs=301,hs=302,ma=303,_a=304,jr=306,Dn=1e3,Ln=1001,$s=1002,$t=1003,ga=1004,ds=1005,Vt=1006,Hs=1007,Pn=1008,On=1009,vc=1010,Sc=1011,Zs=1012,Ea=1013,Li=1014,En=1015,er=1016,ya=1017,xa=1018,tr=1020,bc=35902,Nc=35899,Mc=1021,wc=1022,pn=1023,Bs=1026,nr=1027,Ta=1028,va=1029,Ac=1030,Sa=1031,ba=1033,Hr=33776,Zr=33777,eo=33778,to=33779,Na=35840,Ma=35841,wa=35842,Aa=35843,Ia=36196,Ca=37492,Ra=37496,Ua=37808,Pa=37809,Oa=37810,Ja=37811,za=37812,$a=37813,Ba=37814,La=37815,Fa=37816,Da=37817,Ga=37818,Xa=37819,qa=37820,Ka=37821,ka=36492,Wa=36494,Ya=36495,Va=36283,Qa=36284,ja=36285,Ha=36286,Hi=2300,Zi=2301,Fo=2302,sc=2400,rc=2401,oc=2402,du=2500,Ic=0,no=1,ir=2,uu=3200,fu=3201,Cc=0,pu=1,gi="",Et="srgb",Bt="srgb-linear",vr="linear",tt="srgb",Vi=7680,ac=519,mu=512,_u=513,gu=514,Rc=515,Eu=516,yu=517,xu=518,Tu=519,Xo=35044,Uc="300 es",Mn=2e3,Sr=2001,Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hh=1234567,xr=Math.PI/180,es=180/Math.PI;Ei={DEG2RAD:xr,RAD2DEG:es,generateUUID:wn,clamp:Fe,euclideanModulo:Pc,mapLinear:up,inverseLerp:fp,lerp:Tr,damp:pp,pingpong:mp,smoothstep:_p,smootherstep:gp,randInt:Ep,randFloat:yp,randFloatSpread:xp,seededRandom:Tp,degToRad:vp,radToDeg:Sp,isPowerOfTwo:bp,ceilPowerOfTwo:Np,floorPowerOfTwo:Mp,setQuaternionFromProperEuler:wp,normalize:et,denormalize:Nn},Te=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[o+0],u=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=u,e[t+2]=_,e[t+3]=g;return}if(d!==g||l!==f||c!==u||h!==_){let m=1-a,p=l*f+c*u+h*_+d*g,x=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let w=Math.sqrt(S),M=Math.atan2(w,p*x);m=Math.sin(m*M)/w,a=Math.sin(a*M)/w}let y=a*x;if(l=l*m+f*y,c=c*m+u*y,h=h*m+_*y,d=d*m+g*y,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],_=r[o+3];return e[t]=a*_+h*d+l*u-c*f,e[t+1]=l*_+h*f+c*d-a*u,e[t+2]=c*_+h*u+a*f-l*d,e[t+3]=h*_-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),f=l(n/2),u=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*_,this._y=c*u*d-f*h*_,this._z=c*h*_+f*u*d,this._w=c*h*d-f*u*_;break;case"YXZ":this._x=f*h*d+c*u*_,this._y=c*u*d-f*h*_,this._z=c*h*_-f*u*d,this._w=c*h*d+f*u*_;break;case"ZXY":this._x=f*h*d-c*u*_,this._y=c*u*d+f*h*_,this._z=c*h*_+f*u*d,this._w=c*h*d-f*u*_;break;case"ZYX":this._x=f*h*d-c*u*_,this._y=c*u*d+f*h*_,this._z=c*h*_-f*u*d,this._w=c*h*d+f*u*_;break;case"YZX":this._x=f*h*d+c*u*_,this._y=c*u*d+f*h*_,this._z=c*h*_-f*u*d,this._w=c*h*d-f*u*_;break;case"XZY":this._x=f*h*d-c*u*_,this._y=c*u*d-f*h*_,this._z=c*h*_+f*u*d,this._w=c*h*d+f*u*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new A,Zh=new Qt,ze=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],_=n[8],g=i[0],m=i[3],p=i[6],x=i[1],S=i[4],y=i[7],w=i[2],M=i[5],I=i[8];return r[0]=o*g+a*x+l*w,r[3]=o*m+a*S+l*M,r[6]=o*p+a*y+l*I,r[1]=c*g+h*x+d*w,r[4]=c*m+h*S+d*M,r[7]=c*p+h*y+d*I,r[2]=f*g+u*x+_*w,r[5]=f*m+u*S+_*M,r[8]=f*p+u*y+_*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,_=t*d+n*f+i*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=d*g,e[1]=(i*c-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=u*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rl.makeScale(e,t)),this}rotate(e){return this.premultiply(Rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new ze;ed={};td=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nd=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe=Ap();qo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Ls("canvas")),vs.width=e.width,vs.height=e.height;let i=vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ip=0,Ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ul(i[o].image)):r.push(Ul(i[o]))}else r=Ul(i);n.url=r}return t||(e.images[this.uuid]=n),n}};Cp=0,Pl=new A,It=class s extends Gn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ln,i=Ln,r=Vt,o=Pn,a=pn,l=On,c=s.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=wn(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case $s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case $s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Tc;It.DEFAULT_ANISOTROPY=1;je=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(u+1)/2,w=(p+1)/2,M=(h+f)/4,I=(d+g)/4,U=(_+m)/4;return S>y&&S>w?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=M/n,r=I/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=M/i,r=U/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=I/r,i=U/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-_)*(m-_)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(d-g)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this.w=Fe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this.w=Fe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ko=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new It(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ko=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},un=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),go.subVectors(this.max,ur),Ss.subVectors(e.a,ur),bs.subVectors(e.b,ur),Ns.subVectors(e.c,ur),Mi.subVectors(bs,Ss),wi.subVectors(Ns,bs),Ki.subVectors(Ss,Ns);let t=[0,-Mi.z,Mi.y,0,-wi.z,wi.y,0,-Ki.z,Ki.y,Mi.z,0,-Mi.x,wi.z,0,-wi.x,Ki.z,0,-Ki.x,-Mi.y,Mi.x,0,-wi.y,wi.x,0,-Ki.y,Ki.x,0];return!Ol(t,Ss,bs,Ns,go)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,Ss,bs,Ns,go))?!1:(Eo.crossVectors(Mi,wi),t=[Eo.x,Eo.y,Eo.z],Ol(t,Ss,bs,Ns,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new A,new A,new A,new A,new A,new A,new A,new A],vn=new A,_o=new un,Ss=new A,bs=new A,Ns=new A,Mi=new A,wi=new A,Ki=new A,ur=new A,go=new A,Eo=new A,ki=new A;Rp=new un,fr=new A,Jl=new A,nn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Jl)),this.expandByPoint(fr.copy(e.center).sub(Jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=new A,zl=new A,yo=new A,Ai=new A,$l=new A,xo=new A,Bl=new A,qn=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){zl.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(zl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yo),a=Ai.dot(this.direction),l=-Ai.dot(yo),c=Ai.lengthSq(),h=Math.abs(1-o*o),d,f,u,_;if(h>0)if(d=o*l-a,f=o*a-l,_=r*h,d>=0)if(f>=-_)if(f<=_){let g=1/h;d*=g,f*=g,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(zl).addScaledVector(yo,f),u}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),i=ri.dot(ri)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,i,r){$l.subVectors(t,e),xo.subVectors(n,e),Bl.crossVectors($l,xo);let o=this.direction.dot(Bl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,e);let l=a*this.direction.dot(xo.crossVectors(Ai,xo));if(l<0)return null;let c=a*this.direction.dot($l.cross(Ai));if(c<0||l+c>o)return null;let h=-a*Ai.dot(Bl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class s{constructor(e,t,n,i,r,o,a,l,c,h,d,f,u,_,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,d,f,u,_,g,m)}set(e,t,n,i,r,o,a,l,c,h,d,f,u,_,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,u=o*d,_=a*h,g=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+_*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=_+u*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,_=c*h,g=c*d;t[0]=f+g*a,t[4]=_*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-_,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,_=c*h,g=c*d;t[0]=f-g*a,t[4]=-o*d,t[8]=_+u*a,t[1]=u+_*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,u=o*d,_=a*h,g=a*d;t[0]=l*h,t[4]=_*c-u,t[8]=f*c+g,t[1]=l*d,t[5]=g*c+f,t[9]=u*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,u=o*c,_=a*l,g=a*c;t[0]=l*h,t[4]=g-f*d,t[8]=_*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+_,t[10]=f-g*d}else if(e.order==="XZY"){let f=o*l,u=o*c,_=a*l,g=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+g,t[5]=o*h,t[9]=u*d-_,t[2]=_*d-u,t[6]=a*h,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,Pp)}lookAt(e,t,n){let i=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ii.crossVectors(n,hn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ii.crossVectors(n,hn)),Ii.normalize(),To.crossVectors(hn,Ii),i[0]=Ii.x,i[4]=To.x,i[8]=hn.x,i[1]=Ii.y,i[5]=To.y,i[9]=hn.y,i[2]=Ii.z,i[6]=To.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],_=n[2],g=n[6],m=n[10],p=n[14],x=n[3],S=n[7],y=n[11],w=n[15],M=i[0],I=i[4],U=i[8],b=i[12],v=i[1],R=i[5],z=i[9],F=i[13],X=i[2],k=i[6],q=i[10],te=i[14],D=i[3],re=i[7],ce=i[11],be=i[15];return r[0]=o*M+a*v+l*X+c*D,r[4]=o*I+a*R+l*k+c*re,r[8]=o*U+a*z+l*q+c*ce,r[12]=o*b+a*F+l*te+c*be,r[1]=h*M+d*v+f*X+u*D,r[5]=h*I+d*R+f*k+u*re,r[9]=h*U+d*z+f*q+u*ce,r[13]=h*b+d*F+f*te+u*be,r[2]=_*M+g*v+m*X+p*D,r[6]=_*I+g*R+m*k+p*re,r[10]=_*U+g*z+m*q+p*ce,r[14]=_*b+g*F+m*te+p*be,r[3]=x*M+S*v+y*X+w*D,r[7]=x*I+S*R+y*k+w*re,r[11]=x*U+S*z+y*q+w*ce,r[15]=x*b+S*F+y*te+w*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+r*l*d-i*c*d-r*a*f+n*c*f+i*a*u-n*l*u)+g*(+t*l*u-t*c*f+r*o*f-i*o*u+i*c*h-r*l*h)+m*(+t*c*d-t*a*u-r*o*d+n*o*u+r*a*h-n*c*h)+p*(-i*a*h-t*l*d+t*a*f+i*o*d-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],_=e[12],g=e[13],m=e[14],p=e[15],x=d*m*c-g*f*c+g*l*u-a*m*u-d*l*p+a*f*p,S=_*f*c-h*m*c-_*l*u+o*m*u+h*l*p-o*f*p,y=h*g*c-_*d*c+_*a*u-o*g*u-h*a*p+o*d*p,w=_*d*l-h*g*l-_*a*f+o*g*f+h*a*m-o*d*m,M=t*x+n*S+i*y+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/M;return e[0]=x*I,e[1]=(g*f*r-d*m*r-g*i*u+n*m*u+d*i*p-n*f*p)*I,e[2]=(a*m*r-g*l*r+g*i*c-n*m*c-a*i*p+n*l*p)*I,e[3]=(d*l*r-a*f*r-d*i*c+n*f*c+a*i*u-n*l*u)*I,e[4]=S*I,e[5]=(h*m*r-_*f*r+_*i*u-t*m*u-h*i*p+t*f*p)*I,e[6]=(_*l*r-o*m*r-_*i*c+t*m*c+o*i*p-t*l*p)*I,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*u+t*l*u)*I,e[8]=y*I,e[9]=(_*d*r-h*g*r-_*n*u+t*g*u+h*n*p-t*d*p)*I,e[10]=(o*g*r-_*a*r+_*n*c-t*g*c-o*n*p+t*a*p)*I,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*u-t*a*u)*I,e[12]=w*I,e[13]=(h*g*i-_*d*i+_*n*f-t*g*f-h*n*m+t*d*m)*I,e[14]=(_*a*i-o*g*i-_*n*l+t*g*l+o*n*m-t*a*m)*I,e[15]=(o*d*i-h*a*i+h*n*l-t*d*l-o*n*f+t*a*f)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,_=r*d,g=o*h,m=o*d,p=a*d,x=l*c,S=l*h,y=l*d,w=n.x,M=n.y,I=n.z;return i[0]=(1-(g+p))*w,i[1]=(u+y)*w,i[2]=(_-S)*w,i[3]=0,i[4]=(u-y)*M,i[5]=(1-(f+p))*M,i[6]=(m+x)*M,i[7]=0,i[8]=(_+S)*I,i[9]=(m-x)*I,i[10]=(1-(f+g))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ms.set(i[0],i[1],i[2]).length(),o=Ms.set(i[4],i[5],i[6]).length(),a=Ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);let c=1/r,h=1/o,d=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Mn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),_,g;if(l)_=r/(o-r),g=o*r/(o-r);else if(a===Mn)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Sr)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Mn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),_,g;if(l)_=1/(o-r),g=o/(o-r);else if(a===Mn)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===Sr)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ms=new A,Sn=new Je,Up=new A(0,0,0),Pp=new A(1,1,1),Ii=new A,To=new A,hn=new A,id=new Je,sd=new Qt,In=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(id,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sd.setFromEuler(this),this.setFromQuaternion(sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Op=0,rd=new A,ws=new Qt,oi=new Je,vo=new A,pr=new A,Jp=new A,zp=new Qt,od=new A(1,0,0),ad=new A(0,1,0),ld=new A(0,0,1),cd={type:"added"},$p={type:"removed"},As={type:"childadded",child:null},Ll={type:"childremoved",child:null},lt=class s extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new In,n=new Qt,i=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new ze}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(ld,e)}translateOnAxis(e,t){return rd.copy(e).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vo.copy(e):vo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(pr,vo,this.up):oi.lookAt(vo,pr,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),ws.setFromRotationMatrix(oi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cd),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($p),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cd),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,Jp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};lt.DEFAULT_UP=new A(0,1,0);lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;bn=new A,ai=new A,Fl=new A,li=new A,Is=new A,Cs=new A,hd=new A,Dl=new A,Gl=new A,Xl=new A,ql=new je,Kl=new je,kl=new je,Ui=class s{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){bn.subVectors(i,t),ai.subVectors(n,t),Fl.subVectors(e,t);let o=bn.dot(bn),a=bn.dot(ai),l=bn.dot(Fl),c=ai.dot(ai),h=ai.dot(Fl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-u-_,_,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return ql.setScalar(0),Kl.setScalar(0),kl.setScalar(0),ql.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ql,r.x),o.addScaledVector(Kl,r.y),o.addScaledVector(kl,r.z),o}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),ai.subVectors(e,t),bn.cross(ai).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),bn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Is.subVectors(i,n),Cs.subVectors(r,n),Dl.subVectors(e,n);let l=Is.dot(Dl),c=Cs.dot(Dl);if(l<=0&&c<=0)return t.copy(n);Gl.subVectors(e,i);let h=Is.dot(Gl),d=Cs.dot(Gl);if(h>=0&&d<=h)return t.copy(i);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Is,o);Xl.subVectors(e,r);let u=Is.dot(Xl),_=Cs.dot(Xl);if(_>=0&&u<=_)return t.copy(r);let g=u*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Cs,a);let m=h*_-u*d;if(m<=0&&d-h>=0&&u-_>=0)return hd.subVectors(r,i),a=(d-h)/(d-h+(u-_)),t.copy(i).addScaledVector(hd,a);let p=1/(m+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(Is,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},So={h:0,s:0,l:0};Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=qe.workingColorSpace){if(e=Pc(e,1),t=Fe(t,0,1),n=Fe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wl(o,r,e+1/3),this.g=Wl(o,r,e),this.b=Wl(o,r,e-1/3)}return qe.colorSpaceToWorking(this,i),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return qe.workingToColorSpace(Xt.copy(this),e),Math.round(Fe(Xt.r*255,0,255))*65536+Math.round(Fe(Xt.g*255,0,255))*256+Math.round(Fe(Xt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,i=Xt.g,r=Xt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Et){qe.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,i=Xt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(So);let n=Tr(Ci.h,So.h,t),i=Tr(Ci.s,So.s,t),r=Tr(Ci.l,So.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Ee;Ee.NAMES=bu;Bp=0,sn=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Qi,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Go,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ct=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wt=new A,bo=new Te,Lp=0,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xo,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xo&&(e.usage=this.usage),e}},Nr=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Mr=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ye=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fp=0,gn=new Je,Yl=new lt,Rs=new A,dn=new un,mr=new un,Jt=new A,st=class s extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oc(e)?Mr:Nr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(dn.min,mr.min),dn.expandByPoint(Jt),Jt.addVectors(dn.max,mr.max),dn.expandByPoint(Jt)):(dn.expandByPoint(mr.min),dn.expandByPoint(mr.max))}dn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jt.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(e,c),Jt.add(Rs)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new A,l[U]=new A;let c=new A,h=new A,d=new A,f=new Te,u=new Te,_=new Te,g=new A,m=new A;function p(U,b,v){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,U),u.fromBufferAttribute(r,b),_.fromBufferAttribute(r,v),h.sub(c),d.sub(c),u.sub(f),_.sub(f);let R=1/(u.x*_.y-_.x*u.y);isFinite(R)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-u.y).multiplyScalar(R),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(R),a[U].add(g),a[b].add(g),a[v].add(g),l[U].add(m),l[b].add(m),l[v].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let U=0,b=x.length;U<b;++U){let v=x[U],R=v.start,z=v.count;for(let F=R,X=R+z;F<X;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new A,y=new A,w=new A,M=new A;function I(U){w.fromBufferAttribute(i,U),M.copy(w);let b=a[U];S.copy(b),S.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(M,b);let R=y.dot(l[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,R)}for(let U=0,b=x.length;U<b;++U){let v=x[U],R=v.start,z=v.count;for(let F=R,X=R+z;F<X;F+=3)I(e.getX(F+0)),I(e.getX(F+1)),I(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,d=new A;if(e)for(let f=0,u=e.count;f<u;f+=3){let _=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*h;for(let p=0;p<h;p++)f[_++]=c[u++]}return new it(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dd=new Je,Wi=new qn,No=new nn,ud=new A,Mo=new A,wo=new A,Ao=new A,Vl=new A,Io=new A,fd=new A,Co=new A,St=class extends lt{constructor(e=new st,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Vl.fromBufferAttribute(d,e),o?Io.addScaledVector(Vl,h):Io.addScaledVector(Vl.sub(t),h))}t.add(Io)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(No.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(No,ud)===null||Wi.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(dd.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(dd),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let m=f[_],p=o[m.materialIndex],x=Math.max(m.start,u.start),S=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=x,w=S;y<w;y+=3){let M=a.getX(y),I=a.getX(y+1),U=a.getX(y+2);i=Ro(this,p,e,n,c,h,d,M,I,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let _=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=_,p=g;m<p;m+=3){let x=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);i=Ro(this,o,e,n,c,h,d,x,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let m=f[_],p=o[m.materialIndex],x=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=x,w=S;y<w;y+=3){let M=y,I=y+1,U=y+2;i=Ro(this,p,e,n,c,h,d,M,I,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let _=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let m=_,p=g;m<p;m+=3){let x=m,S=m+1,y=m+2;i=Ro(this,o,e,n,c,h,d,x,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};jt=class s extends st{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(d,2));function _(g,m,p,x,S,y,w,M,I,U,b){let v=y/I,R=w/U,z=y/2,F=w/2,X=M/2,k=I+1,q=U+1,te=0,D=0,re=new A;for(let ce=0;ce<q;ce++){let be=ce*R-F;for(let De=0;De<k;De++){let ht=De*v-z;re[g]=ht*x,re[m]=be*S,re[p]=X,c.push(re.x,re.y,re.z),re[g]=0,re[m]=0,re[p]=M>0?1:-1,h.push(re.x,re.y,re.z),d.push(De/I),d.push(1-ce/U),te+=1}}for(let ce=0;ce<U;ce++)for(let be=0;be<I;be++){let De=f+be+k*ce,ht=f+be+k*(ce+1),mt=f+(be+1)+k*(ce+1),He=f+(be+1)+k*ce;l.push(De,ht,He),l.push(ht,mt,He),D+=6}a.addGroup(u,D,b),u+=D,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Nu={clone:us,merge:Kt},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Gp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wr=class extends lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new A,pd=new Te,md=new Te,At=class extends wr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,pd,md),t.subVectors(md,pd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Us=-90,Ps=1,Wo=class extends lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new At(Us,Ps,e,t);i.layers=this.layers,this.add(i);let r=new At(Us,Ps,e,t);r.layers=this.layers,this.add(r);let o=new At(Us,Ps,e,t);o.layers=this.layers,this.add(o);let a=new At(Us,Ps,e,t);a.layers=this.layers,this.add(a);let l=new At(Us,Ps,e,t);l.layers=this.layers,this.add(l);let c=new At(Us,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ar=class extends It{constructor(e=[],t=cs,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yo=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ar(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jt(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:mi});r.uniforms.tEquirect.value=t;let o=new St(i,r),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=Vt),new Wo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},We=class extends lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,_=.005;c.inputState.pinching&&f>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ir=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Cr=class extends lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xo,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yt=new A,Ks=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array),r=et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_d=new A,gd=new je,Ed=new je,kp=new A,yd=new Je,Uo=new A,Ql=new nn,xd=new Je,jl=new qn,Rr=class extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ic,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Uo),this.boundingSphere.expandByPoint(Uo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ql.copy(this.boundingSphere),Ql.applyMatrix4(i),e.ray.intersectsSphere(Ql)!==!1&&(xd.copy(i).invert(),jl.copy(e.ray).applyMatrix4(xd),!(this.boundingBox!==null&&jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ic?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;gd.fromBufferAttribute(i.attributes.skinIndex,e),Ed.fromBufferAttribute(i.attributes.skinWeight,e),_d.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ed.getComponent(r);if(o!==0){let a=gd.getComponent(r);yd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(kp.copy(_d).applyMatrix4(yd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ks=class extends lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ur=class extends It{constructor(e=null,t=1,n=1,i,r,o,a,l,c=$t,h=$t,d,f){super(null,o,a,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Td=new Je,Wp=new Je,Pr=class s{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Wp;Td.multiplyMatrices(a,t[r]),Td.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ur(t,e,e,pn,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ks),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Oi=class extends it{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new Je,vd=new Je,Po=[],Sd=new un,Yp=new Je,_r=new St,gr=new nn,Rn=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Sd.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),gr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),e.ray.intersectsSphere(gr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Os),vd.multiplyMatrices(n,Os),_r.matrixWorld=vd,_r.raycast(e,Po);for(let o=0,a=Po.length;o<a;o++){let l=Po[o];l.instanceId=r,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(i*this.count),i,this.count,Ta,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hl=new A,Vp=new A,Qp=new ze,tn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Hl.subVectors(n,t).cross(Vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qp.getNormalMatrix(e),i=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new nn,jp=new Te(.5,.5),Oo=new A,Ws=class{constructor(e=new tn,t=new tn,n=new tn,i=new tn,r=new tn,o=new tn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],_=r[8],g=r[9],m=r[10],p=r[11],x=r[12],S=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-o,u-h,p-_,w-x).normalize(),i[1].setComponents(c+o,u+h,p+_,w+x).normalize(),i[2].setComponents(c+a,u+d,p+g,w+S).normalize(),i[3].setComponents(c-a,u-d,p-g,w-S).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,u-f,p-m,w-y).normalize();else if(i[4].setComponents(c-l,u-f,p-m,w-y).normalize(),t===Mn)i[5].setComponents(c+l,u+f,p+m,w+y).normalize();else if(t===Sr)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=jp.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Oo.x=i.normal.x>0?e.max.x:e.min.x,Oo.y=i.normal.y>0?e.max.y:e.min.y,Oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ys=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vo=new A,Qo=new A,bd=new Je,Er=new qn,Jo=new nn,Zl=new A,Nd=new A,ts=class extends lt{constructor(e=new st,t=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Vo.fromBufferAttribute(t,i-1),Qo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vo.distanceTo(Qo);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(i),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;bd.copy(i).invert(),Er.copy(e.ray).applyMatrix4(bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=u,m=_-1;g<m;g+=c){let p=h.getX(g),x=h.getX(g+1),S=zo(this,e,Er,l,p,x,g);S&&t.push(S)}if(this.isLineLoop){let g=h.getX(_-1),m=h.getX(u),p=zo(this,e,Er,l,g,m,_-1);p&&t.push(p)}}else{let u=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let g=u,m=_-1;g<m;g+=c){let p=zo(this,e,Er,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=zo(this,e,Er,l,_-1,u,_-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Md=new A,wd=new A,Or=class extends ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Md.fromBufferAttribute(t,i),wd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Md.distanceTo(wd);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jr=class extends ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ji=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ad=new Je,lc=new qn,$o=new nn,Bo=new A,ns=class extends lt{constructor(e=new st,t=new Ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(i),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;Ad.copy(i).invert(),lc.copy(e.ray).applyMatrix4(Ad);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let _=f,g=u;_<g;_++){let m=c.getX(_);Bo.fromBufferAttribute(d,m),Id(Bo,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let _=f,g=u;_<g;_++)Bo.fromBufferAttribute(d,_),Id(Bo,_,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Un=class extends It{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zr=class extends It{constructor(e,t,n=Li,i,r,o,a=$t,l=$t,c,h=Bs,d=1){if(h!==Bs&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$r=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vs=class s extends st{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new A,h=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*i;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fn=class s extends st{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],_=0,g=[],m=n/2,p=0;x(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(u,2));function x(){let y=new A,w=new A,M=0,I=(t-e)/n;for(let U=0;U<=r;U++){let b=[],v=U/r,R=v*(t-e)+e;for(let z=0;z<=i;z++){let F=z/i,X=F*l+a,k=Math.sin(X),q=Math.cos(X);w.x=R*k,w.y=-v*n+m,w.z=R*q,d.push(w.x,w.y,w.z),y.set(k,I,q).normalize(),f.push(y.x,y.y,y.z),u.push(F,1-v),b.push(_++)}g.push(b)}for(let U=0;U<i;U++)for(let b=0;b<r;b++){let v=g[b][U],R=g[b+1][U],z=g[b+1][U+1],F=g[b][U+1];(e>0||b!==0)&&(h.push(v,R,F),M+=3),(t>0||b!==r-1)&&(h.push(R,z,F),M+=3)}c.addGroup(p,M,0),p+=M}function S(y){let w=_,M=new Te,I=new A,U=0,b=y===!0?e:t,v=y===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,m*v,0),f.push(0,v,0),u.push(.5,.5),_++;let R=_;for(let z=0;z<=i;z++){let X=z/i*l+a,k=Math.cos(X),q=Math.sin(X);I.x=b*q,I.y=m*v,I.z=b*k,d.push(I.x,I.y,I.z),f.push(0,v,0),M.x=k*.5+.5,M.y=q*.5*v+.5,u.push(M.x,M.y),_++}for(let z=0;z<i;z++){let F=w+z,X=R+z;y===!0?h.push(X,X+1,F):h.push(X+1,X,F),U+=3}c.addGroup(p,U,y===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},is=class s extends fn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Br=class s extends st{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new A,y=new A,w=new A;for(let M=0;M<t.length;M+=3)u(t[M+0],S),u(t[M+1],y),u(t[M+2],w),l(S,y,w,x)}function l(x,S,y,w){let M=w+1,I=[];for(let U=0;U<=M;U++){I[U]=[];let b=x.clone().lerp(y,U/M),v=S.clone().lerp(y,U/M),R=M-U;for(let z=0;z<=R;z++)z===0&&U===M?I[U][z]=b:I[U][z]=b.clone().lerp(v,z/R)}for(let U=0;U<M;U++)for(let b=0;b<2*(M-U)-1;b++){let v=Math.floor(b/2);b%2===0?(f(I[U][v+1]),f(I[U+1][v]),f(I[U][v])):(f(I[U][v+1]),f(I[U+1][v+1]),f(I[U+1][v]))}}function c(x){let S=new A;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let x=new A;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=m(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;o.push(y,1-w)}_(),d()}function d(){for(let x=0;x<o.length;x+=6){let S=o[x+0],y=o[x+2],w=o[x+4],M=Math.max(S,y,w),I=Math.min(S,y,w);M>.9&&I<.1&&(S<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,S){let y=x*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function _(){let x=new A,S=new A,y=new A,w=new A,M=new Te,I=new Te,U=new Te;for(let b=0,v=0;b<r.length;b+=9,v+=6){x.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),M.set(o[v+0],o[v+1]),I.set(o[v+2],o[v+3]),U.set(o[v+4],o[v+5]),w.copy(x).add(S).add(y).divideScalar(3);let R=m(w);g(M,v+0,x,R),g(I,v+2,S,R),g(U,v+4,y,R)}}function g(x,S,y,w){w<0&&x.x===1&&(o[S]=x.x-1),y.x===0&&y.z===0&&(o[S]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Lr=class s extends Br{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Fr=class s extends Br{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},zi=class s extends st{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,f=t/l,u=[],_=[],g=[],m=[];for(let p=0;p<h;p++){let x=p*f-o;for(let S=0;S<c;S++){let y=S*d-r;_.push(y,-x,0),g.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let S=x+c*p,y=x+c*(p+1),w=x+1+c*(p+1),M=x+1+c*p;u.push(S,y,M),u.push(y,w,M)}this.setIndex(u),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(g,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Dr=class s extends st{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=e,f=(t-e)/i,u=new A,_=new Te;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),_.x=(u.x/t+1)/2,_.y=(u.y/t+1)/2,h.push(_.x,_.y)}d+=f}for(let g=0;g<i;g++){let m=g*(n+1);for(let p=0;p<n;p++){let x=p+m,S=x,y=x+n+1,w=x+n+2,M=x+1;a.push(S,y,M),a.push(y,w,M)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Kn=class s extends st{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new A,f=new A,u=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){let x=[],S=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let M=w/t;d.x=-e*Math.cos(i+M*r)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(i+M*r)*Math.sin(o+S*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(M+y,1-S),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let S=h[p][x+1],y=h[p][x],w=h[p+1][x],M=h[p+1][x+1];(p!==0||o>0)&&u.push(S,y,M),(p!==n-1||l<Math.PI)&&u.push(y,w,M)}this.setIndex(u),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(g,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ss=class s extends st{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new A,d=new A,f=new A;for(let u=0;u<=n;u++)for(let _=0;_<=i;_++){let g=_/i*r,m=u/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let _=1;_<=i;_++){let g=(i+1)*u+_-1,m=(i+1)*(u-1)+_-1,p=(i+1)*(u-1)+_,x=(i+1)*u+_;o.push(g,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},qt=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},jo=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};di=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zo=class extends di{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case rc:r=e,a=2*t-n;break;case oc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:o=e,l=2*n-t;break;case oc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,_=(n-t)/(i-t),g=_*_,m=g*_,p=-f*m+2*f*g-f*_,x=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*_+1,S=(-1-u)*m+(1.5+u)*g+.5*_,y=u*m-u*g;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+x*o[c+w]+S*o[l+w]+y*o[d+w];return r}},ea=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},ta=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lo(t,this.TimeBufferType),this.values=Lo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Lo(e.times,Array),values:Lo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hi:t=this.InterpolantFactoryMethodDiscrete;break;case Zi:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hi;case this.InterpolantFactoryMethodLinear:return Zi;case this.InterpolantFactoryMethodSmooth:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Hp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let _=0;_!==n;++_){let g=t[d+_];if(g!==t[f+_]||g!==t[u+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Zi;ui=class extends on{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Hi;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;Gr=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Gr.prototype.ValueTypeName="color";kn=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};kn.prototype.ValueTypeName="number";na=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wn=class extends on{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}};Wn.prototype.ValueTypeName="quaternion";Wn.prototype.InterpolantFactoryMethodSmooth=void 0;fi=class extends on{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Hi;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;Yn=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Yn.prototype.ValueTypeName="vector";Xr=class{constructor(e="",t=-1,n=[],i=du){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(tm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(on.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Zp(l);l=Cd(l,1,h),c=Cd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new kn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],f=i[d];f||(i[d]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,f,u,_,g){if(u.length!==0){let m=[],p=[];Mu(u,m,p,_),m.length!==0&&g.push(new d(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let f=c[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let u={},_;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let g=0;g<f[_].morphTargets.length;g++)u[f[_].morphTargets[g]]=-1;for(let g in u){let m=[],p=[];for(let x=0;x!==f[_].morphTargets.length;++x){let S=f[_];m.push(S.time),p.push(S.morphTarget===g?1:0)}i.push(new kn(".morphTargetInfluence["+g+"]",m,p))}l=u.length*o}else{let u=".bones["+t[d].name+"]";n(Yn,u+".position",f,"pos",i),n(Wn,u+".quaternion",f,"rot",i),n(Yn,u+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Fn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ia=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],_=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wu=new ia,Vn=class{constructor(e){this.manager=e!==void 0?e:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Vn.DEFAULT_MATERIAL_NAME="__DEFAULT";ci={},cc=class extends Error{constructor(e,t){super(e),this.response=t}},Qs=class extends Vn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:n,onError:i});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ci[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,_=u!==0,g=0,m=new ReadableStream({start(p){x();function x(){d.read().then(({done:S,value:y})=>{if(S)p.close();else{g+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:u});for(let M=0,I=h.length;M<I;M++){let U=h[M];U.onProgress&&U.onProgress(w)}p.enqueue(y),x()}},S=>{p.error(S)})}}});return new Response(m)}else throw new cc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(_=>u.decode(_))}}}).then(c=>{Fn.add(`file:${e}`,c);let h=ci[e];delete ci[e];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{let h=ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete ci[e];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Js=new WeakMap,sa=class extends Vn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Js.get(o);d===void 0&&(d=[],Js.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=Ls("img");function l(){h(),t&&t(this);let d=Js.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Js.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),Fn.remove(`image:${e}`);let f=Js.get(this)||[];for(let u=0;u<f.length;u++){let _=f[u];_.onError&&_.onError(d)}Js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},qr=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=new It,o=new sa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},rs=class extends lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kr=class extends rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ec=new Je,Rd=new A,Ud=new A,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ud),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hc=class extends kr{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=es*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Wr=class extends rs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pd=new Je,yr=new A,tc=new A,dc=class extends kr{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),yr.setFromMatrixPosition(e.matrixWorld),n.position.copy(yr),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),i.makeTranslation(-yr.x,-yr.y,-yr.z),Pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd,n.coordinateSystem,n.reversedDepth)}},os=class extends rs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},as=class extends wr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uc=class extends kr{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.shadow=new uc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},nc=new WeakMap,Yr=class extends Vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(nc.has(o)===!0)i&&i(nc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),nc.set(l,c),Fn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ra=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},zc="\\[\\]\\.:\\/",nm=new RegExp("["+zc+"]","g"),$c="[^"+zc+"]",im="[^"+zc.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",$c),rm=/(WCOD+)?/.source.replace("WCOD",im),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),lm=new RegExp("^"+sm+rm+om+am+"$"),cm=["material","materials","bones","map"],fc=class{constructor(e,t,n){let i=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(e){let t=lm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=fc;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];JE=new Float32Array(1),Od=new Je,Vr=class{constructor(e,t,n=0,i=1/0){this.ray=new qn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Od.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Od),this}intersectObject(e,t=!0,n=[]){return pc(e,this,n,t),n.sort(Jd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)pc(e[i],this,n,t);return n.sort(Jd),n}};js=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Fe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Qr=class extends Gn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function ju(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function um(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,_)=>u.start-_.start);let f=0;for(let u=1;u<d.length;u++){let _=d[f],g=d[u];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let u=0,_=d.length;u<_;u++){let g=d[u];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}function W_(s,e,t,n,i,r,o){let a=new Ee(0),l=r===!0?0:1,c,h,d=null,f=0,u=null;function _(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function g(S){let y=!1,w=_(S);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,y){let w=_(y);w&&(w.isCubeTexture||w.mapping===jr)?(h===void 0&&(h=new St(new jt(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:us(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),fs.copy(y.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(fs)),h.material.toneMapped=qe.getTransfer(w.colorSpace)!==tt,(d!==w||f!==w.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=w,f=w.version,u=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new St(new zi(2,2),new Cn({name:"BackgroundMaterial",uniforms:us(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=qe.getTransfer(w.colorSpace)!==tt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||f!==w.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=w,f=w.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,y){S.getRGB(Za,Jc(s)),n.buffers.color.setClear(Za.r,Za.g,Za.b,y,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:g,addToRenderList:m,dispose:x}}function Y_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(v,R,z,F,X){let k=!1,q=d(F,z,R);r!==q&&(r=q,c(r.object)),k=u(v,F,z,X),k&&_(v,F,z,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(v,R,z,F),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function d(v,R,z){let F=z.wireframe===!0,X=n[v.id];X===void 0&&(X={},n[v.id]=X);let k=X[R.id];k===void 0&&(k={},X[R.id]=k);let q=k[F];return q===void 0&&(q=f(l()),k[F]=q),q}function f(v){let R=[],z=[],F=[];for(let X=0;X<t;X++)R[X]=0,z[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:F,object:v,attributes:{},index:null}}function u(v,R,z,F){let X=r.attributes,k=R.attributes,q=0,te=z.getAttributes();for(let D in te)if(te[D].location>=0){let ce=X[D],be=k[D];if(be===void 0&&(D==="instanceMatrix"&&v.instanceMatrix&&(be=v.instanceMatrix),D==="instanceColor"&&v.instanceColor&&(be=v.instanceColor)),ce===void 0||ce.attribute!==be||be&&ce.data!==be.data)return!0;q++}return r.attributesNum!==q||r.index!==F}function _(v,R,z,F){let X={},k=R.attributes,q=0,te=z.getAttributes();for(let D in te)if(te[D].location>=0){let ce=k[D];ce===void 0&&(D==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),D==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor));let be={};be.attribute=ce,ce&&ce.data&&(be.data=ce.data),X[D]=be,q++}r.attributes=X,r.attributesNum=q,r.index=F}function g(){let v=r.newAttributes;for(let R=0,z=v.length;R<z;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){let z=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;z[v]=1,F[v]===0&&(s.enableVertexAttribArray(v),F[v]=1),X[v]!==R&&(s.vertexAttribDivisor(v,R),X[v]=R)}function x(){let v=r.newAttributes,R=r.enabledAttributes;for(let z=0,F=R.length;z<F;z++)R[z]!==v[z]&&(s.disableVertexAttribArray(z),R[z]=0)}function S(v,R,z,F,X,k,q){q===!0?s.vertexAttribIPointer(v,R,z,X,k):s.vertexAttribPointer(v,R,z,F,X,k)}function y(v,R,z,F){g();let X=F.attributes,k=z.getAttributes(),q=R.defaultAttributeValues;for(let te in k){let D=k[te];if(D.location>=0){let re=X[te];if(re===void 0&&(te==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),te==="instanceColor"&&v.instanceColor&&(re=v.instanceColor)),re!==void 0){let ce=re.normalized,be=re.itemSize,De=e.get(re);if(De===void 0)continue;let ht=De.buffer,mt=De.type,He=De.bytesPerElement,W=mt===s.INT||mt===s.UNSIGNED_INT||re.gpuType===Ea;if(re.isInterleavedBufferAttribute){let Q=re.data,ue=Q.stride,Ue=re.offset;if(Q.isInstancedInterleavedBuffer){for(let Se=0;Se<D.locationSize;Se++)p(D.location+Se,Q.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Se=0;Se<D.locationSize;Se++)m(D.location+Se);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let Se=0;Se<D.locationSize;Se++)S(D.location+Se,be/D.locationSize,mt,ce,ue*He,(Ue+be/D.locationSize*Se)*He,W)}else{if(re.isInstancedBufferAttribute){for(let Q=0;Q<D.locationSize;Q++)p(D.location+Q,re.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Q=0;Q<D.locationSize;Q++)m(D.location+Q);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let Q=0;Q<D.locationSize;Q++)S(D.location+Q,be/D.locationSize,mt,ce,be*He,be/D.locationSize*Q*He,W)}}else if(q!==void 0){let ce=q[te];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(D.location,ce);break;case 3:s.vertexAttrib3fv(D.location,ce);break;case 4:s.vertexAttrib4fv(D.location,ce);break;default:s.vertexAttrib1fv(D.location,ce)}}}}x()}function w(){U();for(let v in n){let R=n[v];for(let z in R){let F=R[z];for(let X in F)h(F[X].object),delete F[X];delete R[z]}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let z in R){let F=R[z];for(let X in F)h(F[X].object),delete F[X];delete R[z]}delete n[v.id]}function I(v){for(let R in n){let z=n[R];if(z[v.id]===void 0)continue;let F=z[v.id];for(let X in F)h(F[X].object),delete F[X];delete z[v.id]}}function U(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:U,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function V_(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let _=0;_<d;_++)u+=h[_];t.update(u,n,1)}function l(c,h,d,f){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let _=0;_<c.length;_++)o(c[_],h[_],f[_]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g]*f[g];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Q_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(I){return!(I!==pn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==On&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==En&&!U)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:w,maxSamples:M}}function j_(s){let e=this,t=null,n=0,i=!1,r=!1,o=new tn,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let _=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||_===null||_.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,S=x*4,y=p.clippingState||null;l.value=y,y=h(_,f,S,u);for(let w=0;w!==S;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,_){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=u+g*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=u;S!==g;++S,y+=4)o.copy(d[S]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function H_(s){let e=new WeakMap;function t(o,a){return a===ma?o.mapping=cs:a===_a&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ma||a===_a)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Yo(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function eg(s){let e=[],t=[],n=[],i=s,r=s-rr+1+Au.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-rr?l=Au[o-s+rr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,_=6,g=3,m=2,p=1,x=new Float32Array(g*_*u),S=new Float32Array(m*_*u),y=new Float32Array(p*_*u);for(let M=0;M<u;M++){let I=M%3*2/3-1,U=M>2?0:-1,b=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];x.set(b,g*_*M),S.set(f,m*_*M);let v=[M,M,M,M,M,M];y.set(v,p*_*M)}let w=new st;w.setAttribute("position",new it(x,g)),w.setAttribute("uv",new it(S,m)),w.setAttribute("faceIndex",new it(y,p)),e.push(w),i>rr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ru(s,e,t){let n=new Xn(s,e,t);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function el(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function tg(s,e,t){let n=new Float32Array(_s),i=new A(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:eh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Uu(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Pu(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function eh(){return`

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
	`}function ng(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ma||l===_a,h=l===cs||l===hs;if(c||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new nl(s)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&i(u)?(t===null&&(t=new nl(s)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ig(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function sg(s,e,t,n){let i={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete i[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let u in f)e.update(f[u],s.ARRAY_BUFFER)}function c(d){let f=[],u=d.index,_=d.attributes.position,g=0;if(u!==null){let x=u.array;g=u.version;for(let S=0,y=x.length;S<y;S+=3){let w=x[S+0],M=x[S+1],I=x[S+2];f.push(w,M,M,I,I,w)}}else if(_!==void 0){let x=_.array;g=_.version;for(let S=0,y=x.length/3-1;S<y;S+=3){let w=S+0,M=S+1,I=S+2;f.push(w,M,M,I,I,w)}}else return;let m=new(Oc(f)?Mr:Nr)(f,1);m.version=g;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function rg(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,_){_!==0&&(s.drawElementsInstanced(n,u,r,f*o,_),t.update(u,n,_))}function h(f,u,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=u[p];t.update(m,n,1)}function d(f,u,_,g){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,g,0,_);let p=0;for(let x=0;x<_;x++)p+=u[x]*g[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function og(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ag(s,e,t){let n=new WeakMap,i=new je;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;u===!0&&(S=1),_===!0&&(S=2),g===!0&&(S=3);let y=a.attributes.position.count*S,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*w*4*d),I=new br(M,y,w,d);I.type=En,I.needsUpdate=!0;let U=S*4;for(let v=0;v<d;v++){let R=m[v],z=p[v],F=x[v],X=y*w*4*v;for(let k=0;k<R.count;k++){let q=k*U;u===!0&&(i.fromBufferAttribute(R,k),M[X+q+0]=i.x,M[X+q+1]=i.y,M[X+q+2]=i.z,M[X+q+3]=0),_===!0&&(i.fromBufferAttribute(z,k),M[X+q+4]=i.x,M[X+q+5]=i.y,M[X+q+6]=i.z,M[X+q+7]=0),g===!0&&(i.fromBufferAttribute(F,k),M[X+q+8]=i.x,M[X+q+9]=i.y,M[X+q+10]=i.z,M[X+q+11]=F.itemSize===4?i.w:1)}}f={count:d,texture:I,size:new Te(y,w)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let _=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function lg(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function ar(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ju[i];if(r===void 0&&(r=new Float32Array(i),Ju[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Rt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ut(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function sl(s,e){let t=zu[e];t===void 0&&(t=new Int32Array(e),zu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function cg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2fv(this.addr,e),Ut(t,e)}}function dg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;s.uniform3fv(this.addr,e),Ut(t,e)}}function ug(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4fv(this.addr,e),Ut(t,e)}}function fg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Rt(t,n))return;Lu.set(n),s.uniformMatrix2fv(this.addr,!1,Lu),Ut(t,n)}}function pg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Rt(t,n))return;Bu.set(n),s.uniformMatrix3fv(this.addr,!1,Bu),Ut(t,n)}}function mg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Rt(t,n))return;$u.set(n),s.uniformMatrix4fv(this.addr,!1,$u),Ut(t,n)}}function _g(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function gg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2iv(this.addr,e),Ut(t,e)}}function Eg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3iv(this.addr,e),Ut(t,e)}}function yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4iv(this.addr,e),Ut(t,e)}}function xg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Tg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2uiv(this.addr,e),Ut(t,e)}}function vg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3uiv(this.addr,e),Ut(t,e)}}function Sg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4uiv(this.addr,e),Ut(t,e)}}function bg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ou.compareFunction=Rc,r=Ou):r=Hu,t.setTexture2D(e||r,i)}function Ng(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ef,i)}function Mg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||tf,i)}function wg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Zu,i)}function Ag(s){switch(s){case 5126:return cg;case 35664:return hg;case 35665:return dg;case 35666:return ug;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return _g;case 35667:case 35671:return gg;case 35668:case 35672:return Eg;case 35669:case 35673:return yg;case 5125:return xg;case 36294:return Tg;case 36295:return vg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return wg}}function Ig(s,e){s.uniform1fv(this.addr,e)}function Cg(s,e){let t=ar(e,this.size,2);s.uniform2fv(this.addr,t)}function Rg(s,e){let t=ar(e,this.size,3);s.uniform3fv(this.addr,t)}function Ug(s,e){let t=ar(e,this.size,4);s.uniform4fv(this.addr,t)}function Pg(s,e){let t=ar(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Og(s,e){let t=ar(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Jg(s,e){let t=ar(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function zg(s,e){s.uniform1iv(this.addr,e)}function $g(s,e){s.uniform2iv(this.addr,e)}function Bg(s,e){s.uniform3iv(this.addr,e)}function Lg(s,e){s.uniform4iv(this.addr,e)}function Fg(s,e){s.uniform1uiv(this.addr,e)}function Dg(s,e){s.uniform2uiv(this.addr,e)}function Gg(s,e){s.uniform3uiv(this.addr,e)}function Xg(s,e){s.uniform4uiv(this.addr,e)}function qg(s,e,t){let n=this.cache,i=e.length,r=sl(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Hu,r[o])}function Kg(s,e,t){let n=this.cache,i=e.length,r=sl(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ef,r[o])}function kg(s,e,t){let n=this.cache,i=e.length,r=sl(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||tf,r[o])}function Wg(s,e,t){let n=this.cache,i=e.length,r=sl(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Zu,r[o])}function Yg(s){switch(s){case 5126:return Ig;case 35664:return Cg;case 35665:return Rg;case 35666:return Ug;case 35674:return Pg;case 35675:return Og;case 35676:return Jg;case 5124:case 35670:return zg;case 35667:case 35671:return $g;case 35668:case 35672:return Bg;case 35669:case 35673:return Lg;case 5125:return Fg;case 36294:return Dg;case 36295:return Gg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Wg}}function Fu(s,e){s.seq.push(e),s.map[e.id]=e}function Vg(s,e,t){let n=s.name,i=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),o=Kc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Fu(t,c===void 0?new kc(a,s,e):new Wc(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Yc(a),Fu(t,d)),t=d}}}function Du(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function Hg(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Zg(s){qe._getMatrix(Gu,qe.workingColorSpace,s);let e=`mat3( ${Gu.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(s)){case vr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Xu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Hg(s.getShaderSource(e),a)}else return r}function e1(s,e){let t=Zg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t1(s,e){let t;switch(e){case su:t="Linear";break;case ru:t="Reinhard";break;case ou:t="Cineon";break;case pa:t="ACESFilmic";break;case lu:t="AgX";break;case cu:t="Neutral";break;case au:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function n1(){qe.getLuminanceCoefficients(tl);let s=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function s1(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r1(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function io(s){return s!==""}function qu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ku(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Vc(s){return s.replace(o1,l1)}function l1(s,e){let t=Le[e];if(t===void 0){let n=a1.get(e);if(n!==void 0)t=Le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vc(t)}function ku(s){return s.replace(c1,h1)}function h1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wu(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function d1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===oa?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function u1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case cs:case hs:e="ENVMAP_TYPE_CUBE";break;case jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f1(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===hs&&(e="ENVMAP_MODE_REFRACTION"),e}function p1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xc:e="ENVMAP_BLENDING_MULTIPLY";break;case nu:e="ENVMAP_BLENDING_MIX";break;case iu:e="ENVMAP_BLENDING_ADD";break}return e}function m1(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _1(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=d1(t),c=u1(t),h=f1(t),d=p1(t),f=m1(t),u=i1(t),_=s1(r),g=i.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(io).join(`
`),p.length>0&&(p+=`
`)):(m=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Le.tonemapping_pars_fragment:"",t.toneMapping!==_i?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,e1("linearToOutputTexel",t.outputColorSpace),n1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),o=Vc(o),o=qu(o,t),o=Ku(o,t),a=Vc(a),a=qu(a,t),a=Ku(a,t),o=ku(o),a=ku(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=x+m+o,y=x+p+a,w=Du(i,i.VERTEX_SHADER,S),M=Du(i,i.FRAGMENT_SHADER,y);i.attachShader(g,w),i.attachShader(g,M),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function I(R){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(g)||"",F=i.getShaderInfoLog(w)||"",X=i.getShaderInfoLog(M)||"",k=z.trim(),q=F.trim(),te=X.trim(),D=!0,re=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,w,M);else{let ce=Xu(i,w,"vertex"),be=Xu(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+ce+`
`+be)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(q===""||te==="")&&(re=!1);re&&(R.diagnostics={runnable:D,programLog:k,vertexShader:{log:q,prefix:m},fragmentShader:{log:te,prefix:p}})}i.deleteShader(w),i.deleteShader(M),U=new or(i,g),b=r1(i,g)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(g,Qg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=M,this}function E1(s,e,t,n,i,r,o){let a=new Gs,l=new Qc,c=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,u=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,v,R,z,F){let X=z.fog,k=F.geometry,q=b.isMeshStandardMaterial?z.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||q),D=te&&te.mapping===jr?te.image.height:null,re=_[b.type];b.precision!==null&&(u=i.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let ce=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,be=ce!==void 0?ce.length:0,De=0;k.morphAttributes.position!==void 0&&(De=1),k.morphAttributes.normal!==void 0&&(De=2),k.morphAttributes.color!==void 0&&(De=3);let ht,mt,He,W;if(re){let Ze=jn[re];ht=Ze.vertexShader,mt=Ze.fragmentShader}else ht=b.vertexShader,mt=b.fragmentShader,l.update(b),He=l.getVertexShaderID(b),W=l.getFragmentShaderID(b);let Q=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),Ue=F.isInstancedMesh===!0,Se=F.isBatchedMesh===!0,Ke=!!b.map,Dt=!!b.matcap,C=!!te,_t=!!b.aoMap,Oe=!!b.lightMap,Ce=!!b.bumpMap,me=!!b.normalMap,gt=!!b.displacementMap,_e=!!b.emissiveMap,Be=!!b.metalnessMap,Ot=!!b.roughnessMap,Mt=b.anisotropy>0,N=b.clearcoat>0,E=b.dispersion>0,$=b.iridescence>0,K=b.sheen>0,V=b.transmission>0,G=Mt&&!!b.anisotropyMap,ve=N&&!!b.clearcoatMap,ne=N&&!!b.clearcoatNormalMap,ge=N&&!!b.clearcoatRoughnessMap,ye=$&&!!b.iridescenceMap,Z=$&&!!b.iridescenceThicknessMap,le=K&&!!b.sheenColorMap,Ie=K&&!!b.sheenRoughnessMap,xe=!!b.specularMap,oe=!!b.specularColorMap,$e=!!b.specularIntensityMap,P=V&&!!b.transmissionMap,ee=V&&!!b.thicknessMap,ie=!!b.gradientMap,de=!!b.alphaMap,j=b.alphaTest>0,Y=!!b.alphaHash,pe=!!b.extensions,Pe=_i;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pe=s.toneMapping);let dt={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:ht,fragmentShader:mt,defines:b.defines,customVertexShaderID:He,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Se,batchingColor:Se&&F._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&F.instanceColor!==null,instancingMorph:Ue&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Bt,alphaToCoverage:!!b.alphaToCoverage,map:Ke,matcap:Dt,envMap:C,envMapMode:C&&te.mapping,envMapCubeUVHeight:D,aoMap:_t,lightMap:Oe,bumpMap:Ce,normalMap:me,displacementMap:f&&gt,emissiveMap:_e,normalMapObjectSpace:me&&b.normalMapType===pu,normalMapTangentSpace:me&&b.normalMapType===Cc,metalnessMap:Be,roughnessMap:Ot,anisotropy:Mt,anisotropyMap:G,clearcoat:N,clearcoatMap:ve,clearcoatNormalMap:ne,clearcoatRoughnessMap:ge,dispersion:E,iridescence:$,iridescenceMap:ye,iridescenceThicknessMap:Z,sheen:K,sheenColorMap:le,sheenRoughnessMap:Ie,specularMap:xe,specularColorMap:oe,specularIntensityMap:$e,transmission:V,transmissionMap:P,thicknessMap:ee,gradientMap:ie,opaque:b.transparent===!1&&b.blending===Qi&&b.alphaToCoverage===!1,alphaMap:de,alphaTest:j,alphaHash:Y,combine:b.combine,mapUv:Ke&&g(b.map.channel),aoMapUv:_t&&g(b.aoMap.channel),lightMapUv:Oe&&g(b.lightMap.channel),bumpMapUv:Ce&&g(b.bumpMap.channel),normalMapUv:me&&g(b.normalMap.channel),displacementMapUv:gt&&g(b.displacementMap.channel),emissiveMapUv:_e&&g(b.emissiveMap.channel),metalnessMapUv:Be&&g(b.metalnessMap.channel),roughnessMapUv:Ot&&g(b.roughnessMap.channel),anisotropyMapUv:G&&g(b.anisotropyMap.channel),clearcoatMapUv:ve&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&g(b.sheenRoughnessMap.channel),specularMapUv:xe&&g(b.specularMap.channel),specularColorMapUv:oe&&g(b.specularColorMap.channel),specularIntensityMapUv:$e&&g(b.specularIntensityMap.channel),transmissionMapUv:P&&g(b.transmissionMap.channel),thicknessMapUv:ee&&g(b.thicknessMap.channel),alphaMapUv:de&&g(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(me||Mt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Ke||de),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:De,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Ke&&b.map.isVideoTexture===!0&&qe.getTransfer(b.map.colorSpace)===tt,decodeVideoTextureEmissive:_e&&b.emissiveMap.isVideoTexture===!0&&qe.getTransfer(b.emissiveMap.colorSpace)===tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Lt,flipSided:b.side===Ht,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:pe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&b.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function p(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)v.push(R),v.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(x(v,b),S(v,b),v.push(s.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function x(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function S(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let v=_[b.type],R;if(v){let z=jn[v];R=Nu.clone(z.uniforms)}else R=b.uniforms;return R}function w(b,v){let R;for(let z=0,F=h.length;z<F;z++){let X=h[z];if(X.cacheKey===v){R=X,++R.usedTimes;break}}return R===void 0&&(R=new _1(s,v,b,r),h.push(R)),R}function M(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:I,programs:h,dispose:U}}function y1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function x1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Yu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,f,u,_,g,m){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},s[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=g,p.group=m),e++,p}function a(d,f,u,_,g,m){let p=o(d,f,u,_,g,m);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):t.push(p)}function l(d,f,u,_,g,m){let p=o(d,f,u,_,g,m);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||x1),n.length>1&&n.sort(f||Yu),i.length>1&&i.sort(f||Yu)}function h(){for(let d=e,f=s.length;d<f;d++){let u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function T1(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Vu,s.set(n,[o])):i>=r.length?(o=new Vu,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function v1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ee};break;case"SpotLight":t={position:new A,direction:new A,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new A,halfWidth:new A,halfHeight:new A};break}return s[e.id]=t,t}}}function S1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function N1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function M1(s){let e=new v1,t=S1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let i=new A,r=new Je,o=new Je;function a(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,_=0,g=0,m=0,p=0,x=0,S=0,y=0,w=0,M=0,I=0;c.sort(N1);for(let b=0,v=c.length;b<v;b++){let R=c[b],z=R.color,F=R.intensity,X=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*F,d+=z.g*F,f+=z.b*F;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],F);I++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,D=t.get(R);D.shadowIntensity=te.intensity,D.shadowBias=te.bias,D.shadowNormalBias=te.normalBias,D.shadowRadius=te.radius,D.shadowMapSize=te.mapSize,n.directionalShadow[u]=D,n.directionalShadowMap[u]=k,n.directionalShadowMatrix[u]=R.shadow.matrix,x++}n.directional[u]=q,u++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(z).multiplyScalar(F),q.distance=X,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[g]=q;let te=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,te.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[g]=te.matrix,R.castShadow){let D=t.get(R);D.shadowIntensity=te.intensity,D.shadowBias=te.bias,D.shadowNormalBias=te.normalBias,D.shadowRadius=te.radius,D.shadowMapSize=te.mapSize,n.spotShadow[g]=D,n.spotShadowMap[g]=k,y++}g++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(z).multiplyScalar(F),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=q,m++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let te=R.shadow,D=t.get(R);D.shadowIntensity=te.intensity,D.shadowBias=te.bias,D.shadowNormalBias=te.normalBias,D.shadowRadius=te.radius,D.shadowMapSize=te.mapSize,D.shadowCameraNear=te.camera.near,D.shadowCameraFar=te.camera.far,n.pointShadow[_]=D,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=R.shadow.matrix,S++}n.point[_]=q,_++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(F),q.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=q,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==u||U.pointLength!==_||U.spotLength!==g||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==x||U.numPointShadows!==S||U.numSpotShadows!==y||U.numSpotMaps!==w||U.numLightProbes!==I)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=I,U.directionalLength=u,U.pointLength=_,U.spotLength=g,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=x,U.numPointShadows=S,U.numSpotShadows=y,U.numSpotMaps=w,U.numLightProbes=I,n.version=b1++)}function l(c,h){let d=0,f=0,u=0,_=0,g=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let S=c[p];if(S.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(S.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(S.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Qu(s){let e=new M1(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function w1(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Qu(s),e.set(i,[a])):r>=o.length?(a=new Qu(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function C1(s,e,t){let n=new Ws,i=new Te,r=new Te,o=new je,a=new jo({depthPacking:fu}),l=new Ho,c={},h=t.maxTextureSize,d={[An]:Ht,[Ht]:An,[Lt]:Lt},f=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:A1,fragmentShader:I1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let _=new st;_.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new St(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let p=this.type;this.render=function(M,I,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let b=s.getRenderTarget(),v=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),z=s.state;z.setBlending(mi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=p!==Qn&&this.type===Qn,X=p===Qn&&this.type!==Qn;for(let k=0,q=M.length;k<q;k++){let te=M[k],D=te.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let re=D.getFrameExtents();if(i.multiply(re),r.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/re.x),i.x=r.x*re.x,D.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/re.y),i.y=r.y*re.y,D.mapSize.y=r.y)),D.map===null||F===!0||X===!0){let be=this.type!==Qn?{minFilter:$t,magFilter:$t}:{};D.map!==null&&D.map.dispose(),D.map=new Xn(i.x,i.y,be),D.map.texture.name=te.name+".shadowMap",D.camera.updateProjectionMatrix()}s.setRenderTarget(D.map),s.clear();let ce=D.getViewportCount();for(let be=0;be<ce;be++){let De=D.getViewport(be);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),z.viewport(o),D.updateMatrices(te,be),n=D.getFrustum(),y(I,U,D.camera,te,this.type)}D.isPointLightShadow!==!0&&this.type===Qn&&x(D,U),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,v,R)};function x(M,I){let U=e.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Xn(i.x,i.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(I,null,U,f,g,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(I,null,U,u,g,null)}function S(M,I,U,b){let v=null,R=U.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)v=R;else if(v=U.isPointLight===!0?l:a,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let z=v.uuid,F=I.uuid,X=c[z];X===void 0&&(X={},c[z]=X);let k=X[F];k===void 0&&(k=v.clone(),X[F]=k,I.addEventListener("dispose",w)),v=k}if(v.visible=I.visible,v.wireframe=I.wireframe,b===Qn?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:d[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let z=s.properties.get(v);z.light=U}return v}function y(M,I,U,b,v){if(M.visible===!1)return;if(M.layers.test(I.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===Qn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,M.matrixWorld);let F=e.update(M),X=M.material;if(Array.isArray(X)){let k=F.groups;for(let q=0,te=k.length;q<te;q++){let D=k[q],re=X[D.materialIndex];if(re&&re.visible){let ce=S(M,re,b,v);M.onBeforeShadow(s,M,I,U,F,ce,D),s.renderBufferDirect(U,null,F,ce,M,D),M.onAfterShadow(s,M,I,U,F,ce,D)}}}else if(X.visible){let k=S(M,X,b,v);M.onBeforeShadow(s,M,I,U,F,k,null),s.renderBufferDirect(U,null,F,k,M,null),M.onAfterShadow(s,M,I,U,F,k,null)}}let z=M.children;for(let F=0,X=z.length;F<X;F++)y(z[F],I,U,b,v)}function w(M){M.target.removeEventListener("dispose",w);for(let U in c){let b=c[U],v=M.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}function U1(s,e){function t(){let P=!1,ee=new je,ie=null,de=new je(0,0,0,0);return{setMask:function(j){ie!==j&&!P&&(s.colorMask(j,j,j,j),ie=j)},setLocked:function(j){P=j},setClear:function(j,Y,pe,Pe,dt){dt===!0&&(j*=Pe,Y*=Pe,pe*=Pe),ee.set(j,Y,pe,Pe),de.equals(ee)===!1&&(s.clearColor(j,Y,pe,Pe),de.copy(ee))},reset:function(){P=!1,ie=null,de.set(-1,0,0,0)}}}function n(){let P=!1,ee=!1,ie=null,de=null,j=null;return{setReversed:function(Y){if(ee!==Y){let pe=e.get("EXT_clip_control");Y?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),ee=Y;let Pe=j;j=null,this.setClear(Pe)}},getReversed:function(){return ee},setTest:function(Y){Y?Q(s.DEPTH_TEST):ue(s.DEPTH_TEST)},setMask:function(Y){ie!==Y&&!P&&(s.depthMask(Y),ie=Y)},setFunc:function(Y){if(ee&&(Y=R1[Y]),de!==Y){switch(Y){case aa:s.depthFunc(s.NEVER);break;case la:s.depthFunc(s.ALWAYS);break;case ca:s.depthFunc(s.LESS);break;case ji:s.depthFunc(s.LEQUAL);break;case ha:s.depthFunc(s.EQUAL);break;case da:s.depthFunc(s.GEQUAL);break;case ua:s.depthFunc(s.GREATER);break;case fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=Y}},setLocked:function(Y){P=Y},setClear:function(Y){j!==Y&&(ee&&(Y=1-Y),s.clearDepth(Y),j=Y)},reset:function(){P=!1,ie=null,de=null,j=null,ee=!1}}}function i(){let P=!1,ee=null,ie=null,de=null,j=null,Y=null,pe=null,Pe=null,dt=null;return{setTest:function(Ze){P||(Ze?Q(s.STENCIL_TEST):ue(s.STENCIL_TEST))},setMask:function(Ze){ee!==Ze&&!P&&(s.stencilMask(Ze),ee=Ze)},setFunc:function(Ze,ii,Bn){(ie!==Ze||de!==ii||j!==Bn)&&(s.stencilFunc(Ze,ii,Bn),ie=Ze,de=ii,j=Bn)},setOp:function(Ze,ii,Bn){(Y!==Ze||pe!==ii||Pe!==Bn)&&(s.stencilOp(Ze,ii,Bn),Y=Ze,pe=ii,Pe=Bn)},setLocked:function(Ze){P=Ze},setClear:function(Ze){dt!==Ze&&(s.clearStencil(Ze),dt=Ze)},reset:function(){P=!1,ee=null,ie=null,de=null,j=null,Y=null,pe=null,Pe=null,dt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,u=[],_=null,g=!1,m=null,p=null,x=null,S=null,y=null,w=null,M=null,I=new Ee(0,0,0),U=0,b=!1,v=null,R=null,z=null,F=null,X=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,te=0,D=s.getParameter(s.VERSION);D.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(D)[1]),q=te>=1):D.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),q=te>=2);let re=null,ce={},be=s.getParameter(s.SCISSOR_BOX),De=s.getParameter(s.VIEWPORT),ht=new je().fromArray(be),mt=new je().fromArray(De);function He(P,ee,ie,de){let j=new Uint8Array(4),Y=s.createTexture();s.bindTexture(P,Y),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pe=0;pe<ie;pe++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,j):s.texImage2D(ee+pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,j);return Y}let W={};W[s.TEXTURE_2D]=He(s.TEXTURE_2D,s.TEXTURE_2D,1),W[s.TEXTURE_CUBE_MAP]=He(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[s.TEXTURE_2D_ARRAY]=He(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),W[s.TEXTURE_3D]=He(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),o.setFunc(ji),Ce(!1),me(mc),Q(s.CULL_FACE),_t(mi);function Q(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function ue(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Ue(P,ee){return d[P]!==ee?(s.bindFramebuffer(P,ee),d[P]=ee,P===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ee),P===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function Se(P,ee){let ie=u,de=!1;if(P){ie=f.get(ee),ie===void 0&&(ie=[],f.set(ee,ie));let j=P.textures;if(ie.length!==j.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let Y=0,pe=j.length;Y<pe;Y++)ie[Y]=s.COLOR_ATTACHMENT0+Y;ie.length=j.length,de=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,de=!0);de&&s.drawBuffers(ie)}function Ke(P){return _!==P?(s.useProgram(P),_=P,!0):!1}let Dt={[Pi]:s.FUNC_ADD,[Ld]:s.FUNC_SUBTRACT,[Fd]:s.FUNC_REVERSE_SUBTRACT};Dt[Dd]=s.MIN,Dt[Gd]=s.MAX;let C={[Xd]:s.ZERO,[qd]:s.ONE,[Kd]:s.SRC_COLOR,[Do]:s.SRC_ALPHA,[jd]:s.SRC_ALPHA_SATURATE,[Vd]:s.DST_COLOR,[Wd]:s.DST_ALPHA,[kd]:s.ONE_MINUS_SRC_COLOR,[Go]:s.ONE_MINUS_SRC_ALPHA,[Qd]:s.ONE_MINUS_DST_COLOR,[Yd]:s.ONE_MINUS_DST_ALPHA,[Hd]:s.CONSTANT_COLOR,[Zd]:s.ONE_MINUS_CONSTANT_COLOR,[eu]:s.CONSTANT_ALPHA,[tu]:s.ONE_MINUS_CONSTANT_ALPHA};function _t(P,ee,ie,de,j,Y,pe,Pe,dt,Ze){if(P===mi){g===!0&&(ue(s.BLEND),g=!1);return}if(g===!1&&(Q(s.BLEND),g=!0),P!==Bd){if(P!==m||Ze!==b){if((p!==Pi||y!==Pi)&&(s.blendEquation(s.FUNC_ADD),p=Pi,y=Pi),Ze)switch(P){case Qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gc:s.blendFunc(s.ONE,s.ONE);break;case Ec:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ec:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}x=null,S=null,w=null,M=null,I.set(0,0,0),U=0,m=P,b=Ze}return}j=j||ee,Y=Y||ie,pe=pe||de,(ee!==p||j!==y)&&(s.blendEquationSeparate(Dt[ee],Dt[j]),p=ee,y=j),(ie!==x||de!==S||Y!==w||pe!==M)&&(s.blendFuncSeparate(C[ie],C[de],C[Y],C[pe]),x=ie,S=de,w=Y,M=pe),(Pe.equals(I)===!1||dt!==U)&&(s.blendColor(Pe.r,Pe.g,Pe.b,dt),I.copy(Pe),U=dt),m=P,b=!1}function Oe(P,ee){P.side===Lt?ue(s.CULL_FACE):Q(s.CULL_FACE);let ie=P.side===Ht;ee&&(ie=!ie),Ce(ie),P.blending===Qi&&P.transparent===!1?_t(mi):_t(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let de=P.stencilWrite;a.setTest(de),de&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_e(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(P){v!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),v=P)}function me(P){P!==zd?(Q(s.CULL_FACE),P!==R&&(P===mc?s.cullFace(s.BACK):P===$d?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ue(s.CULL_FACE),R=P}function gt(P){P!==z&&(q&&s.lineWidth(P),z=P)}function _e(P,ee,ie){P?(Q(s.POLYGON_OFFSET_FILL),(F!==ee||X!==ie)&&(s.polygonOffset(ee,ie),F=ee,X=ie)):ue(s.POLYGON_OFFSET_FILL)}function Be(P){P?Q(s.SCISSOR_TEST):ue(s.SCISSOR_TEST)}function Ot(P){P===void 0&&(P=s.TEXTURE0+k-1),re!==P&&(s.activeTexture(P),re=P)}function Mt(P,ee,ie){ie===void 0&&(re===null?ie=s.TEXTURE0+k-1:ie=re);let de=ce[ie];de===void 0&&(de={type:void 0,texture:void 0},ce[ie]=de),(de.type!==P||de.texture!==ee)&&(re!==ie&&(s.activeTexture(ie),re=ie),s.bindTexture(P,ee||W[P]),de.type=P,de.texture=ee)}function N(){let P=ce[re];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{s.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function V(){try{s.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{s.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ne(){try{s.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ge(){try{s.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{s.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{s.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function le(P){ht.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),ht.copy(P))}function Ie(P){mt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),mt.copy(P))}function xe(P,ee){let ie=c.get(ee);ie===void 0&&(ie=new WeakMap,c.set(ee,ie));let de=ie.get(P);de===void 0&&(de=s.getUniformBlockIndex(ee,P.name),ie.set(P,de))}function oe(P,ee){let de=c.get(ee).get(P);l.get(ee)!==de&&(s.uniformBlockBinding(ee,de,P.__bindingPointIndex),l.set(ee,de))}function $e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},re=null,ce={},d={},f=new WeakMap,u=[],_=null,g=!1,m=null,p=null,x=null,S=null,y=null,w=null,M=null,I=new Ee(0,0,0),U=0,b=!1,v=null,R=null,z=null,F=null,X=null,ht.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ue,bindFramebuffer:Ue,drawBuffers:Se,useProgram:Ke,setBlending:_t,setMaterial:Oe,setFlipSided:Ce,setCullFace:me,setLineWidth:gt,setPolygonOffset:_e,setScissorTest:Be,activeTexture:Ot,bindTexture:Mt,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:ye,texImage3D:Z,updateUBOMapping:xe,uniformBlockBinding:oe,texStorage2D:ne,texStorage3D:ge,texSubImage2D:K,texSubImage3D:V,compressedTexSubImage2D:G,compressedTexSubImage3D:ve,scissor:le,viewport:Ie,reset:$e}}function P1(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,E){return u?new OffscreenCanvas(N,E):Ls("canvas")}function g(N,E,$){let K=1,V=Mt(N);if((V.width>$||V.height>$)&&(K=$/Math.max(V.width,V.height)),K<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let G=Math.floor(K*V.width),ve=Math.floor(K*V.height);d===void 0&&(d=_(G,ve));let ne=E?_(G,ve):d;return ne.width=G,ne.height=ve,ne.getContext("2d").drawImage(N,0,0,G,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+G+"x"+ve+")."),ne}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){s.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(N,E,$,K,V=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let G=E;if(E===s.RED&&($===s.FLOAT&&(G=s.R32F),$===s.HALF_FLOAT&&(G=s.R16F),$===s.UNSIGNED_BYTE&&(G=s.R8)),E===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(G=s.R8UI),$===s.UNSIGNED_SHORT&&(G=s.R16UI),$===s.UNSIGNED_INT&&(G=s.R32UI),$===s.BYTE&&(G=s.R8I),$===s.SHORT&&(G=s.R16I),$===s.INT&&(G=s.R32I)),E===s.RG&&($===s.FLOAT&&(G=s.RG32F),$===s.HALF_FLOAT&&(G=s.RG16F),$===s.UNSIGNED_BYTE&&(G=s.RG8)),E===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(G=s.RG8UI),$===s.UNSIGNED_SHORT&&(G=s.RG16UI),$===s.UNSIGNED_INT&&(G=s.RG32UI),$===s.BYTE&&(G=s.RG8I),$===s.SHORT&&(G=s.RG16I),$===s.INT&&(G=s.RG32I)),E===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(G=s.RGB8UI),$===s.UNSIGNED_SHORT&&(G=s.RGB16UI),$===s.UNSIGNED_INT&&(G=s.RGB32UI),$===s.BYTE&&(G=s.RGB8I),$===s.SHORT&&(G=s.RGB16I),$===s.INT&&(G=s.RGB32I)),E===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(G=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(G=s.RGBA16UI),$===s.UNSIGNED_INT&&(G=s.RGBA32UI),$===s.BYTE&&(G=s.RGBA8I),$===s.SHORT&&(G=s.RGBA16I),$===s.INT&&(G=s.RGBA32I)),E===s.RGB&&($===s.UNSIGNED_INT_5_9_9_9_REV&&(G=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(G=s.R11F_G11F_B10F)),E===s.RGBA){let ve=V?vr:qe.getTransfer(K);$===s.FLOAT&&(G=s.RGBA32F),$===s.HALF_FLOAT&&(G=s.RGBA16F),$===s.UNSIGNED_BYTE&&(G=ve===tt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function y(N,E){let $;return N?E===null||E===Li||E===tr?$=s.DEPTH24_STENCIL8:E===En?$=s.DEPTH32F_STENCIL8:E===Zs&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Li||E===tr?$=s.DEPTH_COMPONENT24:E===En?$=s.DEPTH_COMPONENT32F:E===Zs&&($=s.DEPTH_COMPONENT16),$}function w(N,E){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==$t&&N.minFilter!==Vt?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function M(N){let E=N.target;E.removeEventListener("dispose",M),U(E),E.isVideoTexture&&h.delete(E)}function I(N){let E=N.target;E.removeEventListener("dispose",I),v(E)}function U(N){let E=n.get(N);if(E.__webglInit===void 0)return;let $=N.source,K=f.get($);if(K){let V=K[E.__cacheKey];V.usedTimes--,V.usedTimes===0&&b(N),Object.keys(K).length===0&&f.delete($)}n.remove(N)}function b(N){let E=n.get(N);s.deleteTexture(E.__webglTexture);let $=N.source,K=f.get($);delete K[E.__cacheKey],o.memory.textures--}function v(N){let E=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let V=0;V<E.__webglFramebuffer[K].length;V++)s.deleteFramebuffer(E.__webglFramebuffer[K][V]);else s.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)s.deleteFramebuffer(E.__webglFramebuffer[K]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let $=N.textures;for(let K=0,V=$.length;K<V;K++){let G=n.get($[K]);G.__webglTexture&&(s.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove($[K])}n.remove(N)}let R=0;function z(){R=0}function F(){let N=R;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),R+=1,N}function X(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function k(N,E){let $=n.get(N);if(N.isVideoTexture&&Be(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let K=N.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W($,N,E);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+E)}function q(N,E){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){W($,N,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+E)}function te(N,E){let $=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){W($,N,E);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+E)}function D(N,E){let $=n.get(N);if(N.version>0&&$.__version!==N.version){Q($,N,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+E)}let re={[Dn]:s.REPEAT,[Ln]:s.CLAMP_TO_EDGE,[$s]:s.MIRRORED_REPEAT},ce={[$t]:s.NEAREST,[ga]:s.NEAREST_MIPMAP_NEAREST,[ds]:s.NEAREST_MIPMAP_LINEAR,[Vt]:s.LINEAR,[Hs]:s.LINEAR_MIPMAP_NEAREST,[Pn]:s.LINEAR_MIPMAP_LINEAR},be={[mu]:s.NEVER,[Tu]:s.ALWAYS,[_u]:s.LESS,[Rc]:s.LEQUAL,[gu]:s.EQUAL,[xu]:s.GEQUAL,[Eu]:s.GREATER,[yu]:s.NOTEQUAL};function De(N,E){if(E.type===En&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Vt||E.magFilter===Hs||E.magFilter===ds||E.magFilter===Pn||E.minFilter===Vt||E.minFilter===Hs||E.minFilter===ds||E.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,re[E.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,re[E.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,re[E.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,ce[E.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,ce[E.minFilter]),E.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$t||E.minFilter!==ds&&E.minFilter!==Pn||E.type===En&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ht(N,E){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",M));let K=E.source,V=f.get(K);V===void 0&&(V={},f.set(K,V));let G=X(E);if(G!==N.__cacheKey){V[G]===void 0&&(V[G]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),V[G].usedTimes++;let ve=V[N.__cacheKey];ve!==void 0&&(V[N.__cacheKey].usedTimes--,ve.usedTimes===0&&b(E)),N.__cacheKey=G,N.__webglTexture=V[G].texture}return $}function mt(N,E,$){return Math.floor(Math.floor(N/$)/E)}function He(N,E,$,K){let G=N.updateRanges;if(G.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,$,K,E.data);else{G.sort((Z,le)=>Z.start-le.start);let ve=0;for(let Z=1;Z<G.length;Z++){let le=G[ve],Ie=G[Z],xe=le.start+le.count,oe=mt(Ie.start,E.width,4),$e=mt(le.start,E.width,4);Ie.start<=xe+1&&oe===$e&&mt(Ie.start+Ie.count-1,E.width,4)===oe?le.count=Math.max(le.count,Ie.start+Ie.count-le.start):(++ve,G[ve]=Ie)}G.length=ve+1;let ne=s.getParameter(s.UNPACK_ROW_LENGTH),ge=s.getParameter(s.UNPACK_SKIP_PIXELS),ye=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Z=0,le=G.length;Z<le;Z++){let Ie=G[Z],xe=Math.floor(Ie.start/4),oe=Math.ceil(Ie.count/4),$e=xe%E.width,P=Math.floor(xe/E.width),ee=oe,ie=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,$e),s.pixelStorei(s.UNPACK_SKIP_ROWS,P),t.texSubImage2D(s.TEXTURE_2D,0,$e,P,ee,ie,$,K,E.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ne),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ge),s.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function W(N,E,$){let K=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=s.TEXTURE_3D);let V=ht(N,E),G=E.source;t.bindTexture(K,N.__webglTexture,s.TEXTURE0+$);let ve=n.get(G);if(G.version!==ve.__version||V===!0){t.activeTexture(s.TEXTURE0+$);let ne=qe.getPrimaries(qe.workingColorSpace),ge=E.colorSpace===gi?null:qe.getPrimaries(E.colorSpace),ye=E.colorSpace===gi||ne===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Z=g(E.image,!1,i.maxTextureSize);Z=Ot(E,Z);let le=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),xe=S(E.internalFormat,le,Ie,E.colorSpace,E.isVideoTexture);De(K,E);let oe,$e=E.mipmaps,P=E.isVideoTexture!==!0,ee=ve.__version===void 0||V===!0,ie=G.dataReady,de=w(E,Z);if(E.isDepthTexture)xe=y(E.format===nr,E.type),ee&&(P?t.texStorage2D(s.TEXTURE_2D,1,xe,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,xe,Z.width,Z.height,0,le,Ie,null));else if(E.isDataTexture)if($e.length>0){P&&ee&&t.texStorage2D(s.TEXTURE_2D,de,xe,$e[0].width,$e[0].height);for(let j=0,Y=$e.length;j<Y;j++)oe=$e[j],P?ie&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,oe.width,oe.height,le,Ie,oe.data):t.texImage2D(s.TEXTURE_2D,j,xe,oe.width,oe.height,0,le,Ie,oe.data);E.generateMipmaps=!1}else P?(ee&&t.texStorage2D(s.TEXTURE_2D,de,xe,Z.width,Z.height),ie&&He(E,Z,le,Ie)):t.texImage2D(s.TEXTURE_2D,0,xe,Z.width,Z.height,0,le,Ie,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){P&&ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,xe,$e[0].width,$e[0].height,Z.depth);for(let j=0,Y=$e.length;j<Y;j++)if(oe=$e[j],E.format!==pn)if(le!==null)if(P){if(ie)if(E.layerUpdates.size>0){let pe=Bc(oe.width,oe.height,E.format,E.type);for(let Pe of E.layerUpdates){let dt=oe.data.subarray(Pe*pe/oe.data.BYTES_PER_ELEMENT,(Pe+1)*pe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,Pe,oe.width,oe.height,1,le,dt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,oe.width,oe.height,Z.depth,le,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,xe,oe.width,oe.height,Z.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,oe.width,oe.height,Z.depth,le,Ie,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,xe,oe.width,oe.height,Z.depth,0,le,Ie,oe.data)}else{P&&ee&&t.texStorage2D(s.TEXTURE_2D,de,xe,$e[0].width,$e[0].height);for(let j=0,Y=$e.length;j<Y;j++)oe=$e[j],E.format!==pn?le!==null?P?ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,oe.width,oe.height,le,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,j,xe,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?ie&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,oe.width,oe.height,le,Ie,oe.data):t.texImage2D(s.TEXTURE_2D,j,xe,oe.width,oe.height,0,le,Ie,oe.data)}else if(E.isDataArrayTexture)if(P){if(ee&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,xe,Z.width,Z.height,Z.depth),ie)if(E.layerUpdates.size>0){let j=Bc(Z.width,Z.height,E.format,E.type);for(let Y of E.layerUpdates){let pe=Z.data.subarray(Y*j/Z.data.BYTES_PER_ELEMENT,(Y+1)*j/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,Z.width,Z.height,1,le,Ie,pe)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,Ie,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,xe,Z.width,Z.height,Z.depth,0,le,Ie,Z.data);else if(E.isData3DTexture)P?(ee&&t.texStorage3D(s.TEXTURE_3D,de,xe,Z.width,Z.height,Z.depth),ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,Ie,Z.data)):t.texImage3D(s.TEXTURE_3D,0,xe,Z.width,Z.height,Z.depth,0,le,Ie,Z.data);else if(E.isFramebufferTexture){if(ee)if(P)t.texStorage2D(s.TEXTURE_2D,de,xe,Z.width,Z.height);else{let j=Z.width,Y=Z.height;for(let pe=0;pe<de;pe++)t.texImage2D(s.TEXTURE_2D,pe,xe,j,Y,0,le,Ie,null),j>>=1,Y>>=1}}else if($e.length>0){if(P&&ee){let j=Mt($e[0]);t.texStorage2D(s.TEXTURE_2D,de,xe,j.width,j.height)}for(let j=0,Y=$e.length;j<Y;j++)oe=$e[j],P?ie&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,le,Ie,oe):t.texImage2D(s.TEXTURE_2D,j,xe,le,Ie,oe);E.generateMipmaps=!1}else if(P){if(ee){let j=Mt(Z);t.texStorage2D(s.TEXTURE_2D,de,xe,j.width,j.height)}ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,Ie,Z)}else t.texImage2D(s.TEXTURE_2D,0,xe,le,Ie,Z);m(E)&&p(K),ve.__version=G.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Q(N,E,$){if(E.image.length!==6)return;let K=ht(N,E),V=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+$);let G=n.get(V);if(V.version!==G.__version||K===!0){t.activeTexture(s.TEXTURE0+$);let ve=qe.getPrimaries(qe.workingColorSpace),ne=E.colorSpace===gi?null:qe.getPrimaries(E.colorSpace),ge=E.colorSpace===gi||ve===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ye=E.isCompressedTexture||E.image[0].isCompressedTexture,Z=E.image[0]&&E.image[0].isDataTexture,le=[];for(let Y=0;Y<6;Y++)!ye&&!Z?le[Y]=g(E.image[Y],!0,i.maxCubemapSize):le[Y]=Z?E.image[Y].image:E.image[Y],le[Y]=Ot(E,le[Y]);let Ie=le[0],xe=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),$e=S(E.internalFormat,xe,oe,E.colorSpace),P=E.isVideoTexture!==!0,ee=G.__version===void 0||K===!0,ie=V.dataReady,de=w(E,Ie);De(s.TEXTURE_CUBE_MAP,E);let j;if(ye){P&&ee&&t.texStorage2D(s.TEXTURE_CUBE_MAP,de,$e,Ie.width,Ie.height);for(let Y=0;Y<6;Y++){j=le[Y].mipmaps;for(let pe=0;pe<j.length;pe++){let Pe=j[pe];E.format!==pn?xe!==null?P?ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,0,0,Pe.width,Pe.height,xe,Pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,$e,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,0,0,Pe.width,Pe.height,xe,oe,Pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,$e,Pe.width,Pe.height,0,xe,oe,Pe.data)}}}else{if(j=E.mipmaps,P&&ee){j.length>0&&de++;let Y=Mt(le[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,de,$e,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Z){P?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,le[Y].width,le[Y].height,xe,oe,le[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,$e,le[Y].width,le[Y].height,0,xe,oe,le[Y].data);for(let pe=0;pe<j.length;pe++){let dt=j[pe].image[Y].image;P?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,0,0,dt.width,dt.height,xe,oe,dt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,$e,dt.width,dt.height,0,xe,oe,dt.data)}}else{P?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,xe,oe,le[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,$e,xe,oe,le[Y]);for(let pe=0;pe<j.length;pe++){let Pe=j[pe];P?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,0,0,xe,oe,Pe.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,$e,xe,oe,Pe.image[Y])}}}m(E)&&p(s.TEXTURE_CUBE_MAP),G.__version=V.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function ue(N,E,$,K,V,G){let ve=r.convert($.format,$.colorSpace),ne=r.convert($.type),ge=S($.internalFormat,ve,ne,$.colorSpace),ye=n.get(E),Z=n.get($);if(Z.__renderTarget=E,!ye.__hasExternalTextures){let le=Math.max(1,E.width>>G),Ie=Math.max(1,E.height>>G);V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?t.texImage3D(V,G,ge,le,Ie,E.depth,0,ve,ne,null):t.texImage2D(V,G,ge,le,Ie,0,ve,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),_e(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,V,Z.__webglTexture,0,gt(E)):(V===s.TEXTURE_2D||V>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,V,Z.__webglTexture,G),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(N,E,$){if(s.bindRenderbuffer(s.RENDERBUFFER,N),E.depthBuffer){let K=E.depthTexture,V=K&&K.isDepthTexture?K.type:null,G=y(E.stencilBuffer,V),ve=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=gt(E);_e(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,G,E.width,E.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,G,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,G,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,N)}else{let K=E.textures;for(let V=0;V<K.length;V++){let G=K[V],ve=r.convert(G.format,G.colorSpace),ne=r.convert(G.type),ge=S(G.internalFormat,ve,ne,G.colorSpace),ye=gt(E);$&&_e(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,ge,E.width,E.height):_e(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,ge,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ge,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let V=K.__webglTexture,G=gt(E);if(E.depthTexture.format===Bs)_e(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,V,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,V,0);else if(E.depthTexture.format===nr)_e(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,V,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Ke(N){let E=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let K=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){let V=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",V)};K.addEventListener("dispose",V),E.__depthDisposeCallback=V}E.__boundDepthTexture=K}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let K=N.texture.mipmaps;K&&K.length>0?Se(E.__webglFramebuffer[0],N):Se(E.__webglFramebuffer,N)}else if($){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=s.createRenderbuffer(),Ue(E.__webglDepthbuffer[K],N,!1);else{let V=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=E.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,G)}}else{let K=N.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ue(E.__webglDepthbuffer,N,!1);else{let V=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,V,s.RENDERBUFFER,G)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(N,E,$){let K=n.get(N);E!==void 0&&ue(K.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Ke(N)}function C(N){let E=N.texture,$=n.get(N),K=n.get(E);N.addEventListener("dispose",I);let V=N.textures,G=N.isWebGLCubeRenderTarget===!0,ve=V.length>1;if(ve||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=E.version,o.memory.textures++),G){$.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[ne]=[];for(let ge=0;ge<E.mipmaps.length;ge++)$.__webglFramebuffer[ne][ge]=s.createFramebuffer()}else $.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let ne=0;ne<E.mipmaps.length;ne++)$.__webglFramebuffer[ne]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(ve)for(let ne=0,ge=V.length;ne<ge;ne++){let ye=n.get(V[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&_e(N)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ne=0;ne<V.length;ne++){let ge=V[ne];$.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[ne]);let ye=r.convert(ge.format,ge.colorSpace),Z=r.convert(ge.type),le=S(ge.internalFormat,ye,Z,ge.colorSpace,N.isXRRenderTarget===!0),Ie=gt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,le,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,$.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue($.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(G){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),De(s.TEXTURE_CUBE_MAP,E);for(let ne=0;ne<6;ne++)if(E.mipmaps&&E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)ue($.__webglFramebuffer[ne][ge],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge);else ue($.__webglFramebuffer[ne],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ne=0,ge=V.length;ne<ge;ne++){let ye=V[ne],Z=n.get(ye),le=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(le=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),De(le,ye),ue($.__webglFramebuffer,N,ye,s.COLOR_ATTACHMENT0+ne,le,0),m(ye)&&p(le)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ne=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,K.__webglTexture),De(ne,E),E.mipmaps&&E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)ue($.__webglFramebuffer[ge],N,E,s.COLOR_ATTACHMENT0,ne,ge);else ue($.__webglFramebuffer,N,E,s.COLOR_ATTACHMENT0,ne,0);m(E)&&p(ne),t.unbindTexture()}N.depthBuffer&&Ke(N)}function _t(N){let E=N.textures;for(let $=0,K=E.length;$<K;$++){let V=E[$];if(m(V)){let G=x(N),ve=n.get(V).__webglTexture;t.bindTexture(G,ve),p(G),t.unbindTexture()}}}let Oe=[],Ce=[];function me(N){if(N.samples>0){if(_e(N)===!1){let E=N.textures,$=N.width,K=N.height,V=s.COLOR_BUFFER_BIT,G=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(N),ne=E.length>1;if(ne)for(let ye=0;ye<E.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let ge=N.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(V|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(V|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let Z=n.get(E[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Z,0)}s.blitFramebuffer(0,0,$,K,0,0,$,K,V,s.NEAREST),l===!0&&(Oe.length=0,Ce.length=0,Oe.push(s.COLOR_ATTACHMENT0+ye),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Oe.push(G),Ce.push(G),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ce)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<E.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let Z=n.get(E[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,Z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let E=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function gt(N){return Math.min(i.maxSamples,N.samples)}function _e(N){let E=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Be(N){let E=o.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Ot(N,E){let $=N.colorSpace,K=N.format,V=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==Bt&&$!==gi&&(qe.getTransfer($)===tt?(K!==pn||V!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function Mt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=q,this.setTexture3D=te,this.setTextureCube=D,this.rebindTextures=Dt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=_e}function O1(s,e){function t(n,i=gi){let r,o=qe.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===ya)return s.UNSIGNED_SHORT_4_4_4_4;if(n===xa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===vc)return s.BYTE;if(n===Sc)return s.SHORT;if(n===Zs)return s.UNSIGNED_SHORT;if(n===Ea)return s.INT;if(n===Li)return s.UNSIGNED_INT;if(n===En)return s.FLOAT;if(n===er)return s.HALF_FLOAT;if(n===Mc)return s.ALPHA;if(n===wc)return s.RGB;if(n===pn)return s.RGBA;if(n===Bs)return s.DEPTH_COMPONENT;if(n===nr)return s.DEPTH_STENCIL;if(n===Ta)return s.RED;if(n===va)return s.RED_INTEGER;if(n===Ac)return s.RG;if(n===Sa)return s.RG_INTEGER;if(n===ba)return s.RGBA_INTEGER;if(n===Hr||n===Zr||n===eo||n===to)if(o===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Ma||n===wa||n===Aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===Ca||n===Ra)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===Ca)return o===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ra)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ua||n===Pa||n===Oa||n===Ja||n===za||n===$a||n===Ba||n===La||n===Fa||n===Da||n===Ga||n===Xa||n===qa||n===Ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ua)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fa)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xa)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===Wa||n===Ya)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ka)return o===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Qa||n===ja||n===Ha)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function B1(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),S=x.envMap,y=x.envMapRotation;S&&(m.envMap.value=S,ps.copy(y),ps.x*=-1,ps.y*=-1,ps.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4($1.makeRotationFromEuler(ps)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function L1(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){let y=S.program;n.uniformBlockBinding(x,y)}function c(x,S){let y=i[x.id];y===void 0&&(_(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(x,w);let M=e.render.frame;r[x.id]!==M&&(f(x),r[x.id]=M)}function h(x){let S=d();x.__bindingPointIndex=S;let y=s.createBuffer(),w=x.__size,M=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,y),y}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let S=i[x.id],y=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let M=0,I=y.length;M<I;M++){let U=Array.isArray(y[M])?y[M]:[y[M]];for(let b=0,v=U.length;b<v;b++){let R=U[b];if(u(R,M,b,w)===!0){let z=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],X=0;for(let k=0;k<F.length;k++){let q=F[k],te=g(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,z+X,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,X),X+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,S,y,w){let M=x.value,I=S+"_"+y;if(w[I]===void 0)return typeof M=="number"||typeof M=="boolean"?w[I]=M:w[I]=M.clone(),!0;{let U=w[I];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return w[I]=M,!0}else if(U.equals(M)===!1)return U.copy(M),!0}return!1}function _(x){let S=x.uniforms,y=0,w=16;for(let I=0,U=S.length;I<U;I++){let b=Array.isArray(S[I])?S[I]:[S[I]];for(let v=0,R=b.length;v<R;v++){let z=b[v],F=Array.isArray(z.value)?z.value:[z.value];for(let X=0,k=F.length;X<k;X++){let q=F[X],te=g(q),D=y%w,re=D%te.boundary,ce=D+re;y+=re,ce!==0&&w-ce<te.storage&&(y+=w-ce),z.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=te.storage}}}let M=y%w;return M>0&&(y+=w-M),x.__size=y,x.__cache={},this}function g(x){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function m(x){let S=x.target;S.removeEventListener("dispose",m);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var fm,pm,mm,_m,gm,Em,ym,xm,Tm,vm,Sm,bm,Nm,Mm,wm,Am,Im,Cm,Rm,Um,Pm,Om,Jm,zm,$m,Bm,Lm,Fm,Dm,Gm,Xm,qm,Km,km,Wm,Ym,Vm,Qm,jm,Hm,Zm,e0,t0,n0,i0,s0,r0,o0,a0,l0,c0,h0,d0,u0,f0,p0,m0,_0,g0,E0,y0,x0,T0,v0,S0,b0,N0,M0,w0,A0,I0,C0,R0,U0,P0,O0,J0,z0,$0,B0,L0,F0,D0,G0,X0,q0,K0,k0,W0,Y0,V0,Q0,j0,H0,Z0,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,d_,u_,f_,p_,m_,__,g_,E_,y_,x_,T_,v_,S_,b_,N_,M_,w_,A_,I_,C_,R_,U_,P_,O_,J_,z_,$_,B_,L_,F_,D_,G_,X_,q_,K_,Le,se,jn,Za,fs,k_,rr,Au,_s,Fc,Iu,Dc,Gc,Xc,qc,ms,sr,Cu,Z_,nl,Hu,Ou,Zu,ef,tf,Ju,zu,$u,Bu,Lu,kc,Wc,Yc,Kc,or,Qg,jg,Gu,tl,o1,a1,c1,g1,Qc,jc,b1,A1,I1,R1,J1,z1,Hc,Zc,ps,$1,il,Fi=pt(()=>{Lc();Lc();fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,d0=`struct PhysicalMaterial {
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
}`,u0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,e_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`#include <common>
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
}`,y_=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,T_=`#define DISTANCE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`uniform float scale;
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
}`,N_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,A_=`#define LAMBERT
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
}`,I_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,R_=`#define MATCAP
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
}`,U_=`#define NORMAL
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
}`,P_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,J_=`#define PHONG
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
}`,z_=`#define STANDARD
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
}`,$_=`#define STANDARD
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
}`,B_=`#define TOON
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
}`,L_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,D_=`uniform vec3 diffuse;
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
}`,G_=`#include <common>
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
}`,X_=`uniform vec3 color;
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
}`,q_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:fm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:_m,alphatest_fragment:gm,alphatest_pars_fragment:Em,aomap_fragment:ym,aomap_pars_fragment:xm,batching_pars_vertex:Tm,batching_vertex:vm,begin_vertex:Sm,beginnormal_vertex:bm,bsdfs:Nm,iridescence_fragment:Mm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Rm,color_fragment:Um,color_pars_fragment:Pm,color_pars_vertex:Om,color_vertex:Jm,common:zm,cube_uv_reflection_fragment:$m,defaultnormal_vertex:Bm,displacementmap_pars_vertex:Lm,displacementmap_vertex:Fm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Gm,colorspace_fragment:Xm,colorspace_pars_fragment:qm,envmap_fragment:Km,envmap_common_pars_fragment:km,envmap_pars_fragment:Wm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:r0,envmap_vertex:Vm,fog_vertex:Qm,fog_pars_vertex:jm,fog_fragment:Hm,fog_pars_fragment:Zm,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:o0,lights_toon_pars_fragment:a0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:h0,lights_physical_pars_fragment:d0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:E0,map_fragment:y0,map_pars_fragment:x0,map_particle_fragment:T0,map_particle_pars_fragment:v0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:b0,morphinstance_vertex:N0,morphcolor_vertex:M0,morphnormal_vertex:w0,morphtarget_pars_vertex:A0,morphtarget_vertex:I0,normal_fragment_begin:C0,normal_fragment_maps:R0,normal_pars_fragment:U0,normal_pars_vertex:P0,normal_vertex:O0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:L0,opaque_fragment:F0,packing:D0,premultiplied_alpha_fragment:G0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:K0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:V0,shadowmap_vertex:Q0,shadowmask_pars_fragment:j0,skinbase_vertex:H0,skinning_pars_vertex:Z0,skinning_vertex:e_,skinnormal_vertex:t_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:r_,transmission_fragment:o_,transmission_pars_fragment:a_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:h_,worldpos_vertex:d_,background_vert:u_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:__,cube_frag:g_,depth_vert:E_,depth_frag:y_,distanceRGBA_vert:x_,distanceRGBA_frag:T_,equirect_vert:v_,equirect_frag:S_,linedashed_vert:b_,linedashed_frag:N_,meshbasic_vert:M_,meshbasic_frag:w_,meshlambert_vert:A_,meshlambert_frag:I_,meshmatcap_vert:C_,meshmatcap_frag:R_,meshnormal_vert:U_,meshnormal_frag:P_,meshphong_vert:O_,meshphong_frag:J_,meshphysical_vert:z_,meshphysical_frag:$_,meshtoon_vert:B_,meshtoon_frag:L_,points_vert:F_,points_frag:D_,shadow_vert:G_,shadow_frag:X_,sprite_vert:q_,sprite_frag:K_},se={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},jn={basic:{uniforms:Kt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Kt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Kt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Kt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Kt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Kt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Kt([se.points,se.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Kt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Kt([se.common,se.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Kt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Kt([se.sprite,se.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:Kt([se.common,se.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:Kt([se.lights,se.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};jn.physical={uniforms:Kt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};Za={r:0,b:0,g:0},fs=new In,k_=new Je;rr=4,Au=[.125,.215,.35,.446,.526,.582],_s=20,Fc=new as,Iu=new Ee,Dc=null,Gc=0,Xc=0,qc=!1,ms=(1+Math.sqrt(5))/2,sr=1/ms,Cu=[new A(-ms,sr,0),new A(ms,sr,0),new A(-sr,0,ms),new A(sr,0,ms),new A(0,ms,-sr),new A(0,ms,sr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Z_=new A,nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Z_}=r;Dc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Gc,Xc),this._renderer.xr.enabled=qc,e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Xc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:er,format:pn,colorSpace:Bt,depthBuffer:!1},i=Ru(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(r)),this._blurMaterial=tg(r,e,t)}return i}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,Fc)}_sceneToCubeUV(e,t,n,i,r){let l=new At(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Iu),d.toneMapping=_i,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let g=new Ct({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),m=new St(new jt,g),p=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,p=!0):(g.color.copy(Iu),p=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let w=this._cubeSize;el(i,y*w,S>2?w:0,w,w),d.setRenderTarget(i),p&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===cs||e.mapping===hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;el(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Fc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cu[(i-r-1)%Cu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new St(this._lodPlanes[i],c),f=c.uniforms,u=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*_s-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let p=[],x=0;for(let I=0;I<_s;++I){let U=I/g,b=Math.exp(-U*U/2);p.push(b),I===0?x+=b:I<m&&(x+=2*b)}for(let I=0;I<p.length;I++)p[I]=p[I]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=_,f.mipInt.value=S-n;let y=this._sizeLods[i],w=3*y*(i>S-rr?i-S+rr:0),M=4*(this._cubeSize-y);el(t,w,M,3*y,2*y),l.setRenderTarget(t),l.render(d,Fc)}};Hu=new It,Ou=new zr(1,1),Zu=new br,ef=new ko,tf=new Ar,Ju=[],zu=[],$u=new Float32Array(16),Bu=new Float32Array(9),Lu=new Float32Array(4);kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}},Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Vg(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};Qg=37297,jg=0;Gu=new ze;tl=new A;o1=/^[ \t]*#include +<([\w\d./]+)>/gm;a1=new Map;c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;g1=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jc(e),t.set(e,n)),n}},jc=class{constructor(e){this.id=g1++,this.code=e,this.usedTimes=0}};b1=0;A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`;R1={[aa]:la,[ca]:ua,[ha]:fa,[ji]:da,[la]:aa,[ua]:ca,[fa]:ha,[da]:ji};J1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cn({vertexShader:J1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends Gn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,_=null,g=typeof XRWebGLBinding<"u",m=new Hc,p={},x=t.getContextAttributes(),S=null,y=null,w=[],M=[],I=new Te,U=null,b=new At;b.viewport=new je;let v=new At;v.viewport=new je;let R=[b,v],z=new ra,F=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=w[W];return Q===void 0&&(Q=new Xs,w[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=w[W];return Q===void 0&&(Q=new Xs,w[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=w[W];return Q===void 0&&(Q=new Xs,w[W]=Q),Q.getHandSpace()};function k(W){let Q=M.indexOf(W.inputSource);if(Q===-1)return;let ue=w[Q];ue!==void 0&&(ue.update(W.inputSource,W.frame,c||o),ue.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",te);for(let W=0;W<w.length;W++){let Q=M[W];Q!==null&&(M[W]=null,w[W].disconnect(Q))}F=null,X=null,m.reset();for(let W in p)delete p[W];e.setRenderTarget(S),u=null,f=null,d=null,i=null,y=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",q),i.addEventListener("inputsourceschange",te),x.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ue=null,Se=null;x.depth&&(Se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=x.stencil?nr:Bs,Ue=x.stencil?tr:Li);let Ke={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ke),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Xn(f.textureWidth,f.textureHeight,{format:pn,type:On,depthTexture:new zr(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Xn(u.framebufferWidth,u.framebufferHeight,{format:pn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),He.setContext(i),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(W){for(let Q=0;Q<W.removed.length;Q++){let ue=W.removed[Q],Ue=M.indexOf(ue);Ue>=0&&(M[Ue]=null,w[Ue].disconnect(ue))}for(let Q=0;Q<W.added.length;Q++){let ue=W.added[Q],Ue=M.indexOf(ue);if(Ue===-1){for(let Ke=0;Ke<w.length;Ke++)if(Ke>=M.length){M.push(ue),Ue=Ke;break}else if(M[Ke]===null){M[Ke]=ue,Ue=Ke;break}if(Ue===-1)break}let Se=w[Ue];Se&&Se.connect(ue)}}let D=new A,re=new A;function ce(W,Q,ue){D.setFromMatrixPosition(Q.matrixWorld),re.setFromMatrixPosition(ue.matrixWorld);let Ue=D.distanceTo(re),Se=Q.projectionMatrix.elements,Ke=ue.projectionMatrix.elements,Dt=Se[14]/(Se[10]-1),C=Se[14]/(Se[10]+1),_t=(Se[9]+1)/Se[5],Oe=(Se[9]-1)/Se[5],Ce=(Se[8]-1)/Se[0],me=(Ke[8]+1)/Ke[0],gt=Dt*Ce,_e=Dt*me,Be=Ue/(-Ce+me),Ot=Be*-Ce;if(Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ot),W.translateZ(Be),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Se[10]===-1)W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Mt=Dt+Be,N=C+Be,E=gt-Ot,$=_e+(Ue-Ot),K=_t*C/N*Mt,V=Oe*C/N*Mt;W.projectionMatrix.makePerspective(E,$,K,V,Mt,N),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function be(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let Q=W.near,ue=W.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),z.near=v.near=b.near=Q,z.far=v.far=b.far=ue,(F!==z.near||X!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),F=z.near,X=z.far),z.layers.mask=W.layers.mask|6,b.layers.mask=z.layers.mask&3,v.layers.mask=z.layers.mask&5;let Ue=W.parent,Se=z.cameras;be(z,Ue);for(let Ke=0;Ke<Se.length;Ke++)be(Se[Ke],Ue);Se.length===2?ce(z,b,v):z.projectionMatrix.copy(b.projectionMatrix),De(W,z,Ue)};function De(W,Q,ue){ue===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(ue.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=es*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(W){return p[W]};let ht=null;function mt(W,Q){if(h=Q.getViewerPose(c||o),_=Q,h!==null){let ue=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let Ue=!1;ue.length!==z.cameras.length&&(z.cameras.length=0,Ue=!0);for(let C=0;C<ue.length;C++){let _t=ue[C],Oe=null;if(u!==null)Oe=u.getViewport(_t);else{let me=d.getViewSubImage(f,_t);Oe=me.viewport,C===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let Ce=R[C];Ce===void 0&&(Ce=new At,Ce.layers.enable(C),Ce.viewport=new je,R[C]=Ce),Ce.matrix.fromArray(_t.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(_t.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),C===0&&(z.matrix.copy(Ce.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ue===!0&&z.cameras.push(Ce)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let C=d.getDepthInformation(ue[0]);C&&C.isValid&&C.texture&&m.init(C,i.renderState)}if(Se&&Se.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let C=0;C<ue.length;C++){let _t=ue[C].camera;if(_t){let Oe=p[_t];Oe||(Oe=new $r,p[_t]=Oe);let Ce=d.getCameraImage(_t);Oe.sourceTexture=Ce}}}}for(let ue=0;ue<w.length;ue++){let Ue=M[ue],Se=w[ue];Ue!==null&&Se!==void 0&&Se.update(Ue,Q,c||o)}ht&&ht(W,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),_=null}let He=new ju;He.setAnimationLoop(mt),this.setAnimationLoop=function(W){ht=W},this.dispose=function(){}}},ps=new In,$1=new Je;il=class{constructor(e={}){let{canvas:t=vu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let _=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,x=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Et;let M=0,I=0,U=null,b=-1,v=null,R=new je,z=new je,F=null,X=new Ee(0),k=0,q=t.width,te=t.height,D=1,re=null,ce=null,be=new je(0,0,q,te),De=new je(0,0,q,te),ht=!1,mt=new Ws,He=!1,W=!1,Q=new Je,ue=new A,Ue=new je,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Dt(){return U===null?D:1}let C=n;function _t(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",j,!1),C===null){let O="webgl2";if(C=_t(O,T),C===null)throw _t(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Oe,Ce,me,gt,_e,Be,Ot,Mt,N,E,$,K,V,G,ve,ne,ge,ye,Z,le,Ie,xe,oe,$e;function P(){Oe=new ig(C),Oe.init(),xe=new O1(C,Oe),Ce=new Q_(C,Oe,e,xe),me=new U1(C,Oe),Ce.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),gt=new og(C),_e=new y1,Be=new P1(C,Oe,me,_e,Ce,xe,gt),Ot=new H_(y),Mt=new ng(y),N=new um(C),oe=new Y_(C,N),E=new sg(C,N,gt,oe),$=new lg(C,E,N,gt),Z=new ag(C,Ce,Be),ne=new j_(_e),K=new E1(y,Ot,Mt,Oe,Ce,oe,ne),V=new B1(y,_e),G=new T1,ve=new w1(Oe),ye=new W_(y,Ot,Mt,me,$,u,l),ge=new C1(y,$,Ce),$e=new L1(C,gt,Ce,me),le=new V_(C,Oe,gt),Ie=new rg(C,Oe,gt),gt.programs=K.programs,y.capabilities=Ce,y.extensions=Oe,y.properties=_e,y.renderLists=G,y.shadowMap=ge,y.state=me,y.info=gt}P();let ee=new Zc(y,C);this.xr=ee,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=Oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(T){T!==void 0&&(D=T,this.setSize(q,te,!1))},this.getSize=function(T){return T.set(q,te)},this.setSize=function(T,O,B=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,te=O,t.width=Math.floor(T*D),t.height=Math.floor(O*D),B===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(q*D,te*D).floor()},this.setDrawingBufferSize=function(T,O,B){q=T,te=O,D=B,t.width=Math.floor(T*B),t.height=Math.floor(O*B),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(be)},this.setViewport=function(T,O,B,L){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,O,B,L),me.viewport(R.copy(be).multiplyScalar(D).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,O,B,L){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,O,B,L),me.scissor(z.copy(De).multiplyScalar(D).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(T){me.setScissorTest(ht=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){ce=T},this.getClearColor=function(T){return T.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,B=!0){let L=0;if(T){let J=!1;if(U!==null){let H=U.texture.format;J=H===ba||H===Sa||H===va}if(J){let H=U.texture.type,ae=H===On||H===Li||H===Zs||H===tr||H===ya||H===xa,fe=ye.getClearColor(),he=ye.getClearAlpha(),Ae=fe.r,Re=fe.g,Ne=fe.b;ae?(_[0]=Ae,_[1]=Re,_[2]=Ne,_[3]=he,C.clearBufferuiv(C.COLOR,0,_)):(g[0]=Ae,g[1]=Re,g[2]=Ne,g[3]=he,C.clearBufferiv(C.COLOR,0,g))}else L|=C.COLOR_BUFFER_BIT}O&&(L|=C.DEPTH_BUFFER_BIT),B&&(L|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",j,!1),ye.dispose(),G.dispose(),ve.dispose(),_e.dispose(),Ot.dispose(),Mt.dispose(),$.dispose(),oe.dispose(),$e.dispose(),K.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Bn),ee.removeEventListener("sessionend",kh),Xi.stop()};function ie(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=gt.autoReset,O=ge.enabled,B=ge.autoUpdate,L=ge.needsUpdate,J=ge.type;P(),gt.autoReset=T,ge.enabled=O,ge.autoUpdate=B,ge.needsUpdate=L,ge.type=J}function j(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Y(T){let O=T.target;O.removeEventListener("dispose",Y),pe(O)}function pe(T){Pe(T),_e.remove(T)}function Pe(T){let O=_e.get(T).programs;O!==void 0&&(O.forEach(function(B){K.releaseProgram(B)}),T.isShaderMaterial&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,B,L,J,H){O===null&&(O=Se);let ae=J.isMesh&&J.matrixWorld.determinant()<0,fe=op(T,O,B,L,J);me.setMaterial(L,ae);let he=B.index,Ae=1;if(L.wireframe===!0){if(he=E.getWireframeAttribute(B),he===void 0)return;Ae=2}let Re=B.drawRange,Ne=B.attributes.position,Xe=Re.start*Ae,nt=(Re.start+Re.count)*Ae;H!==null&&(Xe=Math.max(Xe,H.start*Ae),nt=Math.min(nt,(H.start+H.count)*Ae)),he!==null?(Xe=Math.max(Xe,0),nt=Math.min(nt,he.count)):Ne!=null&&(Xe=Math.max(Xe,0),nt=Math.min(nt,Ne.count));let vt=nt-Xe;if(vt<0||vt===1/0)return;oe.setup(J,L,fe,B,he);let ft,ot=le;if(he!==null&&(ft=N.get(he),ot=Ie,ot.setIndex(ft)),J.isMesh)L.wireframe===!0?(me.setLineWidth(L.wireframeLinewidth*Dt()),ot.setMode(C.LINES)):ot.setMode(C.TRIANGLES);else if(J.isLine){let Me=L.linewidth;Me===void 0&&(Me=1),me.setLineWidth(Me*Dt()),J.isLineSegments?ot.setMode(C.LINES):J.isLineLoop?ot.setMode(C.LINE_LOOP):ot.setMode(C.LINE_STRIP)}else J.isPoints?ot.setMode(C.POINTS):J.isSprite&&ot.setMode(C.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))ot.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Me=J._multiDrawStarts,yt=J._multiDrawCounts,Qe=J._multiDrawCount,ln=he?N.get(he).bytesPerElement:1,Ts=_e.get(L).currentProgram.getUniforms();for(let cn=0;cn<Qe;cn++)Ts.setValue(C,"_gl_DrawID",cn),ot.render(Me[cn]/ln,yt[cn])}else if(J.isInstancedMesh)ot.renderInstances(Xe,vt,J.count);else if(B.isInstancedBufferGeometry){let Me=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,yt=Math.min(B.instanceCount,Me);ot.renderInstances(Xe,vt,yt)}else ot.render(Xe,vt)};function dt(T,O,B){T.transparent===!0&&T.side===Lt&&T.forceSinglePass===!1?(T.side=Ht,T.needsUpdate=!0,mo(T,O,B),T.side=An,T.needsUpdate=!0,mo(T,O,B),T.side=Lt):mo(T,O,B)}this.compile=function(T,O,B=null){B===null&&(B=T),p=ve.get(B),p.init(O),S.push(p),B.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),T!==B&&T.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let L=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let H=J.material;if(H)if(Array.isArray(H))for(let ae=0;ae<H.length;ae++){let fe=H[ae];dt(fe,B,J),L.add(fe)}else dt(H,B,J),L.add(H)}),p=S.pop(),L},this.compileAsync=function(T,O,B=null){let L=this.compile(T,O,B);return new Promise(J=>{function H(){if(L.forEach(function(ae){_e.get(ae).currentProgram.isReady()&&L.delete(ae)}),L.size===0){J(T);return}setTimeout(H,10)}Oe.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let Ze=null;function ii(T){Ze&&Ze(T)}function Bn(){Xi.stop()}function kh(){Xi.start()}let Xi=new ju;Xi.setAnimationLoop(ii),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(T){Ze=T,ee.setAnimationLoop(T),T===null?Xi.stop():Xi.start()},ee.addEventListener("sessionstart",Bn),ee.addEventListener("sessionend",kh),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(O),O=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,U),p=ve.get(T,S.length),p.init(O),S.push(p),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),mt.setFromProjectionMatrix(Q,Mn,O.reversedDepth),W=this.localClippingEnabled,He=ne.init(this.clippingPlanes,W),m=G.get(T,x.length),m.init(),x.push(m),ee.enabled===!0&&ee.isPresenting===!0){let H=y.xr.getDepthSensingMesh();H!==null&&Al(H,O,-1/0,y.sortObjects)}Al(T,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(re,ce),Ke=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ke&&ye.addToRenderList(m,T),this.info.render.frame++,He===!0&&ne.beginShadows();let B=p.state.shadowsArray;ge.render(B,T,O),He===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let L=m.opaque,J=m.transmissive;if(p.setupLights(),O.isArrayCamera){let H=O.cameras;if(J.length>0)for(let ae=0,fe=H.length;ae<fe;ae++){let he=H[ae];Yh(L,J,T,he)}Ke&&ye.render(T);for(let ae=0,fe=H.length;ae<fe;ae++){let he=H[ae];Wh(m,T,he,he.viewport)}}else J.length>0&&Yh(L,J,T,O),Ke&&ye.render(T),Wh(m,T,O);U!==null&&I===0&&(Be.updateMultisampleRenderTarget(U),Be.updateRenderTargetMipmap(U)),T.isScene===!0&&T.onAfterRender(y,T,O),oe.resetDefaultState(),b=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],He===!0&&ne.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Al(T,O,B,L){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)B=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||mt.intersectsSprite(T)){L&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);let ae=$.update(T),fe=T.material;fe.visible&&m.push(T,ae,fe,B,Ue.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||mt.intersectsObject(T))){let ae=$.update(T),fe=T.material;if(L&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ue.copy(ae.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(fe)){let he=ae.groups;for(let Ae=0,Re=he.length;Ae<Re;Ae++){let Ne=he[Ae],Xe=fe[Ne.materialIndex];Xe&&Xe.visible&&m.push(T,ae,Xe,B,Ue.z,Ne)}}else fe.visible&&m.push(T,ae,fe,B,Ue.z,null)}}let H=T.children;for(let ae=0,fe=H.length;ae<fe;ae++)Al(H[ae],O,B,L)}function Wh(T,O,B,L){let J=T.opaque,H=T.transmissive,ae=T.transparent;p.setupLightsView(B),He===!0&&ne.setGlobalState(y.clippingPlanes,B),L&&me.viewport(R.copy(L)),J.length>0&&po(J,O,B),H.length>0&&po(H,O,B),ae.length>0&&po(ae,O,B),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Yh(T,O,B,L){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[L.id]===void 0&&(p.state.transmissionRenderTarget[L.id]=new Xn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?er:On,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let H=p.state.transmissionRenderTarget[L.id],ae=L.viewport||R;H.setSize(ae.z*y.transmissionResolutionScale,ae.w*y.transmissionResolutionScale);let fe=y.getRenderTarget(),he=y.getActiveCubeFace(),Ae=y.getActiveMipmapLevel();y.setRenderTarget(H),y.getClearColor(X),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),Ke&&ye.render(B);let Re=y.toneMapping;y.toneMapping=_i;let Ne=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),p.setupLightsView(L),He===!0&&ne.setGlobalState(y.clippingPlanes,L),po(T,B,L),Be.updateMultisampleRenderTarget(H),Be.updateRenderTargetMipmap(H),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let nt=0,vt=O.length;nt<vt;nt++){let ft=O[nt],ot=ft.object,Me=ft.geometry,yt=ft.material,Qe=ft.group;if(yt.side===Lt&&ot.layers.test(L.layers)){let ln=yt.side;yt.side=Ht,yt.needsUpdate=!0,Vh(ot,B,L,Me,yt,Qe),yt.side=ln,yt.needsUpdate=!0,Xe=!0}}Xe===!0&&(Be.updateMultisampleRenderTarget(H),Be.updateRenderTargetMipmap(H))}y.setRenderTarget(fe,he,Ae),y.setClearColor(X,k),Ne!==void 0&&(L.viewport=Ne),y.toneMapping=Re}function po(T,O,B){let L=O.isScene===!0?O.overrideMaterial:null;for(let J=0,H=T.length;J<H;J++){let ae=T[J],fe=ae.object,he=ae.geometry,Ae=ae.group,Re=ae.material;Re.allowOverride===!0&&L!==null&&(Re=L),fe.layers.test(B.layers)&&Vh(fe,O,B,he,Re,Ae)}}function Vh(T,O,B,L,J,H){T.onBeforeRender(y,O,B,L,J,H),T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(y,O,B,L,T,H),J.transparent===!0&&J.side===Lt&&J.forceSinglePass===!1?(J.side=Ht,J.needsUpdate=!0,y.renderBufferDirect(B,O,L,J,T,H),J.side=An,J.needsUpdate=!0,y.renderBufferDirect(B,O,L,J,T,H),J.side=Lt):y.renderBufferDirect(B,O,L,J,T,H),T.onAfterRender(y,O,B,L,J,H)}function mo(T,O,B){O.isScene!==!0&&(O=Se);let L=_e.get(T),J=p.state.lights,H=p.state.shadowsArray,ae=J.state.version,fe=K.getParameters(T,J.state,H,O,B),he=K.getProgramCacheKey(fe),Ae=L.programs;L.environment=T.isMeshStandardMaterial?O.environment:null,L.fog=O.fog,L.envMap=(T.isMeshStandardMaterial?Mt:Ot).get(T.envMap||L.environment),L.envMapRotation=L.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",Y),Ae=new Map,L.programs=Ae);let Re=Ae.get(he);if(Re!==void 0){if(L.currentProgram===Re&&L.lightsStateVersion===ae)return jh(T,fe),Re}else fe.uniforms=K.getUniforms(T),T.onBeforeCompile(fe,y),Re=K.acquireProgram(fe,he),Ae.set(he,Re),L.uniforms=fe.uniforms;let Ne=L.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=ne.uniform),jh(T,fe),L.needsLights=lp(T),L.lightsStateVersion=ae,L.needsLights&&(Ne.ambientLightColor.value=J.state.ambient,Ne.lightProbe.value=J.state.probe,Ne.directionalLights.value=J.state.directional,Ne.directionalLightShadows.value=J.state.directionalShadow,Ne.spotLights.value=J.state.spot,Ne.spotLightShadows.value=J.state.spotShadow,Ne.rectAreaLights.value=J.state.rectArea,Ne.ltc_1.value=J.state.rectAreaLTC1,Ne.ltc_2.value=J.state.rectAreaLTC2,Ne.pointLights.value=J.state.point,Ne.pointLightShadows.value=J.state.pointShadow,Ne.hemisphereLights.value=J.state.hemi,Ne.directionalShadowMap.value=J.state.directionalShadowMap,Ne.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ne.spotShadowMap.value=J.state.spotShadowMap,Ne.spotLightMatrix.value=J.state.spotLightMatrix,Ne.spotLightMap.value=J.state.spotLightMap,Ne.pointShadowMap.value=J.state.pointShadowMap,Ne.pointShadowMatrix.value=J.state.pointShadowMatrix),L.currentProgram=Re,L.uniformsList=null,Re}function Qh(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=or.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function jh(T,O){let B=_e.get(T);B.outputColorSpace=O.outputColorSpace,B.batching=O.batching,B.batchingColor=O.batchingColor,B.instancing=O.instancing,B.instancingColor=O.instancingColor,B.instancingMorph=O.instancingMorph,B.skinning=O.skinning,B.morphTargets=O.morphTargets,B.morphNormals=O.morphNormals,B.morphColors=O.morphColors,B.morphTargetsCount=O.morphTargetsCount,B.numClippingPlanes=O.numClippingPlanes,B.numIntersection=O.numClipIntersection,B.vertexAlphas=O.vertexAlphas,B.vertexTangents=O.vertexTangents,B.toneMapping=O.toneMapping}function op(T,O,B,L,J){O.isScene!==!0&&(O=Se),Be.resetTextureUnits();let H=O.fog,ae=L.isMeshStandardMaterial?O.environment:null,fe=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Bt,he=(L.isMeshStandardMaterial?Mt:Ot).get(L.envMap||ae),Ae=L.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Re=!!B.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),Ne=!!B.morphAttributes.position,Xe=!!B.morphAttributes.normal,nt=!!B.morphAttributes.color,vt=_i;L.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(vt=y.toneMapping);let ft=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ot=ft!==void 0?ft.length:0,Me=_e.get(L),yt=p.state.lights;if(He===!0&&(W===!0||T!==v)){let Wt=T===v&&L.id===b;ne.setState(L,T,Wt)}let Qe=!1;L.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==yt.state.version||Me.outputColorSpace!==fe||J.isBatchedMesh&&Me.batching===!1||!J.isBatchedMesh&&Me.batching===!0||J.isBatchedMesh&&Me.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Me.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Me.instancing===!1||!J.isInstancedMesh&&Me.instancing===!0||J.isSkinnedMesh&&Me.skinning===!1||!J.isSkinnedMesh&&Me.skinning===!0||J.isInstancedMesh&&Me.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Me.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Me.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Me.instancingMorph===!1&&J.morphTexture!==null||Me.envMap!==he||L.fog===!0&&Me.fog!==H||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==ne.numPlanes||Me.numIntersection!==ne.numIntersection)||Me.vertexAlphas!==Ae||Me.vertexTangents!==Re||Me.morphTargets!==Ne||Me.morphNormals!==Xe||Me.morphColors!==nt||Me.toneMapping!==vt||Me.morphTargetsCount!==ot)&&(Qe=!0):(Qe=!0,Me.__version=L.version);let ln=Me.currentProgram;Qe===!0&&(ln=mo(L,O,J));let Ts=!1,cn=!1,dr=!1,xt=ln.getUniforms(),mn=Me.uniforms;if(me.useProgram(ln.program)&&(Ts=!0,cn=!0,dr=!0),L.id!==b&&(b=L.id,cn=!0),Ts||v!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xt.setValue(C,"projectionMatrix",T.projectionMatrix),xt.setValue(C,"viewMatrix",T.matrixWorldInverse);let en=xt.map.cameraPosition;en!==void 0&&en.setValue(C,ue.setFromMatrixPosition(T.matrixWorld)),Ce.logarithmicDepthBuffer&&xt.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&xt.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,cn=!0,dr=!0)}if(J.isSkinnedMesh){xt.setOptional(C,J,"bindMatrix"),xt.setOptional(C,J,"bindMatrixInverse");let Wt=J.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),xt.setValue(C,"boneTexture",Wt.boneTexture,Be))}J.isBatchedMesh&&(xt.setOptional(C,J,"batchingTexture"),xt.setValue(C,"batchingTexture",J._matricesTexture,Be),xt.setOptional(C,J,"batchingIdTexture"),xt.setValue(C,"batchingIdTexture",J._indirectTexture,Be),xt.setOptional(C,J,"batchingColorTexture"),J._colorsTexture!==null&&xt.setValue(C,"batchingColorTexture",J._colorsTexture,Be));let _n=B.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&Z.update(J,B,ln),(cn||Me.receiveShadow!==J.receiveShadow)&&(Me.receiveShadow=J.receiveShadow,xt.setValue(C,"receiveShadow",J.receiveShadow)),L.isMeshGouraudMaterial&&L.envMap!==null&&(mn.envMap.value=he,mn.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),L.isMeshStandardMaterial&&L.envMap===null&&O.environment!==null&&(mn.envMapIntensity.value=O.environmentIntensity),cn&&(xt.setValue(C,"toneMappingExposure",y.toneMappingExposure),Me.needsLights&&ap(mn,dr),H&&L.fog===!0&&V.refreshFogUniforms(mn,H),V.refreshMaterialUniforms(mn,L,D,te,p.state.transmissionRenderTarget[T.id]),or.upload(C,Qh(Me),mn,Be)),L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(or.upload(C,Qh(Me),mn,Be),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&xt.setValue(C,"center",J.center),xt.setValue(C,"modelViewMatrix",J.modelViewMatrix),xt.setValue(C,"normalMatrix",J.normalMatrix),xt.setValue(C,"modelMatrix",J.matrixWorld),L.isShaderMaterial||L.isRawShaderMaterial){let Wt=L.uniformsGroups;for(let en=0,Il=Wt.length;en<Il;en++){let qi=Wt[en];$e.update(qi,ln),$e.bind(qi,ln)}}return ln}function ap(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function lp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,O,B){let L=_e.get(T);L.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),_e.get(T.texture).__webglTexture=O,_e.get(T.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:B,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let B=_e.get(T);B.__webglFramebuffer=O,B.__useDefaultFramebuffer=O===void 0};let cp=C.createFramebuffer();this.setRenderTarget=function(T,O=0,B=0){U=T,M=O,I=B;let L=!0,J=null,H=!1,ae=!1;if(T){let he=_e.get(T);if(he.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(C.FRAMEBUFFER,null),L=!1;else if(he.__webglFramebuffer===void 0)Be.setupRenderTarget(T);else if(he.__hasExternalTextures)Be.rebindTextures(T,_e.get(T.texture).__webglTexture,_e.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ne=T.depthTexture;if(he.__boundDepthTexture!==Ne){if(Ne!==null&&_e.has(Ne)&&(T.width!==Ne.image.width||T.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(T)}}let Ae=T.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ae=!0);let Re=_e.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Re[O])?J=Re[O][B]:J=Re[O],H=!0):T.samples>0&&Be.useMultisampledRTT(T)===!1?J=_e.get(T).__webglMultisampledFramebuffer:Array.isArray(Re)?J=Re[B]:J=Re,R.copy(T.viewport),z.copy(T.scissor),F=T.scissorTest}else R.copy(be).multiplyScalar(D).floor(),z.copy(De).multiplyScalar(D).floor(),F=ht;if(B!==0&&(J=cp),me.bindFramebuffer(C.FRAMEBUFFER,J)&&L&&me.drawBuffers(T,J),me.viewport(R),me.scissor(z),me.setScissorTest(F),H){let he=_e.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,he.__webglTexture,B)}else if(ae){let he=O;for(let Ae=0;Ae<T.textures.length;Ae++){let Re=_e.get(T.textures[Ae]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ae,Re.__webglTexture,B,he)}}else if(T!==null&&B!==0){let he=_e.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,he.__webglTexture,B)}b=-1},this.readRenderTargetPixels=function(T,O,B,L,J,H,ae,fe=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ae!==void 0&&(he=he[ae]),he){me.bindFramebuffer(C.FRAMEBUFFER,he);try{let Ae=T.textures[fe],Re=Ae.format,Ne=Ae.type;if(!Ce.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-L&&B>=0&&B<=T.height-J&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+fe),C.readPixels(O,B,L,J,xe.convert(Re),xe.convert(Ne),H))}finally{let Ae=U!==null?_e.get(U).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,O,B,L,J,H,ae,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ae!==void 0&&(he=he[ae]),he)if(O>=0&&O<=T.width-L&&B>=0&&B<=T.height-J){me.bindFramebuffer(C.FRAMEBUFFER,he);let Ae=T.textures[fe],Re=Ae.format,Ne=Ae.type;if(!Ce.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Xe),C.bufferData(C.PIXEL_PACK_BUFFER,H.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+fe),C.readPixels(O,B,L,J,xe.convert(Re),xe.convert(Ne),0);let nt=U!==null?_e.get(U).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,nt);let vt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Su(C,vt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Xe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,H),C.deleteBuffer(Xe),C.deleteSync(vt),H}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,B=0){let L=Math.pow(2,-B),J=Math.floor(T.image.width*L),H=Math.floor(T.image.height*L),ae=O!==null?O.x:0,fe=O!==null?O.y:0;Be.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,B,0,0,ae,fe,J,H),me.unbindTexture()};let hp=C.createFramebuffer(),dp=C.createFramebuffer();this.copyTextureToTexture=function(T,O,B=null,L=null,J=0,H=null){H===null&&(J!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),H=J,J=0):H=0);let ae,fe,he,Ae,Re,Ne,Xe,nt,vt,ft=T.isCompressedTexture?T.mipmaps[H]:T.image;if(B!==null)ae=B.max.x-B.min.x,fe=B.max.y-B.min.y,he=B.isBox3?B.max.z-B.min.z:1,Ae=B.min.x,Re=B.min.y,Ne=B.isBox3?B.min.z:0;else{let _n=Math.pow(2,-J);ae=Math.floor(ft.width*_n),fe=Math.floor(ft.height*_n),T.isDataArrayTexture?he=ft.depth:T.isData3DTexture?he=Math.floor(ft.depth*_n):he=1,Ae=0,Re=0,Ne=0}L!==null?(Xe=L.x,nt=L.y,vt=L.z):(Xe=0,nt=0,vt=0);let ot=xe.convert(O.format),Me=xe.convert(O.type),yt;O.isData3DTexture?(Be.setTexture3D(O,0),yt=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Be.setTexture2DArray(O,0),yt=C.TEXTURE_2D_ARRAY):(Be.setTexture2D(O,0),yt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);let Qe=C.getParameter(C.UNPACK_ROW_LENGTH),ln=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ts=C.getParameter(C.UNPACK_SKIP_PIXELS),cn=C.getParameter(C.UNPACK_SKIP_ROWS),dr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ft.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ft.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ae),C.pixelStorei(C.UNPACK_SKIP_ROWS,Re),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ne);let xt=T.isDataArrayTexture||T.isData3DTexture,mn=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let _n=_e.get(T),Wt=_e.get(O),en=_e.get(_n.__renderTarget),Il=_e.get(Wt.__renderTarget);me.bindFramebuffer(C.READ_FRAMEBUFFER,en.__webglFramebuffer),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Il.__webglFramebuffer);for(let qi=0;qi<he;qi++)xt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_e.get(T).__webglTexture,J,Ne+qi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_e.get(O).__webglTexture,H,vt+qi)),C.blitFramebuffer(Ae,Re,ae,fe,Xe,nt,ae,fe,C.DEPTH_BUFFER_BIT,C.NEAREST);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||_e.has(T)){let _n=_e.get(T),Wt=_e.get(O);me.bindFramebuffer(C.READ_FRAMEBUFFER,hp),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,dp);for(let en=0;en<he;en++)xt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_n.__webglTexture,J,Ne+en):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,_n.__webglTexture,J),mn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wt.__webglTexture,H,vt+en):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wt.__webglTexture,H),J!==0?C.blitFramebuffer(Ae,Re,ae,fe,Xe,nt,ae,fe,C.COLOR_BUFFER_BIT,C.NEAREST):mn?C.copyTexSubImage3D(yt,H,Xe,nt,vt+en,Ae,Re,ae,fe):C.copyTexSubImage2D(yt,H,Xe,nt,Ae,Re,ae,fe);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else mn?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(yt,H,Xe,nt,vt,ae,fe,he,ot,Me,ft.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(yt,H,Xe,nt,vt,ae,fe,he,ot,ft.data):C.texSubImage3D(yt,H,Xe,nt,vt,ae,fe,he,ot,Me,ft):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,H,Xe,nt,ae,fe,ot,Me,ft.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,H,Xe,nt,ft.width,ft.height,ot,ft.data):C.texSubImage2D(C.TEXTURE_2D,H,Xe,nt,ae,fe,ot,Me,ft);C.pixelStorei(C.UNPACK_ROW_LENGTH,Qe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ln),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ts),C.pixelStorei(C.UNPACK_SKIP_ROWS,cn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,dr),H===0&&O.generateMipmaps&&C.generateMipmap(yt),me.unbindTexture()},this.initRenderTarget=function(T){_e.get(T).__webglFramebuffer===void 0&&Be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Be.setTextureCube(T,0):T.isData3DTexture?Be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Be.setTexture2DArray(T,0):Be.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){M=0,I=0,U=null,me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}});function th(s,e){if(e===Ic)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ir||e===no){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ir)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var sf=pt(()=>{Fi()});function F1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function X1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:An})),s.DefaultMaterial}function gs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function q1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(f)}if(i){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function K1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function k1(s){let e,t=s.extensions&&s.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+sh(t.attributes):e=s.indices+":"+sh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+sh(s.targets[n]);return e}function sh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ih(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function W1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function V1(s,e,t){let n=e.attributes,i=new un;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){let h=Ih(lr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,l=new A;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],u=f.min,_=f.max;if(u!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(_[2]))),f.normalized){let g=Ih(lr[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new nn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function lf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Ah[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return qe.workingColorSpace!==Bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),Hn(s,e),V1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?q1(s,e.targets,t):s})}var rl,Ge,rh,oh,ah,lh,ch,hh,dh,uh,fh,ph,mh,_h,gh,Eh,yh,xh,Th,vh,cf,so,rf,Sh,bh,Nh,Mh,ol,D1,wh,yn,lr,of,af,nh,Ah,Di,G1,ih,Y1,Ch,hf=pt(()=>{Fi();sf();rl=class extends Vn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new vh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=pi.extractUrlBase(e);o=pi.resolveURL(c,this.path)}else o=pi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cf){try{o[Ge.KHR_BINARY_GLTF]=new Sh(e)}catch(d){i&&i(d);return}r=JSON.parse(o[Ge.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ch(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(d){case Ge.KHR_MATERIALS_UNLIT:o[d]=new oh;break;case Ge.KHR_DRACO_MESH_COMPRESSION:o[d]=new bh(r,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:o[d]=new Nh;break;case Ge.KHR_MESH_QUANTIZATION:o[d]=new Mh;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},rh=class{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Bt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ls(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new os(h),c.distance=d;break;case"spot":c=new Wr(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Hn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},oh=class{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,n){let i=[];e.color=new Ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Bt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(i)}},ah=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},lh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},hh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},dh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Bt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Et)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(a[0],a[1],a[2],Bt),Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(a[0],a[1],a[2],Bt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Et)),Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},yh=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},xh=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Th=class{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,f,i.mode,i.filter).then(function(u){return u.buffer}):o.ready.then(function(){let u=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(u),h,d,f,i.mode,i.filter),u})})}else return null}},vh=class{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==yn.TRIANGLES&&c.mode!==yn.TRIANGLE_STRIP&&c.mode!==yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],f=c[0].count,u=[];for(let _ of d){let g=new Je,m=new A,p=new Qt,x=new A(1,1,1),S=new Rn(_.geometry,_.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),S.setMatrixAt(y,g.compose(m,p,x));for(let y in l)if(y==="_COLOR_0"){let w=l[y];S.instanceColor=new Oi(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&_.geometry.setAttribute(y,l[y]);lt.prototype.copy.call(S,_),this.parser.assignFinalMaterial(S),u.push(S)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},cf="glTF",so=12,rf={JSON:1313821514,BIN:5130562},Sh=class{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,so),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-so,r=new DataView(e,so),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===rf.JSON){let c=new Uint8Array(e,so+o,a);this.content=n.decode(c)}else if(l===rf.BIN){let c=so+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let d=Ah[h]||h.toLowerCase();a[d]=o[h]}for(let h in e.attributes){let d=Ah[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],u=lr[f.componentType];c[d]=u.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,f){i.decodeDracoFile(h,function(u){for(let _ in u.attributes){let g=u.attributes[_],m=l[_];m!==void 0&&(g.normalized=m)}d(u)},a,c,Bt,f)})})}},Nh=class{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Mh=class{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}},ol=class extends di{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,d=(n-t)/h,f=d*d,u=f*d,_=e*c,g=_-c,m=-2*u+3*f,p=u-f,x=1-m,S=p-f+d;for(let y=0;y!==a;y++){let w=o[g+y+a],M=o[g+y+l]*h,I=o[_+y+a],U=o[_+y]*h;r[y]=x*w+S*M+m*I+p*U}return r}},D1=new Qt,wh=class extends ol{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return D1.fromArray(r).normalize().toArray(r),r}},yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},lr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},of={9728:$t,9729:Vt,9984:ga,9985:Hs,9986:ds,9987:Pn},af={33071:Ln,33648:$s,10497:Dn},nh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},G1={CUBICSPLINE:void 0,LINEAR:Zi,STEP:Hi},ih={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};Y1=new Je,Ch=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new F1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new qr(this.options.manager):this.textureLoader=new Yr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return gs(r,a,i),Hn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(pi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=nh[i.type],a=lr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new it(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=nh[i.type],c=lr[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,f=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0,g,m;if(u&&u!==d){let p=Math.floor(f/u),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,S=t.cache.get(x);S||(g=new c(a,p*u,i.count*u/h),S=new qs(g,u/h),t.cache.add(x,S)),m=new Ks(S,l,f%u/h,_)}else a===null?g=new c(i.count*l):g=new c(a,f,i.count*l),m=new it(g,l,_);if(i.sparse!==void 0){let p=nh.SCALAR,x=lr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new x(o[1],S,i.sparse.count*p),M=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new it(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,U=w.length;I<U;I++){let b=w[I];if(m.setX(b,M[I*l]),l>=2&&m.setY(b,M[I*l+1]),l>=3&&m.setZ(b,M[I*l+2]),l>=4&&m.setW(b,M[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=of[f.magFilter]||Vt,h.minFilter=of[f.minFilter]||Pn,h.wrapS=af[f.wrapS]||Dn,h.wrapT=af[f.wrapT]||Dn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==Vt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(d){return new Promise(function(f,u){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let m=new It(g);m.needsUpdate=!0,f(m)}),t.load(pi.resolveURL(d,r.path),_,void 0,u)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),Hn(d,o),d.userData.mimeType=o.mimeType||W1(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ge.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ji,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ys,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return qt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ge.KHR_MATERIALS_UNLIT]){let d=i[Ge.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Bt),a.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Et)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let h=r.alphaMode||ih.OPAQUE;if(h===ih.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ih.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ct&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Ct&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ct){let d=r.emissiveFactor;a.emissive=new Ee().setRGB(d[0],d[1],d[2],Bt)}return r.emissiveTexture!==void 0&&o!==Ct&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let d=new o(a);return r.name&&(d.name=r.name),Hn(d,r),t.associations.set(d,{materials:e}),r.extensions&&gs(i,d,r),d})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return lf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=k1(c),d=i[h];if(d)o.push(d.promise);else{let f;c.extensions&&c.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=lf(new st,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?X1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let u=0,_=h.length;u<_;u++){let g=h[u],m=o[u],p,x=c[u];if(m.mode===yn.TRIANGLES||m.mode===yn.TRIANGLE_STRIP||m.mode===yn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Rr(g,x):new St(g,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===yn.TRIANGLE_STRIP?p.geometry=th(p.geometry,no):m.mode===yn.TRIANGLE_FAN&&(p.geometry=th(p.geometry,ir));else if(m.mode===yn.LINES)p=new Or(g,x);else if(m.mode===yn.LINE_STRIP)p=new ts(g,x);else if(m.mode===yn.LINE_LOOP)p=new Jr(g,x);else if(m.mode===yn.POINTS)p=new ns(g,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&K1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Hn(p,r),m.extensions&&gs(i,p,m),t.assignFinalMaterial(p),d.push(p)}for(let u=0,_=d.length;u<_;u++)t.associations.set(d[u],{meshes:e,primitives:u});if(d.length===1)return r.extensions&&gs(i,d[0],r),d[0];let f=new We;r.extensions&&gs(i,f,r),t.associations.set(f,{meshes:e});for(let u=0,_=d.length;u<_;u++)f.add(d[u]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(Ei.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new as(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let d=o[c];if(d){a.push(d);let f=new Je;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Pr(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let d=0,f=i.channels.length;d<f;d++){let u=i.channels[d],_=i.samplers[u.sampler],g=u.target,m=g.node,p=i.parameters!==void 0?i.parameters[_.input]:_.input,x=i.parameters!==void 0?i.parameters[_.output]:_.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(_),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let f=d[0],u=d[1],_=d[2],g=d[3],m=d[4],p=[];for(let S=0,y=f.length;S<y;S++){let w=f[S],M=u[S],I=_[S],U=g[S],b=m[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let v=n._createAnimationTracks(w,M,I,U,b);if(v)for(let R=0;R<v.length;R++)p.push(v[R])}let x=new Xr(r,void 0,p);return Hn(x,i),x})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],d=c[1],f=c[2];f!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(f,Y1)});for(let u=0,_=d.length;u<_;u++)h.add(d[u]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ks:c.length>1?h=new We:c.length===1?h=c[0]:h=new lt,h!==c[0])for(let d=0,f=c.length;d<f;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=o),Hn(h,r),r.extensions&&gs(n,h,r),r.matrix!==void 0){let d=new Je;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new We;n.name&&(r.name=i.createUniqueName(n.name)),Hn(r,n),n.extensions&&gs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++)r.add(l[h]);let c=h=>{let d=new Map;for(let[f,u]of i.associations)(f instanceof sn||f instanceof It)&&d.set(f,u);return h.traverse(f=>{let u=i.associations.get(f);u!=null&&d.set(f,u)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Di[r.path]===Di.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Di[r.path]){case Di.weights:c=kn;break;case Di.rotation:c=Wn;break;case Di.translation:case Di.scale:c=Yn;break;default:n.itemSize===1?c=kn:c=Yn;break}let h=i.interpolation!==void 0?G1[i.interpolation]:Zi,d=this._getArrayFromAccessor(n);for(let f=0,u=l.length;f<u;f++){let _=new c(l[f]+"."+Di[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ih(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Wn?wh:ol;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function j1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function H1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Z1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ff),this.state=rt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function eE(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=rt.DOLLY;break;case $i.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=rt.ROTATE}break;case $i.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Uh)}function tE(s){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function nE(s){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(s.preventDefault(),this.dispatchEvent(Uh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(ff))}function iE(s){this.enabled!==!1&&this._handleKeyDown(s)}function sE(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=rt.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=rt.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Uh)}function rE(s){switch(this._trackPointer(s),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=rt.NONE}}function oE(s){this.enabled!==!1&&s.preventDefault()}function aE(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lE(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var df,Uh,ff,al,uf,Q1,Pt,an,rt,Rh,ll,pf=pt(()=>{Fi();df={type:"change"},Uh={type:"start"},ff={type:"end"},al=new qn,uf=new tn,Q1=Math.cos(70*Ei.DEG2RAD),Pt=new A,an=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rh=1e-6,ll=class extends Qr{constructor(e,t=null){super(e,t),this.state=rt.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Qt,this._lastTargetPosition=new A,this._quat=new Qt().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new js,this._sphericalDelta=new js,this._scale=1,this._panOffset=new A,this._rotateStart=new Te,this._rotateEnd=new Te,this._rotateDelta=new Te,this._panStart=new Te,this._panEnd=new Te,this._panDelta=new Te,this._dollyStart=new Te,this._dollyEnd=new Te,this._dollyDelta=new Te,this._dollyDirection=new A,this._mouse=new Te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=H1.bind(this),this._onPointerDown=j1.bind(this),this._onPointerUp=Z1.bind(this),this._onContextMenu=oE.bind(this),this._onMouseWheel=nE.bind(this),this._onKeyDown=iE.bind(this),this._onTouchStart=sE.bind(this),this._onTouchMove=rE.bind(this),this._onMouseDown=eE.bind(this),this._onMouseMove=tE.bind(this),this._interceptControlDown=aE.bind(this),this._interceptControlUp=lE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(df),this.update(),this.state=rt.NONE}update(e=null){let t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),i<-Math.PI?i+=an:i>Math.PI&&(i-=an),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Pt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(al.origin.copy(this.object.position),al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(al.direction))<Q1?this.object.lookAt(this.target):(uf.setFromNormalAndCoplanarPoint(this.object.up,this.target),al.intersectPlane(uf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rh||this._lastTargetPosition.distanceToSquared(this.target)>Rh?(this.dispatchEvent(df),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?an/60*this.autoRotateSpeed*e:an/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Pt.copy(i).sub(this.target);let r=Pt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function mf(s){if(Oh.has(s))return Oh.get(s);let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=92731,i=()=>(n=n*1664525+1013904223>>>0,n/4294967296);t.fillStyle=s==="wood"?"#bba58a":"#c4c5b9",t.fillRect(0,0,256,256);for(let o=0;o<5e3;o++){let a=Math.floor(120+i()*110);t.fillStyle=`rgba(${a},${a},${a},${s==="wood"?.12:.16})`,t.fillRect(i()*256,i()*256,s==="wood"?1:2,s==="wood"?8+i()*45:2+i()*5)}if(s==="wood")for(let o=0;o<65;o++){t.strokeStyle=`rgba(57,38,24,${.04+i()*.12})`,t.lineWidth=.5+i(),t.beginPath();let a=i()*256;t.moveTo(a,0),t.bezierCurveTo(a+12,80,a-15,160,a+4,256),t.stroke()}else{for(let o=0;o<20;o++)t.fillStyle="rgba(74,93,65,.045)",t.beginPath(),t.ellipse(i()*256,i()*256,10+i()*30,8+i()*20,i()*3,0,Math.PI*2),t.fill();t.strokeStyle="rgba(67,75,61,.12)",t.lineWidth=1,t.beginPath(),t.moveTo(12,0),t.lineTo(28,80),t.lineTo(14,150),t.stroke()}let r=new Un(e);return r.colorSpace=Et,r.wrapS=r.wrapT=Dn,r.anisotropy=4,Oh.set(s,r),r}function xn(s,e={}){let t=s+JSON.stringify(e);if(!Ph.has(t)){let n=["#855d42","#785039","#936447","#78513b","#91765a","#72583c","#866749","#a68356","#745b3c","#77583d","#755135","#61462e","#a1875f"].includes(s),i=["#c8c9b8","#aab1a1","#a5ad9c","#bbc0af","#aeb5a5","#909887","#aeb3a0","#929d91"].includes(s),r=n?mf("wood"):i?mf("stone"):null;Ph.set(t,new qt({color:s,roughness:.9,...r?{map:r,bumpMap:r,bumpScale:n?.055:.07}:{},...e}))}return Ph.get(t)}function Nt(s,e,t,n=0,i=0,r=0){let o=new St(e,typeof t=="string"?xn(t):t);return o.position.set(n,i,r),o.castShadow=!0,o.receiveShadow=!0,s.add(o),o}function ct(s,e,t,n=0,i=0,r=0,o=[1,1,1]){let a=Nt(s,new Kn(e,20,14),t,n,i,r);return a.scale.set(...o),a}function yi(s,e,t,n,i){let r=new A(...e),o=new A(...t),a=o.clone().sub(r),l=bt(s,n*.75,n,a.length(),i,...r.clone().add(o).multiplyScalar(.5).toArray(),8);return l.quaternion.setFromUnitVectors(new A(0,1,0),a.normalize()),l}function _f(s,e,t,n,i,r,o,a="#5d422c",l="#eed08c"){let c=document.createElement("canvas");c.width=1024,c.height=Math.round(1024*n/t);let h=c.getContext("2d");h.fillStyle=a,h.fillRect(0,0,c.width,c.height),h.strokeStyle=l,h.lineWidth=10,h.strokeRect(12,12,c.width-24,c.height-24),h.font=`${Math.round(c.height*.61)}px KaiTi, serif`,h.textAlign="center",h.textBaseline="middle",h.fillStyle=l,h.fillText(e,512,c.height*.52);let d=new Un(c);d.colorSpace=Et,Nt(s,new zi(t,n),new qt({map:d}),i,r,o)}function gf(s,e,t,n,i){let r=[],o=[],l=g=>n+1.65*(1-g)**2+.25*g**8;for(let g of[-1,1]){let m=r.length/3;for(let p=0;p<=12;p++){let x=p/12;for(let S of[-e/2,e/2])r.push(S,l(x)+.18*x,i+g*x*t/2)}for(let p=0;p<12;p++){let x=m+p*2;o.push(x,x+1,x+2,x+1,x+3,x+2)}}let c=new st;c.setAttribute("position",new Ye(r,3)),c.setIndex(o),c.computeVertexNormals(),Nt(s,c,xn("#456957",{side:Lt}));let h=Math.floor(e/.25),d=9,f=new Rn(new fn(.075,.082,1,7),xn("#68836b"),(h+1)*d*2),u=new lt,_=0;for(let g=0;g<=h;g++)for(let m of[-1,1])for(let p=0;p<d;p++){let x=-e/2+g*e/h,S=p/d,y=(p+1)/d,w=new A(x,l(S)+.08+.18*S,i+m*S*t/2),M=new A(x,l(y)+.08+.18*y,i+m*y*t/2),I=M.clone().sub(w);u.position.copy(w).add(M).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new A(0,1,0),I.clone().normalize()),u.scale.set(1,I.length()*1.03,1),u.updateMatrix(),f.setMatrixAt(_++,u.matrix)}f.castShadow=!0,f.receiveShadow=!0,s.add(f),yi(s,[-e/2,n+1.7,i],[e/2,n+1.7,i],.14,"#365544");for(let g of[-e/2,e/2]){ct(s,.18,"#c49c4d",g,n+1.9,i);for(let m of[-1,1])yi(s,[g,n+.42,i+m*t/2],[g*1.045,n+.85,i+m*(t/2+.2)],.1,"#bda56b")}}function cl(s,e,t,n,i=!1){let r=new We;if(r.position.set(e,t,n),s.add(r),i||(r.userData.lantern=!0),i){Ve(r,.78,.16,.78,"#909887",0,.08),Ve(r,.48,.6,.48,"#aeb3a0",0,.4),Ve(r,.8,.12,.8,"#c4c5b1",0,.76),Ve(r,.5,.6,.5,xn("#f7cd7c",{emissive:"#c99839",emissiveIntensity:.3}),0,1.1);for(let o of[-.3,.3])for(let a of[-.3,.3])Ve(r,.08,.65,.08,"#a8b09c",o,1.1,a);bt(r,.08,.65,.35,"#9ba38f",0,1.58,0,4).rotation.y=Math.PI/4,ct(r,.14,"#aeb49f",0,1.85)}else{bt(r,.27,.27,.62,xn("#ffce7e",{emissive:"#e68d2f",emissiveIntensity:.45}),0,0,0,10),bt(r,.29,.29,.07,"#765a36",0,.34),bt(r,.29,.29,.07,"#765a36",0,-.34);for(let o=0;o<8;o++){let a=o*Math.PI/4;Ve(r,.025,.64,.025,"#9c7446",Math.cos(a)*.27,0,Math.sin(a)*.27)}yi(r,[0,.38,0],[0,.8,0],.025,"#77593b"),yi(r,[0,-.38,0],[0,-.72,0],.025,"#bb8f55")}}function Ef(s,e,t,n=1){let i=new We;i.position.set(e,.1,t),i.scale.setScalar(n),s.add(i);for(let r=0;r<6;r++){let o=r*Math.PI/3,a=Nt(i,new is(.11,.8,4),r%2?"#779557":"#96ab68",Math.cos(o)*.15,.25,Math.sin(o)*.15);a.rotation.z=Math.cos(o)*.6,a.rotation.x=Math.sin(o)*.6}}function yf(s,e,t,n=1){let i=Nt(s,new Lr(1),xn("#929d91",{flatShading:!0}),e,.4*n,t);i.scale.set(.7*n,.8*n,.6*n),i.rotation.set(.2,e,.4)}function xf(s,e,t){let n=new We;n.position.set(e,0,t),s.add(n);for(let[i,r,o]of[[[0,0,0],[-.5,2,0],.55],[[-.5,2,0],[.2,3.8,0],.4],[[.2,3.8,0],[1.3,5.6,-.3],.25],[[-.5,2,0],[-2,3,1],.25],[[.2,3.8,0],[2.5,4.4,.3],.22],[[.3,4,0],[-1.8,5,-.4],.22]])yi(n,i,r,o,"#77583d");for(let[i,r,o,a]of[[1.4,5.9,-.3,1.7],[-1.9,5.2,-.4,1.6],[2.7,4.6,.3,1.7],[-2,3.3,1,1.5],[.1,4.6,1,1.6]])for(let l=0;l<3;l++)Nt(n,new Fr(a,1),["#59794b","#708b51","#819758"][l],i+(l-1)*.35,r+l*.15,o).scale.set(1,.34,.75)}function hl(s=!1){let e=new We,t=new We,n=new qt({color:s?"#e5d8b4":"#627d8b",roughness:.9}),i="#edbf96",r=s?"#dadbce":"#3c3332";e.add(t),bt(t,.29,.48,.85,n,0,.6,0,20),Ve(t,.09,.75,.055,"#e4dcc5",-.13,.72,.32).rotation.z=-.28,Ve(t,.09,.65,.055,"#e4dcc5",.12,.78,.32).rotation.z=.42,bt(t,.385,.39,.1,"#e5dcc0",0,.57,0,24),Ve(t,.1,.47,.05,"#e4dcc5",.14,.28,.4).rotation.z=-.1;let o=new We;o.position.y=1.34,t.add(o),ct(o,.47,i,0,0,0,[1,.98,.91]),ct(o,.48,r,0,.16,-.06,[1,.83,.96]),ct(o,.43,i,0,.005,.14,[.93,.82,.76]);for(let f of[-1,1])ct(o,.115,i,f*.44,-.04,0,[.7,1,.7]),ct(o,.044,"#3d332c",f*.16,.02,.431,[.8,1.2,.5]),ct(o,.016,"#fff2d3",f*.16+.01,.034,.45),Ve(o,.095,.025,.025,r,f*.16,.12,.42).rotation.z=f*.12;ct(o,.04,"#d69e7e",0,-.09,.448,[1,.7,.7]),Nt(o,new ss(.05,.009,5,10,Math.PI),"#996c55",0,-.15,.42).rotation.z=Math.PI,ct(o,.18,r,0,.56,-.04,[1,.9,1]),bt(o,.19,.19,.055,s?"#c5c6b9":"#b6b798",0,.51,-.04),Ve(o,.59,.025,.025,"#d9b763",0,.55,-.04).rotation.z=.1,s&&(Nt(o,new is(.22,.6,12),"#f4eedc",0,-.39,.36).rotation.z=Math.PI,ct(o,.16,"#f3eddb",-.12,-.18,.39,[1,.38,.5]),ct(o,.16,"#f3eddb",.12,-.18,.39,[1,.38,.5]));let a=[],l=[];for(let f of[-1,1]){let u=new We;u.position.set(f*.32,.96,0),t.add(u),bt(u,.17,.22,.56,n,f*.04,-.2,0).rotation.z=f*.15,ct(u,.12,i,f*.09,-.47,.015).name=f<0?"handL":"handR",a.push(u);let _=new We;_.position.set(f*.2,.27,0),e.add(_),Ve(_,.23,.25,.25,"#46544e",0,-.1),ct(_,.16,"#3f443a",0,-.23,.08,[1,.5,1.5]),l.push(_)}let c=new We;yi(c,[0,0,0],[0,-1.15,.25],.025,"#a68a55"),bt(c,.07,.24,.4,"#c9ad6c",0,-1.2,.26,8).rotation.x=-.2,a[1].add(c),c.position.set(0,.45,.1),c.visible=!1;let h=bt(a[0],.12,.08,.16,"#f0e3c3",0,-.43,.15);h.visible=!1;let d=new We;e.add(d);for(let f of[-1,1]){let u=ct(d,.27,n,f*.19,.2,.18,[1.3,.5,.65]);u.rotation.y=f*.35}return d.visible=!1,e.userData={body:t,head:o,arms:a,legs:l,robe:n,broom:c,cup:h,seatedLegs:d},e}function Tf(s){let e=new We;s.add(e);let t=Nt(e,new zi(160,160),xn("#839471"),0,-.07,0);t.rotation.x=-Math.PI/2,t.receiveShadow=!0,Ve(e,11.8,.26,8.3,"#aab1a1",0,.1,3);let n=new Rn(new jt(1.12,.055,1.12),xn("#c8c9b8"),70),i=new lt,r=0;for(let u=0;u<10;u++)for(let _=0;_<7;_++)i.position.set(-5.15+u*1.15,.26,-.45+_*1.15),i.rotation.y=u%3*.006,i.updateMatrix(),n.setMatrixAt(r++,i.matrix),n.setColorAt(r-1,new Ee().setHSL(.14,.07,.65+(u*7+_)%5*.025));n.receiveShadow=!0,e.add(n);for(let u=0;u<3;u++)Ve(e,3.1,.16,1.1,"#aeb5a5",0,-.02-u*.14,7.2+u*.34);Ve(e,11.3,.55,5.2,"#a5ad9c",0,.36,-3.65),Ve(e,10.9,.12,5,"#ced0ba",0,.69,-3.65);for(let u=0;u<3;u++)Ve(e,3.2,.18,1.1,"#bbc0af",0,.16+u*.18,-.1-u*.38);Ve(e,10,.16,4.3,"#91765a",0,.8,-3.65),Ve(e,10,3.4,.22,"#e0d4b3",0,2.5,-5.7);for(let u of[-5,5])Ve(e,.22,3.4,4.3,"#e0d4b3",u,2.5,-3.65);for(let u of[-4.6,-2,2,4.6])bt(e,.17,.21,3.7,"#855d42",u,2.56,-1.65,14),bt(e,.27,.3,.3,"#b9bba9",u,.96,-1.65),Ve(e,.55,.25,.55,"#785039",u,4.25,-1.65),Ve(e,.85,.16,.48,"#936447",u,4.48,-1.65);for(let u of[-3.35,3.35]){Ve(e,2.1,2.7,.18,"#d9c5a0",u,2.45,-1.94),Ve(e,1.53,1.75,.09,"#72583c",u,2.55,-1.8),Ve(e,1.33,1.55,.035,"#e3d3a8",u,2.55,-1.74);for(let _=-2;_<=2;_++)Ve(e,.045,1.6,.04,"#866749",u+_*.24,2.55,-1.7),Ve(e,1.4,.045,.04,"#866749",u,2.55+_*.3,-1.69)}Ve(e,10.6,.27,.4,"#78513b",0,4.2,-1.65),Ve(e,10.6,.27,.4,"#78513b",0,4.2,-5.65),gf(e,12,6,4.5,-3.65),gf(e,7.9,4.2,5.75,-3.8),ct(e,.3,"#c7a15b",0,7.65,-3.8),ct(e,.18,"#d9b76b",0,8.03,-3.8),ct(e,.07,"#e4c47a",0,8.28,-3.8),_f(e,"\u542C \u677E \u89C2",2.75,.78,0,4.18,-1.35),cl(e,-1.8,3.2,-1.1),cl(e,1.8,3.2,-1.1);for(let u of[-1.8,1.8]){let _=new os("#ffd18b",3,5,2);_.position.set(u,3,-1),e.add(_)}Ve(e,2.4,.12,.8,"#755135",0,1.65,-4.5);for(let u of[-1,1])Ve(e,.11,.8,.55,"#61462e",u,1.22,-4.5);bt(e,.22,.26,.35,"#88714a",0,1.9,-4.5);for(let u of[-.09,0,.09])yi(e,[u,2.1,-4.5],[u,2.48,-4.5],.012,"#77593c");for(let u of[-.85,.85])bt(e,.09,.16,.25,"#7b653d",u,1.85,-4.5),bt(e,.04,.04,.22,"#f4cd7e",u,2.08,-4.5),ct(e,.055,xn("#fff0bd",{emissive:"#ffca69",emissiveIntensity:.8}),u,2.23,-4.5,[.6,1.5,.6]);_f(e,"\u262F",1.4,1.4,0,3.15,-5.54,"#d7c29a","#675d42");let o=new We;o.position.set(7,.15,1.2),e.add(o),Ve(o,2.1,.16,1.3,"#a68356",0,1.05);for(let u of[-.8,.8])for(let _ of[-.45,.45])Ve(o,.13,1,.13,"#745b3c",u,.51,_);ct(o,.23,"#826848",.25,1.38,0,[1,.7,1]),bt(o,.17,.18,.04,"#a78b5a",.25,1.57),ct(o,.05,"#6f5d3c",.25,1.63),yi(o,[.43,1.36,0],[.64,1.57,0],.07,"#826848"),Nt(o,new ss(.17,.035,7,16),"#826848",-.01,1.4,0).rotation.y=Math.PI/2;for(let[u,_]of[[-.6,.3],[.6,.3],[-.5,-.3]])bt(o,.1,.07,.12,"#e5ddbd",u,1.2,_);for(let[u,_]of[[-1.4,0],[1.4,0],[0,1.1],[0,-1.1]])bt(o,.26,.29,.55,"#a1875f",u,.28,_);for(let u of[-3,3])for(let _ of[1.2,3.2,5.2]){bt(e,.38,.4,.12,"#d5bd86",u,.35,_,32);for(let g=.1;g<.39;g+=.065)Nt(e,new ss(g,.009,4,32),"#bda777",u,.415,_).rotation.x=Math.PI/2}cl(e,-4.5,.25,5.8,!0),cl(e,4.5,.25,5.8,!0),xf(e,-7,-.5);for(let u=0;u<10;u++){let _=7+u%3*.45,g=-4.4+Math.floor(u/3)*.65,m=3.4+u%4*.5;bt(e,.07,.1,m,"#6f8c53",_,m/2,g,8);for(let p=.6;p<m;p+=.6)if(bt(e,.103,.103,.045,"#bbbd77",_,p,g,8),p>1.8)for(let x of[-1,1]){let S=Nt(e,new Kn(.45,6,4),"#829951",_+x*.35,p+.1,g);S.scale.set(1,.06,.22),S.rotation.z=x*.35}}for(let u=0;u<23;u++){let _=u*2.399,g=8.7+Math.sin(u)*.8;yf(e,Math.cos(_)*g,Math.sin(_)*g*.85,.4+u%3*.4),Ef(e,Math.cos(_+.12)*g,Math.sin(_+.12)*g*.85,.6+u%3*.2)}for(let u=0;u<8;u++){let _=Math.PI+u*.45,g=38,m=Nt(s,new is(6+u%3,10+u%4*3,5),xn("#9bbbae",{flatShading:!0}),Math.cos(_)*g,-1,Math.sin(_)*g-12);m.rotation.y=u,m.scale.z=.7}for(let u=0;u<16;u++){let _=u*2.399,g=16+u%4*3;xf(e,Math.cos(_)*g,Math.sin(_)*g-5)}let a=Nt(e,new Vs(3.8,48),xn("#658c83",{roughness:.25,metalness:.25}),-11,.01,5);a.rotation.x=-Math.PI/2,a.scale.y=.65;for(let u=0;u<13;u++){let _=u/13*Math.PI*2;yf(e,-11+Math.cos(_)*3.9,5+Math.sin(_)*2.6,.45)}for(let u=0;u<9;u++){let _=-12.6+u%3*1.1,g=3.6+Math.floor(u/3)*1.1,m=Nt(e,new Vs(.28+u%3*.07,18,0,Math.PI*1.85),xn("#537e55",{side:Lt}),_,.025,g);if(m.rotation.x=-Math.PI/2,m.rotation.z=u*1.4,u%3===0){for(let p=0;p<5;p++){let x=p*Math.PI*.4;ct(e,.11,"#d5b1ac",_+Math.cos(x)*.08,.12,g+Math.sin(x)*.08,[.6,.8,1])}ct(e,.055,"#e4c67c",_,.14,g)}}for(let u=0;u<20;u++){let _=u*2.399,g=6.9+u%3*.55,m=Math.cos(_)*g,p=Math.sin(_)*g;if(Ef(e,m,p,.5),u%2===0)for(let x=0;x<4;x++){let S=m+Math.sin(x*2.4)*.22,y=p+Math.cos(x*2.4)*.2;yi(e,[S,0,y],[S,.24+x*.035,y],.009,"#5e7f43");for(let w=0;w<5;w++){let M=w*Math.PI*.4;ct(e,.035,"#ede3c0",S+Math.cos(M)*.05,.27+x*.035,y+Math.sin(M)*.05,[1,.4,1])}ct(e,.023,"#d6b957",S,.28+x*.035,y)}}let l=new We;e.add(l);for(let u=0;u<7;u++){let _=ct(l,.045,new Ct({color:"#cbd2c6",transparent:!0,opacity:.09,depthWrite:!1}),0,2.45+u*.15,-4.5,[1,2,1]);_.userData.phase=u/7}let c=new We;e.add(c);for(let u=0;u<26;u++){let _=Nt(c,new Kn(.1,5,3),u%2?"#c1a05f":"#ac8d4c",-4+u*1.71%8,.3,.8+u*.63%5.5);_.scale.set(1,.12,.45),_.rotation.y=u}let h=hl(!0);h.position.set(2.7,.79,-1.25),h.rotation.y=.1,e.add(h);let d=hl();d.position.set(0,.29,4.1),d.rotation.y=Math.PI,e.add(d);let f=new We;o.add(f);for(let u=0;u<4;u++)ct(f,.09,new Ct({color:"#f7f2db",transparent:!0,opacity:.2,depthWrite:!1}),.25,1.7+u*.22,0,[.7,1.3,.7]);return f.visible=!1,{root:e,player:d,master:h,leaves:c,tea:o,steam:f,incenseSmoke:l,lanterns:e.children.filter(u=>u.userData.lantern)}}var Ph,Oh,Ve,bt,dl=pt(()=>{Fi();Ph=new Map,Oh=new Map;Ve=(s,e,t,n,i,r=0,o=0,a=0)=>Nt(s,new jt(e,t,n),i,r,o,a),bt=(s,e,t,n,i,r=0,o=0,a=0,l=16)=>Nt(s,new fn(e,t,n,l),i,r,o,a)});var Jh,ul,zh=pt(()=>{Fi();pf();dl();Jh=s=>s>=-.1?.29:s<=-1.3?.88:.29+(-s-.1)/1.2*.59,ul=class{constructor(e,t){this.el=document.querySelector("#world"),this.onStatus=e,this.onMaster=t,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.mode="idle",this.keys=new Set,this.target=null,this.rain=!1,this.ready=new Promise((n,i)=>{try{this.init(),n()}catch(r){i(r)}})}init(){for(let r of["scenery","player","leaves","breath","ripple"])document.getElementById(r)?.remove();this.el.style.cssText="position:absolute;inset:0;width:100%;height:100%;overflow:hidden;touch-action:none",this.scene=new Cr,this.scene.background=new Ee("#c4dcd0"),this.scene.fog=new Ir("#c4dcd0",.018),this.renderer=new il({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.75)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=oa,this.renderer.outputColorSpace=Et,this.renderer.toneMapping=pa,this.renderer.toneMappingExposure=1.03;let e=this.renderer.domElement;e.setAttribute("aria-label","\u53EF\u65CB\u8F6C\u7684\u542C\u677E\u89C2\u4E09\u7EF4\u5EAD\u9662"),e.style.cssText="display:block;width:100%;height:100%;touch-action:none",this.el.prepend(e),this.camera=new At(50,1,.1,150),this.controls=new ll(this.camera,e),this.controls.target.set(0,1.2,0),this.controls.enableDamping=!0,this.controls.dampingFactor=.09,this.controls.enablePan=!1,this.controls.minDistance=4,this.controls.maxDistance=48,this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=1.36,this.controls.rotateSpeed=.6,this.resetCamera(),this.scene.add(new Kr("#e8eddf","#67795d",1.45)),this.sun=new ls("#fff0d5",2.1),this.sun.position.set(-12,22,12),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:60}),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.035,this.scene.add(this.sun),Object.assign(this,Tf(this.scene)),this.groundPlane=new tn(new A(0,1,0),-.29),this.raycaster=new Vr,this.pointer=new Te,this.hitPoint=new A,this.ring=Nt(this.scene,new Dr(.32,.35,40),new Ct({color:"#f9e8ab",transparent:!0,opacity:.8,side:Lt}),0,.31,0),this.ring.rotation.x=-Math.PI/2,this.ring.visible=!1;let t=new Float32Array(500*3);for(let r=0;r<t.length;r+=3)t[r]=(Math.random()-.5)*26,t[r+1]=Math.random()*15,t[r+2]=(Math.random()-.5)*22;let n=new st;n.setAttribute("position",new it(t,3)),this.rainMesh=new ns(n,new Ji({color:"#e4f0e9",size:.055,transparent:!0,opacity:.6})),this.rainMesh.visible=!1,this.scene.add(this.rainMesh);for(let r of["master-hotspot","tea-hotspot"]){let o=document.getElementById(r);o&&(document.querySelector("#game").append(o),o.style.zIndex="3",o.style.transform="translate(-50%,-100%)")}document.querySelector("#master-hotspot").onclick=()=>this.visitMaster(),document.querySelector("#tea-hotspot").onclick=()=>this.act("tea"),this.pointerStarts=new Map;let i=!1;e.addEventListener("pointerdown",r=>{this.pointerStarts.set(r.pointerId,{x:r.clientX,y:r.clientY}),this.pointerStarts.size>1&&(i=!0)}),e.addEventListener("pointerup",r=>{let o=this.pointerStarts.get(r.pointerId);if(this.pointerStarts.delete(r.pointerId),o&&!i&&Math.hypot(r.clientX-o.x,r.clientY-o.y)<7&&r.button===0){let a=e.getBoundingClientRect();this.pointer.set((r.clientX-a.left)/a.width*2-1,-(r.clientY-a.top)/a.height*2+1),this.raycaster.setFromCamera(this.pointer,this.camera),this.raycaster.intersectObject(this.master,!0).length?this.visitMaster():this.raycaster.intersectObject(this.tea,!0).length?this.act("tea"):this.raycaster.ray.intersectPlane(this.groundPlane,this.hitPoint)&&(this.isWalkable(this.hitPoint.x,this.hitPoint.z)?this.walk(this.hitPoint.x,this.hitPoint.z):this.onStatus("\u6CBF\u7740\u5EAD\u9662\u77F3\u677F\u8DEF\u8D70\u8D70\u5427\u3002"))}this.pointerStarts.size||(i=!1)}),e.addEventListener("pointercancel",()=>{this.pointerStarts.clear(),i=!1}),addEventListener("keydown",r=>{document.querySelector("dialog[open]")||/INPUT|TEXTAREA|SELECT/.test(r.target.tagName)||r.target.isContentEditable||["w","a","s","d","ArrowUp","ArrowLeft","ArrowDown","ArrowRight"].includes(r.key)&&(r.preventDefault(),this.keys.add(r.key),this.setMode("idle"),this.target=null)}),addEventListener("keyup",r=>this.keys.delete(r.key)),addEventListener("blur",()=>this.keys.clear()),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(this.el),this.resize(),this.last=performance.now(),this.renderer.setAnimationLoop(r=>this.tick(r))}resize(){let e=this.el.clientWidth,t=this.el.clientHeight;!e||!t||(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),(this.lastAspect===void 0||this.lastAspect<.8!=e/t<.8)&&this.resetCamera(),this.lastAspect=e/t)}resetCamera(){this.follow=!0;let e=this.player?.position||new A(0,.29,4.1);this.controls.target.set(e.x,e.y+1,e.z-1.2),this.camera.position.set(e.x+.6,e.y+4,e.z+7.5),this.controls.update()}overviewCamera(){this.follow=!1,this.camera.position.set(11,17,25),this.controls.target.set(0,1.2,0),this.controls.update()}rotateCamera(e){let t=this.camera.position.clone().sub(this.controls.target);t.applyAxisAngle(new A(0,1,0),e),this.camera.position.copy(this.controls.target).add(t),this.controls.update()}isWalkable(e,t){return e>=-5.4&&e<=6.1&&t<=6.4&&t>=-3.7&&(t>=.25||Math.abs(e)<1.35)}floorHeight(e){return Jh(e)}movePlayer(e,t){let n=this.player.position;this.isWalkable(e,t)?(n.x=e,n.z=t):this.isWalkable(e,n.z)?n.x=e:this.isWalkable(n.x,t)&&(n.z=t),n.y=this.floorHeight(n.z)}setRobe(e){this.player?.userData.robe.color.set(["#627d8b","#82936a","#a28b7d"][e]||"#627d8b")}setRain(e){this.rain=e,this.rainMesh.visible=e,this.sun.intensity=e?.85:2.1,this.scene.fog.density=e?.025:.018}setMode(e){clearTimeout(this.actionTimer),this.mode=e,this.player.userData.broom.visible=e==="sweep",this.player.userData.cup.visible=e==="drink",this.steam.visible=["tea","drink"].includes(e),document.querySelectorAll("[data-action]").forEach(t=>t.classList.toggle("active",t.dataset.action===e)),e==="idle"&&this.onStatus("")}walk(e,t,n){this.setMode("idle"),e=Ei.clamp(e,-5.4,6.1),t=Ei.clamp(t,-3.7,6.4),t<.25&&(e=Ei.clamp(e,-1.2,1.2));let i={x:e,z:t,arrive:n};this.waypoints=[],t<.25&&this.player.position.z>=.25&&this.waypoints.push({x:0,z:.6}),t>=.25&&this.player.position.z<.25&&this.waypoints.push({x:0,z:.6}),this.waypoints.push(i),this.target=this.waypoints.shift(),this.keys.clear(),this.ring.position.set(e,this.floorHeight(t)+.03,t),this.ring.visible=!0,this.ringTime=performance.now()}visitMaster(){this.walk(2.7,.4,()=>{this.player.rotation.y=Math.PI,this.onMaster()})}act(e){if(e==="fortune")return this.visitMaster();e==="meditate"&&this.walk(-3,3.2,()=>{this.setMode("meditate"),this.onStatus("\u677E\u98CE\u5165\u5B9A \xB7 \u70B9\u51FB\u5EAD\u9662\u5373\u53EF\u8D77\u8EAB")}),e==="sweep"&&this.walk(-1.8,2.5,()=>{this.setMode("sweep"),this.onStatus("\u626B\u4E00\u5EAD\u843D\u53F6\uFF0C\u7559\u4E00\u5730\u6E05\u95F2\u2026\u2026"),this.actionTimer=setTimeout(()=>{this.leaves.visible=!1,this.setMode("idle"),this.onStatus("\u843D\u53F6\u62E2\u597D\u4E86\u3002\u98CE\u6765\u65F6\uFF0C\u5B83\u4EEC\u8FD8\u4F1A\u56DE\u6765\u3002"),clearTimeout(this.leafTimer),this.leafTimer=setTimeout(()=>this.leaves.visible=!0,45e3)},3500)}),e==="tea"&&this.walk(6,1.7,()=>{this.setMode("tea"),this.player.rotation.y=Math.PI/2,this.onStatus("\u5C0F\u7089\u716E\u6C34\uFF0C\u7A0D\u5019\u4E00\u76CF\u8336\u2026\u2026"),this.actionTimer=setTimeout(()=>{this.setMode("drink"),this.onStatus("\u8336\u597D\u4E86\u3002\u6162\u6162\u559D\uFF0C\u4E0D\u5FC5\u8D76\u8DEF\u3002")},4e3)})}projectLabel(e,t){let n=document.getElementById(e);if(!n)return;let i=t.clone().project(this.camera),r=this.el.clientWidth,o=this.el.clientHeight;n.style.left=`${(i.x*.5+.5)*r}px`,n.style.top=`${(-i.y*.5+.5)*o}px`,n.style.visibility=Math.abs(i.x)>.9||Math.abs(i.y)>.85||i.z>1?"hidden":"visible"}tick(e){let t=Math.min((e-this.last)/1e3,.05);this.last=e;let n=!1,i=this.player.position,r=this.player.userData,o=!!document.querySelector("dialog[open]");if(this.controls.enabled=!o,o)this.keys.clear();else{let l=this.keys,c=(l.has("d")||l.has("ArrowRight")?1:0)-(l.has("a")||l.has("ArrowLeft")?1:0),h=(l.has("s")||l.has("ArrowDown")?1:0)-(l.has("w")||l.has("ArrowUp")?1:0);if(c||h){let d=this.controls.getAzimuthalAngle(),f=new A(c,0,h).normalize().applyAxisAngle(new A(0,1,0),d);this.movePlayer(i.x+f.x*t*3,i.z+f.z*t*3),this.player.rotation.y=Math.atan2(f.x,f.z),n=!0}if(this.target){c=this.target.x-i.x,h=this.target.z-i.z;let d=Math.hypot(c,h);if(d<t*3){this.movePlayer(this.target.x,this.target.z);let f=this.target.arrive;this.target=this.waypoints?.shift()||null,f?.()}else this.movePlayer(i.x+c/d*t*3,i.z+h/d*t*3),this.player.rotation.y=Math.atan2(c,h),n=!0}}let a=e*.012;if(r.legs.forEach((l,c)=>{l.rotation.x=n&&!this.reduced?Math.sin(a+c*Math.PI)*.48:0,l.visible=this.mode!=="meditate"}),r.arms.forEach((l,c)=>{l.rotation.x=n&&!this.reduced?Math.sin(a+c*Math.PI)*.35:this.mode==="meditate"?-.6:this.mode==="drink"?-.9:0,l.rotation.z=this.mode==="meditate"?c?-.5:.5:0}),r.body.scale.y=this.mode==="meditate"?.78:1,r.seatedLegs.visible=this.mode==="meditate",r.body.position.y=n&&!this.reduced?Math.abs(Math.sin(a))*.025:0,r.body.rotation.x=this.mode==="sweep"?.15:0,this.mode==="sweep"&&!this.reduced&&(r.arms[1].rotation.x=Math.sin(e*.007)*.45),this.reduced||(this.incenseSmoke.children.forEach((l,c)=>{let h=(e*9e-5+c/7)%1;l.position.set(Math.sin(h*5+c*.2)*.08,2.45+h*1.15,-4.5+Math.cos(h*4)*.035),l.material.opacity=Math.sin(h*Math.PI)*.1,l.scale.set(1+h,2,1+h)}),this.lanterns.forEach((l,c)=>l.rotation.z=Math.sin(e*9e-4+c)*.025)),this.steam.visible&&this.steam.children.forEach((l,c)=>{l.position.y=1.7+(e*3e-4+c*.2)%1,l.position.x=.25+Math.sin(e*.002+c)*.07}),this.ring.visible&&e-this.ringTime>1200&&(this.ring.visible=!1),this.rain&&!this.reduced){let l=this.rainMesh.geometry.attributes.position;for(let c=0;c<l.count;c++)l.array[c*3+1]-=t*9,l.array[c*3+1]<0&&(l.array[c*3+1]=15);l.needsUpdate=!0}if(this.follow){let l=new A(i.x,i.y+1,i.z-1.2),c=l.sub(this.controls.target).multiplyScalar(Math.min(1,t*6));this.controls.target.add(c),this.camera.position.add(c)}this.controls.enableDamping=!this.reduced,this.controls.update(),this.projectLabel("master-hotspot",new A(2.7,3,-1.25)),this.projectLabel("tea-hotspot",new A(7,1.8,1.2)),this.updateActivities?.(e,t),this.renderer.render(this.scene,this.camera)}}});function Zn(s,e){return Jh(e)}function vf(){let s=hl(),{legs:e,arms:t,seatedLegs:n,robe:i,body:r}=s.userData;return i.name="scribe robe",t[0].name="upper_armL",t[1].name="upper_armR",{group:s,ready:Promise.resolve(),setMode(o){let a=o==="kneel";n.visible=a,e.forEach(l=>{l.visible=!a}),r.scale.y=a?.78:1},update(){},destroy(){s.removeFromParent()}}}var ro=pt(()=>{dl();zh();Fi()});var ei,ti,oo,Tn,ke,ao,Es=pt(()=>{ei={x:-4.3,z:4.8},ti={x:5.9,z:1.7},oo={x:0,z:-1.9},Tn=[{x:-3.7,z:.45},{x:3.9,z:.48},{x:0,z:-3.3}],ke=Object.freeze({x:-.4,z:5.5,width:4,depth:2.5}),ao=[{x:-2.2,z:2.5},{x:.7,z:1.5}]});function $h(){let s=72,e=()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296),t=[];for(let n of ao)for(let i=0;i<48;i++)t.push({id:t.length,x:n.x+(e()-.5)*2.6,z:n.z+(e()-.5)*1.3,angle:e()*6.28,scale:.65+e()*.7,vx:0,vz:0,hop:0});return t}function fl(s,e,t,n){let i=n.x-t.x,r=n.z-t.z,o=i*i+r*r,a=o?Math.max(0,Math.min(1,((s-t.x)*i+(e-t.z)*r)/o)):0;return Math.hypot(s-t.x-i*a,e-t.z-r*a)}function Sf(s,e,t,n){return s.x+=s.vx*n,s.z+=s.vz*n,s.angle+=(s.vx+s.vz)*2*n,s.vx*=t,s.vz*=t,s.hop=Math.max(0,s.hop-e*.35),Math.hypot(s.vx,s.vz)<.006&&!s.hop?(s.vx=0,s.vz=0,!1):!0}function bf(s,e,t,n,i,r){if(!n||!i||fl(e,t,n,i)>=.27)return!1;let o=(i.x-n.x)/Math.max(r,.008),a=(i.z-n.z)/Math.max(r,.008),l=Math.hypot(o,a);if(l<=.08)return!1;s.vx+=o*.55,s.vz+=a*.55;let c=Math.max(1,Math.hypot(s.vx,s.vz)/2);return s.vx/=c,s.vz/=c,s.hop=Math.min(.1,l*.015),!0}var pl=pt(()=>{Es();Es()});var ml,Nf=pt(()=>{ro();pl();pl();ml=class{constructor(e){this.world=e,this.leaves=$h(),this.moving=new Set,this.touched=new Set,this.previous=null,this.sample=new A,this.transform=new We,this.roomCount=0;let t=new st;t.setAttribute("position",new it(new Float32Array([0,0,-.14,-.075,.014,-.02,0,.028,0,0,0,-.14,0,.028,0,.075,.014,-.02,-.075,.014,-.02,-.05,.008,.09,0,.028,0,.075,.014,-.02,0,.028,0,.05,.008,.09,-.05,.008,.09,0,0,.15,0,.028,0,.05,.008,.09,0,.028,0,0,0,.15]),3)),t.computeVertexNormals();let n=["#a46a2e","#ad843f","#746443","#80522b","#bc9550"].map(i=>new Ee(i));this.batch=new Rn(t,new qt({roughness:.95,side:2}),this.leaves.length),this.batch.name="\u53EF\u626B\u52A8\u7684\u5EAD\u9662\u843D\u53F6",this.batch.castShadow=!0,this.batch.receiveShadow=!0;for(let i of this.leaves)this.batch.setColorAt(i.id,n[i.id%48%n.length]),this.writeMatrix(i);this.batch.instanceMatrix.needsUpdate=!0,this.batch.computeBoundingSphere(),e.scene.add(this.batch)}writeMatrix(e){let t=this.transform;t.position.set(e.x,Zn(e.x,e.z)+.025+e.hop,e.z),t.rotation.set(0,e.angle,Math.sin(e.hop*20)*.2),t.scale.setScalar(e.scale),t.updateMatrix(),this.batch.setMatrixAt(e.id,t.matrix);let n=this.batch.boundingSphere;n&&(n.radius=Math.max(n.radius,n.center.distanceTo(t.position)+.2))}resetRoom(){this.touched.clear(),this.moving.clear(),this.previous=null,this.lastCount=-1,this.roomCount=0,this.leaves=$h();for(let e of this.leaves)this.writeMatrix(e);this.batch.instanceMatrix.needsUpdate=!0,this.world.engine.wake()}applyRoom(e){for(let[t,n,i,r,o]of e){let a=this.leaves[t];Object.assign(a,{x:n,z:i,angle:r,hop:o,vx:0,vz:0}),o?this.moving.add(a):this.moving.delete(a),this.writeMatrix(a)}e.length&&(this.batch.instanceMatrix.needsUpdate=!0,this.world.engine.wake())}nearest(){let e=this.world.engine.self.group.position;return ao.reduce((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)<Math.hypot(n.x-e.x,n.z-e.z)?t:n)}start(){this.previous=null,this.lastCount=-1}update(e){let t=this.world,n=t.localAction,i=n?.kind==="sweep"&&!n.painting;if(i){let l=t.online?.id?this.roomCount:this.touched.size;this.lastCount!==l&&(this.lastCount=l,t.onStatus("\u5DF2\u62E2\u52A8 "+l+" \u7247\u843D\u53F6 \xB7 "+(t.online?.id?"\u540C\u5EAD\u73A9\u5BB6\u53EF\u89C1":"\u518D\u70B9\u626B\u53F6\u6536\u5E1A\uFF0C\u70B9\u51FB\u5730\u9762\u6362\u4F4D\u7F6E")))}if(t.online?.id)return;let r=i&&t.sweepContact?.grounded?t.sweepContact.point:null;if(r&&this.previous&&r.distanceToSquared(this.previous)>1e-7)for(let l of this.leaves)bf(l,l.x,l.z,this.previous,r,e)&&(this.touched.add(l.id),this.moving.add(l));if(this.previous=r?this.sample.copy(r):null,!this.moving.size)return;let o=Math.exp(-7*e),a=(1-o)/7;for(let l of this.moving)Sf(l,e,o,a)||this.moving.delete(l),this.writeMatrix(l);this.batch.instanceMatrix.needsUpdate=!0,t.engine.wake()}dispose(){this.batch.removeFromParent(),this.batch.dispose(),this.batch.geometry.dispose(),this.batch.material.dispose()}}});var wf,Mf=pt(()=>{wf="./assets/sanqing-PPKNBXAB.glb"});var lo,Bh,Af,_l,If=pt(()=>{Fi();hf();zh();dl();Nf();Mf();lo=!1,Bh=null,Af="",_l=class extends ul{constructor(e,t){super(e,t),this.singlePlayer=!0,matchMedia("(pointer: coarse)").matches&&(document.querySelector("#mood-copy").textContent="\u8F7B\u70B9\u8D70\u52A8 \xB7 \u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E"),this.ready=this.ready.then(async()=>{this.online={visitors:new Map};let n=this;this.engine={self:{group:this.player},get mode(){return n.mode==="meditate"?"kneel":"walk"},get walkJourney(){return n.target},stopWalking(){n.target=null,n.waypoints=[]},wake(){}},this.makeMesh=Nt,this.cup=this.player.userData.cup.clone(),this.player.add(this.cup),this.leaves.removeFromParent(),this.sweepLeaves=new ml(this),this.brushPoint=new A,this.brushAxis=new A(0,-1.39,.26).normalize(),this.gripDirection=new A;let{scene:i}=await new rl().loadAsync(wf);i.position.set(0,1.72,-4.86),this.scene.add(i)})}resetCamera(){super.resetCamera();let e=this.camera.aspect<.8;this.camera.position.x+=e?.5:1.5,this.camera.position.y+=1.2,this.camera.position.z+=e?6.5:5.5,this.controls.update()}act(e){if(e==="tea")return this.activities?.menu();if(e==="painting")return this.leafArt?.visit();if(e==="sweep"){if(this.localAction?.kind==="sweep")return this.cancelAction();let t=this.sweepLeaves.nearest();return this.walk(t.x,t.z+.65,()=>{this.player.rotation.y=Math.PI,this.startSweep(!1)})}super.act(e==="sip"?"tea":e)}walk(e,t,n){let i=!n&&this.localAction?.kind==="sweep"&&!this.localAction.painting;super.walk(e,t,i?()=>this.startSweep(!1):n)}setMode(e){super.setMode(e),e!=="sweep"&&(this.localAction=null,this.sweepContact=null)}cancelAction(){this.engine.stopWalking(),this.setMode("idle")}startSweep(e){this.setMode("sweep"),this.localAction={kind:"sweep",painting:e,started:performance.now()},this.sweepLeaves.start()}updateActivities(e,t){if(this.sweepLeaves){if(this.localAction?.kind==="sweep"){let n=(e-this.localAction.started)/1550%1,i=n<.6,r=i?n/.6:(n-.6)/.4,o=Math.cos(Math.PI*r)*(i?1:-1),a=i?0:.2*Math.sin(Math.PI*r),{broom:l,arms:c}=this.player.userData;this.brushPoint.set(.12+o*.62,.035+a,.63),this.player.localToWorld(this.brushPoint),this.gripDirection.copy(this.brushPoint),c[1].worldToLocal(this.gripDirection),l.position.set(.09,-.43,.02),this.gripDirection.sub(l.position),l.scale.setScalar(this.gripDirection.length()/Math.hypot(1.39,.26)),l.quaternion.setFromUnitVectors(this.brushAxis,this.gripDirection.normalize()),this.sweepContact={point:this.brushPoint,grounded:i}}this.sweepLeaves.update(t),this.activities?.tick(e,t),this.activities?.applyPoses(),this.leafArt?.tick(e)}}}});function Cf(s=Math.random){return xi[Math.min(35,Math.max(0,Math.floor(s()*xi.length)))]}function co(s){return dE.has(xi[s-1]?.title)?"tea":"listen"}function Lh(s){if(!Array.isArray(s))return[];let e=new Set,t=[];for(let n of s){if(!n||typeof n!="object"||Array.isArray(n))continue;let{id:i,topic:r,date:o}=n;if(!Number.isInteger(i)||i<1||i>xi.length||typeof r!="string"||!Object.hasOwn(gl,r)||typeof o!="string"||Number.isNaN(Date.parse(o)))continue;let a=`${i}:${r}`;if(e.has(a))continue;e.add(a);let l={id:i,topic:r,date:o};if(typeof n.stamp=="string"&&Number.isFinite(Date.parse(n.stamp))&&(l.stamp=new Date(n.stamp).toISOString()),t.push(l),t.length===60)break}return t}var hE,xi,gl,dE,Rf=pt(()=>{hE=[["\u677E\u98CE","\u677E\u98CE\u4E0D\u95EE\u6765\u65F6\u8DEF\uFF0C\u4E14\u628A\u95F2\u6101\u653E\u77F3\u8FB9\u3002","\u6709\u4E9B\u95EE\u9898\uFF0C\u6682\u65F6\u6CA1\u6709\u7B54\u6848\u4E5F\u65E0\u59A8\u3002\u5148\u628A\u81EA\u5DF1\u7684\u8282\u594F\u627E\u56DE\u6765\uFF0C\u8DEF\u4F1A\u6162\u6162\u6E05\u695A\u3002","\u7ED9\u81EA\u5DF1\u7559\u5341\u5206\u949F\uFF0C\u4E0D\u5B89\u6392\u4EFB\u4F55\u4EFB\u52A1\u3002"],["\u65B0\u82BD","\u65E7\u679D\u672A\u6539\u9752\u5C71\u8272\uFF0C\u4E00\u70B9\u65B0\u82BD\u5DF2\u62A5\u6625\u3002","\u53D8\u5316\u5F80\u5F80\u4ECE\u4E0D\u8D77\u773C\u7684\u5730\u65B9\u5F00\u59CB\u3002\u522B\u56E0\u6210\u679C\u8FD8\u5C0F\uFF0C\u5C31\u5426\u5B9A\u5DF2\u7ECF\u4ED8\u51FA\u7684\u52AA\u529B\u3002","\u8BB0\u4E0B\u4E00\u4EF6\u6700\u8FD1\u6BD4\u4EE5\u524D\u505A\u5F97\u66F4\u597D\u7684\u5C0F\u4E8B\u3002"],["\u6E21\u6EAA","\u6EAA\u6D45\u4E5F\u987B\u770B\u843D\u811A\uFF0C\u6B65\u7A33\u81EA\u7136\u5230\u5CB8\u8FB9\u3002","\u4E0D\u5FC5\u4E00\u4E0B\u8D70\u5230\u7EC8\u70B9\u3002\u770B\u6E05\u773C\u524D\u8FD9\u4E00\u6B65\uFF0C\u6BD4\u53CD\u590D\u62C5\u5FC3\u6574\u6761\u8DEF\u66F4\u6709\u5E2E\u52A9\u3002","\u628A\u4E00\u4EF6\u5927\u4E8B\u62C6\u6210\u4E00\u4E2A\u4ECA\u5929\u80FD\u5B8C\u6210\u7684\u5C0F\u6B65\u9AA4\u3002"],["\u5019\u96E8","\u6A90\u4E0B\u542C\u6765\u4E09\u4E24\u6EF4\uFF0C\u6EE1\u5C71\u8349\u6728\u5404\u8212\u7709\u3002","\u4F11\u606F\u4E0D\u662F\u803D\u8BEF\u3002\u6709\u65F6\u505C\u4E0B\u6765\uFF0C\u624D\u80FD\u542C\u89C1\u81EA\u5DF1\u771F\u6B63\u9700\u8981\u4EC0\u4E48\u3002","\u6682\u505C\u4E00\u4E2A\u4E0D\u7D27\u6025\u7684\u5B89\u6392\uFF0C\u7ED9\u81EA\u5DF1\u5598\u53E3\u6C14\u3002"],["\u5F52\u821F","\u8FDC\u5E06\u6536\u5C3D\u6C5F\u5929\u9614\uFF0C\u4E00\u53F6\u5F52\u821F\u5411\u665A\u706F\u3002","\u5411\u5916\u8D70\u4E86\u5F88\u4E45\uFF0C\u4E5F\u53EF\u4EE5\u56DE\u5934\u7167\u987E\u81EA\u5DF1\u7684\u65E5\u5E38\u3002\u719F\u6089\u7684\u5730\u65B9\u80FD\u8BA9\u4EBA\u91CD\u65B0\u7AD9\u7A33\u3002","\u6574\u7406\u4E00\u4E2A\u4F60\u6BCF\u5929\u90FD\u4F1A\u7528\u5230\u7684\u89D2\u843D\u3002"],["\u716E\u8336","\u5C0F\u7089\u6162\u706B\u6E29\u6CC9\u6C34\uFF0C\u8336\u5230\u6E05\u65F6\u8BDD\u4EA6\u8F7B\u3002","\u6709\u4E9B\u8BDD\u9700\u8981\u6162\u4E00\u70B9\u8BF4\u3002\u5148\u542C\u6E05\u695A\u5BF9\u65B9\uFF0C\u4E5F\u7ED9\u81EA\u5DF1\u7684\u60C5\u7EEA\u7559\u4E00\u70B9\u964D\u6E29\u7684\u65F6\u95F4\u3002","\u6C9F\u901A\u524D\u5148\u5199\u4E0B\u4F60\u771F\u6B63\u60F3\u8868\u8FBE\u7684\u4E00\u53E5\u8BDD\u3002"],["\u7559\u767D","\u7EB8\u4E0A\u534A\u5C71\u85CF\u672A\u5C3D\uFF0C\u7A7A\u5904\u8FD8\u5BB9\u4E00\u7247\u4E91\u3002","\u5B89\u6392\u4E0D\u5FC5\u586B\u6EE1\u3002\u7ED9\u8BA1\u5212\u7559\u4E00\u4E9B\u7A7A\u9699\uFF0C\u610F\u5916\u51FA\u73B0\u65F6\u624D\u4E0D\u4F1A\u624B\u5FD9\u811A\u4E71\u3002","\u4ECE\u660E\u5929\u7684\u5B89\u6392\u91CC\u7559\u51FA\u4E00\u6BB5\u7A7A\u767D\u3002"],["\u95EE\u8DEF","\u4E0D\u8BC6\u524D\u5CF0\u4E91\u5916\u5F84\uFF0C\u4E14\u8BE2\u6A35\u5BA2\u8FC7\u6865\u4EBA\u3002","\u8BF7\u6559\u522B\u4EBA\u4E0D\u4F1A\u51CF\u635F\u4F60\u7684\u80FD\u529B\u3002\u4E00\u4E2A\u5177\u4F53\u7684\u95EE\u9898\uFF0C\u5E38\u6BD4\u72EC\u81EA\u7ED5\u8DEF\u66F4\u6709\u6548\u3002","\u627E\u4E00\u4F4D\u5408\u9002\u7684\u4EBA\uFF0C\u95EE\u4E00\u4E2A\u660E\u786E\u7684\u95EE\u9898\u3002"],["\u542C\u6CC9","\u77F3\u95F4\u7EC6\u6C34\u58F0\u58F0\u5728\uFF0C\u9759\u4E0B\u6765\u65F6\u59CB\u5165\u8033\u3002","\u5F53\u592A\u591A\u58F0\u97F3\u6DF7\u5728\u4E00\u8D77\uFF0C\u81EA\u5DF1\u7684\u60F3\u6CD5\u5C31\u5BB9\u6613\u88AB\u6DF9\u6CA1\u3002\u5148\u51CF\u5C11\u5E72\u6270\uFF0C\u518D\u505A\u5224\u65AD\u3002","\u6682\u65F6\u5173\u6389\u4E00\u9879\u4E0D\u5FC5\u8981\u7684\u901A\u77E5\u3002"],["\u4FEE\u7BF1","\u4E0D\u7FA1\u90BB\u56ED\u82B1\u4F3C\u9526\uFF0C\u5148\u5C06\u5C0F\u9662\u7AF9\u7BF1\u4FEE\u3002","\u628A\u6CE8\u610F\u529B\u6536\u56DE\u81EA\u5DF1\u7684\u751F\u6D3B\u3002\u522B\u4EBA\u7684\u8FDB\u5EA6\u65E0\u6CD5\u66FF\u4F60\u51B3\u5B9A\u4EC0\u4E48\u624D\u503C\u5F97\u6295\u5165\u3002","\u5B8C\u6210\u4E00\u4EF6\u5BF9\u81EA\u5DF1\u6709\u7528\u3001\u5374\u4E0D\u9700\u8981\u5C55\u793A\u7684\u5C0F\u4E8B\u3002"],["\u591C\u706F","\u957F\u591C\u672A\u987B\u50AC\u65E5\u51FA\uFF0C\u6848\u5934\u4E00\u76CF\u4EA6\u80FD\u660E\u3002","\u770B\u4E0D\u6E05\u8FDC\u5904\u7684\u65F6\u5019\uFF0C\u53EF\u4EE5\u5148\u501F\u773C\u524D\u7684\u5149\u3002\u4E00\u4E2A\u53EF\u9760\u7684\u5C0F\u4E60\u60EF\u4E5F\u80FD\u5E26\u6765\u652F\u6491\u3002","\u9009\u62E9\u4E00\u4E2A\u7B80\u5355\u4E60\u60EF\uFF0C\u4ECA\u5929\u505A\u4E00\u6B21\u5C31\u597D\u3002"],["\u62C2\u5C18","\u5C18\u843D\u51E0\u56DE\u7686\u53EF\u62C2\uFF0C\u5FC3\u5934\u83AB\u628A\u65E7\u75D5\u7559\u3002","\u4E00\u6B21\u5931\u8BEF\u4E0D\u5FC5\u53D8\u6210\u5BF9\u81EA\u5DF1\u7684\u5B9A\u8BBA\u3002\u4FEE\u6B63\u80FD\u4FEE\u6B63\u7684\uFF0C\u5269\u4E0B\u7684\u6162\u6162\u653E\u4E0B\u3002","\u5C06\u4E00\u6B21\u5931\u8BEF\u6539\u5199\u4E3A\u4E00\u6761\u4E0B\u6B21\u53EF\u7528\u7684\u63D0\u9192\u3002"],["\u671B\u5C71","\u8FDC\u770B\u9752\u5C71\u6D51\u4E00\u8272\uFF0C\u884C\u6765\u5404\u6709\u4E0D\u540C\u5CF0\u3002","\u60F3\u8C61\u91CC\u7684\u9009\u62E9\u5E38\u663E\u5F97\u76F8\u4F3C\u3002\u9760\u8FD1\u4E00\u70B9\uFF0C\u4E86\u89E3\u5177\u4F53\u60C5\u51B5\uFF0C\u5DEE\u522B\u624D\u4F1A\u663E\u51FA\u6765\u3002","\u4E3A\u4E00\u4E2A\u72B9\u8C6B\u7684\u9009\u62E9\u8865\u5145\u4E00\u9879\u771F\u5B9E\u4FE1\u606F\u3002"],["\u7167\u6C34","\u6C34\u9759\u65B9\u80FD\u7559\u6708\u5F71\uFF0C\u98CE\u6765\u4E0D\u5FC5\u602A\u6CE2\u7EB9\u3002","\u60C5\u7EEA\u8D77\u4F0F\u5F88\u81EA\u7136\u3002\u5148\u627F\u8BA4\u6B64\u523B\u7684\u611F\u53D7\uFF0C\u518D\u51B3\u5B9A\u5982\u4F55\u884C\u52A8\uFF0C\u4E0D\u7528\u6025\u7740\u538B\u4F4F\u5B83\u3002","\u7528\u4E00\u53E5\u4E0D\u5E26\u8BC4\u4EF7\u7684\u8BDD\u63CF\u8FF0\u73B0\u5728\u7684\u5FC3\u60C5\u3002"],["\u501F\u4F1E","\u4E00\u4F1E\u80FD\u906E\u53CC\u5BA2\u96E8\uFF0C\u540C\u9014\u672A\u5FC5\u8981\u540C\u8A00\u3002","\u966A\u4F34\u53EF\u4EE5\u5F88\u8F7B\u3002\u65E0\u9700\u628A\u4E00\u5207\u89E3\u91CA\u6E05\u695A\uFF0C\u4E5F\u53EF\u4EE5\u5411\u4FE1\u4EFB\u7684\u4EBA\u5BFB\u6C42\u4E00\u70B9\u652F\u6301\u3002","\u7ED9\u4E00\u4E2A\u719F\u6089\u7684\u4EBA\u53D1\u4E00\u53E5\u771F\u8BDA\u7684\u95EE\u5019\u3002"],["\u7F13\u884C","\u5C71\u5F84\u5F2F\u65F6\u4F11\u62A2\u6B65\uFF0C\u8F6C\u8FC7\u5E7D\u7BC1\u53C8\u89C1\u5929\u3002","\u6682\u65F6\u653E\u6162\u4E0D\u7B49\u4E8E\u540E\u9000\u3002\u7ED5\u8FC7\u963B\u788D\u4E5F\u7B97\u524D\u8FDB\uFF0C\u4E0D\u5FC5\u53EA\u8BA4\u5B9A\u4E00\u79CD\u8DEF\u5F84\u3002","\u7ED9\u773C\u524D\u7684\u95EE\u9898\u5199\u51FA\u7B2C\u4E8C\u79CD\u505A\u6CD5\u3002"],["\u62FE\u77F3","\u6EAA\u5934\u62FE\u5F97\u5BFB\u5E38\u77F3\uFF0C\u7F6E\u5728\u7A97\u524D\u4EA6\u53EF\u89C2\u3002","\u6709\u4EF7\u503C\u7684\u4E1C\u897F\u4E0D\u4E00\u5B9A\u8000\u773C\u3002\u7559\u610F\u65E5\u5E38\u7684\u5C0F\u6EE1\u8DB3\uFF0C\u751F\u6D3B\u4F1A\u591A\u4E00\u4E9B\u843D\u811A\u4E4B\u5904\u3002","\u8BB0\u4E0B\u4ECA\u5929\u4E00\u4EF6\u8BA9\u4F60\u89C9\u5F97\u8212\u670D\u7684\u5C0F\u4E8B\u3002"],["\u5F00\u7A97","\u4E00\u5BA4\u4E45\u5C01\u5C18\u81EA\u805A\uFF0C\u63A8\u7A97\u5148\u8BA9\u6653\u98CE\u6765\u3002","\u65B0\u7684\u89D2\u5EA6\u5E38\u6765\u81EA\u4E00\u6B21\u5C0F\u5C0F\u7684\u6539\u53D8\u3002\u5148\u8BD5\u7740\u6253\u5F00\u4E00\u70B9\uFF0C\u518D\u770B\u662F\u5426\u9002\u5408\u81EA\u5DF1\u3002","\u6362\u4E2A\u73AF\u5883\uFF0C\u91CD\u65B0\u770B\u770B\u540C\u4E00\u4E2A\u95EE\u9898\u3002"],["\u79CD\u7AF9","\u7AF9\u6839\u6DF1\u5904\u65E0\u4EBA\u89C1\uFF0C\u96E8\u540E\u65B0\u7AFF\u81EA\u6709\u8282\u3002","\u770B\u4E0D\u89C1\u7684\u79EF\u7D2F\u4E5F\u6709\u610F\u4E49\u3002\u4E0D\u5FC5\u4E3A\u4E86\u5FEB\u901F\u5C55\u793A\u6210\u679C\uFF0C\u6253\u4E71\u9002\u5408\u81EA\u5DF1\u7684\u8282\u594F\u3002","\u4E3A\u4E00\u9879\u57FA\u7840\u80FD\u529B\u7559\u5341\u4E94\u5206\u949F\u7EC3\u4E60\u3002"],["\u77E5\u6B62","\u6EE1\u676F\u518D\u6CE8\u7EC8\u987B\u6EA2\uFF0C\u7559\u5F97\u4E09\u5206\u597D\u7EED\u8336\u3002","\u77E5\u9053\u81EA\u5DF1\u7684\u5BB9\u91CF\uFF0C\u662F\u7167\u987E\u81EA\u5DF1\u7684\u4E00\u90E8\u5206\u3002\u80FD\u505A\u591A\u5C11\uFF0C\u5C31\u5148\u8BDA\u5B9E\u5730\u627F\u8BA4\u591A\u5C11\u3002","\u4E3A\u4E00\u4E2A\u989D\u5916\u8BF7\u6C42\u8BBE\u5B9A\u6E05\u695A\u7684\u8FB9\u754C\u3002"],["\u8BBF\u53CB","\u67F4\u95E8\u4E0D\u4E3A\u6625\u98CE\u95ED\uFF0C\u6545\u53CB\u6765\u65F6\u6DFB\u4E00\u676F\u3002","\u5173\u7CFB\u9700\u8981\u7EC6\u5C0F\u800C\u771F\u5B9E\u7684\u7167\u6599\u3002\u4E00\u53E5\u95EE\u5019\u6BD4\u4E00\u76F4\u7B49\u5F85\u5408\u9002\u7684\u65F6\u673A\u66F4\u5BB9\u6613\u5F00\u59CB\u3002","\u8054\u7CFB\u4E00\u4F4D\u4F60\u6700\u8FD1\u60F3\u8D77\u7684\u4EBA\u3002"],["\u8BD5\u58A8","\u521D\u7B14\u672A\u5706\u4F55\u788D\u4E8B\uFF0C\u51E0\u884C\u5199\u7F62\u6E10\u4ECE\u5BB9\u3002","\u5F00\u59CB\u65F6\u4E0D\u719F\u7EC3\uFF0C\u662F\u5B66\u4E60\u7684\u4E00\u90E8\u5206\u3002\u8BA9\u7B2C\u4E00\u904D\u7B80\u5355\u4E9B\uFF0C\u7ED9\u7B2C\u4E8C\u904D\u7559\u4E0B\u7A7A\u95F4\u3002","\u505A\u4E00\u4E2A\u4E0D\u8FFD\u6C42\u5B8C\u7F8E\u7684\u521D\u7A3F\u3002"],["\u8FC7\u6865","\u6865\u5934\u4E24\u5CB8\u7686\u98CE\u666F\uFF0C\u62E9\u5B9A\u4E00\u8FB9\u4FBF\u7F13\u884C\u3002","\u9009\u62E9\u603B\u6709\u53D6\u820D\u3002\u5148\u5206\u6E05\u81EA\u5DF1\u6700\u770B\u91CD\u7684\u662F\u4EC0\u4E48\uFF0C\u518D\u63A5\u53D7\u6682\u65F6\u65E0\u6CD5\u517C\u5F97\u7684\u90E8\u5206\u3002","\u4E3A\u4E00\u4E2A\u9009\u62E9\u5217\u51FA\u6700\u91CD\u8981\u7684\u4E24\u9879\u6761\u4EF6\u3002"],["\u6652\u4E66","\u65E7\u5377\u644A\u5F00\u8FCE\u65E5\u6696\uFF0C\u91CD\u8BFB\u53C8\u89C1\u4E00\u884C\u65B0\u3002","\u4EE5\u524D\u7684\u7ECF\u9A8C\u4E5F\u8BB8\u85CF\u7740\u53EF\u7528\u7684\u529E\u6CD5\u3002\u56DE\u770B\u4E0D\u662F\u5012\u9000\uFF0C\u800C\u662F\u91CD\u65B0\u7406\u89E3\u8D70\u8FC7\u7684\u8DEF\u3002","\u7FFB\u770B\u4E00\u4EFD\u65E7\u7B14\u8BB0\uFF0C\u627E\u4E00\u6761\u4ECD\u7136\u6709\u7528\u7684\u7ECF\u9A8C\u3002"],["\u5BFB\u5F84","\u91CE\u8349\u6DF1\u65F6\u8E2A\u8FF9\u6D45\uFF0C\u62E8\u5F00\u4E00\u6B65\u4FBF\u6210\u9014\u3002","\u4E0D\u786E\u5B9A\u65F6\uFF0C\u53EF\u4EE5\u7528\u5C0F\u5C1D\u8BD5\u4EE3\u66FF\u53CD\u590D\u731C\u60F3\u3002\u8BA9\u771F\u5B9E\u53CD\u9988\u5E2E\u52A9\u4F60\u51B3\u5B9A\u4E0B\u4E00\u6B65\u3002","\u8BBE\u8BA1\u4E00\u6B21\u6210\u672C\u5F88\u5C0F\u3001\u968F\u65F6\u80FD\u505C\u4E0B\u7684\u5C1D\u8BD5\u3002"],["\u665A\u7167","\u65E5\u659C\u672A\u51CF\u5EAD\u524D\u6696\uFF0C\u5750\u770B\u5F52\u9E1F\u5165\u6797\u95F4\u3002","\u4E00\u5929\u4E0D\u5FC5\u7528\u505A\u4E86\u591A\u5C11\u6765\u8861\u91CF\u3002\u5E73\u7A33\u5730\u5EA6\u8FC7\uFF0C\u4E5F\u503C\u5F97\u88AB\u597D\u597D\u627F\u8BA4\u3002","\u7761\u524D\u8BB0\u4E0B\u4E00\u4EF6\u5DF2\u7ECF\u5B8C\u6210\u7684\u4E8B\uFF0C\u7136\u540E\u6536\u5DE5\u3002"],["\u7406\u5F26","\u5F26\u7D27\u5F26\u677E\u7686\u6709\u5EA6\uFF0C\u8C03\u5300\u65B9\u5F97\u4E00\u58F0\u6E05\u3002","\u6301\u7EED\u7528\u529B\u672A\u5FC5\u66F4\u6709\u6548\u3002\u68C0\u67E5\u65B9\u6CD5\u548C\u8282\u594F\uFF0C\u5F80\u5F80\u6BD4\u518D\u903C\u81EA\u5DF1\u4E00\u628A\u66F4\u91CD\u8981\u3002","\u8C03\u6574\u4E00\u9879\u8BA9\u4F60\u75B2\u60EB\u7684\u5DE5\u4F5C\u6216\u5B66\u4E60\u5B89\u6392\u3002"],["\u542C\u96E8","\u96E8\u6253\u82AD\u8549\u5404\u6709\u58F0\uFF0C\u4E0D\u987B\u4E07\u53F6\u4E00\u822C\u9F50\u3002","\u4E0D\u540C\u7684\u4EBA\u53EF\u4EE5\u6709\u4E0D\u540C\u7684\u8282\u594F\u3002\u7406\u89E3\u5DEE\u5F02\uFF0C\u4E0D\u5FC5\u6025\u7740\u4E89\u51FA\u8C01\u624D\u662F\u6B63\u786E\u7684\u3002","\u5728\u56DE\u5E94\u4E0D\u540C\u610F\u89C1\u524D\uFF0C\u5148\u590D\u8FF0\u5BF9\u65B9\u7684\u610F\u601D\u3002"],["\u6536\u5E06","\u98CE\u6025\u6682\u5C06\u5E06\u534A\u5377\uFF0C\u821F\u8F7B\u597D\u8FC7\u4E00\u6E7E\u6D41\u3002","\u6761\u4EF6\u6539\u53D8\u65F6\uFF0C\u8C03\u6574\u8BA1\u5212\u662F\u81EA\u7136\u7684\u3002\u4FDD\u62A4\u5DF2\u6709\u7684\u7CBE\u529B\uFF0C\u4E5F\u662F\u5728\u4E3A\u4EE5\u540E\u7559\u4F59\u5730\u3002","\u786E\u8BA4\u4E00\u9879\u8BA1\u5212\u662F\u5426\u9700\u8981\u7F29\u5C0F\u8303\u56F4\u3002"],["\u6625\u6CE5","\u843D\u82B1\u5165\u571F\u975E\u65E0\u7528\uFF0C\u6765\u5C81\u65B0\u679D\u4EA6\u53D7\u6069\u3002","\u4E00\u6BB5\u7ECF\u5386\u7ED3\u675F\u540E\uFF0C\u4ECD\u80FD\u7559\u4E0B\u7ECF\u9A8C\u3002\u5141\u8BB8\u81EA\u5DF1\u9057\u61BE\uFF0C\u4E5F\u7559\u5FC3\u5176\u4E2D\u5B66\u5230\u4E86\u4EC0\u4E48\u3002","\u5199\u4E0B\u8FD9\u6BB5\u7ECF\u5386\u8BA9\u4F60\u66F4\u4E86\u89E3\u81EA\u5DF1\u7684\u54EA\u4E00\u70B9\u3002"],["\u72EC\u5750","\u72EC\u5750\u677E\u9634\u975E\u5BC2\u5BDE\uFF0C\u4E00\u5C71\u98CE\u6708\u53EF\u76F8\u4EB2\u3002","\u72EC\u5904\u53EF\u4EE5\u662F\u4E3B\u52A8\u9009\u62E9\u7684\u7A7A\u95F4\u3002\u4E0D\u5FC5\u65F6\u65F6\u56DE\u5E94\u5916\u754C\uFF0C\u5148\u628A\u6CE8\u610F\u529B\u4EA4\u8FD8\u7ED9\u81EA\u5DF1\u3002","\u5B89\u6392\u4E00\u6BB5\u4E0D\u9700\u8981\u5411\u522B\u4EBA\u89E3\u91CA\u7684\u72EC\u5904\u65F6\u95F4\u3002"],["\u9012\u706F","\u6B64\u706F\u5206\u4E0E\u884C\u4EBA\u540E\uFF0C\u6848\u4E0A\u5FAE\u5149\u672A\u51CF\u660E\u3002","\u529B\u6240\u80FD\u53CA\u7684\u5E2E\u52A9\u53EF\u4EE5\u5F88\u5C0F\u3002\u5206\u4EAB\u7ECF\u9A8C\u6216\u8BA4\u771F\u503E\u542C\uFF0C\u90FD\u80FD\u8BA9\u5173\u7CFB\u591A\u4E00\u70B9\u6E29\u5EA6\u3002","\u505A\u4E00\u4EF6\u4E0D\u8D85\u51FA\u81EA\u5DF1\u8D1F\u62C5\u7684\u5C0F\u5C0F\u5584\u610F\u4E4B\u4E8B\u3002"],["\u6536\u62FE","\u6742\u7269\u79FB\u5F00\u7A97\u4E0B\u6848\uFF0C\u6E05\u98CE\u624D\u597D\u843D\u4E66\u8FB9\u3002","\u6709\u65F6\u56F0\u4F4F\u4EBA\u7684\u4E0D\u662F\u4E8B\u60C5\u592A\u96BE\uFF0C\u800C\u662F\u7EBF\u7D22\u592A\u4E71\u3002\u5148\u6574\u7406\uFF0C\u518D\u51B3\u5B9A\u3002","\u628A\u5FC3\u5934\u7684\u5F85\u529E\u5199\u4E0B\u6765\uFF0C\u53EA\u9009\u4E00\u4EF6\u5148\u505A\u3002"],["\u89C1\u6708","\u6D6E\u4E91\u6682\u63A9\u5C71\u5934\u6708\uFF0C\u83AB\u5411\u957F\u7A7A\u6025\u95EE\u671F\u3002","\u7B49\u5F85\u4F1A\u8BA9\u4EBA\u7126\u8651\uFF0C\u4F46\u53CD\u590D\u8FFD\u95EE\u672A\u5FC5\u5E26\u6765\u65B0\u4FE1\u606F\u3002\u628A\u6CE8\u610F\u529B\u653E\u56DE\u80FD\u638C\u63E1\u7684\u4E8B\u60C5\u3002","\u8BBE\u5B9A\u4E0B\u4E00\u6B21\u67E5\u770B\u8FDB\u5C55\u7684\u65F6\u95F4\uFF0C\u671F\u95F4\u505A\u522B\u7684\u4E8B\u3002"],["\u5B88\u62D9","\u6728\u7897\u7C97\u6210\u80FD\u76DB\u6C34\uFF0C\u5DE7\u96D5\u672A\u5FC5\u8981\u4E89\u5148\u3002","\u5408\u7528\u6BD4\u770B\u8D77\u6765\u6F02\u4EAE\u66F4\u91CD\u8981\u3002\u4FDD\u7559\u7B80\u5355\u7684\u529E\u6CD5\uFF0C\u4E5F\u662F\u4E00\u79CD\u8E0F\u5B9E\u7684\u5224\u65AD\u3002","\u68C0\u67E5\u4E00\u4EF6\u4E8B\u662F\u5426\u5DF2\u7ECF\u8DB3\u591F\u597D\uFF0C\u53EF\u4EE5\u4EA4\u4ED8\u4E86\u3002"],["\u81EA\u5728","\u884C\u5230\u677E\u95F4\u65E0\u522B\u4E8B\uFF0C\u95F2\u4E91\u4E00\u7247\u53BB\u8FD8\u6765\u3002","\u751F\u6D3B\u91CC\u53EF\u4EE5\u6709\u4E0D\u4E3A\u7ED3\u679C\u800C\u505A\u7684\u4E8B\u3002\u559C\u6B22\u4E00\u9635\u98CE\u3001\u4E00\u676F\u8336\uFF0C\u5DF2\u7ECF\u662F\u5145\u5206\u7684\u7406\u7531\u3002","\u4ECA\u5929\u505A\u4E00\u4EF6\u7EAF\u7CB9\u56E0\u4E3A\u559C\u6B22\u7684\u5C0F\u4E8B\u3002"]],xi=hE.map(([s,e,t,n],i)=>Object.freeze({id:i+1,title:s,poem:e,meaning:t,action:n})),gl={\u968F\u7F18:"\u4E0D\u59A8\u4ECE\u6B64\u523B\u6700\u6302\u5FC3\u7684\u4E00\u4EF6\u5C0F\u4E8B\u8BFB\u8D77\uFF0C\u4E0D\u5FC5\u5F3A\u6C42\u6BCF\u4E00\u53E5\u90FD\u9002\u5408\u81EA\u5DF1\u3002",\u5DE5\u4F5C:"\u653E\u5230\u5DE5\u4F5C\u4E2D\uFF0C\u53EF\u4EE5\u60F3\u4E00\u60F3\uFF1A\u54EA\u4E9B\u4E8B\u7531\u4F60\u638C\u63E1\uFF0C\u54EA\u4E9B\u9700\u8981\u6C9F\u901A\u548C\u534F\u4F5C\u3002",\u5B66\u4E1A:"\u653E\u5230\u5B66\u4E60\u4E2D\uFF0C\u53EF\u4EE5\u60F3\u4E00\u60F3\uFF1A\u773C\u524D\u9700\u8981\u8865\u7684\u662F\u65B9\u6CD5\u3001\u7EC3\u4E60\uFF0C\u8FD8\u662F\u9002\u5F53\u7684\u4F11\u606F\u3002",\u4EBA\u9645:"\u653E\u5230\u5173\u7CFB\u4E2D\uFF0C\u53EF\u4EE5\u60F3\u4E00\u60F3\uFF1A\u81EA\u5DF1\u7684\u9700\u8981\u548C\u5BF9\u65B9\u7684\u8FB9\u754C\uFF0C\u662F\u5426\u90FD\u88AB\u597D\u597D\u770B\u89C1\u3002",\u751F\u6D3B:"\u653E\u5230\u65E5\u5E38\u91CC\uFF0C\u53EF\u4EE5\u60F3\u4E00\u60F3\uFF1A\u4EC0\u4E48\u80FD\u8BA9\u63A5\u4E0B\u6765\u7684\u4E00\u5929\u66F4\u4ECE\u5BB9\u4E00\u70B9\u3002"};dE=new Set(["\u716E\u8336","\u8BBF\u53CB","\u501F\u4F1E","\u9012\u706F","\u77E5\u6B62"])});var Uf,zt,El,Fh=pt(()=>{Es();Es();Uf="\u6284\u4E66\u4EBA\u628A\u8336\u6367\u4E86\u597D\u4E00\u4F1A\u513F\uFF0C\u624D\u4ECE\u8896\u4E2D\u5C55\u5F00\u4E00\u9875\u6E7F\u5730\u56FE\u3002\u201C\u8FD9\u91CC\u539F\u6765\u753B\u7740\u4E00\u5EA7\u6865\u3002\u6628\u591C\u6865\u51B2\u8D70\u4E86\uFF0C\u5BF9\u5CB8\u7684\u4EBA\u5374\u628A\u5C0F\u8239\u5212\u4E86\u8FC7\u6765\u3002\u6211\u60F3\u5728\u56FE\u4E0A\u8BB0\u4E0B\u4ED6\u7684\u540D\u5B57\u3002\u201D",zt=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),El=class{constructor(e=Math.random){this.random=e,this.serial=0,this.pairs=[],this.seats=new Set,this.guest={water:!1,fire:!1,boilsAt:0,ready:!1,served:!1},this.leak={site:null,fixed:!1}}snapshot(){return{pairs:this.pairs.map(e=>({...e})),seats:[...this.seats],guest:{...this.guest},leak:{...this.leak}}}leave(e){this.seats.delete(e),this.pairs=this.pairs.filter(t=>t.from!==e&&t.to!==e)}advance(e,t){let n=[];for(let r of[...this.pairs]){let o=e.get(r.from)?.state,a=e.get(r.to)?.state;(!o||!a||zt(o,a)>3||r.until<=t)&&(this.pairs.splice(this.pairs.indexOf(r),1),n.push({kind:"end",from:r.from,to:r.to}))}for(let r of this.seats)e.get(r)?.state.pose!=="meditate"&&(this.seats.delete(r),n.push({kind:"unseat",from:r}));let i=this.guest;return i.boilsAt&&t>=i.boilsAt&&!i.ready&&(i.ready=!0,n.push({kind:"boiled"})),n}act(e,t,n,i){let r=n.get(e)?.state;if(!r)return{error:"\u8BF7\u5148\u8FDB\u5165\u5EAD\u9662\u3002"};let o=t.kind,a=c=>this.pairs.find(h=>h.from===c||h.to===c),l={kind:o,from:e};if(o==="offer"){let c=n.get(t.to)?.state;if(!c||e===t.to||zt(r,c)>2.5)return{error:"\u8BF7\u8D70\u5230\u540C\u4F34\u8EAB\u8FB9\u518D\u9012\u8336\u3002"};if(a(e)||a(t.to))return{error:"\u5148\u7B49\u624B\u4E0A\u7684\u8FD9\u76CF\u8336\u559D\u5B8C\u5427\u3002"};let h={token:++this.serial,from:e,to:t.to,stage:"offered",until:i+3e4};return this.pairs.push(h),{...l,to:h.to}}if(["accept","decline","cancel","clink"].includes(o)){let c=a(e);if(!c||c.token!==t.token||c.until<=i)return{error:"\u8FD9\u76CF\u8336\u5DF2\u7ECF\u6536\u8D77\u4E86\u3002"};if(o==="cancel"&&e!==c.from)return{error:"\u53EA\u6709\u9012\u8336\u4EBA\u53EF\u4EE5\u6536\u76CF\u3002"};if(["accept","decline"].includes(o)&&(e!==c.to||c.stage!=="offered"))return{error:"\u8FD9\u76CF\u8336\u5DF2\u6709\u4EBA\u7167\u5E94\u3002"};if(o==="clink"&&c.stage!=="accepted")return{error:"\u8BF7\u5148\u63A5\u8FC7\u8336\u76CF\u3002"};let h=n.get(e===c.from?c.to:c.from)?.state;return!h||zt(r,h)>3?{error:"\u540C\u4F34\u5DF2\u7ECF\u8D70\u8FDC\u4E86\u3002"}:o==="clink"&&zt(r,h)>1.35?{error:"\u518D\u9760\u8FD1\u540C\u4F34\u4E00\u4E9B\uFF0C\u8336\u76CF\u624D\u78B0\u5F97\u5230\u3002"}:(o==="accept"?(c.stage="accepted",c.until=i+3e4):this.pairs.splice(this.pairs.indexOf(c),1),{...l,from:c.from,to:c.to})}if(o==="invite")return r.pose!=="meditate"?{error:"\u5148\u5728\u84B2\u56E2\u4E0A\u5750\u7A33\uFF0C\u518D\u6446\u8336\u9080\u5750\u3002"}:(this.seats.add(e),l);if(o==="bow"||o==="tap")return l;if(o==="refill")return!this.guest.served||zt(r,ti)>2?{error:"\u5148\u5728\u8336\u5BEE\u7ED9\u5C71\u5BA2\u5949\u4E0A\u7B2C\u4E00\u76CF\u8336\u3002"}:l;if(o==="water"||o==="fire"||o==="serve"){let c=this.guest;if(zt(r,o==="water"?ei:ti)>2)return{error:"\u8D70\u8FD1\u6C34\u4E95\u6216\u8336\u7089\u540E\u518D\u8BD5\u3002"};if(c.served)return{error:"\u5C71\u5BA2\u5DF2\u559D\u8FC7\u8336\u4E86\u3002"};if(o==="serve"){if(!c.ready)return{error:"\u7B49\u58F6\u76D6\u8F7B\u54CD\uFF0C\u518D\u659F\u8336\u3002"};c.served=!0}else{if(c[o])return{error:"\u8FD9\u4E00\u6B65\u5DF2\u6709\u540C\u4F34\u505A\u597D\u4E86\u3002"};c[o]=!0,c.water&&c.fire&&(c.boilsAt=i+3e3)}return l}if(o==="seek"){if(this.leak.site!==null&&!this.leak.fixed)return{error:"\u6A90\u4E0B\u5DF2\u7ECF\u6709\u4EBA\u5728\u627E\u4E86\u3002"};let c=this.leak.site,h=Tn.map((d,f)=>f).filter(d=>d!==c);return this.leak={site:h[Math.floor(this.random()*h.length)],fixed:!1},l}return o==="bell"||o==="repair"?this.leak.site===null||this.leak.fixed?{error:"\u6B64\u523B\u6A90\u4E0B\u6CA1\u6709\u6F0F\u96E8\u3002"}:zt(r,Tn[this.leak.site])>1.8?{error:"\u8FD8\u8981\u518D\u9760\u8FD1\u4E00\u4E9B\u3002"}:(o==="repair"&&(this.leak.fixed=!0),l):{error:"\u5EAD\u9662\u91CC\u6CA1\u6709\u8FD9\u9879\u6D3B\u52A8\u3002"}}}});function Pf(s){let e=new Map;return s.traverse(t=>{if(!t.isMesh)return;let n=i=>!i.color||!/cloth|robe|linen|outer|衣|袍/i.test(i.name)?i:(e.has(i)||e.set(i,i.clone()),e.get(i));t.material=Array.isArray(t.material)?t.material.map(n):n(t.material)}),t=>{let n=new Ee(uE[t]??"#ffffff");for(let[i,r]of e)r.color.copy(i.color).multiply(n)}}function Dh(s,e,t){if(!t.bones){t.bones=new Map;for(let i of["upper_armR","upper_armL","forearmR","forearmL","chest"]){let r=s.group.getObjectByName(i);r&&t.bones.set(r,r.rotation.clone())}}for(let[i,r]of t.bones)i.rotation.copy(r),i.name.startsWith("upper_arm")&&(i.rotation.x-=.8+(t.reach??0)),i.name.startsWith("forearm")&&(i.rotation.x-=1.05-(t.reach??0)*.8);s.group.updateWorldMatrix(!0,!0);let n=s.group.getObjectByName("handR");n&&e.position.copy(s.group.worldToLocal(n.getWorldPosition(new A))),s.commitExternalPose?.()}var uE,Of=pt(()=>{ro();uE=["#c9d9e2","#ccd9b9","#ddcebd"]});var yl,Jf=pt(()=>{ro();Of();Fh();yl=class{constructor(e){this.world=e,this.poses=new Map,this.markers=new Map,this.root=new We,e.scene.add(this.root);let t=(c,h,d,f,u,_)=>e.makeMesh(c,h,new qt({color:d,roughness:.8}),f,u,_),n=new We;n.name="\u9662\u4E2D\u77F3\u4E95",n.position.set(ei.x-.85,Zn(ei.x-.85,ei.z),ei.z),this.root.add(n),t(n,new fn(.52,.55,.54,12,1,!0),"#858578",0,.27,0),t(n,new fn(.48,.48,.02,24),"#546e6b",0,.34,0);for(let c of[-1,1])t(n,new jt(.07,.92,.08),"#76614e",c*.47,.61,0);t(n,new jt(1.18,.09,.1),"#715c47",0,1.08,0),t(n,new fn(.012,.012,.42,8),"#a3916f",.1,.84,0),t(n,new fn(.14,.11,.19,12),"#8b7256",.1,.58,0),this.guest=vf({detail:"young"}),this.guest.group.name="\u907F\u96E8\u7684\u6284\u4E66\u4EBA";let i=ti.x-1,r=ti.z;this.guest.group.position.set(i,Zn(i,r),r),this.guest.group.rotation.y=-Math.PI/2,this.root.add(this.guest.group),this.guest.group.visible=!1,this.guest.ready.then(()=>{this.disposed||(Pf(this.guest.group)(2),this.guest.setMode("kneel"),this.guest.group.visible=!0,e.engine.wake())});let o=t(this.root,new jt(.32,.09,.24),"#ad9875",i+.28,Zn(i,r)+.05,r+.32);o.rotation.y=.2;let a=document.createElement("canvas");a.width=256,a.height=144;let l=a.getContext("2d");l.fillStyle="#cfbd94",l.fillRect(0,0,256,144),l.strokeStyle="#77918c",l.lineWidth=9,l.beginPath(),l.moveTo(2,112),l.bezierCurveTo(62,110,67,36,123,63),l.bezierCurveTo(180,89,172,21,256,26),l.stroke(),l.strokeStyle="#7c765d",l.lineWidth=2;for(let[c,h]of[[17,75],[32,55],[70,39],[147,119],[168,103],[202,84]])l.beginPath(),l.moveTo(c-10,h+8),l.lineTo(c,h-8),l.lineTo(c+13,h+8),l.stroke();l.fillStyle="#9c5848",l.fillRect(219,99,16,18),this.map=t(this.root,new jt(.62,.008,.37),"#ffffff",i+.34,Zn(i,r)+.105,r+.34),this.map.material.map=new Un(a),this.map.material.map.colorSpace="srgb",this.map.rotation.y=.2,this.map.visible=!1,this.guestCup=e.cup.clone(),this.guestCup.visible=!1,this.guest.group.add(this.guestCup),this.guestPose={},this.drop=t(this.root,new Kn(.044,12,10),"#8bb6bf",0,0,0),this.drop.scale.set(1,1.7,1),this.drop.visible=!1}source(e){let t=this.world,n=t.online.visitors.get(e);if(e===(t.online.id??"solo"))return{actor:t.engine.self,cup:t.cup,drinking:t.localAction?.kind==="tea"};if(n?.cup)return{actor:n.actor,cup:n.cup,drinking:n.pose==="tea"}}animate(e){let t=performance.now();if(e.kind==="bow"){let n=this.source(e.from);n&&n.actor.greet(e.from===(this.world.online.id??"solo")?this.world.engine.time:t/1e3)}if(["clink","tap","serve","refill"].includes(e.kind))for(let n of[e.from,e.to].filter(Boolean)){let i=this.poses.get(n)??{};Object.assign(i,{until:t+1200,peer:e.to?n===e.from?e.to:e.from:null,clink:e.kind==="clink"}),this.poses.set(n,i)}this.world.engine.wake()}apply(e){if(this.map.visible=e.guest.served,this.guestCup.visible=e.guest.served&&this.guest.group.visible,this.guestCup.visible)Dh(this.guest,this.guestCup,this.guestPose);else if(this.guestPose.bones){for(let[r,o]of this.guestPose.bones)r.rotation.copy(o);this.guestPose={}}if(!e.pairs.length&&!this.poses.size&&!e.seats.length&&!this.markers.size)return;let t=performance.now(),n=new Set,i=(r,o,a)=>{let l=this.source(r);if(!l)return;let c=this.poses.get(r)??{};n.add(r),this.poses.set(r,c),c.reach=a;let h=this.source(o)?.actor.group.position,d=l.actor.group;h&&(d.rotation.y=Math.atan2(d.position.x-h.x,d.position.z-h.z)),l.cup.visible=!0,Dh(l.actor,l.cup,c)};for(let r of e.pairs)i(r.from,r.to,.4),r.stage==="accepted"&&i(r.to,r.from,.25);for(let[r,o]of this.poses)if(o.until>t)i(r,o.peer,.25+.38*Math.sin(Math.PI*(o.until-t)/1200));else if(!n.has(r)){let a=this.source(r);if(a){for(let[l,c]of o.bones??[])l.rotation.copy(c);a.cup.visible=!!a.drinking}this.poses.delete(r)}for(let[r,o]of this.poses){if(!o.clink||r>o.peer||o.until<=t)continue;let a=this.source(r),l=this.source(o.peer);if(!a||!l)continue;let c=a.cup.getWorldPosition(new A),h=l.cup.getWorldPosition(new A),d=h.clone().sub(c),f=Math.min(.13,d.length()),u=Math.sin(Math.PI*(o.until-t)/1200)*(1-f/Math.max(.001,d.length()))*.5;a.cup.position.copy(a.actor.group.worldToLocal(c.addScaledVector(d,u))),l.cup.position.copy(l.actor.group.worldToLocal(h.addScaledVector(d,-u)))}for(let r of e.seats){if(this.markers.has(r))continue;let o=this.source(r);if(!o)continue;let a=o.cup.clone();a.position.set(.35,.08,.23),a.rotation.set(0,0,0),a.visible=!0,o.actor.group.add(a),this.markers.set(r,a)}for(let[r,o]of this.markers)e.seats.includes(r)||(o.removeFromParent(),this.markers.delete(r))}tick(e,t,n){if(this.guest.update(e/1e3,t,0),this.drop.visible=n.site!==null&&!n.fixed,this.drop.visible){let{x:i,z:r}=Tn[n.site],o=this.world.camera.position,a=!this.world.reduced&&Math.hypot(o.x-i,o.z-r)<18,l=a?e%1150/1150:.65;this.drop.position.set(i,Zn(i,r)+1.65-1.57*l*l,r),a&&this.world.engine.wake()}this.poses.size&&this.world.engine.wake()}pan(e){let t=this.world.engine.self.group.position;return new A(e.x-t.x,0,e.z-t.z).normalize().dot(new A().setFromMatrixColumn(this.world.camera.matrixWorld,0))}dispose(){this.disposed=!0,this.guestCup.removeFromParent(),this.map.material.map.dispose(),this.guest.group.removeFromParent(),this.guest.destroy(),this.root.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),this.root.removeFromParent();for(let e of this.markers.values())e.removeFromParent()}}});var xl,zf=pt(()=>{Fh();Jf();xl=class{constructor(e,{open:t,close:n,toast:i,audio:r,completePractice:o}){Object.assign(this,{world:e,open:t,close:n,toast:i,audio:r,completePractice:o}),this.offline=new El,this.state=e.online.activities??this.offline.snapshot(),this.scene=new yl(e),this.prompt=document.getElementById("courtyard-prompt"),this.prompt.onclick=()=>{this.promptPage==="bell"&&this.state.leak.site!==null?(this.tracking=!0,this.bellUntil=0,this.go(Tn[this.state.leak.site],()=>this.menu("leak"),"\u5FAA\u7740\u540C\u4F34\u7684\u94C3\u58F0\u53BB\u770B\u4E00\u770B\u2026\u2026")):this.menu(this.promptPage)},this.nextCheck=0,this.nextDrip=0,this.visibility=()=>{this.listenAnchor=null,this.listenStart=null,this.listenSeconds=-1},document.addEventListener("visibilitychange",this.visibility)}get me(){return this.world.online.id??"solo"}get position(){return this.world.engine.self.group.position}get pair(){return this.state.pairs.find(e=>e.from===this.me||e.to===this.me)}get panel(){return document.querySelector("dialog[open] #activity-list")}name(e){return this.world.online.visitors.get(e)?.state.name??"\u540C\u4F34"}members(){return new Map([[this.me,{state:{x:this.position.x,z:this.position.z,pose:this.world.engine.mode==="kneel"?"meditate":"idle"}}]])}send(e,t={}){let n=this.world.online,i={type:"activity",kind:e,...t};if(n.id){n.publish(),n.send(i)||this.toast("\u5EAD\u9662\u6B63\u5728\u91CD\u8FDE\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002");return}let r=this.offline.act(this.me,i,this.members(),Date.now());r.error?this.toast(r.error):this.receive(this.offline.snapshot(),r)}receive(e,t){if(this.state=e??this.offline.snapshot(),t){let{kind:n,from:i,to:r}=t,o=i===this.me,a=o||r===this.me,l=this.world.online.visitors.get(i)?.state,c=o||l&&zt(this.position,l)<8;if(this.scene.animate(t),n==="offer"&&o&&this.panel&&this.close(),n==="offer"&&r===this.me&&this.toast(this.name(i)+"\u9012\u6765\u4E00\u76CF\u8336\u3002"),n==="accept"&&(r===this.me&&this.panel&&this.close(),o&&(this.toast(this.name(r)+"\u63A5\u8FC7\u4E86\u4F60\u7684\u8336\u3002"),this.completePractice("tea"))),n==="end"&&a&&this.toast("\u4F60\u4EEC\u5DF2\u6536\u8D77\u8336\u76CF\u3002"),n==="decline"&&o&&this.toast("\u540C\u4F34\u8F7B\u8F7B\u6446\u624B\uFF0C\u8FD9\u76CF\u8336\u5148\u6536\u4E0B\u4E86\u3002"),n==="cancel"&&r===this.me&&this.toast("\u540C\u4F34\u6536\u8D77\u4E86\u8336\u76CF\u3002"),n==="clink"&&(a||c)&&(this.audio.cup(),this.toast("\u4E24\u76CF\u8F7B\u78B0\uFF0C\u8336\u9999\u6B63\u597D\u3002")),n==="tap"&&c&&this.audio.cup(),(n==="water"||n==="fire")&&this.toast(n==="water"?"\u4E00\u6876\u6E05\u6C34\u5DF2\u6CE8\u5165\u8336\u58F6\u3002":"\u7089\u91CC\u7684\u70AD\u706B\u751F\u597D\u4E86\u3002"),n==="boiled"&&(this.audio.kettle(),this.toast("\u58F6\u76D6\u54CD\u4E86\uFF0C\u8336\u53EF\u4EE5\u659F\u4E86\u3002")),(n==="serve"||n==="refill")&&(o?(this.completePractice("tea"),this.menu("guest")):n==="serve"&&this.toast("\u5C71\u5BA2\u6367\u8D77\u8336\uFF0C\u5C55\u5F00\u4E86\u4E00\u9875\u6E7F\u5730\u56FE\u3002")),n==="bell"){let h=Tn[this.state.leak.site],d=this.scene.pan(h);this.audio.tone(960,950,.85,.1,d),this.audio.tone(1440,1430,1.15,.065,d),o||(this.bellUntil=performance.now()+2e4),this.toast((o?"\u4F60":this.name(i))+"\u5728\u6F0F\u74E6\u65C1\u6447\u54CD\u4E86\u94C3\u3002")}n==="repair"&&(this.toast("\u74E6\u7247\u6276\u6B63\uFF0C\u5ECA\u4E0B\u7684\u6EF4\u7B54\u58F0\u505C\u4E86\u3002"),this.tracking=!1)}this.panel&&this.render(),this.refreshPrompt(),this.world.engine.wake()}go(e,t,n){if(this.close(),this.world.cancelAction(),zt(this.position,e)<=1.35){this.world.engine.stopWalking(),t();return}this.world.onStatus(n),this.world.walk(e.x,e.z,t)}clink(e){let t=this.world.online.visitors.get(e.from===this.me?e.to:e.from)?.state;if(!t)return this.toast("\u540C\u4F34\u5DF2\u79BB\u5F00\u3002");let n=zt(this.position,t),i=()=>this.send("clink",{token:e.token});if(this.close(),n<=1.25){i();return}this.world.cancelAction(),this.world.walk(t.x+(this.position.x-t.x)*.75/n,t.z+(this.position.z-t.z)*.75/n,i)}menu(e="home"){this.page=e,this.open('<h2 id="panel-title" class="panel-heading"></h2><p id="activity-intro" class="panel-intro"></p><div id="activity-list" class="choice-list"></div>'),this.render()}render(){let e=this.panel;if(!e)return;let t=e.contains(document.activeElement)?document.activeElement.textContent:null;e.replaceChildren();let n=(c,h)=>{document.getElementById("panel-title").textContent=c,document.getElementById("activity-intro").textContent=h},i=(c,h,d)=>{let f=document.createElement("button");if(f.className="choice",f.textContent=c,d){let u=document.createElement("small");u.textContent=d,f.append(u)}f.onclick=h,e.append(f),f.textContent===t&&f.focus({preventScroll:!0})},r=[...this.world.online.visitors.values()].map(c=>c.state),o=this.pair,a=this.state.guest,l=this.state.leak;if(this.page==="home"){n("\u542C\u677E\u8336\u4E8B","\u5C71\u5BA2\u5728\u8336\u5BEE\u6B47\u811A\uFF0C\u5ECA\u4E0B\u5076\u6709\u6EF4\u6C34\u3002\u4ECA\u65E5\u60F3\u505A\u54EA\u4EF6\u4E8B\uFF1F"),this.world.singlePlayer||i("\u7ED9\u540C\u4F34\u9012\u8336",()=>this.menu("share"),o?"\u624B\u4E2D\u6709\u8336":r.length+" \u4F4D\u540C\u4F34"),i("\u5C71\u5BA2\u6765\u8BBF",()=>this.menu("guest"),a.served?"\u4E00\u9875\u6E7F\u5730\u56FE":"\u5171\u716E\u4E00\u58F6\u8336"),i("\u5FAA\u58F0\u5BFB\u7269",()=>this.menu("leak"),l.fixed?"\u6F0F\u74E6\u5DF2\u4FEE\u597D":"\u5ECA\u4E0B\u5BFB\u6F0F\u74E6"),this.world.singlePlayer||i("\u5EAD\u9662\u96C5\u96C6",()=>this.menu("seats"),this.state.seats.length?this.state.seats.length+" \u5E2D\u76F8\u9080":"\u84B2\u56E2\u65C1\u5019\u53CB"),i("\u81EA\u5DF1\u996E\u4E00\u76CF",()=>{this.close(),this.world.act("sip")});return}if(this.page==="share"){if(n("\u7ED9\u540C\u4F34\u9012\u8336",o?"\u4E00\u76CF\u6E05\u8336\uFF0C\u5728\u4E24\u4EBA\u624B\u4E2D\u4F20\u9012\u3002":r.length?"\u8D70\u5230\u540C\u4F34\u8EAB\u8FB9\uFF0C\u9012\u4E00\u676F\u521A\u659F\u597D\u7684\u8336\u3002":"\u5EAD\u9662\u91CC\u6682\u65F6\u53EA\u6709\u4F60\u3002\u53EF\u4ECE\u53F3\u4E0A\u89D2\u300C\u5EAD\u9662\u540C\u6E38\u300D\u9080\u8BF7\u670B\u53CB\uFF0C\u4E5F\u53EF\u4EE5\u5148\u62DB\u5F85\u5C71\u5BA2\u3002"),o){let c=o.token;o.stage==="accepted"?i("\u8F7B\u8F7B\u78B0\u676F",()=>this.clink(o)):o.to===this.me&&(i("\u63A5\u8FC7"+this.name(o.from)+"\u7684\u8336",()=>this.send("accept",{token:c})),i("\u6446\u624B\u8C22\u8FC7",()=>this.send("decline",{token:c}))),o.from===this.me&&i("\u6536\u8D77\u8336\u76CF",()=>this.send("cancel",{token:c}),o.stage==="offered"?"\u7B49\u5019\u5BF9\u65B9\u63A5\u8336":void 0)}else for(let c of r){let h=zt(c,this.position)<=2.5;i((h?"\u9012\u8336\u7ED9":"\u8D70\u8FD1")+c.name,()=>{h?(this.world.cancelAction(),this.send("offer",{to:c.id})):this.go({x:c.x+.7,z:c.z},()=>this.menu("share"),"\u6B63\u8D70\u5411"+c.name+"\u2026\u2026")})}!o&&(!r.length||this.practice==="tea")&&i("\u53BB\u7ED9\u5C71\u5BA2\u659F\u8336",()=>this.menu("guest"))}else if(this.page==="guest"){if(n("\u5C71\u5BA2\u6765\u8BBF",a.served?Uf:a.ready?"\u8336\u6C64\u5DF2\u6E05\uFF0C\u5C71\u5BA2\u8F7B\u53E9\u684C\u9762\uFF0C\u7B49\u4F60\u659F\u8336\u3002":"\u6284\u4E66\u4EBA\u8FDB\u5C71\u65F6\u6DCB\u4E86\u96E8\uFF0C\u8896\u91CC\u8FD8\u62A4\u7740\u4E00\u5377\u7EB8\u3002\u53D6\u4E00\u6876\u4E95\u6C34\uFF0C\u6DFB\u4E00\u628A\u70AD\uFF0C\u4E3A\u4ED6\u6696\u6696\u624B\u3002"),a.water||i("\u53BB\u4E95\u8FB9\u6C72\u6C34",()=>this.go(ei,()=>this.send("water"),"\u6B63\u8D70\u5411\u9662\u4E2D\u77F3\u4E95\u2026\u2026")),a.fire||i("\u53BB\u8336\u7089\u6DFB\u70AD",()=>this.go(ti,()=>this.send("fire"),"\u6B63\u8D70\u5411\u542C\u677E\u8336\u5BEE\u2026\u2026")),(a.ready||a.served)&&i(a.served?"\u7ED9\u5C71\u5BA2\u7EED\u4E00\u76CF":"\u4E3A\u5C71\u5BA2\u659F\u8336",()=>this.go(ti,()=>this.send(a.served?"refill":"serve"),"\u6B63\u56DE\u8336\u5BEE\u5949\u8336\u2026\u2026")),!a.served){let c=document.createElement("p");c.className="fine-print",c.textContent=(a.water?"\u4E95\u6C34\u5DF2\u5907":"\u5C1A\u5F85\u6C72\u6C34")+" \xB7 "+(a.fire?"\u7089\u706B\u5DF2\u751F":"\u5C1A\u5F85\u6DFB\u70AD")+(a.boilsAt&&!a.ready?" \xB7 \u7B49\u5019\u6C34\u6CB8\u2026\u2026":""),e.append(c)}}else if(this.page==="leak")n("\u5FAA\u58F0\u5BFB\u7269",l.fixed?"\u6276\u6B63\u7684\u74E6\u7247\u6321\u4F4F\u4E86\u4F59\u96E8\u3002":l.site===null?"\u96E8\u540E\u5ECA\u4E0B\u6709\u4E00\u7247\u677E\u52A8\u7684\u74E6\u3002\u6CBF\u7740\u6EF4\u7B54\u58F0\u8D70\uFF0C\u7559\u610F\u6A90\u4E0B\u843D\u4E0B\u7684\u6C34\u73E0\u3002":this.leakHint()),l.site===null||l.fixed?i(l.fixed?"\u518D\u5DE1\u4E00\u6BB5\u5C4B\u6A90":"\u53BB\u5ECA\u4E0B\u542C\u4E00\u542C",()=>this.startSearch(!0)):(i("\u56DE\u5ECA\u4E0B\u5BFB\u627E",()=>this.startSearch(!1)),zt(this.position,Tn[l.site])<=1.8&&(this.world.singlePlayer||i("\u6447\u94C3\u5524\u540C\u4F34",()=>this.send("bell")),i("\u6276\u6B63\u8FD9\u7247\u74E6",()=>this.send("repair"))));else if(this.page==="seats"){let c=this.world.engine.mode==="kneel";n("\u5EAD\u9662\u96C5\u96C6","\u5728\u84B2\u56E2\u65C1\u6446\u4E00\u76CF\u8336\uFF0C\u9080\u9662\u4E2D\u540C\u4F34\u6765\u90BB\u5EA7\u6B47\u811A\u3002\u8D77\u8EAB\u65F6\u4FBF\u6536\u5E2D\u3002"),c?this.state.seats.includes(this.me)||i("\u6446\u8336\u9080\u5750",()=>this.send("invite")):i("\u5BFB\u84B2\u56E2\u843D\u5EA7",()=>{this.close(),this.world.act("meditate")});for(let h of this.state.seats)h!==this.me&&this.world.online.visitors.has(h)&&i("\u8D74"+this.name(h)+"\u7684\u8336\u5E2D",()=>{let d=this.world.online.visitors.get(h);if(!d)return this.render();this.close(),this.world.act("meditate",d.state)});i("\u5411\u540C\u4F34\u884C\u793C",()=>{this.close(),this.send("bow")}),c&&i("\u8F7B\u53E9\u8336\u76CF",()=>{this.close(),this.send("tap")})}i("\u56DE\u5230\u8336\u4E8B",()=>this.menu())}startSearch(e){this.tracking=!0,e&&this.send("seek"),this.go(oo,()=>{this.refreshPrompt(),this.world.onStatus("\u6CBF\u5ECA\u6162\u8D70\uFF0C\u5BFB\u627E\u843D\u4E0B\u7684\u6C34\u73E0\u3002")},"\u6B63\u8D70\u5411\u56DE\u5ECA\u2026\u2026")}leakHint(){let e=Tn[this.state.leak.site],t=zt(this.position,e);if(t<=1.8)return this.world.singlePlayer?"\u6C34\u73E0\u6B63\u843D\u5728\u811A\u8FB9\u3002\u4F38\u624B\u6276\u6B63\u677E\u74E6\u3002":"\u6C34\u73E0\u6B63\u843D\u5728\u811A\u8FB9\u3002\u53EF\u6572\u94C3\u5524\u540C\u4F34\uFF0C\u6216\u4F38\u624B\u6276\u6B63\u677E\u74E6\u3002";let n=this.scene.pan(e);return"\u6EF4\u6C34\u58F0"+(t>8?"\u5F88\u8FDC":t>3?"\u6E10\u8FD1":"\u5C31\u5728\u9644\u8FD1")+"\uFF0C"+(n<-.28?"\u5728\u89C6\u91CE\u5DE6\u4FA7\u3002":n>.28?"\u5728\u89C6\u91CE\u53F3\u4FA7\u3002":"\u6CBF\u56DE\u5ECA\u518D\u542C\u4E00\u542C\u3002")}startPractice(e){if(this.practice=e,this.visibility(),e==="tea"){this.menu(this.world.singlePlayer?"guest":"share");return}this.go(oo,()=>this.world.onStatus("\u5728\u5ECA\u4E0B\u505C\u6B65\uFF0C\u542C\u5341\u79D2\u677E\u98CE\u3002"),"\u6B63\u53BB\u5ECA\u4E0B\u542C\u98CE\u2026\u2026")}refreshPrompt(){let e=this.pair,t=this.state.seats.find(r=>r!==this.me),n="",i="home";e?(i="share",n=e.stage==="accepted"?"\u8F7B\u8F7B\u78B0\u676F":e.to===this.me?this.name(e.from)+"\u9012\u6765\u4E00\u76CF\u8336":"\u7B49\u5019\u63A5\u8336 \xB7 \u6536\u76CF"):this.bellUntil>performance.now()&&this.state.leak.site!==null&&!this.state.leak.fixed?(i="bell",n="\u540C\u4F34\u6447\u54CD\u4E86\u94C3 \xB7 \u5FAA\u58F0\u8D74\u7EA6"):this.tracking&&this.state.leak.site!==null&&!this.state.leak.fixed?(i="leak",n=this.leakHint()):this.state.guest.ready&&!this.state.guest.served?(i="guest",n="\u8336\u6C34\u5DF2\u6CB8 \xB7 \u53BB\u659F\u8336"):t&&(i="seats",n=this.name(t)+"\u6446\u8336\u9080\u5750"),this.promptPage=i,this.prompt.hidden=!n,this.prompt.textContent!==n&&(this.prompt.textContent=n)}tick(e,t){if(this.scene.tick(e,t,this.state.leak),!(e<this.nextCheck)){if(this.nextCheck=e+250,!this.world.online.id)for(let n of this.offline.advance(this.members(),Date.now()))this.receive(this.offline.snapshot(),n);if(this.practice==="listen")if(document.hidden||this.panel||document.querySelector("dialog[open]")||zt(this.position,oo)>2||this.world.engine.walkJourney)this.visibility();else{(!this.listenAnchor||zt(this.listenAnchor,this.position)>.06)&&(this.listenAnchor={x:this.position.x,z:this.position.z},this.listenStart=e);let n=Math.floor((e-this.listenStart)/1e3);this.listenSeconds!==n&&(this.listenSeconds=n,n<10&&this.world.onStatus("\u5ECA\u4E0B\u542C\u98CE \xB7 "+(10-n)+" \u79D2")),n>=10&&(this.practice=null,this.world.onStatus("\u5341\u79D2\u677E\u98CE\uFF0C\u5DF2\u6536\u5165\u7B7E\u518C\u3002"),this.completePractice("listen"))}if(e>=this.nextDrip&&this.state.leak.site!==null&&!this.state.leak.fixed){let n=Tn[this.state.leak.site],i=zt(this.position,n);this.nextDrip=e+600+Math.min(i,10)*70,i<13&&this.audio.drip(this.scene.pan(n),.18/(1+i*.22))}if(this.refreshPrompt(),this.panel){let n=[...this.world.online.visitors.values()].map(r=>r.state.id+String(zt(r.state,this.position)<=2.5)),i=[this.page,this.world.engine.mode,...n,this.page==="leak"&&this.state.leak.site!==null?this.leakHint():""].join("|");i!==this.signature&&(this.signature=i,this.render())}}}applyPoses(){this.scene.apply(this.state)}dispose(){document.removeEventListener("visibilitychange",this.visibility),this.scene.dispose()}}});function Xh({x:s,z:e}){return Math.hypot(s-ke.x,e-ke.z)<=3.2}function Ff(s){return Array.isArray(s)&&s.length===4&&s.every((e,t)=>Number.isFinite(e)&&e>=0&&e<=(t%2?ke.depth:ke.width))}function Df(s){if(!s||typeof s.id!="string"||s.id.length>80||!s.id||!Number.isSafeInteger(s.completedAt)||s.completedAt<=0||s.completedAt>864e13||!Array.isArray(s.leaves)||s.leaves.length!==kt.length||!Array.isArray(s.artists)||s.artists.length>kt.length)return null;let e=new Set,t=new Set;for(let n of s.leaves){if(!Array.isArray(n)||n.length!==5)return null;let[i,r,o,a,l]=n;if(!Number.isInteger(i)||!Number.isInteger(l)||!kt[i]||!kt[l]||kt[i].kind!==kt[l].kind||e.has(i)||t.has(l)||!Ff([r,o,r,o])||!Number.isFinite(a))return null;e.add(i),t.add(l)}return s.artists.every(n=>n&&typeof n.id=="string"&&n.id.length<=80&&typeof n.name=="string"&&n.name.length>=1&&n.name.length<=8&&typeof n.sealed=="boolean")?ys.from(s):null}var fE,pE,$f,mE,kt,_E,Bf,Gh,Lf,ys,Tl=pt(()=>{pl();Es();Es();fE=.26,pE=.24,$f=[[.87,1.49,.37],[1.13,1.65,.37],[1.45,1.77,.22],[1.8,1.82,.08],[2.15,1.83,-.04],[2.5,1.78,-.17],[2.82,1.67,-.33],[3.1,1.5,-.47]],mE=[[2.14,.42,1.25],[2.13,.67,1.36],[2.12,.96,1.4],[2.12,1.25,1.52],[1.91,.91,1.15],[1.72,1.13,1.12],[1.88,1.28,1.4],[1.52,1.35,.04]],kt=[...$f,...mE].map(([s,e,t],n)=>({x:s,z:e,angle:t,kind:n<$f.length?"hull":"sail"})),_E=[[.32,1.44],[.57,1.63],[.39,1.87],[.24,2.09],[.7,2.05],[.9,2.26],[1.18,2.14],[1.45,2.28],[2.61,.27],[2.88,.41],[3.15,.32],[3.45,.45],[2.86,.75],[3.18,.68],[3.42,.91],[3.69,.65]];Bf=(s,e)=>Math.min(e-.12,Math.max(.12,s)),Gh=s=>Math.round(s*1e3)/1e3,Lf=s=>[s.id,Gh(s.x),Gh(s.z),Gh(s.angle),s.slot],ys=class s{constructor(e){this.id=e,this.leaves=_E.map(([t,n],i)=>({id:i,x:t,z:n,kind:kt[i].kind,angle:Math.sin(i*13)*2,slot:-1})),this.placed=new Set,this.artists=new Map,this.completedAt=0,this.dirty=new Set,this.detailsChanged=!1}sweep(e,t,n,i){if(this.completedAt||!Array.isArray(e)||!e.length||e.length>24||!e.every(Ff))return;let r=this.placed.size;for(let[o,a,l,c]of e){let h=Math.hypot(l-o,c-a);if(h<.003)continue;let d=Math.ceil(h/.08),f=(l-o)/d,u=(c-a)/d,_={x:o,z:a},g={x:o,z:a};for(let m=0;m<d;m++){g.x+=f,g.z+=u;for(let p of this.leaves){if(p.slot>=0||fl(p.x,p.z,_,g)>fE)continue;let x=Bf(p.x+f,ke.width),S=Bf(p.z+u,ke.depth);x===p.x&&S===p.z||(p.x=x,p.z=S,p.angle+=(f+u)*1.4,this.settle(p),this.dirty.add(p.id))}_.x=g.x,_.z=g.z}}this.placed.size>r&&!this.artists.has(t)&&(this.artists.set(t,{id:t,name:n,sealed:!1}),this.detailsChanged=!0),this.placed.size===kt.length&&(this.completedAt=i,this.detailsChanged=!0)}settle(e){let t=-1,n=pE;for(let r=0;r<kt.length;r++){let o=kt[r];if(e.kind!==o.kind||this.placed.has(r))continue;let a=Math.hypot(e.x-o.x,e.z-o.z);a<n&&(t=r,n=a)}if(t<0)return;let i=kt[t];e.x=i.x+(e.x-i.x)*.25,e.z=i.z+(e.z-i.z)*.25,e.angle=i.angle+.12*Math.sin(e.angle),e.slot=t,this.placed.add(t)}seal(e){let t=this.artists.get(e);return!this.completedAt||!t?!1:(t.sealed||(t.sealed=!0,this.detailsChanged=!0),!0)}canRestart(e){return!!this.completedAt&&[...this.artists.values()].every(t=>t.sealed||!e.has(t.id))}details(){return{completedAt:this.completedAt,artists:[...this.artists.values()].map(e=>({...e}))}}snapshot(){return{id:this.id,leaves:this.leaves.map(Lf),...this.details()}}takeChanges(){if(!this.dirty.size&&!this.detailsChanged)return null;let e={id:this.id,leaves:[...this.dirty].map(t=>Lf(this.leaves[t]))};return this.detailsChanged&&Object.assign(e,this.details()),this.dirty.clear(),this.detailsChanged=!1,e}apply(e){if(e.id!==this.id)return!1;for(let[t,n,i,r,o]of e.leaves)Object.assign(this.leaves[t],{x:n,z:i,angle:r,slot:o}),o>=0&&this.placed.add(o);return e.artists&&(this.artists=new Map(e.artists.map(t=>[t.id,{...t}])),this.completedAt=e.completedAt),!0}static from(e){let t=new s(e.id);return t.apply(e),t}}});function Xf(s){let e=document.createElement("canvas");e.width=s,e.height=Math.round(s*ke.depth/ke.width);let t=e.getContext("2d");t.scale(s/ke.width,s/ke.width);let n=t.createLinearGradient(0,0,0,ke.depth);n.addColorStop(0,"#ece6cf"),n.addColorStop(.64,"#f4ecd7"),n.addColorStop(1,"#d9e1cf"),t.fillStyle=n,t.fillRect(0,0,ke.width,ke.depth);for(let[o,a]of[[.25,"#c9ceba"],[.16,"#d4d6c1"]]){t.beginPath(),t.moveTo(0,.48);for(let l=0;l<=80;l++){let c=l*.05,h=.42-o*Math.pow((1+Math.cos(c*3.9+o*8))*.5,2)-.02*Math.sin(c*20);t.lineTo(c,h)}t.lineTo(4,.48),t.closePath(),t.fillStyle=a,t.fill()}let i=41,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;t.strokeStyle="rgba(100,86,61,.12)",t.lineWidth=.003,t.beginPath();for(let o=0;o<900;o++){let a=r()*4,l=r()*2.5;t.moveTo(a,l),t.lineTo(a+.008+r()*.024,l+.001)}return t.stroke(),e}function Gf(s,e){s.save(),s.translate(e.x,e.z),s.rotate(e.angle);let t=e.kind==="hull"?.235:.19;s.scale(t,t),s.beginPath(),s.moveTo(-1,0),s.bezierCurveTo(-.63,-.41,.16,-.56,1,-.05),s.bezierCurveTo(.48,.38,-.28,.53,-1,0),s.fillStyle=(e.kind==="hull"?gE:EE)[e.id%4],s.fill(),s.strokeStyle=e.kind==="hull"?"#ce9d66":"#f2d98d",s.lineWidth=.037,s.lineCap="round",s.beginPath(),s.moveTo(-.94,0),s.quadraticCurveTo(.02,-.08,.87,-.05);for(let n of[-.48,-.12,.26])s.moveTo(n,-.035),s.lineTo(n+.18,-.26),s.moveTo(n,-.025),s.lineTo(n+.21,.21);s.stroke(),s.restore()}function yE(s,e){s.save(),s.strokeStyle="#72978c",s.lineWidth=.012;for(let t=0;t<3;t++){let n=(e+t/3)%1;s.globalAlpha=.18+.38*(1-n),s.beginPath(),s.ellipse(2,1.91,.44+n*1.38,.045+n*.23,0,.17,Math.PI-.17),s.stroke()}s.restore()}function qf(s,e,t,n=.8){let i=s.getContext("2d"),r=s.width/ke.width;if(i.drawImage(e,0,0,s.width,s.height),i.save(),i.scale(r,r),t.completedAt)yE(i,n),i.fillStyle="rgba(210,171,87,.29)",i.strokeStyle="#b89b63",i.lineWidth=.009,i.beginPath(),i.moveTo(2.16,.32),i.bezierCurveTo(2.02,.7,1.66,1.22,1.32,1.42),i.quadraticCurveTo(1.76,1.37,2.16,1.46),i.closePath(),i.fill(),i.stroke(),i.strokeStyle="#a99f81",i.beginPath(),i.moveTo(2.17,.33),i.lineTo(2.92,1.6),i.stroke(),i.fillStyle="rgba(133,92,59,.22)",i.beginPath(),i.moveTo(.7,1.43),i.quadraticCurveTo(1.97,1.78,3.27,1.43),i.quadraticCurveTo(2.08,2.24,.7,1.43),i.fill();else for(let[o,a]of kt.entries())t.placed.has(o)||(i.save(),i.translate(a.x,a.z),i.rotate(a.angle),i.strokeStyle=a.kind==="hull"?"#936e4b":"#b08b3c",i.lineWidth=.011,i.setLineDash([.035,.026]),i.beginPath(),i.ellipse(0,0,a.kind==="hull"?.22:.18,.077,0,0,Math.PI*2),i.stroke(),i.restore());i.strokeStyle=t.completedAt?"#73624a":"rgba(115,98,74,.38)",i.lineWidth=.017,i.beginPath(),i.moveTo(2.18,1.78),i.lineTo(2.16,.27),i.stroke();for(let o of t.leaves)o.slot>=0&&Gf(i,o);for(let o of t.leaves)o.slot<0&&Gf(i,o);i.restore()}function xE(s,e,t,n,i){s.save(),s.translate(t,n),s.rotate(-.035),s.fillStyle="#9b4e3c",s.fillRect(0,0,i,i),s.strokeStyle="#edd7ae",s.lineWidth=1.5,s.strokeRect(3,3,i-6,i-6),s.font="bold "+i*.32+"px "+vl,s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff0d0";let r=Array.from(e);r.length===2?(s.fillText(r[0],i/2,i*.3),s.fillText(r[1],i/2,i*.7)):s.fillText(e,i/2,i*.52,i-6),s.restore()}function Kf(s){let e=document.createElement("canvas");e.width=1440,e.height=1110;let t=e.getContext("2d");t.fillStyle="#f5efdf",t.fillRect(0,0,1440,1110),t.strokeStyle="#b99e73",t.strokeRect(26,26,1388,1058),t.fillStyle="#304b42",t.font="58px "+vl,t.fillText("\u4E00\u53F6\u821F",84,103),t.textAlign="right",t.font="24px "+vl,t.fillText("\u542C\u677E\u89C2 \xB7 \u843D\u53F6\u753B\u7B3A",1354,94),t.textAlign="left";let n=Xf(1280),i=document.createElement("canvas");i.width=1280,i.height=800,qf(i,n,s),t.drawImage(i,80,144),t.fillStyle="#686754",t.font="24px "+vl,t.fillText(new Date(s.completedAt).toLocaleDateString("zh-CN",{year:"numeric",month:"long",day:"numeric"}),82,1032);let r=[...s.artists.values()].filter(o=>o.sealed);return r.forEach((o,a)=>xE(t,o.name,1340-(r.length-a)*52,989,44)),e}var gE,EE,vl,Sl,kf=pt(()=>{Tl();ro();gE=["#86512f","#975e37","#a26b3d","#805033"],EE=["#cb9b42","#d8ac50","#c18c36","#d5a24a"],vl='"KaiTi","STKaiti","Noto Serif SC",serif';Sl=class{constructor(e){this.canvas=document.createElement("canvas"),this.canvas.width=800,this.canvas.height=500,this.base=Xf(800),this.texture=new Un(this.canvas),this.texture.colorSpace="srgb",this.texture.generateMipmaps=!1,this.texture.minFilter=this.texture.magFilter;let t=[],n=[];for(let[r,o]of[[0,0],[0,1],[1,0],[1,0],[0,1],[1,1]]){let a=ke.x+(r-.5)*ke.width,l=ke.z+(o-.5)*ke.depth;t.push(a,Zn(a,l)+.025,l),n.push(r,1-o)}let i=new st;i.setAttribute("position",new it(new Float32Array(t),3)),i.setAttribute("uv",new it(new Float32Array(n),2)),this.mesh=new St(i,new Ct({map:this.texture,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),this.mesh.name="\u843D\u53F6\u753B\u5E2D \xB7 \u4E00\u53F6\u821F",e.scene.add(this.mesh)}draw(e,t){qf(this.canvas,this.base,e,t),this.texture.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.texture.dispose()}}});var bl,Wf=pt(()=>{Tl();bl=class{constructor(e,t,n){this.canvas=e,this.position={x:.45,z:1.75},this.abort=new AbortController;let i=(a,l)=>e.addEventListener(a,l,{signal:this.abort.signal}),r=a=>{let l=e.getBoundingClientRect(),c=(h,d,f)=>Math.round(Math.max(0,Math.min(f,h/d*f))*1e3)/1e3;return{x:c(a.clientX-l.left,l.width,ke.width),z:c(a.clientY-l.top,l.height,ke.depth)}},o=(a,l)=>{let c=this.position;l&&t()&&(c.x!==a.x||c.z!==a.z)&&n([c.x,c.z,a.x,a.z]),this.position=a,this.cursor&&(this.cursor.style.left=a.x/ke.width*100+"%",this.cursor.style.top=a.z/ke.depth*100+"%",this.cursor.hidden=!t())};i("pointerdown",a=>{this.pointer!=null||a.button!==0||!t()||(a.preventDefault(),e.focus({preventScroll:!0}),this.pointer=a.pointerId,e.setPointerCapture(a.pointerId),o(r(a),!1))}),i("pointermove",a=>{this.pointer!=null&&a.pointerId!==this.pointer||o(r(a),this.pointer===a.pointerId)}),i("pointerup",a=>{a.pointerId===this.pointer&&(o(r(a),!0),this.release())}),i("pointercancel",()=>this.release()),i("lostpointercapture",()=>{this.pointer=null}),i("pointerleave",()=>{this.pointer==null&&this.cursor&&(this.cursor.hidden=!0)}),i("blur",()=>this.release()),i("keydown",a=>{if(!t())return;if(a.code==="Space"){a.preventDefault(),a.stopPropagation(),this.space=!0,o(this.position,!1);return}let l={ArrowLeft:[-.09,0],ArrowRight:[.09,0],ArrowUp:[0,-.09],ArrowDown:[0,.09]}[a.key];l&&(a.preventDefault(),a.stopPropagation(),o({x:Math.max(0,Math.min(ke.width,this.position.x+l[0])),z:Math.max(0,Math.min(ke.depth,this.position.z+l[1]))},this.space))}),i("keyup",a=>{a.code==="Space"&&(a.preventDefault(),a.stopPropagation(),this.space=!1)})}release(){let e=this.pointer;this.pointer=null,this.space=!1,e!=null&&this.canvas.hasPointerCapture(e)&&this.canvas.releasePointerCapture(e)}dispose(){this.release(),this.abort.abort()}}});var Tt,Yf,TE,xs,Vf,Nl,Qf=pt(()=>{Tl();kf();Wf();Tt=s=>document.getElementById(s),Yf=()=>"solo-"+Array.from(crypto.getRandomValues(new Uint32Array(3))).join("-"),TE=s=>new Date(s).toLocaleDateString("zh-CN"),xs=s=>[...s.artists.values()].filter(e=>e.sealed).map(e=>e.name).join("\u3001"),Vf=kt.filter(s=>s.kind==="hull").length,Nl=class{constructor(e,{open:t,close:n,toast:i,audio:r,store:o}){Object.assign(this,{world:e,open:t,close:n,toast:i,audio:r,store:o}),this.solo=new ys(Yf());let a=o.get("leaf-prints",[]);this.album=Array.isArray(a)?a.slice(0,12).map(Df).filter(Boolean):[],this.mat=new Sl(e),this.brush=new bl(this.mat.canvas,()=>this.canDraw(),l=>this.queue(l)),this.mat.canvas.tabIndex=0,this.mat.canvas.setAttribute("aria-label","\u843D\u53F6\u753B\u5E2D\uFF0C\u65B9\u5411\u952E\u79FB\u52A8\u5E1A\u5C16\uFF0C\u6309\u4F4F\u7A7A\u683C\u5E76\u7528\u65B9\u5411\u952E\u63A8\u53F6"),this.segments=[],this.nextSend=0,this.nextFrame=0,this.dirty=!0,this.closed=()=>{!this.boardOpen&&(this.mode||this.previewId)&&this.leave()},Tt("panel").addEventListener("close",this.closed)}get boardOpen(){return!!this.board?.isConnected&&Tt("panel").open}get current(){return this.mode!=="solo"&&this.world.online.painting||this.solo}get artist(){return this.mode==="room"?this.world.online.artist:"solo"}get connected(){return this.mode!=="room"||!!this.world.online.id}canDraw(){return this.boardOpen&&this.connected&&!this.current.completedAt}visit(){let e=this.world,t=e.engine.self.group.position;if(e.cancelAction(),Xh(t)){this.enter();return}e.onStatus("\u6B63\u6CBF\u5EAD\u9662\u5C0F\u8DEF\u524D\u5F80\u843D\u53F6\u753B\u5E2D\u2026\u2026");let n=(e.online.name?.codePointAt(0)??0)%2?.67:-.67;e.walk(ke.x+n,ke.z+ke.depth/2+.35,()=>this.enter())}enter(){let e=this.world.engine,t=e.self.group;e.stopWalking(),t.rotation.y=Math.atan2(t.position.x-ke.x,t.position.z-ke.z),this.mode=this.world.online.id&&this.world.online.painting?"room":"solo",this.open('<section id="leaf-board"><h2 id="panel-title" class="panel-heading">\u4E00\u53F6\u821F</h2><p id="leaf-instruction" class="panel-intro"></p><div class="leaf-pad"><span class="leaf-cursor" aria-hidden="true" hidden></span></div><div class="leaf-progress" role="status"><span id="leaf-hull"></span><span id="leaf-sail"></span></div><p id="leaf-signatures" class="leaf-signatures"></p><div class="button-row"><button id="leaf-seal" class="soft-button">\u843D\u6211\u7684\u5370</button><button id="leaf-print" class="wide-button">\u62D3\u4E3A\u753B\u7B3A</button></div><div class="leaf-links"><button id="leaf-album">\u6211\u7684\u753B\u7B3A</button><button id="leaf-again">\u518D\u94FA\u4E00\u5E45</button></div></section>'),this.board=Tt("leaf-board");let n=this.board.querySelector(".leaf-pad");n.prepend(this.mat.canvas),this.brush.cursor=n.querySelector(".leaf-cursor"),Tt("leaf-seal").onclick=()=>this.command("seal"),Tt("leaf-print").onclick=()=>this.keepPrint(),Tt("leaf-again").onclick=()=>this.command("restart"),Tt("leaf-album").onclick=()=>this.showAlbum(),this.lastComplete=this.current.completedAt,this.changed(this.mode),this.mat.canvas.focus({preventScroll:!0}),this.world.onStatus("")}queue(e){if(this.canDraw())if(this.lastInput=performance.now(),this.world.localAction?.painting||this.world.startSweep(!0),this.segments.length<24)this.segments.push(e);else{let t=this.segments.at(-1);t[2]===e[0]&&t[3]===e[1]&&(t[2]=e[2],t[3]=e[3])}}flush(){if(!this.segments.length)return;let e=this.segments;this.segments=[],this.connected&&!this.current.completedAt&&this.command("stroke",e)}command(e,t){let n=this.current;if(this.mode==="room"){let i=this.world.online;i.publish(),i.send({type:"painting",kind:e,id:n.id,segments:t})||this.note("\u6B63\u5728\u91CD\u8FDE\uFF0C\u753B\u5E2D\u5DF2\u7559\u5728\u539F\u5904\u3002");return}if(e==="stroke"&&n.sweep(t,"solo","\u95F2\u4E91",Date.now()),e==="seal"&&n.seal("solo"),e==="restart"){if(!n.canRestart(new Set(["solo"])))return this.note("\u5148\u4E3A\u8FD9\u4E00\u5E45\u753B\u843D\u5370\u3002");this.remember(n),this.solo=new ys(Yf()),this.changed("solo");return}n.takeChanges()&&this.changed("solo")}beforeReplacement(e){e?.completedAt&&(e.artists.has(this.world.online.artist)||this.boardOpen&&this.mode==="room")&&this.remember(e)}roomChanged(){this.mode!=="solo"&&(this.stopBrush(),this.changed("room"))}changed(e){if(e==="room"&&this.mode==="solo")return;let t=this.current;t.completedAt&&this.lastComplete!==t.completedAt&&(this.boardOpen||Xh(this.world.engine.self.group.position))&&(this.rippleStart=performance.now(),this.audio.chime()),t.completedAt||(this.rippleStart=null),this.lastComplete=t.completedAt,this.dirty=!0;let n=t.completedAt&&this.album.find(i=>i.id===t.id);n&&xs(n)!==xs(t)&&(this.remember(t),this.previewId===t.id&&Tt("leaf-preview")&&this.renderPrint(t)),this.boardOpen&&this.reflect()}note(e){this.boardOpen?Tt("leaf-instruction").textContent=e:this.toast(e)}reflect(){let e=this.current,t=e.leaves.filter(o=>o.kind==="hull"&&o.slot>=0).length,n=e.artists.get(this.artist),i=(o,a)=>{let l=Tt(o);l.textContent!==a&&(l.textContent=a)};i("leaf-hull","\u8910\u53F6 \xB7 \u8239\u8EAB "+t+" / "+Vf),i("leaf-sail","\u91D1\u53F6 \xB7 \u98CE\u5E06 "+(e.placed.size-t)+" / "+(kt.length-Vf));let r="\u4ECE\u53F6\u5806\u5411\u865A\u7EBF\u8F7B\u626B\u3002\u8910\u53F6\u6210\u8239\uFF0C\u91D1\u53F6\u4F5C\u5E06\u3002";this.mode==="room"&&(r+="\u6BCF\u4F4D\u626B\u5165\u843D\u53F6\u7684\u753B\u53CB\u90FD\u53EF\u843D\u5370\u3002"),e.completedAt&&(r=n?"\u821F\u5DF2\u6210\uFF0C\u6C34\u7EB9\u521D\u8D77\u3002\u53EF\u4EE5\u843D\u5370\uFF0C\u4E5F\u53EF\u4EE5\u628A\u6B64\u523B\u62D3\u6210\u753B\u7B3A\u3002":"\u821F\u5DF2\u6210\u3002\u53EF\u4EE5\u628A\u540C\u5EAD\u753B\u53CB\u7684\u4F5C\u54C1\u62D3\u4E3A\u753B\u7B3A\u3002"),this.connected||(r="\u6B63\u5728\u91CD\u8FDE\u3002\u753B\u5E2D\u5DF2\u4FDD\u7559\uFF0C\u8FDE\u4E0A\u540E\u53EF\u7EE7\u7EED\u843D\u7B14\u3002"),i("leaf-instruction",r),i("leaf-signatures",e.completedAt?xs(e)?"\u5DF2\u843D\u5370 \xB7 "+xs(e):"\u753B\u89D2\u7559\u767D\uFF0C\u5019\u753B\u53CB\u843D\u5370\u3002":"\u952E\u76D8\u53EF\u7528\u65B9\u5411\u952E\u79FB\u5E1A\uFF0C\u6309\u4F4F\u7A7A\u683C\u626B\u53F6\u3002"),Tt("leaf-seal").hidden=!e.completedAt||!n,Tt("leaf-seal").disabled=!this.connected||!!n?.sealed,i("leaf-seal",n?.sealed?"\u5DF2\u843D\u5370 \xB7 "+n.name:"\u843D\u6211\u7684\u5370"),Tt("leaf-print").hidden=!e.completedAt,Tt("leaf-again").hidden=!e.completedAt,Tt("leaf-again").disabled=!this.connected,Tt("leaf-album").hidden=!this.album.length,(e.completedAt||!this.connected)&&(this.brush.cursor.hidden=!0,this.stopBrush())}stopBrush(){this.brush.release(),this.segments.length=0,this.world.localAction?.painting&&this.world.cancelAction()}leave(){this.flush(),this.stopBrush(),this.board=null,this.brush.cursor=null,this.mode=null,this.previewId=null,this.dirty=!0}tick(e){this.segments.length&&e>=this.nextSend&&(this.nextSend=e+100,this.flush()),this.world.localAction?.painting&&!this.segments.length&&e-this.lastInput>300&&this.world.cancelAction();let t=this.rippleStart!=null&&!this.world.reduced&&e-this.rippleStart<2400;!this.dirty&&(!t||e<this.nextFrame)||(this.nextFrame=e+66,this.mat.draw(this.current,t?Math.max(0,e-this.rippleStart)/1250:.8),this.world.engine.wake(),this.dirty=!1,t||(this.rippleStart=null))}remember(e){let t=ys.from(e.snapshot());return this.album=[t,...this.album.filter(n=>n.id!==e.id)].slice(0,12),this.store.set("leaf-prints",this.album.map(n=>n.snapshot()))}keepPrint(){let e=this.current;if(!e.completedAt)return;let t=this.remember(e);this.showPrint(this.album[0]),t||this.toast("\u672C\u6B21\u753B\u7B3A\u5DF2\u62D3\u597D\uFF0C\u53EF\u4E0B\u8F7D PNG \u7559\u5B58\u3002")}renderPrint(e){let t=Kf(e);t.setAttribute("aria-label","\u4E00\u53F6\u821F\u753B\u7B3A\uFF0C\u843D\u5370\u4EBA "+(xs(e)||"\u65E0")),Tt("leaf-preview").replaceChildren(t)}showPrint(e){this.leave(),this.open('<h2 id="panel-title" class="panel-heading">\u4E00\u53F6\u821F \xB7 \u5EAD\u9662\u753B\u7B3A</h2><div id="leaf-preview"></div><div class="button-row"><button id="leaf-back" class="soft-button">\u6211\u7684\u753B\u7B3A</button><button id="leaf-png" class="wide-button">\u4E0B\u8F7D PNG</button></div>'),this.previewId=e.id,this.renderPrint(e),Tt("leaf-back").onclick=()=>this.showAlbum(),Tt("leaf-png").onclick=()=>Tt("leaf-preview").firstElementChild.toBlob(t=>{if(!t){this.toast("\u672A\u80FD\u751F\u6210\u753B\u7B3A\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002");return}let n=URL.createObjectURL(t),i=document.createElement("a");i.href=n,i.download="\u542C\u677E\u89C2-\u4E00\u53F6\u821F-"+new Date(e.completedAt).toISOString().slice(0,10)+".png",i.click(),setTimeout(()=>URL.revokeObjectURL(n),1e4)},"image/png")}showAlbum(){this.leave(),this.open('<h2 id="panel-title" class="panel-heading">\u6211\u7684\u753B\u7B3A</h2><p class="panel-intro">\u6700\u8FD1\u62D3\u5B58\u7684\u5341\u4E8C\u5E45\u5EAD\u9662\u753B\u7B3A\u3002</p><div id="leaf-prints" class="choice-list"></div><button id="leaf-return" class="soft-button">\u524D\u5F80\u753B\u5E2D</button>');let e=Tt("leaf-prints");for(let t of this.album){let n=document.createElement("button");n.className="choice",n.textContent="\u4E00\u53F6\u821F";let i=document.createElement("small");i.textContent=TE(t.completedAt)+(xs(t)?" \xB7 "+xs(t):""),n.append(i),n.onclick=()=>this.showPrint(t),e.append(n)}Tt("leaf-return").onclick=()=>{this.close(),this.visit()}}dispose(){this.stopBrush(),Tt("panel").removeEventListener("close",this.closed),this.brush.dispose(),this.mat.dispose()}}});function cr(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${jf[s]||jf.sun}</svg>`}var jf,Hf=pt(()=>{jf={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',rain:'<path d="M6 15a5 5 0 1 1 2-9 6 6 0 0 1 11 4 3 3 0 0 1-1 6H6m1 2-1 3m6-3-1 3m6-3-1 3"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM17 9l5 6m0-6-5 6"/>',settings:'<path d="m9 3-1 3-3 1v4l-2 1 2 2v4l3 1 1 3h5l1-3 3-1v-4l2-2-2-1V7l-3-1-1-3z"/><circle cx="11.5" cy="12.5" r="3"/>',meditate:'<circle cx="12" cy="5" r="2.5"/><path d="m8 11 4-3 4 3 1 5m-10 0 1-5m1 4-6 5h18l-6-5M8 12l-4 4m12-4 4 4"/>',sweep:'<path d="m17 3-7 11m-3-1 6 4-4 5-8-5zm-3 3 6 4m-4-6-3 5"/>',painting:'<path d="M3 16q9 6 18-1-7 11-18 1Zm10-2V3m-1 1-7 9h7m3-8 4 7h-4"/>',tea:'<path d="M3 11h14v4a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zm14 1h2a3 3 0 0 1 0 6h-3M7 8c-3-3 3-3 0-6m5 6c-3-3 3-3 0-6M2 22h18"/>',fortune:'<path d="m7 10-2-8m6 8V1m4 9 3-8M4 11h16l-2 11H6zM9 15h6m-3 0v4"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>'}});var Ml,Zf=pt(()=>{Ml=class{constructor(){this.enabled=!1,this.volume=.35}async toggle(){if(!this.context){let e=window.AudioContext||window.webkitAudioContext;if(!e)throw new Error("audio unavailable");this.context=new e,this.gain=this.context.createGain(),this.gain.gain.value=0,this.gain.connect(this.context.destination);let t=this.context.createBuffer(1,this.context.sampleRate*5,this.context.sampleRate),n=t.getChannelData(0),i=0;for(let o=0;o<n.length;o++)i=(i+Math.random()*.04-.02)/1.02,n[o]=i*4;let r=this.context.createBufferSource();r.buffer=t,r.loop=!0,this.filter=this.context.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=650,r.connect(this.filter),this.filter.connect(this.gain),r.start()}return await this.context.resume(),this.enabled=!this.enabled,this.setVolume(this.volume),this.enabled}setVolume(e){this.volume=e,this.gain&&this.gain.gain.setTargetAtTime(this.enabled?e*.45:0,this.context.currentTime,.35)}setRain(e){this.filter&&this.filter.frequency.setTargetAtTime(e?1800:650,this.context.currentTime,.8)}tone(e,t,n,i,r=0){if(!this.enabled||!this.volume)return;let o=this.context,a=o.currentTime,l=o.createOscillator(),c=o.createGain();l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(t,a+n),c.gain.setValueAtTime(i*this.volume,a),c.gain.exponentialRampToValueAtTime(1e-5,a+n);let h=o.createStereoPanner?.();h?(h.pan.value=Math.max(-1,Math.min(1,r)),c.connect(h),h.connect(o.destination)):c.connect(o.destination),l.connect(c),l.onended=()=>{l.disconnect(),c.disconnect(),h?.disconnect()},l.start(a),l.stop(a+n)}chime(){for(let e of[660,990])this.tone(e,e,1.5,.045)}cup(){this.tone(1680,1540,.32,.13),this.tone(2410,2370,.19,.055)}drip(e,t){this.tone(760,380,.14,t,e)}kettle(){this.tone(790,1450,.8,.12)}}});var PE={};function zn(s){we("#toast").textContent=s,clearTimeout(ep),ep=setTimeout(()=>we("#toast").textContent="",3200)}function qh(){Ni.set("prefs",Ft)||zn("\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u4FDD\u5B58\u8BBE\u7F6E\uFF0C\u672C\u6B21\u4ECD\u53EF\u4F7F\u7528\u3002")}function SE(s){we("#action-status").textContent=s}function wl(){ni.setVolume(Ft.volume),ut.reduced=Ft.reduced,document.body.classList.toggle("reduce-motion",Ft.reduced),ut.setRobe(Ft.robe)}function fo(){we("#weather").innerHTML=cr(bi?"rain":"sun")+`<span class="control-label">${bi?"\u5C0F\u96E8":"\u6674\u5929"}</span>`,we("#weather").setAttribute("aria-label",bi?"\u5929\u6C14\uFF1A\u5C0F\u96E8\uFF0C\u5207\u6362\u6674\u5929":"\u5929\u6C14\uFF1A\u6674\u5929\uFF0C\u5207\u6362\u5C0F\u96E8"),we("#sound").innerHTML=cr(ni.enabled?"sound":"mute")+'<span class="control-label">\u58F0\u97F3</span>',we("#sound").setAttribute("aria-label",ni.enabled?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3"),we("#sound").setAttribute("aria-pressed",ni.enabled),we("#settings").innerHTML=cr("settings")+'<span class="control-label">\u8BBE\u7F6E</span>',we("#settings").setAttribute("aria-label","\u8BBE\u7F6E");let s={meditate:"\u9759\u5750",sweep:"\u626B\u53F6",painting:"\u53F6\u753B",tea:"\u8336\u4E8B",fortune:"\u6C42\u7B7E"};document.querySelectorAll("[data-action]").forEach(e=>{e.innerHTML=cr(e.dataset.action)+`<span>${s[e.dataset.action]}</span>`,e.classList.toggle("active",e.dataset.action===ut.mode||e.dataset.action==="tea"&&ut.mode==="drink"),e.onclick=()=>ut.act(e.dataset.action)}),we("#journal-count").textContent=Zt.length||"\u3007"}function $n(s){clearTimeout(uo),vE.innerHTML=s,Gi.open||(np=document.activeElement,Gi.showModal()),Gi.scrollTop=0,we("#close-panel").focus({preventScroll:!0})}function hr(){clearTimeout(uo),Gi.close(),np?.focus?.({preventScroll:!0})}function bE(){$n('<div class="master-portrait" role="img" aria-label="\u767D\u987B\u7684\u6E05\u865A\u9053\u957F"></div><h2 id="panel-title" class="panel-heading">\u6E05\u865A\u9053\u957F</h2><p class="panel-intro">\u542C\u677E\u89C2\u91CC\uFF0C\u6CA1\u6709\u8D76\u8DEF\u7684\u4EBA\u3002</p><p class="quote">\u201C\u5C0F\u53CB\u6765\u4E86\u3002\u5C71\u4E2D\u65E0\u751A\u5927\u4E8B\uFF0C<br>\u6709\u8336\uFF0C\u6709\u98CE\uFF0C\u4E5F\u6709\u51E0\u53E5\u95F2\u8BDD\u3002\u201D</p><div class="choice-list"><button class="choice" id="ask-fortune"><span>\u6C42\u4E00\u652F\u7B7E</span><small>\u501F\u4E00\u9996\u8BD7\uFF0C\u7406\u4E00\u7406\u5FC3\u4E8B \u2197</small></button><button class="choice" id="chat-master"><span>\u968F\u4FBF\u804A\u804A</span><small>\u4E0D\u95EE\u524D\u7A0B\uFF0C\u8BF4\u8BF4\u6B64\u523B \u2197</small></button><button class="choice" id="leave-master"><span>\u966A\u9053\u957F\u5750\u4E00\u4F1A\u513F</span><small>\u6B64\u65F6\u65E0\u58F0\u4E5F\u597D \u2197</small></button></div>'),we("#ask-fortune").onclick=sp,we("#chat-master").onclick=ip,we("#leave-master").onclick=()=>{hr(),ut.act("meditate")}}function ip(){$n(`<h2 id="panel-title" class="panel-heading">\u4E0E\u9053\u957F\u95F2\u8C08</h2><p class="panel-intro">\u6311\u4E00\u53E5\u6B64\u523B\u60F3\u8BF4\u7684\u8BDD\u3002</p><div class="choice-list">${tp.map(([s],e)=>`<button class="choice" data-chat="${e}">${s}<span>\u2197</span></button>`).join("")}</div>`),document.querySelectorAll("[data-chat]").forEach(s=>s.onclick=()=>{let[e,t]=tp[Number(s.dataset.chat)];$n(`<div class="master-portrait" aria-hidden="true"></div><h2 id="panel-title" class="panel-heading">${e}</h2><p class="quote">${t}</p><div class="button-row"><button class="soft-button" id="chat-back">\u518D\u804A\u4E24\u53E5</button><button class="wide-button" id="chat-done">\u8C22\u8C22\u9053\u957F</button></div>`),we("#chat-back").onclick=ip,we("#chat-done").onclick=hr})}function sp(){$n(`<h2 id="panel-title" class="panel-heading">\u5FC3\u6709\u6240\u95EE</h2><p class="panel-intro">\u4E0D\u5FC5\u8BF4\u51FA\u79D8\u5BC6\u3002\u9009\u4E00\u4E2A\u65B9\u5411\uFF0C<br>\u5E26\u7740\u5FC3\u91CC\u7684\u90A3\u4EF6\u4E8B\uFF0C\u6C42\u4E00\u652F\u7B7E\u3002</p><div class="topic-grid" role="group" aria-label="\u6240\u95EE\u4E4B\u4E8B">${Object.keys(gl).map(s=>`<button data-topic="${s}" class="${s===ho?"selected":""}" aria-pressed="${s===ho}">${s}</button>`).join("")}</div><div class="ritual"><div class="bamboo-cup" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div><button class="wide-button" id="start-draw">\u9759\u5FC3\u6447\u7B7E</button><p class="fine-print">\u4E09\u5341\u516D\u652F\u539F\u521B\u7B7E \xB7 \u501F\u8BD7\u89C2\u5FC3\uFF0C\u4E0D\u4F5C\u5409\u51F6\u5B9A\u8BBA</p>`),document.querySelectorAll("[data-topic]").forEach(s=>s.onclick=()=>{ho=s.dataset.topic,document.querySelectorAll("[data-topic]").forEach(e=>{let t=e.dataset.topic===ho;e.classList.toggle("selected",t),e.setAttribute("aria-pressed",t)})}),we("#start-draw").onclick=ME}function NE(){let s=new Uint32Array(1);return crypto.getRandomValues(s),s[0]/4294967296}function ME(){Si={...Cf(NE),topic:ho,date:new Date().toISOString()},vi=!1,$n('<div class="ritual shaking"><h2 id="panel-title" class="panel-heading">\u4E00\u5FF5\u968F\u98CE\uFF0C\u4E00\u7B7E\u5165\u624B</h2><p class="panel-intro">\u628A\u5FC3\u653E\u6162\u4E9B\uFF0C\u7B54\u6848\u4E0D\u5FC5\u50AC\u3002</p><div class="bamboo-cup" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p class="panel-intro" role="status">\u7B7E\u7B52\u8F7B\u54CD\uFF0C\u7AF9\u7B7E\u5C06\u843D\u2026\u2026</p><button class="skip" id="skip-draw">\u8DF3\u8FC7\u52A8\u753B\uFF0C\u5C55\u5F00\u7B7E\u7EB8</button></div>');let s=()=>{clearTimeout(uo),ni.chime(),Kh()};we("#skip-draw").onclick=s,uo=setTimeout(s,Ft.reduced?250:2200)}function wE(s){return s.poem.split("\uFF0C").map(e=>e.replace("\u3002","")).join("<br>")}function Kh(){let s=Si;if(s){if($n(`<h2 id="panel-title" class="panel-heading">${vi?"\u9053\u957F\u89E3\u7B7E":"\u7B7E\u5DF2\u843D\uFF0C\u6162\u6162\u8BFB"}</h2><p class="panel-intro">\u6240\u95EE \xB7 ${s.topic}</p><div class="fortune-paper"><span class="fortune-number">\u542C\u677E\u89C2 \xB7 \u7B2C ${String(s.id).padStart(2,"0")} \u7B7E</span><h3>${s.title}</h3><span class="seal">\u542C<br>\u677E</span><p class="poem">${wE(s)}</p></div>${vi?`<section class="reading"><h3>\u7B7E\u6587\u91CA\u4E49 \xB7 \u56FA\u5B9A\u89E3\u8BFB</h3><p>${s.meaning}</p><p>${gl[s.topic]}</p><p class="suggestion">\u4ECA\u65E5\u4E0D\u59A8 \xB7 ${s.action}</p></section>`:""}<div class="button-row">${vi?'<button class="soft-button" id="save-image">\u4FDD\u5B58\u7B7E\u56FE</button>':'<button class="wide-button" id="read-fortune">\u8BF7\u9053\u957F\u89E3\u7B7E</button>'}<button class="${vi?"wide-button":"soft-button"}" id="save-fortune">\u6536\u5165\u7B7E\u518C</button></div><p class="fine-print">\u539F\u521B\u6587\u5B66\u7B7E\uFF0C\u4F9B\u4F11\u95F2\u4E0E\u81EA\u7701\u3002\u524D\u8DEF\u4ECD\u7531\u81EA\u5DF1\u9009\u62E9\u3002</p>`),!vi)we("#read-fortune").onclick=()=>{vi=!0,Kh()};else if(we("#save-image").onclick=RE,Bh){let e=document.createElement("section");e.className="ai-reading",we("#panel-body").append(e),Bh(e,s)}if(vi){let e=Zt.find(o=>o.id===s.id&&o.topic===s.topic),t=co(s.id),n=document.createElement("section");n.className="practice-note";let i=document.createElement("h3");i.textContent="\u7B7E\u540E\u5C0F\u884C";let r=document.createElement("p");if(r.textContent=t==="tea"?lo?"\u9012\u4E00\u76CF\u8336\uFF0C\u7B49\u540C\u4F34\u63A5\u8FC7\u3002\u72EC\u6E38\u65F6\u4E5F\u53EF\u4E3A\u5C71\u5BA2\u5949\u8336\u3002":"\u4E3A\u5C71\u5BA2\u6C8F\u4E00\u58F6\u8336\uFF0C\u542C\u4ED6\u8BF4\u4E00\u6BB5\u5C71\u91CC\u7684\u4E8B\u3002":"\u8D70\u5230\u5ECA\u4E0B\uFF0C\u505C\u6B65\u542C\u5341\u79D2\u677E\u98CE\u3002",n.append(i,r),e?.stamp){let o=document.createElement("span");o.className="practice-seal",o.textContent="\u5DF2\u8DF5\u884C \xB7 "+new Date(e.stamp).toLocaleDateString("zh-CN"),n.append(o)}else{let o=document.createElement("button");o.className="soft-button",o.textContent=t==="tea"?"\u53BB\u5949\u4E00\u76CF\u8336":"\u53BB\u5ECA\u4E0B\u542C\u98CE",o.onclick=()=>{Jn={id:s.id,topic:s.topic,date:s.date},Ni.set("practice",Jn),ut.activities.startPractice(t)},n.append(o)}document.querySelector(".reading").after(n)}we("#save-fortune").onclick=IE,Zt.some(e=>e.id===s.id&&e.topic===s.topic)&&(we("#save-fortune").textContent="\u5DF2\u6536\u5165\u7B7E\u518C",we("#save-fortune").disabled=!0)}}function AE(s){if(!Jn||co(Jn.id)!==s)return;let{id:e,topic:t,date:n}=Jn,i=Zt.find(a=>a.id===e&&a.topic===t);Zt=[{id:e,topic:t,date:i?.date??n,stamp:new Date().toISOString()},...Zt.filter(a=>a!==i)].slice(0,60);let o=Ni.set("journal",Zt);ut.activities.practice=null,Jn=null,Ni.set("practice",null),fo(),zn("\u300A"+xi[e-1].title+"\u300B\u5DF2\u76D6\u4E0A\u4ECA\u65E5\u7684\u8DF5\u884C\u5370\u3002"+(o?"":"\u672C\u6B21\u7B7E\u518C\u4EC5\u6682\u5B58\u5728\u9875\u9762\u4E2D\u3002"))}function IE(){if(Zt.some(e=>e.id===Si.id&&e.topic===Si.topic))return;Zt=[{id:Si.id,topic:Si.topic,date:Si.date},...Zt].slice(0,60);let s=Ni.set("journal",Zt);fo(),we("#save-fortune").textContent="\u5DF2\u6536\u5165\u7B7E\u518C",we("#save-fortune").disabled=!0,zn(s?"\u8FD9\u652F\u7B7E\uFF0C\u5DF2\u59A5\u5E16\u6536\u5165\u7B7E\u518C\u3002":"\u5DF2\u6682\u5B58\u672C\u6B21\u7B7E\u518C\uFF1B\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u957F\u671F\u4FDD\u5B58\u3002")}function CE(){if($n(`<h2 id="panel-title" class="panel-heading">\u6211\u7684\u7B7E\u518C</h2><p class="panel-intro">\u7559\u4F4F\u4E00\u7EB8\u7B7E\uFF0C\u4E5F\u7559\u4F4F\u5F53\u65F6\u7684\u5FC3\u60C5\u3002</p>${Zt.length?`<div class="journal-list">${Zt.map((s,e)=>{let t=xi[s.id-1];return`<button class="journal-entry" data-entry="${e}"><span><strong>${t.title}</strong><small>\u7B2C ${String(t.id).padStart(2,"0")} \u7B7E \xB7 ${s.topic} \xB7 ${new Date(s.date).toLocaleDateString("zh-CN")}</small></span>${cr("arrow")}</button>`}).join("")}</div>`:'<div class="empty">\u7B7E\u518C\u8FD8\u662F\u7A7A\u7684\u3002<br>\u53BB\u627E\u6E05\u865A\u9053\u957F\uFF0C\u6C42\u4E00\u652F\u4ECA\u65E5\u7684\u7B7E\u5427\u3002</div><button class="wide-button" id="journal-draw">\u53BB\u6C42\u4E00\u652F\u7B7E</button>'}<p class="fine-print">\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\uFF0C\u6700\u591A\u516D\u5341\u6761\uFF1B\u6E05\u9664\u6D4F\u89C8\u5668\u6570\u636E\u4F1A\u79FB\u9664\u8BB0\u5F55\u3002</p>`),document.querySelectorAll("[data-entry]").forEach(s=>s.onclick=()=>{let e=Zt[Number(s.dataset.entry)];Si={...xi[e.id-1],...e},vi=!0,Kh()}),document.querySelectorAll("[data-entry]").forEach(s=>{let e=Zt[Number(s.dataset.entry)];if(e.stamp){let t=document.createElement("small");t.className="practice-seal",t.textContent="\u8DF5\u884C\u4E8E "+new Date(e.stamp).toLocaleDateString("zh-CN"),s.firstElementChild.append(t)}}),Jn){let s=document.createElement("button");s.className="choice",s.textContent="\u7EE7\u7EED\u7B7E\u540E\u5C0F\u884C \xB7 "+xi[Jn.id-1].title,s.onclick=()=>ut.activities.startPractice(co(Jn.id)),document.getElementById("panel-title").after(s)}if(ut.leafArt.album.length){let s=document.createElement("button");s.className="choice",s.textContent="\u6211\u7684\u843D\u53F6\u753B\u7B3A \xB7 "+ut.leafArt.album.length+" \u5E45",s.onclick=()=>ut.leafArt.showAlbum(),we("#panel-title").after(s)}we("#journal-draw")&&(we("#journal-draw").onclick=sp)}function RE(){let s=Si,e=document.createElement("canvas");e.width=900,e.height=1200;let t=e.getContext("2d");t.fillStyle="#f8f0df",t.fillRect(0,0,900,1200),t.strokeStyle="#b49b67",t.lineWidth=2,t.strokeRect(40,40,820,1120),t.strokeRect(50,50,800,1100),t.textAlign="center",t.fillStyle="#344e3d",t.font="36px KaiTi, serif",t.fillText("\u542C \u677E \u89C2",450,140),t.font="22px sans-serif",t.fillText(`\u7B2C ${String(s.id).padStart(2,"0")} \u7B7E \xB7 ${s.topic}`,450,205),t.font="76px KaiTi, serif",t.fillText(s.title,450,330),t.font="38px KaiTi, serif",s.poem.split("\uFF0C").forEach((i,r)=>t.fillText(i.replace("\u3002",""),450,440+r*65)),t.font="25px Microsoft YaHei, sans-serif",t.fillStyle="#5a6754";let n=630;for(let i of[s.meaning,`\u4ECA\u65E5\u4E0D\u59A8\uFF1A${s.action}`]){let r="";for(let o of i)t.measureText(r+o).width>650&&(t.fillText(r,450,n),n+=44,r=""),r+=o;t.fillText(r,450,n),n+=70}t.font="19px sans-serif",t.fillStyle="#83816c",t.fillText("\u539F\u521B\u6587\u5B66\u7B7E \xB7 \u501F\u8BD7\u89C2\u5FC3\uFF0C\u524D\u8DEF\u81EA\u62E9",450,1090),e.toBlob(i=>{if(!i){zn("\u7B7E\u56FE\u6682\u65F6\u672A\u80FD\u751F\u6210\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002");return}let r=URL.createObjectURL(i),o=document.createElement("a");o.href=r,o.download=`\u542C\u677E\u89C2-${s.title}.png`,o.click(),setTimeout(()=>URL.revokeObjectURL(r),1e4),zn("\u7B7E\u56FE\u5DF2\u751F\u6210\uFF0C\u53EF\u5728\u6D4F\u89C8\u5668\u4E0B\u8F7D\u4E2D\u67E5\u770B\u3002")},"image/png")}function UE(){$n(`<h2 id="panel-title" class="panel-heading">\u6211\u7684\u9053\u58EB</h2>${Af}<label class="setting-row">\u73AF\u5883\u97F3\u91CF<input id="volume" type="range" min="0" max="1" step="0.05" value="${Ft.volume}" aria-label="\u73AF\u5883\u97F3\u91CF"></label><label class="setting-row">\u51CF\u5C11\u52A8\u6001\u6548\u679C<input id="reduce" type="checkbox" ${Ft.reduced?"checked":""}></label><div class="setting-row"><span>\u9053\u888D\u989C\u8272</span><div class="robe-options" role="group" aria-label="\u9053\u888D\u989C\u8272">${["\u9752\u7070","\u677E\u7EFF","\u6696\u8910"].map((s,e)=>`<button data-robe="${e}" class="${Ft.robe===e?"selected":""}" aria-label="${s}" aria-pressed="${Ft.robe===e}"></button>`).join("")}</div></div><p class="fine-print">${lo?"\u540C\u4E00\u5EAD\u9662\u7684\u73A9\u5BB6\u53EF\u76F8\u4E92\u770B\u89C1\uFF0C\u6E05\u865A\u9053\u957F\u4E3A NPC":"\u5355\u4EBA\u5EAD\u9662 \xB7 \u7B7E\u518C\u4FDD\u5B58\u5728\u6B64\u6D4F\u89C8\u5668"}<br>\u70B9\u51FB\u5730\u9762\u6216\u4F7F\u7528 WASD / \u65B9\u5411\u952E\u8D70\u52A8<br>\u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E<br>\u73AF\u5883\u97F3\u9700\u70B9\u51FB\u53F3\u4E0A\u89D2\u58F0\u97F3\u6309\u94AE\u5F00\u542F</p>${lo?"":'<p class="fine-print"><a href="./CREDITS.txt" target="_blank" rel="noopener">\u7D20\u6750\u4E0E\u8BB8\u53EF</a></p>'}`),we("#volume").oninput=s=>{Ft.volume=Number(s.target.value),wl()},we("#volume").onchange=qh,we("#reduce").onchange=s=>{Ft.reduced=s.target.checked,wl(),qh()},document.querySelectorAll("[data-robe]").forEach(s=>s.onclick=()=>{Ft.robe=Number(s.dataset.robe),wl(),qh(),document.querySelectorAll("[data-robe]").forEach(e=>{let t=Number(e.dataset.robe)===Ft.robe;e.classList.toggle("selected",t),e.setAttribute("aria-pressed",t)})})}var we,Gi,vE,ni,Ni,Zt,Jn,Ti,Ft,ep,uo,Si,ho,vi,bi,np,ut,tp,rp=pt(async()=>{If();Rf();zf();Qf();Hf();Zf();we=s=>document.querySelector(s),Gi=we("#panel"),vE=we("#panel-body"),ni=new Ml,Ni={get(s,e){try{return JSON.parse(localStorage.getItem(`tingsong:${s}`))??e}catch{return e}},set(s,e){try{return localStorage.setItem(`tingsong:${s}`,JSON.stringify(e)),!0}catch{return!1}}},Zt=Lh(Ni.get("journal",[])),Jn=Lh([Ni.get("practice",null)])[0]??null,Ti=Ni.get("prefs",{}),Ft={volume:.35,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,robe:0};Ti&&typeof Ti=="object"&&(typeof Ti.volume=="number"&&Number.isFinite(Ti.volume)&&(Ft.volume=Math.max(0,Math.min(1,Ti.volume))),typeof Ti.reduced=="boolean"&&(Ft.reduced=Ti.reduced),[0,1,2].includes(Ti.robe)&&(Ft.robe=Ti.robe));Si=null,ho="\u968F\u7F18",vi=!1,bi=!1,np=null;ut=new _l(SE,bE);await ut.ready;ut.activities=new xl(ut,{open:$n,close:hr,toast:zn,audio:ni,completePractice:AE});ut.leafArt=new Nl(ut,{open:$n,close:hr,toast:zn,audio:ni,store:Ni});Jn&&(ut.activities.practice=co(Jn.id));wl();fo();we("#weather").onclick=()=>{bi=!bi,ut.setRain(bi),ni.setRain(bi),fo(),zn(bi?"\u5C71\u96E8\u6765\u4E86\uFF0C\u6A90\u4E0B\u5750\u5750\u3002":"\u96E8\u8FC7\u5929\u9752\uFF0C\u677E\u98CE\u4F9D\u65E7\u3002")};we("#sound").onclick=async()=>{try{await ni.toggle(),ni.setRain(bi),fo()}catch{zn("\u6B64\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\u58F0\u97F3\uFF0C\u4ECD\u53EF\u5B89\u9759\u6E38\u73A9\u3002")}};we("#settings").onclick=UE;we("#journal").onclick=CE;we("#camera-left").onclick=()=>ut.rotateCamera(-Math.PI/8);we("#camera-right").onclick=()=>ut.rotateCamera(Math.PI/8);we("#camera-reset").onclick=()=>ut.resetCamera();we("#close-panel").onclick=hr;Gi.addEventListener("cancel",()=>clearTimeout(uo));Gi.addEventListener("click",s=>{if(s.target===Gi){let e=Gi.getBoundingClientRect();(s.clientX<e.left||s.clientX>e.right||s.clientY<e.top||s.clientY>e.bottom)&&hr()}});lo&&(we("#room-control").onclick=()=>{let s=ut.online.room,e=new URL(location.origin+location.pathname);e.searchParams.set("room",s),$n(`<h2 id="panel-title" class="panel-heading">\u5EAD\u9662\u540C\u6E38</h2>
    <p class="panel-intro" id="room-description"></p>
    <label class="room-field">\u9080\u8BF7\u94FE\u63A5<input id="room-link" readonly></label>
    <button id="copy-room" class="wide-button">\u590D\u5236\u9080\u8BF7\u94FE\u63A5</button>
    <button id="new-room" class="choice">\u53E6\u5F00\u4E00\u5EA7\u5EAD\u9662</button>`),we("#room-description").textContent=(s==="lobby"?"\u516C\u5171\u5EAD\u9662":"\u5EAD\u9662 "+s)+" \xB7 "+we("#room-control").textContent+(ut.online.name?" \xB7 \u4F60\u7684\u9053\u53F7\u662F"+ut.online.name:"");let t=we("#room-link");t.value=e.href,we("#copy-room").onclick=async()=>{try{await navigator.clipboard.writeText(t.value),zn("\u9080\u8BF7\u94FE\u63A5\u5DF2\u590D\u5236\u3002")}catch{t.focus(),t.select(),zn("\u5DF2\u9009\u4E2D\u9080\u8BF7\u94FE\u63A5\uFF0C\u53EF\u76F4\u63A5\u590D\u5236\u3002")}},we("#new-room").onclick=()=>{let n=crypto.getRandomValues(new Uint8Array(8));e.searchParams.set("room",Array.from(n,i=>i.toString(16).padStart(2,"0")).join("")),location.assign(e.href)}});tp=[["\u6700\u8FD1\u6709\u4E9B\u7D2F","\u201C\u90A3\u5C31\u5148\u6B47\u6B47\u3002\u8336\u7089\u91CC\u7684\u6C34\uFF0C\u4E5F\u4E0D\u662F\u4E00\u76F4\u70E7\u7740\u5927\u706B\u7684\u3002\u4ECA\u5929\u5C11\u505A\u4E00\u4EF6\u4E0D\u7D27\u8981\u7684\u4E8B\uFF0C\u5929\u4E0D\u4F1A\u584C\u4E0B\u6765\u3002\u201D"],["\u6709\u4EF6\u4E8B\u62FF\u4E0D\u5B9A\u4E3B\u610F","\u201C\u5148\u5206\u6E05\u4EC0\u4E48\u662F\u4F60\u77E5\u9053\u7684\uFF0C\u4EC0\u4E48\u53EA\u662F\u4F60\u62C5\u5FC3\u7684\u3002\u628A\u4E24\u6837\u5199\u5F00\uFF0C\u8DEF\u6216\u8BB8\u5C31\u6CA1\u90A3\u4E48\u4E71\u4E86\u3002\u201D"],["\u603B\u89C9\u5F97\u81EA\u5DF1\u8D70\u5F97\u592A\u6162","\u201C\u4F60\u770B\u9662\u91CC\u7684\u677E\u6811\uFF0C\u5E74\u5E74\u957F\uFF0C\u5374\u4ECE\u4E0D\u6570\u65C1\u8FB9\u7684\u7AF9\u5B50\u957F\u4E86\u51E0\u8282\u3002\u77E5\u9053\u81EA\u5DF1\u5F80\u54EA\u91CC\u53BB\uFF0C\u5C31\u5F88\u597D\u3002\u201D"],["\u53EA\u662F\u6765\u770B\u770B\u4F60","\u201C\u90A3\u4FBF\u5F88\u597D\u3002\u5C71\u91CC\u98CE\u8F7B\uFF0C\u8336\u8FD8\u6E29\u7740\u3002\u4F60\u6765\uFF0C\u4FBF\u6DFB\u4E86\u4E00\u5206\u70ED\u95F9\u3002\u201D"]];await ut.ready;we("#loading").classList.add("done");setTimeout(()=>we("#loading").remove(),700)});try{await rp().then(()=>PE)}catch(s){console.error("\u542C\u677E\u89C2\u542F\u52A8\u5931\u8D25",s);let e=document.querySelector("#loading");if(e){e.classList.remove("done"),e.replaceChildren();let t=document.createElement("span"),n=document.createElement("p");t.textContent="\u5C71\u95E8\u6682\u672A\u6253\u5F00",n.textContent="\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u786E\u8BA4\u7F51\u7EDC\u8FDE\u63A5\u540E\u5237\u65B0\u91CD\u8BD5\u3002",e.append(t,n)}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
