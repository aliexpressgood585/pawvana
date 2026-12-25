import{a as $n}from"./chunk-OQSHHOT7.js";import{Ub as xn,n as yn}from"./chunk-ICF7LLQO.js";import"./chunk-WOT6VMZA.js";var Mn=function(n){return URL.createObjectURL(new Blob([n],{type:"text/javascript"}))},jn=function(n){return new Worker(n)};try{URL.revokeObjectURL(Mn(""))}catch{Mn=function(t){return"data:application/javascript;charset=UTF-8,"+encodeURI(t)},jn=function(t){return new Worker(t,{type:"module"})}}var S=Uint8Array,z=Uint16Array,Y=Uint32Array,cn=new S([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),pn=new S([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),zn=new S([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),kn=function(n,t){for(var e=new z(31),r=0;r<31;++r)e[r]=t+=1<<n[r-1];for(var i=new Y(e[30]),r=1;r<30;++r)for(var o=e[r];o<e[r+1];++o)i[o]=o-e[r]<<5|r;return[e,i]},Dn=kn(cn,2),Xn=Dn[0],fn=Dn[1];Xn[28]=258,fn[258]=28;var Pn=kn(pn,0),yt=Pn[0],Sn=Pn[1],un=new z(32768);for(w=0;w<32768;++w)H=(w&43690)>>>1|(w&21845)<<1,H=(H&52428)>>>2|(H&13107)<<2,H=(H&61680)>>>4|(H&3855)<<4,un[w]=((H&65280)>>>8|(H&255)<<8)>>>1;var H,w,K=(function(n,t,e){for(var r=n.length,i=0,o=new z(t);i<r;++i)++o[n[i]-1];var f=new z(t);for(i=0;i<t;++i)f[i]=f[i-1]+o[i-1]<<1;var u;if(e){u=new z(1<<t);var h=15-t;for(i=0;i<r;++i)if(n[i])for(var s=i<<4|n[i],a=t-n[i],l=f[n[i]-1]++<<a,p=l|(1<<a)-1;l<=p;++l)u[un[l]>>>h]=s}else for(u=new z(r),i=0;i<r;++i)n[i]&&(u[i]=un[f[n[i]-1]++]>>>15-n[i]);return u}),V=new S(288);for(w=0;w<144;++w)V[w]=8;var w;for(w=144;w<256;++w)V[w]=9;var w;for(w=256;w<280;++w)V[w]=7;var w;for(w=280;w<288;++w)V[w]=8;var w,tn=new S(32);for(w=0;w<32;++w)tn[w]=5;var w,Yn=K(V,9,0);var qn=K(tn,5,0);var En=function(n){return(n/8|0)+(n&7&&1)},On=function(n,t,e){(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length);var r=new(n instanceof z?z:n instanceof Y?Y:S)(e-t);return r.set(n.subarray(t,e)),r};var L=function(n,t,e){e<<=t&7;var r=t/8|0;n[r]|=e,n[r+1]|=e>>>8},_=function(n,t,e){e<<=t&7;var r=t/8|0;n[r]|=e,n[r+1]|=e>>>8,n[r+2]|=e>>>16},sn=function(n,t){for(var e=[],r=0;r<n.length;++r)n[r]&&e.push({s:r,f:n[r]});var i=e.length,o=e.slice();if(!i)return[vn,0];if(i==1){var f=new S(e[0].s+1);return f[e[0].s]=1,[f,1]}e.sort(function(P,T){return P.f-T.f}),e.push({s:-1,f:25001});var u=e[0],h=e[1],s=0,a=1,l=2;for(e[0]={s:-1,f:u.f+h.f,l:u,r:h};a!=i-1;)u=e[e[s].f<e[l].f?s++:l++],h=e[s!=a&&e[s].f<e[l].f?s++:l++],e[a++]={s:-1,f:u.f+h.f,l:u,r:h};for(var p=o[0].s,r=1;r<i;++r)o[r].s>p&&(p=o[r].s);var c=new z(p+1),g=ln(e[a-1],c,0);if(g>t){var r=0,m=0,y=g-t,U=1<<y;for(o.sort(function(T,d){return c[d.s]-c[T.s]||T.f-d.f});r<i;++r){var C=o[r].s;if(c[C]>t)m+=U-(1<<g-c[C]),c[C]=t;else break}for(m>>>=y;m>0;){var G=o[r].s;c[G]<t?m-=1<<t-c[G]++-1:++r}for(;r>=0&&m;--r){var A=o[r].s;c[A]==t&&(--c[A],++m)}g=t}return[new S(c),g]},ln=function(n,t,e){return n.s==-1?Math.max(ln(n.l,t,e+1),ln(n.r,t,e+1)):t[n.s]=e},An=function(n){for(var t=n.length;t&&!n[--t];);for(var e=new z(++t),r=0,i=n[0],o=1,f=function(h){e[r++]=h},u=1;u<=t;++u)if(n[u]==i&&u!=t)++o;else{if(!i&&o>2){for(;o>138;o-=138)f(32754);o>2&&(f(o>10?o-11<<5|28690:o-3<<5|12305),o=0)}else if(o>3){for(f(i),--o;o>6;o-=6)f(8304);o>2&&(f(o-3<<5|8208),o=0)}for(;o--;)f(i);o=1,i=n[u]}return[e.subarray(0,r),t]},J=function(n,t){for(var e=0,r=0;r<t.length;++r)e+=n[r]*t[r];return e},nn=function(n,t,e){var r=e.length,i=En(t+2);n[i]=r&255,n[i+1]=r>>>8,n[i+2]=n[i]^255,n[i+3]=n[i+1]^255;for(var o=0;o<r;++o)n[i+o+4]=e[o];return(i+4+r)*8},Tn=function(n,t,e,r,i,o,f,u,h,s,a){L(t,a++,e),++i[256];for(var l=sn(i,15),p=l[0],c=l[1],g=sn(o,15),m=g[0],y=g[1],U=An(p),C=U[0],G=U[1],A=An(m),P=A[0],T=A[1],d=new z(19),v=0;v<C.length;++v)d[C[v]&31]++;for(var v=0;v<P.length;++v)d[P[v]&31]++;for(var N=sn(d,7),E=N[0],b=N[1],k=19;k>4&&!E[zn[k-1]];--k);var j=s+5<<3,O=J(i,V)+J(o,tn)+f,Z=J(i,p)+J(o,m)+f+14+3*k+J(d,E)+(2*d[16]+3*d[17]+7*d[18]);if(j<=O&&j<=Z)return nn(t,a,n.subarray(h,h+s));var I,x,F,W;if(L(t,a,1+(Z<O)),a+=2,Z<O){I=K(p,c,0),x=p,F=K(m,y,0),W=m;var en=K(E,b,0);L(t,a,G-257),L(t,a+5,T-1),L(t,a+10,k-4),a+=14;for(var v=0;v<k;++v)L(t,a+3*v,E[zn[v]]);a+=3*k;for(var R=[C,P],q=0;q<2;++q)for(var X=R[q],v=0;v<X.length;++v){var B=X[v]&31;L(t,a,en[B]),a+=E[B],B>15&&(L(t,a,X[v]>>>5&127),a+=X[v]>>>12)}}else I=Yn,x=V,F=qn,W=tn;for(var v=0;v<u;++v)if(r[v]>255){var B=r[v]>>>18&31;_(t,a,I[B+257]),a+=x[B+257],B>7&&(L(t,a,r[v]>>>23&31),a+=cn[B]);var D=r[v]&31;_(t,a,F[D]),a+=W[D],D>3&&(_(t,a,r[v]>>>5&8191),a+=pn[D])}else _(t,a,I[r[v]]),a+=x[r[v]];return _(t,a,I[256]),a+x[256]},_n=new Y([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),vn=new S(0),Jn=function(n,t,e,r,i,o){var f=n.length,u=new S(r+f+5*(1+Math.ceil(f/7e3))+i),h=u.subarray(r,u.length-i),s=0;if(!t||f<8)for(var a=0;a<=f;a+=65535){var l=a+65535;l<f?s=nn(h,s,n.subarray(a,l)):(h[a]=o,s=nn(h,s,n.subarray(a,f)))}else{for(var p=_n[t-1],c=p>>>13,g=p&8191,m=(1<<e)-1,y=new z(32768),U=new z(m+1),C=Math.ceil(e/3),G=2*C,A=function(an){return(n[an]^n[an+1]<<C^n[an+2]<<G)&m},P=new Y(25e3),T=new z(288),d=new z(32),v=0,N=0,a=0,E=0,b=0,k=0;a<f;++a){var j=A(a),O=a&32767,Z=U[j];if(y[O]=Z,U[j]=O,b<=a){var I=f-a;if((v>7e3||E>24576)&&I>423){s=Tn(n,h,0,P,T,d,N,E,k,a-k,s),E=v=N=0,k=a;for(var x=0;x<286;++x)T[x]=0;for(var x=0;x<30;++x)d[x]=0}var F=2,W=0,en=g,R=O-Z&32767;if(I>2&&j==A(a-R))for(var q=Math.min(c,I)-1,X=Math.min(32767,a),B=Math.min(258,I);R<=X&&--en&&O!=Z;){if(n[a+F]==n[a+F-R]){for(var D=0;D<B&&n[a+D]==n[a+D-R];++D);if(D>F){if(F=D,W=R,D>q)break;for(var Nn=Math.min(R,D-2),gn=0,x=0;x<Nn;++x){var on=a-R+x+32768&32767,Vn=y[on],wn=on-Vn+32768&32767;wn>gn&&(gn=wn,Z=on)}}}O=Z,Z=y[O],R+=O-Z+32768&32767}if(W){P[E++]=268435456|fn[F]<<18|Sn[W];var mn=fn[F]&31,dn=Sn[W]&31;N+=cn[mn]+pn[dn],++T[257+mn],++d[dn],b=a+F,++v}else P[E++]=n[a],++T[n[a]]}}s=Tn(n,h,o,P,T,d,N,E,k,a-k,s),!o&&s&7&&(s=nn(h,s+1,vn))}return On(u,0,r+En(s)+i)},Kn=(function(){for(var n=new Y(256),t=0;t<256;++t){for(var e=t,r=9;--r;)e=(e&1&&3988292384)^e>>>1;n[t]=e}return n})(),Qn=function(){var n=-1;return{p:function(t){for(var e=n,r=0;r<t.length;++r)e=Kn[e&255^t[r]]^e>>>8;n=e},d:function(){return~n}}};var bn=function(n,t,e,r,i){return Jn(n,t.level==null?6:t.level,t.mem==null?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):12+t.mem,e,r,!i)},Zn=function(n,t){var e={};for(var r in n)e[r]=n[r];for(var r in t)e[r]=t[r];return e};var $=function(n,t,e){for(;e;++t)n[t]=e,e>>>=8};function nt(n,t){return bn(n,t||{},0,0)}var Fn=function(n,t,e,r){for(var i in n){var o=n[i],f=t+i;o instanceof S?e[f]=[o,r]:Array.isArray(o)?e[f]=[o[0],Zn(r,o[1])]:Fn(o,f+"/",e,r)}},Un=typeof TextEncoder<"u"&&new TextEncoder,tt=typeof TextDecoder<"u"&&new TextDecoder,rt=0;try{tt.decode(vn,{stream:!0}),rt=1}catch{}function Q(n,t){if(t){for(var e=new S(n.length),r=0;r<n.length;++r)e[r]=n.charCodeAt(r);return e}if(Un)return Un.encode(n);for(var i=n.length,o=new S(n.length+(n.length>>1)),f=0,u=function(a){o[f++]=a},r=0;r<i;++r){if(f+5>o.length){var h=new S(f+8+(i-r<<1));h.set(o),o=h}var s=n.charCodeAt(r);s<128||t?u(s):s<2048?(u(192|s>>6),u(128|s&63)):s>55295&&s<57344?(s=65536+(s&1047552)|n.charCodeAt(++r)&1023,u(240|s>>18),u(128|s>>12&63),u(128|s>>6&63),u(128|s&63)):(u(224|s>>12),u(128|s>>6&63),u(128|s&63))}return On(o,0,f)}var hn=function(n){var t=0;if(n)for(var e in n){var r=n[e].length;if(r>65535)throw"extra field too long";t+=r+4}return t},Cn=function(n,t,e,r,i,o,f,u){var h=r.length,s=e.extra,a=u&&u.length,l=hn(s);$(n,t,f!=null?33639248:67324752),t+=4,f!=null&&(n[t++]=20,n[t++]=e.os),n[t]=20,t+=2,n[t++]=e.flag<<1|(o==null&&8),n[t++]=i&&8,n[t++]=e.compression&255,n[t++]=e.compression>>8;var p=new Date(e.mtime==null?Date.now():e.mtime),c=p.getFullYear()-1980;if(c<0||c>119)throw"date not in range 1980-2099";if($(n,t,c<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>>1),t+=4,o!=null&&($(n,t,e.crc),$(n,t+4,o),$(n,t+8,e.size)),$(n,t+12,h),$(n,t+14,l),t+=16,f!=null&&($(n,t,a),$(n,t+6,e.attrs),$(n,t+10,f),t+=14),n.set(r,t),t+=h,l)for(var g in s){var m=s[g],y=m.length;$(n,t,+g),$(n,t+2,y),n.set(m,t+4),t+=4+y}return a&&(n.set(u,t),t+=a),t},et=function(n,t,e,r,i){$(n,t,101010256),$(n,t+8,e),$(n,t+10,e),$(n,t+12,r),$(n,t+16,i)};function In(n,t){t||(t={});var e={},r=[];Fn(n,"",e,t);var i=0,o=0;for(var f in e){var u=e[f],h=u[0],s=u[1],a=s.level==0?0:8,l=Q(f),p=l.length,c=s.comment,g=c&&Q(c),m=g&&g.length,y=hn(s.extra);if(p>65535)throw"filename too long";var U=a?nt(h,s):h,C=U.length,G=Qn();G.p(h),r.push(Zn(s,{size:h.length,crc:G.d(),c:U,f:l,m:g,u:p!=f.length||g&&c.length!=m,o:i,compression:a})),i+=30+p+y+C,o+=76+2*(p+y)+(m||0)+C}for(var A=new S(o+22),P=i,T=o-i,d=0;d<r.length;++d){var l=r[d];Cn(A,l.o,l,l.f,l.u,l.c.length);var v=30+l.f.length+hn(l.extra);A.set(l.c,l.o+v),Cn(A,i,l,l.f,l.u,l.c.length,l.o,l.m),i+=16+v+(l.m?l.m.length:0)}return et(A,i,r.length,T,P),A}var Rn=class{async parse(t,e={}){e=Object.assign({ar:{anchoring:{type:"plane"},planeAnchoring:{alignment:"horizontal"}},quickLookCompatible:!1},e);let r={},i="model.usda";r[i]=null;let o=Ln();o+=ot(e);let f={},u={};t.traverseVisible(s=>{if(s.isMesh){let a=s.geometry,l=s.material;if(l.isMeshStandardMaterial){let p="geometries/Geometry_"+a.id+".usda";if(!(p in r)){let c=ut(a);r[p]=st(c)}l.uuid in f||(f[l.uuid]=l),o+=ft(s,a,l)}else console.warn("THREE.USDZExporter: Unsupported material type (USDZ only supports MeshStandardMaterial)",s)}else s.isCamera&&(o+=dt(s))}),o+=at(),o+=gt(f,u,e.quickLookCompatible),r[i]=Q(o),o=null;for(let s in u){let a=u[s];a.isCompressedTexture===!0&&(a=$n(a));let l=it(a.image,a.flipY),p=await new Promise(c=>l.toBlob(c,"image/png",1));r[`textures/Texture_${s}.png`]=new Uint8Array(await p.arrayBuffer())}let h=0;for(let s in r){let a=r[s],l=34+s.length;h+=l;let p=h&63;if(p!==4){let c=64-p,g=new Uint8Array(c);r[s]=[a,{extra:{12345:g}}]}h=a.length}return In(r,{level:0})}};function it(n,t){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){let e=1024/Math.max(n.width,n.height),r=document.createElement("canvas");r.width=n.width*Math.min(1,e),r.height=n.height*Math.min(1,e);let i=r.getContext("2d");return t===!0&&(i.translate(0,r.height),i.scale(1,-1)),i.drawImage(n,0,0,r.width,r.height),r}else throw new Error("THREE.USDZExporter: No valid image data found. Unable to process texture.")}var M=7;function Ln(){return`#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"
)

`}function ot(n){return`def Xform "Root"
{
	def Scope "Scenes" (
		kind = "sceneLibrary"
	)
	{
		def Xform "Scene" (
			customData = {
				bool preliminary_collidesWithEnvironment = 0
				string sceneName = "Scene"
			}
			sceneName = "Scene"
		)
		{
		token preliminary:anchoring:type = "${n.ar.anchoring.type}"
		token preliminary:planeAnchoring:alignment = "${n.ar.planeAnchoring.alignment}"

`}function at(){return`
		}
	}
}

`}function st(n){let t=Ln();return t+=n,Q(t)}function ft(n,t,e){let r="Object_"+n.id,i=Wn(n.matrixWorld);return n.matrixWorld.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n),`def Xform "${r}" (
	prepend references = @./geometries/Geometry_${t.id}.usda@</Geometry>
	prepend apiSchemas = ["MaterialBindingAPI"]
)
{
	matrix4d xformOp:transform = ${i}
	uniform token[] xformOpOrder = ["xformOp:transform"]

	rel material:binding = </Materials/Material_${e.id}>
}

`}function Wn(n){let t=n.elements;return`( ${rn(t,0)}, ${rn(t,4)}, ${rn(t,8)}, ${rn(t,12)} )`}function rn(n,t){return`(${n[t+0]}, ${n[t+1]}, ${n[t+2]}, ${n[t+3]})`}function ut(n){return`
def "Geometry"
{
${lt(n)}
}
`}function lt(n){let t="Geometry",e=n.attributes,r=e.position.count;return`
	def Mesh "${t}"
	{
		int[] faceVertexCounts = [${ht(n)}]
		int[] faceVertexIndices = [${ct(n)}]
		normal3f[] normals = [${Bn(e.normal,r)}] (
			interpolation = "vertex"
		)
		point3f[] points = [${Bn(e.position,r)}]
${vt(e)}
		uniform token subdivisionScheme = "none"
	}
`}function ht(n){let t=n.index!==null?n.index.count:n.attributes.position.count;return Array(t/3).fill(3).join(", ")}function ct(n){let t=n.index,e=[];if(t!==null)for(let r=0;r<t.count;r++)e.push(t.getX(r));else{let r=n.attributes.position.count;for(let i=0;i<r;i++)e.push(i)}return e.join(", ")}function Bn(n,t){if(n===void 0)return console.warn("USDZExporter: Normals missing."),Array(t).fill("(0, 0, 0)").join(", ");let e=[];for(let r=0;r<n.count;r++){let i=n.getX(r),o=n.getY(r),f=n.getZ(r);e.push(`(${i.toPrecision(M)}, ${o.toPrecision(M)}, ${f.toPrecision(M)})`)}return e.join(", ")}function pt(n){let t=[];for(let e=0;e<n.count;e++){let r=n.getX(e),i=n.getY(e);t.push(`(${r.toPrecision(M)}, ${1-i.toPrecision(M)})`)}return t.join(", ")}function vt(n){let t="";for(let e=0;e<4;e++){let r=e>0?e:"",i=n["uv"+r];i!==void 0&&(t+=`
		texCoord2f[] primvars:st${r} = [${pt(i)}] (
			interpolation = "vertex"
		)`)}return t}function gt(n,t,e=!1){let r=[];for(let i in n){let o=n[i];r.push(wt(o,t,e))}return`def "Materials"
{
${r.join("")}
}

`}function wt(n,t,e=!1){let i=[],o=[];function f(u,h,s){let a=u.source.id+"_"+u.flipY;t[a]=u;let l=u.channel>0?"st"+u.channel:"st",p={1e3:"repeat",1001:"clamp",1002:"mirror"},c=u.repeat.clone(),g=u.offset.clone(),m=u.rotation,y=Math.sin(m),U=Math.cos(m);return g.y=1-g.y-c.y,e?(g.x=g.x/c.x,g.y=g.y/c.y,g.x+=y/c.x,g.y+=U-1):(g.x+=y*c.x,g.y+=(1-U)*c.y),`
		def Shader "PrimvarReader_${h}"
		{
			uniform token info:id = "UsdPrimvarReader_float2"
			float2 inputs:fallback = (0.0, 0.0)
			token inputs:varname = "${l}"
			float2 outputs:result
		}

		def Shader "Transform2d_${h}"
		{
			uniform token info:id = "UsdTransform2d"
			token inputs:in.connect = </Materials/Material_${n.id}/PrimvarReader_${h}.outputs:result>
			float inputs:rotation = ${(m*(180/Math.PI)).toFixed(M)}
			float2 inputs:scale = ${Hn(c)}
			float2 inputs:translation = ${Hn(g)}
			float2 outputs:result
		}

		def Shader "Texture_${u.id}_${h}"
		{
			uniform token info:id = "UsdUVTexture"
			asset inputs:file = @textures/Texture_${a}.png@
			float2 inputs:st.connect = </Materials/Material_${n.id}/Transform2d_${h}.outputs:result>
			${s!==void 0?"float4 inputs:scale = "+mt(s):""}
			token inputs:sourceColorSpace = "${u.colorSpace===xn?"raw":"sRGB"}"
			token inputs:wrapS = "${p[u.wrapS]}"
			token inputs:wrapT = "${p[u.wrapT]}"
			float outputs:r
			float outputs:g
			float outputs:b
			float3 outputs:rgb
			${n.transparent||n.alphaTest>0?"float outputs:a":""}
		}`}return n.side===yn&&console.warn("THREE.USDZExporter: USDZ does not support double sided materials",n),n.map!==null?(i.push(`			color3f inputs:diffuseColor.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:rgb>`),n.transparent?i.push(`			float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`):n.alphaTest>0&&(i.push(`			float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.map.id}_diffuse.outputs:a>`),i.push(`			float inputs:opacityThreshold = ${n.alphaTest}`)),o.push(f(n.map,"diffuse",n.color))):i.push(`			color3f inputs:diffuseColor = ${Gn(n.color)}`),n.emissiveMap!==null?(i.push(`			color3f inputs:emissiveColor.connect = </Materials/Material_${n.id}/Texture_${n.emissiveMap.id}_emissive.outputs:rgb>`),o.push(f(n.emissiveMap,"emissive"))):n.emissive.getHex()>0&&i.push(`			color3f inputs:emissiveColor = ${Gn(n.emissive)}`),n.normalMap!==null&&(i.push(`			normal3f inputs:normal.connect = </Materials/Material_${n.id}/Texture_${n.normalMap.id}_normal.outputs:rgb>`),o.push(f(n.normalMap,"normal"))),n.aoMap!==null&&(i.push(`			float inputs:occlusion.connect = </Materials/Material_${n.id}/Texture_${n.aoMap.id}_occlusion.outputs:r>`),o.push(f(n.aoMap,"occlusion"))),n.roughnessMap!==null&&n.roughness===1?(i.push(`			float inputs:roughness.connect = </Materials/Material_${n.id}/Texture_${n.roughnessMap.id}_roughness.outputs:g>`),o.push(f(n.roughnessMap,"roughness"))):i.push(`			float inputs:roughness = ${n.roughness}`),n.metalnessMap!==null&&n.metalness===1?(i.push(`			float inputs:metallic.connect = </Materials/Material_${n.id}/Texture_${n.metalnessMap.id}_metallic.outputs:b>`),o.push(f(n.metalnessMap,"metallic"))):i.push(`			float inputs:metallic = ${n.metalness}`),n.alphaMap!==null?(i.push(`			float inputs:opacity.connect = </Materials/Material_${n.id}/Texture_${n.alphaMap.id}_opacity.outputs:r>`),i.push("			float inputs:opacityThreshold = 0.0001"),o.push(f(n.alphaMap,"opacity"))):i.push(`			float inputs:opacity = ${n.opacity}`),n.isMeshPhysicalMaterial&&(i.push(`			float inputs:clearcoat = ${n.clearcoat}`),i.push(`			float inputs:clearcoatRoughness = ${n.clearcoatRoughness}`),i.push(`			float inputs:ior = ${n.ior}`)),`
	def Material "Material_${n.id}"
	{
		def Shader "PreviewSurface"
		{
			uniform token info:id = "UsdPreviewSurface"
${i.join(`
`)}
			int inputs:useSpecularWorkflow = 0
			token outputs:surface
		}

		token outputs:surface.connect = </Materials/Material_${n.id}/PreviewSurface.outputs:surface>

${o.join(`
`)}

	}
`}function Gn(n){return`(${n.r}, ${n.g}, ${n.b})`}function mt(n){return`(${n.r}, ${n.g}, ${n.b}, 1.0)`}function Hn(n){return`(${n.x}, ${n.y})`}function dt(n){let t=n.name?n.name:"Camera_"+n.id,e=Wn(n.matrixWorld);return n.matrixWorld.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",n),n.isOrthographicCamera?`def Camera "${t}"
		{
			matrix4d xformOp:transform = ${e}
			uniform token[] xformOpOrder = ["xformOp:transform"]

			float2 clippingRange = (${n.near.toPrecision(M)}, ${n.far.toPrecision(M)})
			float horizontalAperture = ${((Math.abs(n.left)+Math.abs(n.right))*10).toPrecision(M)}
			float verticalAperture = ${((Math.abs(n.top)+Math.abs(n.bottom))*10).toPrecision(M)}
			token projection = "orthographic"
		}
	
	`:`def Camera "${t}"
		{
			matrix4d xformOp:transform = ${e}
			uniform token[] xformOpOrder = ["xformOp:transform"]

			float2 clippingRange = (${n.near.toPrecision(M)}, ${n.far.toPrecision(M)})
			float focalLength = ${n.getFocalLength().toPrecision(M)}
			float focusDistance = ${n.focus.toPrecision(M)}
			float horizontalAperture = ${n.getFilmWidth().toPrecision(M)}
			token projection = "perspective"
			float verticalAperture = ${n.getFilmHeight().toPrecision(M)}
		}
	
	`}export{Rn as USDZExporter};
