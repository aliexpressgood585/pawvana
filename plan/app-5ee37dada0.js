var Yf=1,Je=()=>"i"+(Yf++).toString(36)+Math.random().toString(36).slice(2,6),se=(n,t,e)=>Math.max(t,Math.min(e,n)),Ue=n=>{let t=n.x2-n.x1,e=n.y2-n.y1,i=Math.hypot(t,e)||1e-6;return{L:i,ux:t/i,uy:e/i,nx:-e/i,ny:t/i}};function In(n){let t=(a,l)=>Number.isFinite(+a)?+a:l,e=(n.walls||[]).map(a=>({id:String(a.id||Je()),x1:t(a.x1,0),y1:t(a.y1,0),x2:t(a.x2,0),y2:t(a.y2,0),t:se(t(a.t,.1),.04,1.5)})).filter(a=>Math.hypot(a.x2-a.x1,a.y2-a.y1)>.08),i=new Set(e.map(a=>a.id)),s=a=>t(a,0),r=a=>/^[a-zA-Z0-9]{2,12}$/.test(a)?a:"white",o=a=>a[0]==="p"?["p",(a[1]||[]).slice(0,200).map(l=>[s(l[0]),s(l[1])]),s(a[2]),s(a[3]),r(a[4]),s(a[5])]:[["b","r","c","l"].includes(a[0])?a[0]:"b",...a.slice(1,7).map(s),(a[0]==="l"&&a.length>7,r(a[7]))];return{name:String(n.name||"\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8"),h:se(t(n.h,2.7),2,6),north:t(n.north,0),walls:e,ops:(n.ops||[]).filter(a=>i.has(a.w)).map(a=>({id:String(a.id||Je()),w:a.w,p:t(a.p,0),len:se(t(a.len,.9),.3,12),type:["door","window","slide","open","gdoor"].includes(a.type)?a.type:"door",sill:t(a.sill,0),head:t(a.head,2.1),flip:!!a.flip,side:!!a.side})),boxes:(n.boxes||[]).map(a=>({x:s(a.x),y:s(a.y),w:s(a.w),d:s(a.d),lo:s(a.lo),hi:s(a.hi)})),items:Array.isArray(n.items)?n.items.slice(0,400).map(a=>({k:String(a.k),x:s(a.x),y:s(a.y),r:s(a.r),a:(a.a||[]).slice(0,4).map(l=>typeof l=="boolean"?l:s(l)),p:a.k==="raw"?(a.p||[]).slice(0,200).map(o):void 0,c:Array.isArray(a.c)?a.c.slice(0,4).map(s):void 0,flat:!!a.flat})):null,style:String(n.style||""),env:String(n.env||""),face:t(n.face,0),start:Array.isArray(n.start)?n.start.slice(0,3).map(s):null,labels:(n.labels||[]).map(a=>({id:String(a.id||Je()),x:t(a.x,0),y:t(a.y,0),name:String(a.name||"").slice(0,40)}))}}var oa=n=>({gdoor:{len:1,sill:0,head:2.4},door:{len:.9,sill:0,head:2.1},window:{len:1.4,sill:.95,head:2.15},slide:{len:2.4,sill:0,head:2.25},open:{len:1.2,sill:0,head:9}})[n];function Wo(){let n=(e,i,s,r,o,a)=>({id:e,x1:i,y1:s,x2:r,y2:o,t:a}),t=(e,i,s,r,o,a,l,c)=>({id:Je(),w:e,p:i,len:s,type:r,sill:o,head:a,flip:l,side:c});return In({name:"\u05D3\u05D9\u05E8\u05D4 \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4",h:2.75,north:0,walls:[n("t",0,0,12,0,.25),n("r",12,0,12,8.5,.25),n("b",12,8.5,0,8.5,.25),n("l",0,8.5,0,0,.25),n("m",6.6,0,6.6,8.5,.1),n("h1",6.6,3.5,12,3.5,.1),n("h2",6.6,4.9,12,4.9,.1),n("v2",8.9,4.9,8.9,8.5,.1)],ops:[t("b",9.2,3.4,"slide",0,2.35),t("l",6.2,1.8,"window",.6,2.35),t("l",1.9,1.3,"window",1.05,2.2),t("t",9.4,1.9,"window",.8,2.3),t("b",1.5,1.6,"window",.9,2.25),t("b",4.3,.7,"window",1.4,2.2),t("m",4.2,1.3,"open",0,9),t("r",4.2,1,"door",0,2.1,!1,!0),t("h1",1,.8,"door",0,2.1,!0,!0),t("h2",1,.75,"door",0,2.1,!0,!1),t("h2",3.3,.8,"door",0,2.1,!0,!1)],labels:[{x:3.2,y:5.8,name:"\u05E1\u05DC\u05D5\u05DF"},{x:3.2,y:1.7,name:"\u05DE\u05D8\u05D1\u05D7"},{x:9.2,y:1.7,name:"\u05D7\u05D3\u05E8 \u05D4\u05D5\u05E8\u05D9\u05DD"},{x:9.3,y:4.2,name:"\u05DE\u05E1\u05D3\u05E8\u05D5\u05DF"},{x:7.7,y:6.6,name:"\u05D7\u05D3\u05E8 \u05E8\u05D7\u05E6\u05D4"},{x:10.5,y:6.6,name:"\u05D7\u05D3\u05E8 \u05D9\u05DC\u05D3\u05D9\u05DD"}]})}function ys(n){let t=[["bath",/רחצ|אמבט|שירות|מקלח|bath|toilet|wc|shower/i],["kitchen",/מטבח|kitchen/i],["dining",/אוכל|dining/i],["balcony",/מרפסת|גינה|פטיו|balcon|terrace|patio/i],["living",/סלון|מגורים|אורחים|living|lounge|salon/i],["office",/עבודה|משרד|office|study/i],["store",/מחסן|ארונות|כביסה|שירותים|laundry|storage|closet/i],["hall",/מסדרון|מבואה|כניסה|פרוזדור|לובי|hall|corridor|entry|foyer/i],["master",/הורים|master/i],["bed",/חדר|שינה|ילדים|ממ|bed|room/i]];for(let[e,i]of t)if(i.test(n))return e;return"other"}var Si=(n,t,e)=>{let i=Ue(e),s=se((n-e.x1)*i.ux+(t-e.y1)*i.uy,0,i.L);return{d:Math.hypot(n-e.x1-i.ux*s,t-e.y1-i.uy*s),s,L:i.L}};function hr(n){let t={};for(let e of n.walls){let i=Ue(e),s=[0,0],r=[!0,!0];[[e.x1,e.y1],[e.x2,e.y2]].forEach(([o,a],l)=>{for(let c of n.walls)if(c!==e){let h=Si(o,a,c),d=Ue(c),f=Math.abs(i.ux*d.uy-i.uy*d.ux);if(h.d>c.t/2+.03)continue;r[l]=!1,f>.2&&(h.s<.06||h.s>h.L-.06)&&(s[l]=Math.max(s[l],c.t/2))}}),t[e.id]={e0:s[0],e1:s[1],f0:r[0],f1:r[1]}}return t}function zn(n,t){let e=Ue(t).L;return n.ops.filter(i=>i.w===t.id).map(i=>({o:i,a:se(i.p-i.len/2,.02,e),b:se(i.p+i.len/2,0,e-.02),lo:se(i.sill,0,n.h),hi:se(i.head,.3,n.h)})).filter(i=>i.b-i.a>.1).sort((i,s)=>i.a-s.a).filter((i,s,r)=>!s||i.a>=r[s-1].b-1e-6)}function Ei(n){let t=1e9,e=1e9,i=-1e9,s=-1e9;for(let T of n.walls)t=Math.min(t,T.x1,T.x2),i=Math.max(i,T.x1,T.x2),e=Math.min(e,T.y1,T.y2),s=Math.max(s,T.y1,T.y2);n.walls.length||(t=e=0,i=s=4),t-=1,e-=1,i+=1,s+=1;let r=Math.max(i-t,s-e)>45?.1:.05,o=Math.ceil((i-t)/r),a=Math.ceil((s-e)/r),l=o*a,c=new Uint8Array(l),h=new Uint8Array(l),d=hr(n),f=(T,w,x,A,U,B=0)=>{let P=Ue(w),z=Math.max(w.t/2,r*.8)+B,V=[[x,-z],[x,z],[A,-z],[A,z]].map(([k,at])=>[w.x1+P.ux*k+P.nx*at,w.y1+P.uy*k+P.ny*at]),W=Math.max(0,Math.floor((Math.min(...V.map(k=>k[0]))-t)/r)),j=Math.min(o-1,Math.ceil((Math.max(...V.map(k=>k[0]))-t)/r)),Q=Math.max(0,Math.floor((Math.min(...V.map(k=>k[1]))-e)/r)),ft=Math.min(a-1,Math.ceil((Math.max(...V.map(k=>k[1]))-e)/r));for(let k=Q;k<=ft;k++)for(let at=W;at<=j;at++){let J=t+(at+.5)*r-w.x1,pt=e+(k+.5)*r-w.y1,wt=J*P.ux+pt*P.uy,it=J*P.nx+pt*P.ny;wt>=x&&wt<=A&&Math.abs(it)<=z&&(T[k*o+at]=U)}};for(let T of n.walls){let w=d[T.id],x=Ue(T).L;f(c,T,-w.e0,x+w.e1,1)}for(let T of n.boxes||[])if(T.lo<.1&&T.hi>1.5)for(let w=Math.max(0,Math.round((T.y-e)/r));w<Math.min(a,Math.round((T.y+T.d-e)/r));w++)for(let x=Math.max(0,Math.round((T.x-t)/r));x<Math.min(o,Math.round((T.x+T.w-t)/r));x++)c[w*o+x]=1;h.set(c);for(let T of n.walls)for(let w of zn(n,T))w.lo<.15&&w.hi>1.7&&f(h,T,w.a,w.b,0,r);let u=new Int16Array(l),v=new Int32Array(l),y=1,g=[0,0],p=(T,w)=>{let x=0,A=0;for(v[x++]=T,u[T]=w;x;){let U=v[--x];A++;let B=U%o,P=U/o|0;B>0&&!c[U-1]&&!u[U-1]&&(u[U-1]=w,v[x++]=U-1),B<o-1&&!c[U+1]&&!u[U+1]&&(u[U+1]=w,v[x++]=U+1),P>0&&!c[U-o]&&!u[U-o]&&(u[U-o]=w,v[x++]=U-o),P<a-1&&!c[U+o]&&!u[U+o]&&(u[U+o]=w,v[x++]=U+o)}return A};p(0,1);for(let T=0;T<l;T++)if(!c[T]&&!u[T]){y++;let w=p(T,y);if(w*r*r<.3){for(let x=0;x<l;x++)u[x]===y&&(u[x]=0,c[x]=1,h[x]=1);y--}else g[y]=w}let b=Int16Array.from(u),m=[];for(let T=0;T<l;T++)u[T]&&m.push(T);for(;m.length;){let T=[];for(let w of m){let x=w%o;for(let A of[x>0?w-1:-1,x<o-1?w+1:-1,w-o,w+o])A>=0&&A<l&&!b[A]&&(b[A]=b[w],T.push(A))}m=T}let M={x0:t,y0:e,c:r,nx:o,ny:a,N:l,solid:c,block:h,reg:u,grown:b,nr:y};M.at=(T,w)=>{let x=Math.floor((T-t)/r),A=Math.floor((w-e)/r);return x<0||A<0||x>=o||A>=a?-1:A*o+x},M.pos=T=>[t+(T%o+.5)*r,e+((T/o|0)+.5)*r],M.rooms=[];for(let T=2;T<=y;T++){let w=n.labels.filter(x=>{let A=M.at(x.x,x.y);return A>=0&&u[A]===T});M.rooms.push({reg:T,area:g[T]*r*r,labels:w.length?w:[{name:"",x:null,y:null}]})}let S=[];M.zone=new Int16Array(l).fill(-1);for(let T of M.rooms){T.z0=S.length;for(let w of T.labels)S.push({name:w.name,type:ys(w.name),reg:T.reg,x:w.x,y:w.y,n:0,open:T.labels.length>1});T.z1=S.length}let C={};for(let T of M.rooms)C[T.reg]=T;for(let T=0;T<l;T++){let w=C[u[T]];if(!w)continue;let x=w.z0;if(w.z1-w.z0>1){let[A,U]=M.pos(T),B=1e9;for(let P=w.z0;P<w.z1;P++){let z=Math.hypot(A-S[P].x,U-S[P].y);z<B&&(B=z,x=P)}}M.zone[T]=x,S[x].n++}let E=ur(M,T=>u[T]<2);return S.forEach((T,w)=>{let x=-1,A=-1,U=0,B=0;for(let V=0;V<l;V++)if(M.zone[V]===w){let W=M.pos(V);U+=W[0],B+=W[1],E[V]>A&&(A=E[V],x=V)}T.area=T.n*r*r;let P=[U/(T.n||1),B/(T.n||1)],z=M.at(...P);T.c=z>=0&&M.zone[z]===w&&E[z]>.5*A?P:x>=0?M.pos(x):P,T.name||(T.name=T.area<2.2?"\u05D2\u05D5\u05DE\u05D7\u05D4":"\u05D7\u05D3\u05E8"),T.type==="other"&&T.area>=7&&(T.type="bed")}),M.zones=S,M.dist0=E,M}function ur(n,t){let{nx:e,ny:i,N:s,c:r}=n,o=new Float32Array(s),a=r,l=r*1.4142;for(let c=0;c<s;c++)o[c]=t(c)?0:1e6;for(let c=0,h=0;c<i;c++)for(let d=0;d<e;d++,h++){let f=o[h];d&&(f=Math.min(f,o[h-1]+a)),c&&(f=Math.min(f,o[h-e]+a),d&&(f=Math.min(f,o[h-e-1]+l)),d<e-1&&(f=Math.min(f,o[h-e+1]+l))),o[h]=f}for(let c=i-1,h=s-1;c>=0;c--)for(let d=e-1;d>=0;d--,h--){let f=o[h];d<e-1&&(f=Math.min(f,o[h+1]+a)),c<i-1&&(f=Math.min(f,o[h+e]+a),d<e-1&&(f=Math.min(f,o[h+e+1]+l)),d&&(f=Math.min(f,o[h+e-1]+l))),o[h]=f}return o}function la(n,t,e,i,s=.24){let{nx:r,N:o,c:a}=n,l=n.at(...e),c=n.at(...i);if(l<0||c<0)return null;let h=S=>{if(t[S]>s)return S;let C=-1,E=1e9,[T,w]=n.pos(S);for(let x=0;x<o;x++)if(t[x]>s){let A=n.pos(x),U=Math.hypot(A[0]-T,A[1]-w);U<E&&(E=U,C=x)}return E<2?C:-1};if(l=h(l),c=h(c),l<0||c<0)return null;let d=new Float32Array(o).fill(1e9),f=new Int32Array(o).fill(-1),u=[[0,l]],v=c%r,y=c/r|0;d[l]=0;let g=S=>{let C=u.push(S)-1;for(;C;){let E=C-1>>1;if(u[E][0]<=S[0])break;u[C]=u[E],C=E}u[C]=S},p=()=>{let S=u[0],C=u.pop();if(u.length){let E=0;for(;;){let T=2*E+1;if(T>=u.length||(T+1<u.length&&u[T+1][0]<u[T][0]&&T++,u[T][0]>=C[0]))break;u[E]=u[T],E=T}u[E]=C}return S},b=[[1,1],[-1,1],[r,1],[-r,1],[r+1,1.414],[r-1,1.414],[-r+1,1.414],[-r-1,1.414]],m=new Uint8Array(o);for(;u.length;){let S=p()[1];if(!m[S]){if(m[S]=1,S===c)break;for(let[C,E]of b){let T=S+C;if(T<0||T>=o||t[T]<=s||m[T])continue;let w=d[S]+E*a*(1+.5*Math.max(0,.6-t[T])/.4);w<d[T]&&(d[T]=w,f[T]=S,g([w+Math.hypot(T%r-v,(T/r|0)-y)*a,T]))}}}if(!m[c])return null;let M=[];for(let S=c;S>=0;S=f[S])M.push(n.pos(S));M.reverse(),M=M.filter((S,C)=>C%4===0||C===M.length-1);for(let S=0;S<6;S++)M=M.map((C,E)=>!E||E===M.length-1?C:[(M[E-1][0]+2*C[0]+M[E+1][0])/4,(M[E-1][1]+2*C[1]+M[E+1][1])/4]);return M}function jc(n,t){let e=n.map(i=>({...i}));return n.forEach((i,s)=>{let r=Ue(e[s]);for(let o of[0,1]){let a=o?e[s].x2:e[s].x1,l=o?e[s].y2:e[s].y1,c=null,h=1e9;e.forEach((d,f)=>{if(f===s)return;let u=Ue(d),v=r.ux*u.uy-r.uy*u.ux;if(Math.abs(v)<.25)return;let y=((d.x1-a)*u.uy-(d.y1-l)*u.ux)/v,g=a+r.ux*y,p=l+r.uy*y,b=(g-d.x1)*u.ux+(p-d.y1)*u.uy,m=t+d.t/2+i.t/2;b<-m||b>u.L+m||Math.abs(y)>m||Math.abs(y)<h&&(h=Math.abs(y),c=[g,p])}),c&&(o?(i.x2=c[0],i.y2=c[1]):(i.x1=c[0],i.y1=c[1]))}}),n.filter(i=>Math.hypot(i.x2-i.x1,i.y2-i.y1)>.08)}function Kc(n){if(!n.walls.length)return n;let t=1e9,e=1e9;for(let i of n.walls)t=Math.min(t,i.x1,i.x2),e=Math.min(e,i.y1,i.y2);for(let i of n.walls)i.x1-=t,i.x2-=t,i.y1-=e,i.y2-=e;for(let i of[...n.labels,...n.boxes||[],...n.items||[]])i.x-=t,i.y-=e;return n.off=[t,e],n}function Xo(n,t,e){let i=new Set(t),s=[];for(let y of n.segs)if(i.has(y.layer)){let g=y.b[0]-y.a[0],p=y.b[1]-y.a[1];if(Math.hypot(g,p)<.04)continue;let m=Math.atan2(p,g);m<-1e-4&&(m+=Math.PI),m>=Math.PI-1e-4&&(m-=Math.PI),m=Math.abs(m)<1e-4?0:m;let M=Math.cos(m),S=Math.sin(m),C=y.a[0]*M+y.a[1]*S,E=y.b[0]*M+y.b[1]*S;s.push({a:m,ux:M,uy:S,off:-y.a[0]*S+y.a[1]*M,s0:Math.min(C,E),s1:Math.max(C,E)})}let r=[];for(let y of s){let g=r.find(m=>Math.abs(m.a-y.a)<.006||Math.abs(Math.abs(m.a-y.a)-Math.PI)<.006);g||r.push(g={a:y.a,ux:y.ux,uy:y.uy,s:[]});let p=(y.s0+y.s1)/2,b=g.ux*y.ux+g.uy*y.uy<0?-1:1;g.s.push({off:y.off*b,s0:b>0?y.s0:-y.s1,s1:b>0?y.s1:-y.s0})}let o=(y,g,p)=>{y.sort((m,M)=>m.off-M.off||m.s0-M.s0);let b=[];for(let m of y){let M=b.find(S=>Math.abs(S.off-m.off)<g);M||b.push(M={off:m.off,r:[]}),M.r.push([m.s0,m.s1])}for(let m of b){m.r.sort((S,C)=>S[0]-C[0]);let M=[];for(let S of m.r){let C=M[M.length-1];C&&S[0]<=C[1]+p?C[1]=Math.max(C[1],S[1]):M.push([...S])}m.r=M}return b},a=[];for(let y of r){let g=o(y.s,.004,.004),p=[];for(let b=0;b<g.length;b++){let m=g[b].r.map(M=>[...M]);for(let M=b+1;M<g.length&&g[M].off-g[b].off<=.46;M++){let S=g[M].off-g[b].off,C=[];for(let E of m){let T=[E];for(let w of g[M].r){let x=[];for(let A of T){let U=Math.max(A[0],w[0]),B=Math.min(A[1],w[1]);B-U>.03?(S>=.055&&B-U>.05&&p.push({off:(g[b].off+g[M].off)/2,t:S,s0:U,s1:B}),U-A[0]>.02&&x.push([A[0],U]),A[1]-B>.02&&x.push([B,A[1]])):x.push(A)}T=x}C.push(...T)}if(m=C,!m.length)break}}y.pieces=p.filter(b=>b.s1-b.s0>b.t*.55||b.s1-b.s0>.3)}let l=!1;if(!r.some(y=>y.pieces.length)){l=!0;for(let y of r)y.pieces=o(y.s,.02,.01).flatMap(g=>g.r.map(p=>({off:g.off,t:.15,s0:p[0],s1:p[1]}))).filter(g=>g.s1-g.s0>.3)}let c=[],h=y=>/door|דלת/i.test(y||""),d=y=>/win|glaz|חלון|glass|זכוכית/i.test(y||"");for(let y of r){let g=y.pieces.sort((M,S)=>M.off-S.off||M.s0-S.s0),p=new Set,b=(M,S)=>[M*y.ux-S*y.uy,M*y.uy+S*y.ux],m=M=>[M[0]*y.ux+M[1]*y.uy,-M[0]*y.uy+M[1]*y.ux];for(let M of g){if(p.has(M))continue;p.add(M);let S=[M],C={...M},E=[],T=g.filter(U=>!p.has(U)&&Math.abs(U.off-M.off)<.035&&Math.abs(U.t-M.t)<.035).sort((U,B)=>U.s0-B.s0);for(let U of T){let B=U.s0-C.s1;if(U.s1<=C.s1+.01){p.add(U);continue}if(B<=.02){C.s1=U.s1,p.add(U);continue}if(B>6.5)break;let P=C.s1,z=U.s0,V=(it,yt)=>{let[Tt,N]=m(it);return Tt>P-yt&&Tt<z+yt&&Math.abs(N-M.off)<M.t/2+yt},W=n.arcs.find(it=>it.r>.45&&it.r<1.6&&it.sw>40&&it.sw<125&&V(it.c,.15)&&(V(it.p0,.15)||V(it.p1,.15))),j=n.ins.some(it=>h(it.name+it.layer)&&V(it.p,.1)),Q=n.segs.filter(it=>V([(it.a[0]+it.b[0])/2,(it.a[1]+it.b[1])/2],0)&&Math.abs(m(it.a)[1]-m(it.b)[1])<.02&&Math.abs(m(it.a)[0]-m(it.b)[0])>B*.4),ft=Q.some(it=>d(it.layer+it.blk))||n.ins.some(it=>d(it.name+it.layer)&&V(it.p,.1))||Q.length>=1&&!W&&!j,k=W||j&&B<1.5?"door":ft?"window":null,at=r.some(it=>it!==y&&it.pieces.some(yt=>{let Tt=b((P+z)/2,M.off),N=-Tt[0]*it.uy+Tt[1]*it.ux,q=Tt[0]*it.ux+Tt[1]*it.uy;return Math.abs(N-yt.off)<yt.t/2+.02&&q>yt.s0-.3&&q<yt.s1+.3&&Math.abs(yt.t-B)<.08}));if(!k&&B<=.5&&(at||B<.3)){C.s1=U.s1,p.add(U);continue}if(!k&&B>.55&&B<=1.3&&(k="open"),!k)break;let J=oa(k==="window"&&B>2.3?"slide":k),pt=!1,wt=!1;if(W){let it=m(W.c)[0],yt=m(Math.abs(m(W.p0)[1]-M.off)>Math.abs(m(W.p1)[1]-M.off)?W.p0:W.p1);pt=it>(P+z)/2,wt=yt[1]>M.off}E.push({s:(P+z)/2,len:B,type:k==="window"&&B>2.3?"slide":k,sill:J.sill,head:J.head,flip:pt,side:wt}),C.s1=U.s1,p.add(U)}if(C.s1-C.s0<.12)continue;let w=b(C.s0,M.off),x=b(C.s1,M.off),A=Je();a.push({id:A,x1:w[0],y1:w[1],x2:x[0],y2:x[1],t:Math.round(M.t*1e3)/1e3,_s:C.s0,_g:y});for(let U of E)c.push({id:Je(),w:A,s:U.s,len:U.len,type:U.type,sill:U.sill,head:U.head,flip:U.flip,side:U.side})}}let f=jc(a,.12);for(let y of c){let g=f.find(p=>p.id===y.w);g&&(y.p=y.s-(g.x1*g._g.ux+g.y1*g._g.uy))}let u=n.texts.filter(y=>y.text.length>1&&y.text.length<30&&!/^[\d.,\s+±x×*m'"%-]+$/.test(y.text)&&ys(y.text)!=="other").map(y=>({x:y.p[0],y:y.p[1],name:y.text}));f.forEach(y=>{delete y._s,delete y._g});let v=Kc(In({name:e,walls:f,ops:c,labels:u}));return v.single=l,v}function $f(n,t){for(let e of n){let i=Math.abs(e.y2-e.y1)<Math.abs(e.x2-e.x1)*.06,s=Math.abs(e.x2-e.x1)<Math.abs(e.y2-e.y1)*.06;if(!i&&!s)continue;let r=i?(e.y1+e.y2)/2:(e.x1+e.x2)/2,o=Math.round(i?Math.min(e.x1,e.x2):Math.min(e.y1,e.y2)),a=Math.round(i?Math.max(e.x1,e.x2):Math.max(e.y1,e.y2)),l=Math.round(Math.max(12,e.t*1.6)),c=Math.round(r),h=new Float32Array(2*l+1);for(let g=-l;g<=l;g++){let p=0,b=0;for(let m=o+3;m<a-3;m+=2){let M=i?m:c+g,S=i?c+g:m;M<0||S<0||M>=t.w||S>=t.h||(p+=t.d[S*t.w+M],b++)}h[g+l]=b?p/b/255:0}let d=g=>h[se(g+l,0,2*l)],f=-1,u=0,v=e.t;for(let g=-l+2;g<l-2;g++)for(let p=g+2;p<l-1&&p-g<e.t*2.2+4;p++){let b=p-g+1,m=(g+p)/2,M=d(g)+d(p)-d(g-2)-d(p+2)-Math.abs(m)*.012-Math.abs(b-e.t)*.015;M>f&&(f=M,u=m,v=b)}let y=f>.25?c+u+.5:r;f>.25&&(e.t=v),i?e.y1=e.y2=y:e.x1=e.x2=y}return n}function Qc(n,t,e){let i=(Array.isArray(n.walls)?n.walls:[]).map(u=>({id:Je(),x1:+u.x1,y1:+u.y1,x2:+u.x2,y2:+u.y2,t:se(+u.t||8,2,80)})).filter(u=>[u.x1,u.y1,u.x2,u.y2].every(Number.isFinite)&&Math.hypot(u.x2-u.x1,u.y2-u.y1)>6);if(i.length<3)throw new Error("no-walls");t&&$f(i,t);let s=i.map(u=>u.t).sort((u,v)=>u-v)[i.length>>1];i=jc(i,s*1.2);let r=(n.dimensions||[]).map(u=>({px:Math.hypot(u.x2-u.x1,u.y2-u.y1),m:+u.meters})).filter(u=>u.px>20&&u.m>.3&&u.m<100),o=r.map(u=>u.m/u.px).sort((u,v)=>u-v),a=(n.openings||[]).filter(u=>u.type==="door").map(u=>Math.hypot(u.x2-u.x1,u.y2-u.y1)).filter(u=>u>4).sort((u,v)=>u-v),l,c;o.length?(l=o[o.length>>1],c="dims"):a.length?(l=.85/a[a.length>>1],c="door"):(l=.2/s,c="wall");let h=o.filter(u=>Math.abs(u/l-1)<.04).length;for(let u of i)for(let v of["x1","y1","x2","y2","t"])u[v]*=l;i.forEach(u=>u.t=se(Math.round(u.t*100)/100,.07,.6));let d=[];for(let u of n.openings||[]){let v=(u.x1+u.x2)/2*l,y=(u.y1+u.y2)/2*l,g=null,p=1e9;for(let E of i){let T=Si(v,y,E);T.d<p&&(p=T.d,g={w:E,s:T.s})}if(!g||!(p<.5))continue;let b=["door","window","slide","open"].includes(u.type)?u.type:"door",m=oa(b),M=Ue(g.w),S=!1,C=!1;u.hinge&&(S=(u.hinge[0]*l-g.w.x1)*M.ux+(u.hinge[1]*l-g.w.y1)*M.uy>g.s),u.swing&&(C=(u.swing[0]*l-g.w.x1)*M.nx+(u.swing[1]*l-g.w.y1)*M.ny>0),d.push({id:Je(),w:g.w.id,p:g.s,len:se(Math.hypot(u.x2-u.x1,u.y2-u.y1)*l,.4,8),type:b,sill:m.sill,head:m.head,flip:S,side:C})}let f=Kc(In({name:e,walls:i,ops:d,labels:(n.rooms||[]).map(u=>({x:u.x*l,y:u.y*l,name:u.name}))}));return f.scale={sc:l,from:c,good:h,n:o.length},f}var Ct="b",fe="r",De="c",Zf=(n,t,e,i="metal",s=.035)=>[[-1,-1],[1,-1],[-1,1],[1,1]].map(([r,o])=>[Ct,r*(n/2-.05),0,o*(t/2-.05),s,e,s,i]),ca=(n,t,e)=>[[fe,n,.42,t,.46,.07,.46,"fabric2"],[fe,n,.5,t-e*.21,.44,.36,.06,"fabric2"],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([s,r])=>[Ct,n+s*.19,0,t+r*.19,.025,.42,.025,"metal"])],Jf=()=>{let n=[[De,0,0,0,.34,.36,.34,"stone"]];for(let t=0;t<26;t++){let e=t*2.4,i=.08+.2*(t*37%26/26);n.push(["l",Math.cos(e)*i*.45,.34,Math.sin(e)*i*.45,.11,.55+.5*(t*17%26/26),e,"leaf"])}return n},ye={bed2:(n=1.6,t=2)=>{let e=[[fe,0,.1,.03,n,.22,t-.06,"fabric2"],[fe,0,.3,.04,n-.04,.24,t-.1,"white"],[fe,0,.4,t*.16,n+.02,.17,t*.64,"linen"],[fe,0,0,-t/2+.045,n+.08,1.08,.09,"fabric"]],i=n>1.25?2:1;for(let s=0;s<i;s++){let r=i>1?(s-.5)*n*.48:0;e.push([fe,r,.53,-t/2+.34,Math.min(.68,n*.42+(i<2?.2:0)),.15,.4,"white"]),i>1&&e.push([fe,r,.56,-t/2+.6,.48,.32,.14,"accent"])}return{w:n,d:t,p:e}},sofa2:(n=2.2,t=.95)=>{let e=Math.max(1,Math.round((n-.4)/.75)),i=(n-.4)/e,s=[[fe,0,.06,0,n,.3,t,"fabric"],[fe,0,.3,-t/2+.11,n,.5,.22,"fabric"],[fe,-n/2+.1,.3,.02,.2,.32,t-.06,"fabric"],[fe,n/2-.1,.3,.02,.2,.32,t-.06,"fabric"]];for(let r=0;r<e;r++){let o=-n/2+.2+(r+.5)*i;s.push([fe,o,.35,.09,i-.01,.16,t-.24,"fabric"],[fe,o,.48,-t/2+.28,i-.05,.38,.16,"fabric"])}return e>1&&s.push([fe,-n/2+.42,.5,-t/2+.42,.42,.36,.13,"accent"]),{w:n,d:t,p:s}},oval:(n=1.2,t=.8,e=.75)=>{let i=[];for(let r=0;r<48;r++)i.push([n/2*Math.cos(r*Math.PI/24),t/2*Math.sin(r*Math.PI/24)]);let s=Math.min(n,t);return{w:n,d:t,p:[["p",i,e-.035,.035,"stone",.01],[De,0,0,0,Math.max(.05,s*.16),e-.035,Math.max(.05,s*.16),"metal"],[De,0,0,0,s*.52,.02,s*.52,"metal"]]}},desk2:(n=1.2,t=.5,e=.75)=>({w:n,d:t,p:[[Ct,0,e-.04,0,n,.04,t,"veneer"],[Ct,-n/2+.015,0,0,.03,e-.04,t,"veneer"],[Ct,n/2-.015,0,0,.03,e-.04,t,"veneer"],[Ct,0,e-.2,-t*.1,n-.06,.14,t*.75,"veneer"]]}),square2:(n=.7,t=.7,e=.4)=>({w:n,d:t,p:[[fe,0,e-.05,0,n,.05,t,"stone"],[Ct,0,0,0,n*.62,e-.05,t*.62,"veneer"]]}),counter:(n=2,t=.6)=>{let e=Math.max(1,Math.round(n/.6)),i=[[Ct,0,.1,-.01,n,.77,t-.04,"cab"],[Ct,0,0,-.05,n,.1,t-.12,"metal"],[Ct,0,.87,0,n,.04,t,"stone"]];for(let s=0;s<e;s++){let r=-n/2+(s+.5)*n/e;i.push([Ct,r,.12,t/2-.025,n/e-.008,.735,.02,"cab"],[Ct,r,.8,t/2-.01,n/e*.5,.014,.02,"handle"])}return{w:n,d:t,p:i}},island2:(n=1.8,t=.9)=>({w:n,d:t,p:[[Ct,0,.08,0,n-.1,.79,t-.1,"cab"],[Ct,0,0,0,n-.2,.08,t-.2,"metal"],[Ct,0,.87,0,n,.045,t,"stone"]]}),closet:(n=1.8,t=.6,e=2.35)=>{let i=Math.max(1,Math.round(n/.5)),s=[[Ct,0,0,0,n,e,t-.03,"cab"]];for(let r=0;r<i;r++)s.push([Ct,(r-(i-1)/2)*n/i,.06,t/2-.012,n/i-.008,e-.09,.02,"cab"],[Ct,(r-(i-1)/2)*n/i+(r%2?-1:1)*(n/i/2-.04),.95,t/2+.005,.012,.35,.02,"handle"]);return{w:n,d:t,p:s}},dresser:(n=1.2,t=.45)=>{let e=Math.max(1,Math.round(n/.6)),i=[[Ct,0,.1,0,n,.64,t-.02,"wood"],[Ct,0,0,0,n-.1,.1,t-.08,"metal"],[Ct,0,.74,0,n,.025,t,"wood"]];for(let s=0;s<e;s++)for(let r of[.12,.43])i.push([Ct,(s-(e-1)/2)*n/e,r,t/2-.008,n/e-.01,.29,.018,"wood"],[Ct,(s-(e-1)/2)*n/e,r+.22,t/2+.006,.14,.012,.014,"handle"]);return{w:n,d:t,p:i}},nightstand:(n=.45,t=.4)=>({w:n,d:t,p:[[Ct,0,.12,0,n,.36,t,"wood"],[De,0,.48,0,.1,.2,.1,"metal"],[De,0,.66,0,.22,.18,.22,"shade"]]}),basin2:(n=.5,t=.4)=>({w:n,d:t,p:[[Ct,0,.45,0,n,.38,t,"veneer"],[fe,0,.83,0,Math.min(n,.6),.12,t,"ceramic"],[Ct,0,.95,-t/2+.05,.025,.13,.025,"handle"],[Ct,0,1.06,-t/2+.11,.022,.02,.13,"handle"],[Ct,0,1.2,-t/2+.02,Math.max(.45,n),.85,.02,"mirror"]]}),vanity2:(n=.95,t=.5)=>({w:n,d:t,p:[[Ct,0,.38,0,n,.44,t-.02,"wood"],[Ct,0,.82,0,n,.03,t,"stone"],[fe,0,.85,.02,.48,.13,t*.72,"ceramic"],[De,0,.85,-t/2+.05,.03,.27,.03,"handle"],[Ct,0,1.1,-t/2+.12,.022,.02,.16,"handle"],[Ct,0,1.12,-t/2+.02,n-.06,.92,.02,"mirror"]]}),tub:(n=1.7,t=.75)=>({w:n,d:t,p:[[Ct,0,0,t/2-.07/2,n,.56,.07,"ceramic"],[Ct,0,0,-t/2+.07/2,n,.56,.07,"ceramic"],[Ct,-n/2+.07/2,0,0,.07,.56,t-2*.07,"ceramic"],[Ct,n/2-.07/2,0,0,.07,.56,t-2*.07,"ceramic"],[Ct,0,0,0,n-2*.07,.14,t-2*.07,"ceramic"],[Ct,-n/2+.12,.56,-t/2+.06,.03,.2,.03,"handle"],[Ct,-n/2+.12,.73,-t/2+.12,.025,.02,.14,"handle"]]}),shower2:(n=.9,t=.9)=>({w:n,d:t,p:[[Ct,0,0,0,n,.025,t,"stone"],[Ct,0,.03,t/2-.01,n,1.98,.012,"glass"],[Ct,0,2,t/2-.01,n,.025,.025,"handle"],[De,0,2.1,-.05,.26,.015,.26,"handle"],[Ct,0,2.115,-t/4,.02,.02,t/2,"handle"],[Ct,0,1,-t/2+.03,.03,1.13,.03,"handle"]]}),panel:(n=1.2,t=.05,e=2.4)=>({w:n,d:t,p:[[Ct,0,.95,0,n,.78,Math.min(t,.05),"screen"]]}),greenwall:(n=1.2,t=.05,e=2.4)=>{let i=[[Ct,0,.3,0,n,e-.3,t,"moss"]];for(let s=0;s<n*(e-.3)*62;s++){let r=o=>{let a=Math.sin(s*12.9+o*78.2)*43758.5;return a-Math.floor(a)};i.push(["l",(r(1)-.5)*(n-.25),.33+r(2)*(e-.55),t/2-.02,.075,.12+.12*r(3),.35+r(4)*2.4,"leaf",.5])}return{w:n,d:t,p:i}},plant2:(n=.5)=>{let t=Math.min(1.25,Math.max(.45,n/.53)),e=[[De,0,0,0,.3*t,.34*t,.3*t,"stone"]];for(let i=0;i<34;i++){let s=i*2.4,r=.05+.1*(i*37%26/26)*t;e.push(["l",Math.cos(s)*r,.3*t,Math.sin(s)*r,.1*t,(.7+.6*(i*17%26/26))*t,s%6.283,"leaf"])}return{w:.5*t,d:.5*t,p:e}},leaf:(n=.7,t=.04,e=2.1)=>({w:n,d:t,flat:!1,p:[[Ct,0,.01,0,n,e-.02,t,"veneer"],[Ct,n/2-.08,1.02,.04,.12,.02,.05,"handle"],[Ct,n/2-.08,1.02,-.04,.12,.02,.05,"handle"]]}),cabinet:(n=1.8,t=.4,e=2.6)=>{let i=Math.max(1,Math.round(n/.6)),s=.02,r=[[Ct,0,0,0,n,.06,t-.03,"metal"],[Ct,0,.06,0,n,.74,t-.02,"graphite"],[Ct,0,e-s,0,n,s,t,"veneer"],[Ct,0,.8,0,n,.025,t,"stone"],[Ct,0,.825,-t/2+.008,n,e-.845,.016,"graphite"]];for(let o=0;o<=i;o++)r.push([Ct,-n/2+s/2+(n-s)*o/i,.06,0,s,e-.06,t,"veneer"]);for(let o=0;o<i;o++){let a=-n/2+(o+.5)*n/i,l=n/i-.026;r.push([Ct,a,.075,t/2-.012,l,.71,.02,"veneer"]);for(let c of[1.27,1.72,2.16])c<e-.2&&r.push([Ct,a,c,.005,l,.02,t-.04,"graphite"]);r.push([De,a-l*.22,.825,0,.11,.24,.11,"white"],[Ct,a+l*.16,1.29,0,.14,.22,Math.min(.18,t*.6),o%2?"accent":"white"],[De,a,1.74,0,.16,.12,.16,"stone"],[Ct,a-l*.15,2.18,0,.2,.16,Math.min(.16,t*.6),"fabric"])}return{w:n,d:t,tall:!0,p:r}},stool:(n=.46)=>({w:.4,d:.4,p:[[De,0,n-.06,0,.36,.06,.36,"fabric2"],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([t,e])=>[Ct,t*.11,0,e*.11,.02,n-.06,.02,"metal"]),[fe,0,n+.1,-.17,.34,.22,.035,"fabric2"]]}),seat:(n=.46,t=.5)=>{let e=n/.46,i=t/.5;return{w:n,d:t,p:ca(0,0,1).map(s=>[s[0],s[1]*e,s[2],s[3]*i,s[4]<.03?s[4]:s[4]*e,s[5],s[6]<.07?s[6]:s[6]*i,s[7]])}},table:(n=1.8,t=.8,e=.75)=>({w:n,d:t,p:[[fe,0,e-.035,0,n,.035,t,"stone"],[Ct,-n*.34,0,0,.06,e-.035,t*.62,"metal"],[Ct,n*.34,0,0,.06,e-.035,t*.62,"metal"]]}),square:(n=.66,t=.4)=>({w:n,d:n,p:[[fe,0,t-.05,0,n,.05,n,"stone"],[Ct,0,0,0,n*.6,t-.05,n*.6,"veneer"]]}),round:(n=.3,t=.42)=>({w:2*n,d:2*n,p:[[De,0,t-.03,0,2*n,.03,2*n,"stone"],[De,0,0,0,n*.45,t-.03,n*.45,"metal"],[De,0,0,0,n*1.1,.015,n*1.1,"metal"]]}),basin:()=>({w:.5,d:.32,p:[[Ct,0,.45,0,.5,.38,.32,"veneer"],[fe,0,.83,0,.5,.12,.32,"ceramic"],[Ct,0,.95,-.11,.025,.13,.025,"handle"],[Ct,0,1.06,-.05,.022,.02,.13,"handle"],[Ct,0,1.25,-.225,.5,.8,.02,"mirror"]]}),sofa:(n=2.4)=>({w:n,d:.98,clear:.5,tall:!1,p:[[fe,0,.06,0,n,.3,.96,"fabric"],[fe,0,.3,-.38,n,.5,.22,"fabric"],[fe,-n/2+.1,.3,.04,.2,.32,.88,"fabric"],[fe,n/2-.1,.3,.04,.2,.32,.88,"fabric"],...[-1,1].flatMap(t=>[[fe,t*(n-.4)/4,.35,.08,(n-.42)/2,.16,.74,"fabric"],[fe,t*(n-.4)/4,.48,-.2,(n-.5)/2,.4,.17,"fabric"]]),[fe,-n/2+.42,.5,-.06,.42,.38,.13,"accent"],[fe,n/2-.45,.5,-.05,.4,.36,.13,"fabric2"]]}),coffee:()=>({w:1.15,d:.65,p:[[fe,0,.33,0,1.15,.045,.65,"stone"],[Ct,-.36,0,0,.05,.33,.46,"metal"],[Ct,.36,0,0,.05,.33,.46,"metal"],[Ct,.2,.375,.06,.3,.03,.22,"accent"],[De,-.26,.375,-.05,.13,.2,.13,"white"]]}),tv:()=>({w:2,d:.42,clear:.5,p:[[Ct,0,.18,0,2,.34,.42,"wood"],[Ct,0,.14,-.02,1.9,.04,.34,"metal"],[Ct,0,.72,-.17,1.45,.83,.035,"screen"]]}),rug:(n=2.8,t=2)=>({w:n,d:t,flat:!0,p:[[Ct,0,0,0,n,.012,t,"rug"]]}),plant:()=>({w:.5,d:.5,p:Jf()}),floorlamp:()=>({w:.4,d:.4,p:[[De,0,0,0,.3,.02,.3,"metal"],[Ct,0,0,0,.022,1.5,.022,"metal"],[De,0,1.42,0,.36,.26,.36,"shade"]]}),dining:(n=6)=>{let t=n>4?1.9:1.3,e=[[fe,0,.72,0,t,.035,.92,"wood"],[Ct,-t*.34,0,0,.06,.72,.6,"metal"],[Ct,t*.34,0,0,.06,.72,.6,"metal"],[De,0,.755,0,.24,.09,.24,"stone"]],i=n/2;for(let s=0;s<i;s++){let r=(s-(i-1)/2)*(t/i);e.push(...ca(r,.62,-1),...ca(r,-.62,1))}return{w:t+.1,d:1.75,p:e,pend:!0}},bed:(n=1.6,t=!0)=>{let e=[[fe,0,.1,.04,n+.06,.22,2.02,"fabric2"],[fe,0,.3,.05,n,.24,1.98,"white"],[fe,0,.4,.4,n+.1,.17,1.3,"linen"],[fe,0,.1,-1,n+.12,1,.1,"fabric"]],i=n>1.2?2:1;for(let s=0;s<i;s++){let r=i>1?(s-.5)*n*.5:0;e.push([fe,r,.53,-.68,.64,.15,.42,"white"]),n>1.2&&e.push([fe,r,.56,-.42,.46,.32,.14,"accent"])}if(t)for(let s of[-1,1])e.push([Ct,s*(n/2+.32),.12,-.8,.44,.36,.4,"wood"],[De,s*(n/2+.32),.48,-.82,.1,.22,.1,"metal"],[De,s*(n/2+.32),.68,-.82,.24,.19,.24,"shade"]);return{w:t?n+1.1:n+.12,d:2.12,clear:.3,p:e}},wardrobe:(n=1.8)=>{let t=Math.round(n/.5),e=[[Ct,0,0,0,n,2.35,.6,"cab"]];for(let i=0;i<t;i++)e.push([Ct,(i-(t-1)/2)*n/t,.06,.306,n/t-.008,2.26,.02,"cab"],[Ct,(i-(t-1)/2)*n/t+(i%2?-1:1)*(n/t/2-.04),.95,.325,.012,.35,.02,"handle"]);return{w:n,d:.64,clear:.6,tall:!0,p:e}},kitchen:(n=3.6,t=!0)=>{let e=[],s=n-.72,r=Math.max(2,Math.round(s/.6)),o=-n/2+.72;e.push([Ct,-n/2+.72/2,.02,0,.72-.01,2.3,.64,"cab"],[Ct,-n/2+.72-.06,.9,.335,.014,.5,.025,"handle"],[Ct,-n/2+.72/2,.82,.322,.72-.02,.006,.004,"metal"],[Ct,o+s/2,.1,-.01,s,.77,.58,"cab"],[Ct,o+s/2,0,-.05,s,.1,.5,"metal"],[Ct,o+s/2,.87,0,s,.04,.64,"stone"],[Ct,o+s/2,.91,-.31,s,t?.54:.12,.02,"stone"]);for(let a=0;a<r;a++){let l=o+(a+.5)*s/r;e.push([Ct,l,.12,.285,s/r-.008,.735,.02,"cab"],[Ct,l,.8,.3,s/r*.5,.014,.02,"handle"]),t&&e.push([Ct,l,1.47,-.13,s/r-.008,.8,.36,"cab2"])}return e.push([Ct,o+s*.72,.912,0,.58,.008,.5,"screen"],[Ct,o+s*.28,.905,.02,.5,.008,.38,"metal"],[De,o+s*.28,.91,-.22,.03,.28,.03,"handle"],[Ct,o+s*.28,1.18,-.13,.022,.022,.2,"handle"]),{w:n,d:.66,clear:.85,tall:t,noWin:t,p:e}},island:()=>({w:1.8,d:1.35,pend:!0,p:[[Ct,0,.08,-.2,1.7,.79,.8,"cab"],[Ct,0,0,-.2,1.6,.08,.7,"metal"],[Ct,0,.87,-.08,1.8,.045,1.1,"stone"],...[-.5,.5].flatMap(n=>[[De,n,.64,.5,.36,.06,.36,"fabric2"],[De,n,.02,.5,.04,.62,.04,"metal"],[De,n,0,.5,.34,.02,.34,"metal"]])]}),vanity:()=>({w:.95,d:.5,clear:.5,noWin:!0,p:[[Ct,0,.38,0,.95,.44,.48,"wood"],[Ct,0,.82,0,.97,.03,.5,"stone"],[fe,0,.85,.02,.48,.13,.36,"ceramic"],[De,0,.85,-.2,.03,.27,.03,"handle"],[Ct,0,1.1,-.13,.022,.02,.16,"handle"],[Ct,0,1.12,-.235,.86,.92,.02,"mirror"]]}),toilet:()=>({w:.5,d:.68,clear:.4,p:[[fe,0,.1,.08,.37,.3,.52,"ceramic"],[fe,0,.4,.08,.38,.04,.5,"ceramic"],[fe,0,.1,-.26,.4,.9,.14,"ceramic"],[Ct,0,.86,-.185,.2,.1,.012,"handle"]]}),shower:()=>({w:1.2,d:.9,noWin:!0,p:[[Ct,0,0,0,1.2,.025,.9,"stone"],[Ct,0,.03,.44,1.2,1.98,.012,"glass"],[Ct,0,2,.44,1.2,.025,.025,"handle"],[De,-.35,2.1,-.1,.26,.015,.26,"handle"],[Ct,-.35,2.115,-.28,.02,.02,.36,"handle"],[Ct,-.35,1,-.43,.03,1.13,.03,"handle"]]}),desk:()=>({w:1.4,d:1.2,p:[[fe,0,.72,-.25,1.4,.03,.68,"wood"],...Zf(1.4,.68,.72).map(n=>[n[0],n[1],n[2],n[3]-.25,...n.slice(4)]),[Ct,0,.86,-.4,.62,.36,.02,"screen"],[Ct,0,.75,-.42,.04,.14,.04,"metal"],...ca(0,.36,-1)]}),shelf:()=>({w:1,d:.32,clear:.4,tall:!0,noWin:!0,p:[[Ct,-.49,0,0,.025,2,.3,"wood"],[Ct,.49,0,0,.025,2,.3,"wood"],...[0,.4,.8,1.2,1.6,1.98].map(n=>[Ct,0,n,0,.96,.025,.3,"wood"]),...[.425,.825,1.225].flatMap((n,t)=>[0,1,2,3,4,5].map(e=>[Ct,-.4+e*.055+t*.2,n,0,.04,.22+.05*((e*7+t)%4)/3,.2,["accent","white","fabric","stone"][(e+t)%4]]))]})};function ha(n){let t=[];for(let e of n.items){let i=e.k==="raw"?{w:0,d:0,p:e.p,flat:e.flat}:typeof ye[e.k]=="function"&&Object.hasOwn(ye,e.k)?ye[e.k](...e.a):null;if(!i)continue;let s=e.r*Math.PI/180;t.push({src:e,k:e.k,x:e.x,z:e.y,ux:e.k==="raw"?1:Math.sin(s),uz:e.k==="raw"?0:-Math.cos(s),P:i,room:-1})}return{items:t}}function th(n,t){let{c:e,N:i,zone:s}=t,r=Uint8Array.from(t.solid),o=[],a=(m,M,S,C,E,T,w)=>{let x=Math.max(2,Math.ceil(E/e)+1),A=Math.max(2,Math.ceil(T/e)+1);for(let U=0;U<A;U++)for(let B=0;B<x;B++){let P=-E/2+E*B/(x-1),z=-T/2+T*U/(A-1),V=t.at(m+S*P-C*z,M+C*P+S*z);if(w(V)===!1)return!1}return!0},l=[],c=new Uint8Array(i);for(let m of n.walls){let M=Ue(m);for(let S of zn(n,m)){let C=(S.a+S.b)/2,E=m.x1+M.ux*C,T=m.y1+M.uy*C,w=S.b-S.a;if(S.lo<.3){let x=S.o.type==="door"?.95:.8;a(E,T,M.ux,M.uy,w+.1,m.t+2*x,A=>{A>=0&&(r[A]=Math.max(r[A],2))})}else a(E,T,M.ux,M.uy,w,m.t+.7,x=>{x>=0&&(c[x]=1)})}}let h=(m,M,S,C,E,T,w)=>a(S,C,E,T,M.w-.02,M.d-.02,x=>!!(x>=0&&m.has(s[x])&&!r[x]&&!(w&&c[x]))),d=(m,M,S,C,E,T)=>{if(o.push({x:M,z:S,ux:C,uz:E,P:m,room:T}),!m.flat)return a(M,S,C,E,m.w,m.d,w=>{w>=0&&!r[w]&&(r[w]=3)}),m.clear&&a(M-E*(m.d+m.clear)/2,S+C*(m.d+m.clear)/2,C,E,m.w,m.clear,w=>{w>=0&&!r[w]&&(r[w]=4)}),o[o.length-1]},f=(m,M,S=()=>0)=>{let C=new Set([m]),E=null,T=-1e9;for(let w of n.walls){let x=Ue(w);for(let A of[1,-1]){let U=x.nx*A,B=x.ny*A,P=B,z=-U,V=w.t/2+M.d/2+.012,W=[],j=()=>{if(!W.length)return;let Q=(W[0]+W[W.length-1])/2,ft=W[W.length-1]-W[0],k=[Q,W[0],W[W.length-1],...W.filter((at,J)=>J%5===0)];for(let at of k){let J=w.x1+x.ux*at+U*V,pt=w.y1+x.uy*at+B*V,wt=S(J,pt,U,B,at===Q,ft,at===W[0]||at===W[W.length-1]);wt>T&&(T=wt,E={x:J,z:pt,ux:P,uz:z,nx:U,nz:B})}W=[]};for(let Q=M.w/2;Q<=x.L-M.w/2+1e-6;Q+=.1){let ft=w.x1+x.ux*Q+U*V,k=w.y1+x.uy*Q+B*V;h(C,M,ft,k,P,z,M.noWin)&&(!M.clear||a(ft+U*(M.d+M.clear)/2,k+B*(M.d+M.clear)/2,P,z,M.w-.1,M.clear,J=>J>=0&&t.reg[J]>1&&r[J]!==3&&!t.solid[J]))?W.push(Q):j()}j()}}return E},u=(m,M,S)=>{for(let C of M){let E=f(m,C,S);if(E)return Object.assign(E,{item:d(C,E.x,E.z,E.ux,E.uz,m),P:C})}return null},v=[];for(let m of n.walls){let M=Ue(m);for(let S of zn(n,m))S.lo<.3&&S.o.type!=="slide"&&v.push([m.x1+M.ux*S.o.p,m.y1+M.uy*S.o.p])}let y=(m,M)=>Math.min(6,...v.map(S=>Math.hypot(S[0]-m,S[1]-M))),g=(m,M,S=.5)=>{let C=ur(t,w=>s[w]!==m||r[w]===3||r[w]===1),E=null,T=-1;for(let[w,x]of[[1,0],[0,1]])for(let A=0;A<i;A+=3){if(C[A]<M.d/2+S*.6||C[A]<=T)continue;let[U,B]=t.pos(A);h(new Set([m]),M,U,B,w,x)&&(T=C[A],E={x:U,z:B,ux:w,uz:x})}return E&&d(M,E.x,E.z,E.ux,E.uz,m),E},p=m=>t.zones.some(M=>M.type===m),b=t.zones.map((m,M)=>[m,M]);for(let[m,M]of b){let S=m.c,C=(E,T,w,x,A,U)=>U*.4+(A?.5:0)+y(E,T)*.35;if(m.type==="living"){let E=u(M,[ye.sofa(2.7),ye.sofa(2.3),ye.sofa(1.8)].filter(w=>m.area>16||w.w<2.5),(w,x,A,U,B,P)=>(B?1:0)+y(w,x)*.3+((S[0]-w)*A+(S[1]-x)*U)*.6-Math.abs((S[0]-w)*U-(S[1]-x)*A)*.8);if(E){let w=B=>[E.x+E.nx*B,E.z+E.nz*B],x=w(1.15);m.area>13&&d(ye.rug(3,2.1),...x,E.ux,E.uz,M);let A=ye.coffee(),U=w(1.25);(h(new Set([M]),A,...U,E.ux,E.uz)||t.zone[t.at(...U)]===M)&&d(A,...U,E.ux,E.uz,M),u(M,[ye.tv()],(B,P,z,V)=>(z*E.nx+V*E.nz<-.9?6:z*E.nx+V*E.nz<.5?1:-4)-Math.abs((B-E.x)*E.ux+(P-E.z)*E.uz)*1.5)}!p("dining")&&!p("kitchen")&&m.area>26&&g(M,ye.dining(6));let T=(w,x,A,U,B,P,z)=>(z?2:0)+y(w,x)*.1;u(M,[ye.plant()],T),u(M,[ye.floorlamp()],(w,x,...A)=>T(w,x,...A)-(E?Math.hypot(w-E.x,x-E.z)*.7:0))}else if(m.type==="kitchen"){let E=u(M,[4.8,4.2,3.6,3,2.4,1.9].flatMap(T=>[ye.kitchen(T,!0)]).concat([3.6,2.4,1.8].map(T=>ye.kitchen(T,!1))),C);m.area>17?p("dining")||g(M,ye.dining(6),.8):m.area>12?g(M,ye.island(),.8):m.area>9&&!p("dining")&&g(M,ye.dining(4),.4)}else if(m.type==="dining")g(M,ye.dining(m.area>9?6:4),.3);else if(m.type==="master"||m.type==="bed"){let E=m.type==="master"||m.area>13,T=u(M,E?[ye.bed(1.8),ye.bed(1.6),ye.bed(1.4),ye.bed(1.4,!1),ye.bed(.9,!1)]:[ye.bed(1.2,!1),ye.bed(.9,!1)],(w,x,A,U,B,P,z)=>y(w,x)*.5+(E?B?1.2:0:z?1:0)+(c[t.at(w-A*.7,x-U*.7)]?-1:0));T&&E&&m.area>12&&d(ye.rug(2.6,1.7),T.x+T.nx*.55,T.z+T.nz*.55,T.ux,T.uz,M),u(M,[2.4,1.8,1.2,.9].map(w=>ye.wardrobe(w)),(w,x,A,U,B,P,z)=>(z?1:0)+P*.1),!E&&m.area>7.5&&u(M,[ye.desk()],(w,x)=>y(w,x)*.3),E&&m.area>14&&u(M,[ye.plant()],(w,x,A,U,B,P,z)=>z?1:0)}else m.type==="bath"?(m.area>2.6&&u(M,[ye.shower()],(E,T,w,x,A,U,B)=>(B?2:0)+y(E,T)*.8),u(M,[ye.toilet()],(E,T,w,x,A,U,B)=>y(E,T)*.4),m.area>1.8&&u(M,[ye.vanity()],(E,T,w,x,A)=>(A?1:0)-y(E,T)*.2)):m.type==="office"?(u(M,[ye.desk()],(E,T,w,x,A)=>(A?1:0)+y(E,T)*.3),u(M,[ye.shelf()],C),m.area>9&&u(M,[ye.plant()],(E,T,w,x,A,U,B)=>B?1:0)):m.type==="store"?u(M,[ye.shelf(),ye.wardrobe(1.2)],C):m.type==="balcony"&&u(M,[ye.plant()],(E,T,w,x,A,U,B)=>B?1:0)}return{items:o,busy:r}}var ua=class{constructor(t,e,i){this.cv=t,this.g=t.getContext("2d"),this.tool="sel",this.sel=null,this.v={s:50,x:0,y:0},this.hist=[],this.onchange=e,this.onselect=i,this.under=null,this.showU=!0,this.P=new Map,this.draft=null,t.addEventListener("pointerdown",s=>this.down(s)),t.addEventListener("pointermove",s=>this.move(s));for(let s of["pointerup","pointercancel"])t.addEventListener(s,r=>this.up(r));t.addEventListener("wheel",s=>{s.preventDefault(),this.zoom(Math.exp(-s.deltaY*.0015),s.offsetX,s.offsetY)},{passive:!1})}set(t){this.plan=t,this.sel=null,this.R=null,this.hist=[],this.calc()}snap(){this.hist.push(JSON.stringify(this.plan)),this.hist.length>60&&this.hist.shift()}undo(){let t=this.hist.pop();if(!t)return;let e=JSON.parse(t);for(let i in this.plan)delete this.plan[i];Object.assign(this.plan,e),this.sel=null,this.onselect(null),this.changed()}changed(){this.onchange(),this.draw(),clearTimeout(this.t),this.t=setTimeout(()=>this.calc(),200)}calc(){try{this.R=this.plan.walls.length?Ei(this.plan):null}catch{this.R=null}this.draw()}size(t,e){let i=this.d=Math.min(devicePixelRatio||1,2);this.cv.width=t*i,this.cv.height=e*i,this.w=t,this.h=e,this.draw()}fit(){let t=1e9,e=1e9,i=-1e9,s=-1e9;for(let o of this.plan.walls)t=Math.min(t,o.x1,o.x2),i=Math.max(i,o.x1,o.x2),e=Math.min(e,o.y1,o.y2),s=Math.max(s,o.y1,o.y2);if(this.plan.walls.length===0){let o=this.under;o?(t=o.x,e=o.y,i=o.x+o.cv.width*o.s,s=o.y+o.cv.height*o.s):(t=e=0,i=12,s=9)}let r=this.v.s=Math.min((this.w-90)/(i-t+.1),(this.h-90)/(s-e+.1));this.v.x=this.w/2-(t+i)/2*r,this.v.y=this.h/2-(e+s)/2*r,this.draw()}zoom(t,e,i){let s=this.v,r=se(s.s*t,4,900);t=r/s.s,s.x=e-(e-s.x)*t,s.y=i-(i-s.y)*t,s.s=r,this.draw()}m(t){return[(t.offsetX-this.v.x)/this.v.s,(t.offsetY-this.v.y)/this.v.s]}hit(t,e){let i=12/this.v.s,s=this.plan.labels.find(l=>Math.abs(l.x-t)<34/this.v.s&&Math.abs(l.y-e)<18/this.v.s),r=s?{k:"label",id:s.id}:null;if(this.alt=null,r&&!this.fp)return r;let o=null,a=1e9;for(let l of this.plan.ops){let c=this.wall(l.w),h=Ue(c),d=Si(t,e,c);Math.abs(d.s-l.p)<l.len/2+i*.3&&d.d<c.t/2+i&&d.d<a&&(a=d.d,o={k:"op",id:l.id})}if(o&&!r)return o;if(o=null,a=1e9,this.fp)for(let l=this.fp.length-1;l>=0;l--){let c=this.fp[l];if(c.P.flat)continue;let h=this.ibox(c);if(Math.abs((t-h[0])*c.ux+(e-h[1])*c.uz)<h[2]/2+i*.3&&Math.abs(-(t-h[0])*c.uz+(e-h[1])*c.ux)<h[3]/2+i*.3)return this.alt=r,{k:"item",id:this.plan.items.indexOf(c.src)}}if(r)return r;for(let l of this.plan.walls){let c=Si(t,e,l).d-l.t/2;c<i&&c<a&&(a=c,o={k:"wall",id:l.id})}return o}ibox(t){if(t.P.w)return[t.x,t.z,t.P.w,t.P.d];let e=t.src.c;return e?[t.x+e[0],t.z+e[1],e[2],e[3]]:[t.x,t.z,.5,.5]}wall(t){return this.plan.walls.find(e=>e.id===t)}get(){let t=this.sel;return t?t.k==="item"?this.plan.items?.[t.id]:this.plan[{wall:"walls",op:"ops",label:"labels"}[t.k]].find(e=>e.id===t.id):null}snapPt(t,e,i,s){let r=11/this.v.s,o=Math.round(t*20)/20,a=Math.round(e*20)/20,l=r,c=r;i&&(Math.abs(t-i[0])<r*1.4&&(o=i[0]),Math.abs(e-i[1])<r*1.4&&(a=i[1]));for(let h of this.plan.walls)if(!s?.has(h.id))for(let[d,f]of[[h.x1,h.y1],[h.x2,h.y2]])Math.abs(d-t)<l&&(l=Math.abs(d-t),o=d),Math.abs(f-e)<c&&(c=Math.abs(f-e),a=f);if(l===r&&c===r){for(let h of this.plan.walls)if(!s?.has(h.id)){let d=Si(t,e,h),f=Ue(h);d.d<r&&(o=h.x1+f.ux*d.s,a=h.y1+f.uy*d.s)}}return[o,a]}ends(t,e){let i=[];for(let s of this.plan.walls)for(let r of[1,2])Math.hypot(s["x"+r]-t,s["y"+r]-e)<.03&&i.push([s,r]);return i}down(t){if(this.cv.setPointerCapture(t.pointerId),this.P.set(t.pointerId,[t.offsetX,t.offsetY]),this.P.size===2){this.drag=null,this.draft=null,this.pinch=this.pd();return}let[e,i]=this.m(t),s=this.tool;if(this.start=[t.offsetX,t.offsetY],s==="wall"){let c=this.snapPt(e,i);this.draft=[...c,...c];return}if(s==="label"){this.snap();let c={id:Je(),x:e,y:i,name:"\u05D7\u05D3\u05E8"};this.plan.labels.push(c),this.pick({k:"label",id:c.id}),this.changed();return}if(s!=="sel"){let c=null,h=30/this.v.s;for(let d of this.plan.walls){let f=Si(e,i,d);f.d<h&&(h=f.d,c=[d,f])}if(c){this.snap();let d=oa(s),f=c[1].L,u=Math.min(d.len,f*.9),v={id:Je(),w:c[0].id,p:se(c[1].s,u/2,f-u/2),len:u,type:s,sill:d.sill,head:d.head,flip:!1,side:!1};this.plan.ops.push(v),this.pick({k:"op",id:v.id}),this.changed()}return}let r=this.get();if(this.sel?.k==="wall"&&r){for(let c of[1,2])if(Math.hypot(r["x"+c]-e,r["y"+c]-i)<15/this.v.s){this.drag={k:"end",L:this.ends(r["x"+c],r["y"+c]),o:c===1?[r.x2,r.y2]:[r.x1,r.y1]};return}}let o=this.sel,a=this.hit(e,i);if(a&&o?.k===a.k&&o.id===a.id||(this.alt=null),this.pick(a),!a){this.drag={k:"pan",x:t.offsetX,y:t.offsetY};return}let l=this.get();this.drag=a.k==="wall"?{k:"wall",o:l,A:this.ends(l.x1,l.y1),B:this.ends(l.x2,l.y2),i:Ue(l),b:[l.x1,l.y1,l.x2,l.y2],s:[e,i]}:{k:a.k,o:l,dx:l.x-e,dy:l.y-i}}pd(){let[t,e]=[...this.P.values()];return[Math.hypot(t[0]-e[0],t[1]-e[1]),(t[0]+e[0])/2,(t[1]+e[1])/2]}move(t){if(!this.P.has(t.pointerId))return;if(this.P.set(t.pointerId,[t.offsetX,t.offsetY]),this.P.size===2){let r=this.pd(),o=this.pinch;this.v.x+=r[1]-o[1],this.v.y+=r[2]-o[2],this.zoom(r[0]/o[0],r[1],r[2]),this.pinch=r;return}let[e,i]=this.m(t);if(this.draft){let r=this.snapPt(e,i,this.draft);return this.draft[2]=r[0],this.draft[3]=r[1],this.draw()}let s=this.drag;if(s){if(s.k==="pan")return this.v.x+=t.offsetX-s.x,this.v.y+=t.offsetY-s.y,s.x=t.offsetX,s.y=t.offsetY,this.draw();if(!s.on){if(Math.hypot(t.offsetX-this.start[0],t.offsetY-this.start[1])<5)return;s.on=!0,this.snap()}if(s.k==="end"){let r=this.snapPt(e,i,s.o,new Set(s.L.map(o=>o[0].id)));for(let[o,a]of s.L)o["x"+a]=r[0],o["y"+a]=r[1]}else if(s.k==="wall"){let r=Math.round(((e-s.s[0])*s.i.nx+(i-s.s[1])*s.i.ny)*20)/20;for(let[o,a]of s.A)o["x"+a]=s.b[0]+s.i.nx*r,o["y"+a]=s.b[1]+s.i.ny*r;for(let[o,a]of s.B)o["x"+a]=s.b[2]+s.i.nx*r,o["y"+a]=s.b[3]+s.i.ny*r}else if(s.k==="op"){let r=Si(e,i,this.wall(s.o.w));s.o.p=se(Math.round(r.s*20)/20,s.o.len/2,Math.max(s.o.len/2,r.L-s.o.len/2))}else s.o.x=e+s.dx,s.o.y=i+s.dy;this.onselect(this.sel,!0),this.changed()}}up(t){if(this.P.delete(t.pointerId),this.draft){let[e,i,s,r]=this.draft;if(this.draft=null,Math.hypot(s-e,r-i)>.15){this.snap();let o=this.plan.walls.map(l=>l.t).sort((l,c)=>l-c),a={id:Je(),x1:e,y1:i,x2:s,y2:r,t:o[o.length>>1]||.2};this.plan.walls.push(a),this.pick({k:"wall",id:a.id}),this.changed()}else this.draw()}this.alt&&this.drag&&!this.drag.on&&this.pick(this.alt),this.alt=null,this.drag=null}pick(t){this.sel=t,this.onselect(t),this.draw()}del(){let t=this.sel;if(!t)return;if(this.snap(),t.k==="item")return this.plan.items=this.plan.items.filter((i,s)=>s!==t.id),this.pick(null),this.changed();let e={wall:"walls",op:"ops",label:"labels"}[t.k];this.plan[e]=this.plan[e].filter(i=>i.id!==t.id),t.k==="wall"&&(this.plan.ops=this.plan.ops.filter(i=>i.w!==t.id)),this.pick(null),this.changed()}length(t,e){let i=Ue(t),s=this.ends(t.x2,t.y2);this.snap();for(let[r,o]of s)r["x"+o]=t.x1+i.ux*e,r["y"+o]=t.y1+i.uy*e;this.changed()}scale(t){this.snap();let e=this.plan;for(let s of e.walls)for(let r of["x1","y1","x2","y2"])s[r]*=t;for(let s of e.ops)s.p*=t,s.len*=t;for(let s of[...e.labels,...e.boxes||[],...e.items||[]])s.x*=t,s.y*=t;for(let s of e.boxes||[])s.w*=t,s.d*=t;let i=this.under;i&&(i.s*=t,i.x*=t,i.y*=t),this.hist=[],this.fit(),this.changed()}draw(){if(!this.plan||!this.w)return;let t=this.g,{s:e,x:i,y:s}=this.v,r=getComputedStyle(this.cv),o=getComputedStyle(document.body).color,a=matchMedia("(prefers-color-scheme:dark)").matches&&document.documentElement.dataset.theme!=="light"||document.documentElement.dataset.theme==="dark",l=a?"#ff6a45":"#d23512",c=r.backgroundColor;t.setTransform(this.d,0,0,this.d,0,0),t.clearRect(0,0,this.w,this.h);let h=b=>b*e+i,d=b=>b*e+s;if(e>14){t.strokeStyle=a?"#262523":"#eeece8",t.lineWidth=1,t.beginPath();for(let b=Math.floor(-i/e);b<(this.w-i)/e;b++)t.moveTo(h(b),0),t.lineTo(h(b),this.h);for(let b=Math.floor(-s/e);b<(this.h-s)/e;b++)t.moveTo(0,d(b)),t.lineTo(this.w,d(b));t.stroke()}let f=this.under;f&&this.showU&&(t.globalAlpha=this.plan.walls.length?.5:.9,t.drawImage(f.cv,h(f.x),d(f.y),f.cv.width*f.s*e,f.cv.height*f.s*e),t.globalAlpha=1);let u=hr(this.plan),v=f&&this.showU;for(let b of this.plan.walls){let m=Ue(b),M=u[b.id],S=this.sel?.id===b.id,C=(T,w,x,A)=>{t.strokeStyle=x,t.lineWidth=Math.max(A*e,1.5),t.beginPath(),t.moveTo(h(b.x1+m.ux*T),d(b.y1+m.uy*T)),t.lineTo(h(b.x1+m.ux*w),d(b.y1+m.uy*w)),t.stroke()};t.globalAlpha=v?.72:1;let E=-M.e0;for(let T of zn(this.plan,b))C(E,T.a,S?l:o,b.t),E=T.b;C(E,m.L+M.e1,S?l:o,b.t),t.globalAlpha=1;for(let T of zn(this.plan,b)){let w=T.o,x=this.sel?.id===w.id,A=x?l:o,U=(P,z)=>[h(b.x1+m.ux*P+m.nx*z),d(b.y1+m.uy*P+m.ny*z)];t.strokeStyle=A,t.lineWidth=x?2.5:1.3;let B=(...P)=>{t.beginPath(),P.forEach(z=>t.lineTo(...z)),t.stroke()};if(w.type==="window"||w.type==="slide"){t.fillStyle=c,t.beginPath();for(let P of[U(T.a,-b.t/2),U(T.b,-b.t/2),U(T.b,b.t/2),U(T.a,b.t/2)])t.lineTo(...P);t.closePath(),t.fill(),t.stroke(),B(U(T.a,0),U(T.b,0))}else if(w.type==="door"||w.type==="gdoor"){let P=w.flip?T.b:T.a,z=w.side?1:-1,V=T.b-T.a,W=U(P,z*b.t/2),j=U(P,z*(b.t/2+V)),Q=U(w.flip?T.a:T.b,z*b.t/2);B(W,j);let ft=Math.atan2(j[1]-W[1],j[0]-W[0]),k=Math.atan2(Q[1]-W[1],Q[0]-W[0]),at=k-ft;at>Math.PI&&(at-=2*Math.PI),at<-Math.PI&&(at+=2*Math.PI),t.lineWidth=x?2:.8,t.beginPath(),t.arc(...W,V*e,ft,k,at<0),t.stroke()}else t.setLineDash([5,4]),B(U(T.a,b.t/2),U(T.b,b.t/2)),B(U(T.a,-b.t/2),U(T.b,-b.t/2)),t.setLineDash([])}}for(let b of this.plan.boxes||[])t.fillStyle=b.lo<.1?"#808080":"transparent",t.strokeStyle=a?"#77736c":"#a5a19a",t.lineWidth=1,t.setLineDash(b.lo<.1?[]:[7,5]),t.fillRect(h(b.x),d(b.y),b.w*e,b.d*e),t.strokeRect(h(b.x),d(b.y),b.w*e,b.d*e);if(t.setLineDash([]),this.plan.items||(this.fp=null),this.plan.items){{let m=this.plan.items.map(M=>M.k+M.x+"|"+M.y+"|"+M.r+(M.a||[])).join();this.itm!==m&&(this.itm=m,this.fp=ha(this.plan).items)}let b=this.sel?.k==="item"?this.plan.items[this.sel.id]:null;t.strokeStyle=a?"#8d8981":"#8a867f",t.lineWidth=.8;for(let m of this.fp)for(let M of m.P.p){if(M[0]==="l")continue;t.strokeStyle=m.src===b?l:a?"#8d8981":"#8a867f",t.lineWidth=m.src===b?2:.8;let S=M[0]==="p"?M[1]:M[0]==="c"?Array.from({length:20},(C,E)=>[M[1]+Math.cos(E*.314)*M[4]/2,M[3]+Math.sin(E*.314)*M[6]/2]):[[-1,-1],[1,-1],[1,1],[-1,1]].map(C=>[M[1]+C[0]*M[4]/2,M[3]+C[1]*M[6]/2]);t.beginPath();for(let[C,E]of S)t.lineTo(h(m.x+m.ux*C-m.uz*E),d(m.z+m.uz*C+m.ux*E));t.closePath(),t.stroke()}}t.textAlign="center",t.textBaseline="middle";let y=(b,m)=>t.font=`${m||400} ${b}px "IBM Plex Sans Hebrew",Arial`,g=(b,m,M,S,C="rtl")=>{t.direction=C,t.lineWidth=4,t.strokeStyle=c,t.strokeText(b,m,M),t.fillStyle=S,t.fillText(b,m,M)},p=this.sel?.k==="wall"&&this.get();if(e>24||p)for(let b of this.plan.walls){if(b!==p&&e<=24)continue;let m=Ue(b);if(m.L*e<46)continue;let M=Math.abs(m.ux)>.7,S=b.t/2*e+12,C=h((b.x1+b.x2)/2),E=d((b.y1+b.y2)/2);y(13,b===p?700:400),t.save(),t.translate(C+(M?0:-S),E+(M?-S:0)),M||t.rotate(-Math.PI/2),g(m.L.toFixed(2),0,0,b===p?l:a?"#aaa69f":"#5d5b57","ltr"),t.restore()}if(p)for(let b of[1,2])t.fillStyle=c,t.strokeStyle=l,t.lineWidth=3,t.beginPath(),t.arc(h(p["x"+b]),d(p["y"+b]),7,0,7),t.fill(),t.stroke();for(let b of this.plan.labels){let m=this.R?.at(b.x,b.y),M=m>=0&&this.R?this.R.zone[m]:-1,S=this.sel?.id===b.id;e<34&&M>=0&&!S&&(this.R.zones[M].open||this.R.zones[M].area*e*e<5200)||(y(15,700),g(b.name,h(b.x),d(b.y)-8,S?l:o),y(13),this.R&&g(M>=0?this.R.zones[M].open?"\u05D7\u05DC\u05DC \u05E4\u05EA\u05D5\u05D7":this.R.zones[M].area.toFixed(1)+" \u05DE\u05F4\u05E8":"\u05D7\u05D3\u05E8 \u05DC\u05D0 \u05E1\u05D2\u05D5\u05E8",h(b.x),d(b.y)+10,M>=0?a?"#aaa69f":"#5d5b57":l))}if(this.draft){let[b,m,M,S]=this.draft;t.strokeStyle=l,t.lineWidth=4,t.beginPath(),t.moveTo(h(b),d(m)),t.lineTo(h(M),d(S)),t.stroke(),y(15,700),g(Math.hypot(M-b,S-m).toFixed(2),h((b+M)/2),d((m+S)/2)-16,l,"ltr")}}};var eh=`// Light baking worker: traces rays from every lightmap texel. Channels: sky, lamps, sun bounce.
let S = null;
const CELL = .5, HC = .3;
onmessage = e => { const m = e.data; if (m.init) { S = m.init; setup(); } sunPass(m.sun); const out = compose(); postMessage({ id: m.id, out }, [out.buffer]); };
const NC = 5; let Dsky, Dlamp, gx, gz, gw, gd, cells, HX, HY, HZ, key, lk, cnt, hits, R, valid, Esky, Elamp, Esun, dirSun, sun;
function setup() {
  const { box, nb, x0, z0, x1, z1, h, n, pos, nor } = S; gx = x0; gz = z0; gw = Math.ceil((x1 - x0) / CELL); gd = Math.ceil((z1 - z0) / CELL); cells = Array.from({ length: gw * gd }, () => []);
  for (let b = 0; b < nb; b++) { const o = b * 9, ex = Math.abs(box[o + 2]) * box[o + 4] + Math.abs(box[o + 3]) * box[o + 5], ez = Math.abs(box[o + 3]) * box[o + 4] + Math.abs(box[o + 2]) * box[o + 5]; const a = Math.max(0, Math.floor((box[o] - ex - x0) / CELL)), c = Math.min(gw - 1, Math.floor((box[o] + ex - x0) / CELL)), d = Math.max(0, Math.floor((box[o + 1] - ez - z0) / CELL)), f = Math.min(gd - 1, Math.floor((box[o + 1] + ez - z0) / CELL)); for (let z = d; z <= f; z++) for (let x = a; x <= c; x++) cells[z * gw + x].push(b); }
  HX = Math.ceil((x1 - x0) / HC) + 1; HZ = Math.ceil((z1 - z0) / HC) + 1; HY = Math.ceil(h / HC) + 1; lk = new Int32Array(HX * HY * HZ * 6).fill(-1); key = new Int32Array(n).fill(-1); valid = new Uint8Array(n); let nk = 0; cnt = [];
  for (let i = 0; i < n; i++) { const p = i * 3; if (inside(pos[p], pos[p + 1], pos[p + 2])) continue; valid[i] = 1; const k = hk(pos[p], pos[p + 1], pos[p + 2], nor[p], nor[p + 1], nor[p + 2]); if (k < 0) continue; if (lk[k] < 0) { lk[k] = nk++; cnt.push(0); } key[i] = lk[k]; cnt[lk[k]]++; }
  R = Math.max(32, Math.min(S.fine ? 256 : 144, Math.floor((S.fine ? 1.5e7 : 7e6) / n))); hits = new Int32Array(n * R); const D = []; for (let k = 0; k < R; k++) { const r = Math.sqrt((k + .5) / R), a = k * 2.399963; D.push([r * Math.cos(a), r * Math.sin(a), Math.sqrt(1 - r * r)]); }
  Esky = new Float32Array(n); Elamp = new Float32Array(n); const T = {};
  for (let i = 0; i < n; i++) { if (!valid[i]) continue; const p = i * 3, X = pos[p], Y = pos[p + 1], Z = pos[p + 2], nx = nor[p], ny = nor[p + 1], nz = nor[p + 2]; let tx, ty, tz; if (Math.abs(ny) > .9) { tx = 1; ty = 0; tz = 0; } else { const l = Math.hypot(nx, nz); tx = -nz / l; ty = 0; tz = nx / l; } const bx = ny * tz - nz * ty, by = nz * tx - nx * tz, bz = nx * ty - ny * tx; const rot = ((i * 0.754877) % 1) * 6.2832, co = Math.cos(rot), si = Math.sin(rot); let sky = 0;
    for (let k = 0; k < R; k++) { const d = D[k], a = d[0] * co - d[1] * si, b = d[0] * si + d[1] * co, dx = a * tx + b * bx + d[2] * nx, dy = a * ty + b * by + d[2] * ny, dz = a * tz + b * bz + d[2] * nz; const r = trace(X, Y, Z, dx, dy, dz, T); hits[i * R + k] = r; if (r === -1) sky += .55 + .45 * Math.max(0, dy); }
    Esky[i] = sky / R; let lamp = 0; for (const l of S.lamps) { const lx = l[0] - X, ly = l[1] - Y, lz = l[2] - Z, d2 = lx * lx + ly * ly + lz * lz; if (d2 > 80) continue; const d = Math.sqrt(d2), c = (lx * nx + ly * ny + lz * nz) / d; if (c <= 0 || ly <= 0) continue; if (blocked(X, Y, Z, lx / d, ly / d, lz / d, d - .02)) continue; lamp += c * (ly / d) / Math.max(d2, .15); } Elamp[i] = lamp; }
  Dsky = Esky; Dlamp = Elamp; Esky = bounce(Esky, .22); Elamp = bounce(Elamp, 0);
}
function hk(x, y, z, a, b, c) { const i = Math.floor((x - S.x0) / HC), j = Math.min(HY - 1, Math.max(0, Math.floor(y / HC))), k = Math.floor((z - S.z0) / HC); if (i < 0 || k < 0 || i >= HX || k >= HZ) return -1; const A = Math.abs(a), B = Math.abs(b), C = Math.abs(c), f = B >= A && B >= C ? (b > 0 ? 2 : 3) : A >= C ? (a > 0 ? 0 : 1) : (c > 0 ? 4 : 5); return ((k * HX + i) * HY + j) * 6 + f; }
function inside(x, y, z) { const cx = Math.floor((x - gx) / CELL), cz = Math.floor((z - gz) / CELL); if (cx < 0 || cz < 0 || cx >= gw || cz >= gd) return false; const B = S.box; for (const b of cells[cz * gw + cx]) { const o = b * 9, px = x - B[o], pz = z - B[o + 1]; if (Math.abs(px * B[o + 2] + pz * B[o + 3]) < B[o + 4] && Math.abs(-px * B[o + 3] + pz * B[o + 2]) < B[o + 5] && y > B[o + 6] && y < B[o + 7]) return true; } return false; }
let hn = [0, 0, 0];
function boxes(ox, oy, oz, dx, dy, dz, tmax, any) {
  let cx = Math.floor((ox - gx) / CELL), cz = Math.floor((oz - gz) / CELL), best = tmax; const sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1, ix = Math.abs(dx) > 1e-9 ? 1 / dx : 1e18, iz = Math.abs(dz) > 1e-9 ? 1 / dz : 1e18; let tx = Math.abs(ix) > 1e17 ? 1e18 : ((cx + (dx > 0 ? 1 : 0)) * CELL + gx - ox) * ix, tz = Math.abs(iz) > 1e17 ? 1e18 : ((cz + (dz > 0 ? 1 : 0)) * CELL + gz - oz) * iz; const ddx = Math.abs(CELL * ix), ddz = Math.abs(CELL * iz), B = S.box; let t = 0;
  while (cx >= 0 && cz >= 0 && cx < gw && cz < gd && t < best) { const L = cells[cz * gw + cx];
    for (let q = 0; q < L.length; q++) { const o = L[q] * 9, ux = B[o + 2], uz = B[o + 3], px = ox - B[o], pz = oz - B[o + 1], a = px * ux + pz * uz, c = -px * uz + pz * ux, da = dx * ux + dz * uz, dc = -dx * uz + dz * ux; let t0 = -1e9, t1 = 1e9, f = 0, v, w;
      if (Math.abs(da) < 1e-9) { if (Math.abs(a) > B[o + 4]) continue; } else { v = (-B[o + 4] - a) / da; w = (B[o + 4] - a) / da; if (v > w) { const s = v; v = w; w = s; } if (v > t0) { t0 = v; f = 0; } if (w < t1) t1 = w; }
      if (Math.abs(dc) < 1e-9) { if (Math.abs(c) > B[o + 5]) continue; } else { v = (-B[o + 5] - c) / dc; w = (B[o + 5] - c) / dc; if (v > w) { const s = v; v = w; w = s; } if (v > t0) { t0 = v; f = 1; } if (w < t1) t1 = w; }
      if (Math.abs(dy) < 1e-9) { if (oy < B[o + 6] || oy > B[o + 7]) continue; } else { v = (B[o + 6] - oy) / dy; w = (B[o + 7] - oy) / dy; if (v > w) { const s = v; v = w; w = s; } if (v > t0) { t0 = v; f = 2; } if (w < t1) t1 = w; }
      if (t0 > t1 || t0 < 1e-4 || t0 >= best) continue; if (any) return t0; best = t0; if (f === 0) { const s = da > 0 ? -1 : 1; hn = [ux * s, 0, uz * s]; } else if (f === 1) { const s = dc > 0 ? -1 : 1; hn = [-uz * s, 0, ux * s]; } else hn = [0, dy > 0 ? -1 : 1, 0]; }
    if (tx < tz) { t = tx; tx += ddx; cx += sx; } else { t = tz; tz += ddz; cz += sz; } }
  return best;
}
function covered(x, z) { const i = Math.floor((x - S.x0) / S.c), k = Math.floor((z - S.z0) / S.c); return i >= 0 && k >= 0 && i < S.nx && k < S.nz && S.cover[k * S.nx + i]; }
function trace(ox, oy, oz, dx, dy, dz) { // -1 sky, -2 outside ground, -3 unknown, else patch
  let tp = 1e9, pn = 0; if (dy < -1e-6) { tp = -oy / dy; pn = 1; } else if (dy > 1e-6) { const t = (S.h - oy) / dy; if (t > 0) { tp = t; pn = -1; } } const t = boxes(ox, oy, oz, dx, dy, dz, Math.min(tp, 60), false); let x, y, z, n;
  if (t < Math.min(tp, 60)) { n = hn; } else { if (tp > 60) return -1; x = ox + dx * tp; z = oz + dz * tp; if (!covered(x, z)) return pn > 0 ? -2 : -1; n = [0, pn, 0]; }
  const T = Math.min(t, tp); const k = hk(ox + dx * T + n[0] * .03, oy + dy * T + n[1] * .03, oz + dz * T + n[2] * .03, n[0], n[1], n[2]); return k < 0 || lk[k] < 0 ? -3 : lk[k];
}
function blocked(ox, oy, oz, dx, dy, dz, d) { if (boxes(ox, oy, oz, dx, dy, dz, d, true) < d) return true; if (dy > 1e-6) { const t = (S.h - oy) / dy; if (t < d && covered(ox + dx * t, oz + dz * t)) return true; } return false; }
function bounce(direct, ground) { const n = S.n, nk = cnt.length; let E = Float32Array.from(direct); const P = new Float32Array(nk);
  for (let it = 0; it < 5; it++) { P.fill(0); for (let i = 0; i < n; i++) if (key[i] >= 0) P[key[i]] += E[i] * S.alb[i]; for (let k = 0; k < nk; k++) P[k] /= cnt[k]; const N = new Float32Array(n);
    for (let i = 0; i < n; i++) { if (!valid[i]) continue; let s = 0; const o = i * R; for (let k = 0; k < R; k++) { const h = hits[o + k]; if (h >= 0) s += P[h]; else if (h === -2) s += ground; } N[i] = direct[i] + s / R; } E = N; } return E; }
function sunPass(d) { const n = S.n, { pos, nor } = S; sun = d; const D = new Float32Array(n); if (d[1] > .02) for (let i = 0; i < n; i++) { if (!valid[i]) continue; const p = i * 3, c = nor[p] * d[0] + nor[p + 1] * d[1] + nor[p + 2] * d[2]; if (c > 0 && !blocked(pos[p], pos[p + 1], pos[p + 2], d[0], d[1], d[2], 60)) D[i] = c; } const t = bounce(D, .22 * Math.max(0, d[1])); Esun = t.map((v, i) => v - D[i]); }
function compose() { // five values a texel: sky, lamps, sun bounce, then sky and lamps without their direct part
  const n = S.n, o = new Float32Array(n * NC), ok = Uint8Array.from(valid); for (let i = 0; i < n; i++) { const p = i * NC; o[p] = Esky[i]; o[p + 1] = Elamp[i]; o[p + 2] = Esun[i]; o[p + 3] = Math.max(0, Esky[i] - Dsky[i]); o[p + 4] = Math.max(0, Elamp[i] - Dlamp[i]); }
  for (const [s, nu, nv] of S.grids) { // fill hidden texels, then smooth
    for (let it = 0; it < nu + nv; it++) { const add = []; for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++) { const i = s + v * nu + u; if (ok[i]) continue; let c = 0; const a = [0, 0, 0, 0, 0]; for (const [q, w] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const x = u + q, y = v + w; if (x < 0 || y < 0 || x >= nu || y >= nv) continue; const j = s + y * nu + x; if (!ok[j]) continue; c++; for (let k = 0; k < NC; k++) a[k] += o[j * NC + k]; } if (c) add.push([i, a.map(q => q / c)]); } for (const [i, a] of add) { ok[i] = 1; o.set(a, i * NC); } if (!add.length) break; }
    if (nu < 3 && nv < 3) continue; for (let it = 0; it < 2; it++) for (const du of [1, 0]) { const t = new Float32Array(nu * nv * NC); for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++) { const i = s + v * nu + u, a = du ? (u ? i - 1 : i) : (v ? i - nu : i), b = du ? (u < nu - 1 ? i + 1 : i) : (v < nv - 1 ? i + nu : i); for (let k = 0; k < NC; k++) t[(v * nu + u) * NC + k] = .25 * o[a * NC + k] + .5 * o[i * NC + k] + .25 * o[b * NC + k]; } o.set(t, s * NC); } }
  return o; }
`;var jf=0,nh=1,Kf=2;var Lu=1,ac=2,ui=3,Fi=0,fn=1,xn=2;var Di=0,Bs=1,ih=2,sh=3,rh=4,Qf=5,Zi=100,td=101,ed=102,ah=103,oh=104,nd=200,id=201,sd=202,rd=203,Sl=204,El=205,ad=206,od=207,ld=208,cd=209,hd=210,ud=211,fd=212,dd=213,pd=214,md=0,gd=1,xd=2,ka=3,yd=4,vd=5,_d=6,Md=7,Uu=0,bd=1,wd=2,Ni=0,Sd=1,Ed=2,Td=3,oc=4,Ad=5,Cd=6;var Du=300,Gs=301,Ws=302,Tl=303,Al=304,fo=306,ts=1e3,Wn=1001,Cl=1002,an=1003,lh=1004;var qo=1005;var on=1006,Rd=1007;var Mr=1008;var Oi=1009,Pd=1010,Id=1011,lc=1012,Nu=1013,Ii=1014,Li=1015,jn=1016,Ou=1017,Fu=1018,ji=1020,Ld=1021,vn=1023,Ud=1024,Dd=1025,Ki=1026,Xs=1027,Nd=1028,ku=1029,Od=1030,zu=1031,Bu=1033,Yo=33776,$o=33777,Zo=33778,Jo=33779,ch=35840,hh=35841,uh=35842,fh=35843,Hu=36196,dh=37492,ph=37496,mh=37808,gh=37809,xh=37810,yh=37811,vh=37812,_h=37813,Mh=37814,bh=37815,wh=37816,Sh=37817,Eh=37818,Th=37819,Ah=37820,Ch=37821,jo=36492,Rh=36494,Ph=36495,Fd=36283,Ih=36284,Lh=36285,Uh=36286;var za=2300,Ba=2301,Ko=2302,Dh=2400,Nh=2401,Oh=2402;var Vu=3e3,Qi=3001,kd=3200,zd=3201,Gu=0,Bd=1,Un="",Xe="srgb",pi="srgb-linear",cc="display-p3",po="display-p3-linear",Ha="linear",Fe="srgb",Va="rec709",Ga="p3";var vs=7680;var Fh=519,Hd=512,Vd=513,Gd=514,Wu=515,Wd=516,Xd=517,qd=518,Yd=519,kh=35044;var zh="300 es",Rl=1035,di=2e3,Wa=2001,ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qo=Math.PI/180,Xa=180/Math.PI;function Fr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function gn(n,t,e){return Math.max(t,Math.min(e,n))}function $d(n,t){return(n%t+t)%t}function tl(n,t,e){return(1-e)*n+e*t}function Bh(n){return(n&n-1)===0&&n!==0}function Pl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pe=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],v=i[8],y=s[0],g=s[3],p=s[6],b=s[1],m=s[4],M=s[7],S=s[2],C=s[5],E=s[8];return r[0]=o*y+a*b+l*S,r[3]=o*g+a*m+l*C,r[6]=o*p+a*M+l*E,r[1]=c*y+h*b+d*S,r[4]=c*g+h*m+d*C,r[7]=c*p+h*M+d*E,r[2]=f*y+u*b+v*S,r[5]=f*g+u*m+v*C,r[8]=f*p+u*M+v*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,v=e*d+i*f+s*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new ve;function Xu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zd(){let n=qa("canvas");return n.style.display="block",n}var Hh={};function vr(n){n in Hh||(Hh[n]=!0,console.warn(n))}var Vh=new ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gh=new ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fa={[pi]:{transfer:Ha,primaries:Va,toReference:n=>n,fromReference:n=>n},[Xe]:{transfer:Fe,primaries:Va,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[po]:{transfer:Ha,primaries:Ga,toReference:n=>n.applyMatrix3(Gh),fromReference:n=>n.applyMatrix3(Vh)},[cc]:{transfer:Fe,primaries:Ga,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gh),fromReference:n=>n.applyMatrix3(Vh).convertLinearToSRGB()}},Jd=new Set([pi,po]),Le={enabled:!0,_workingColorSpace:pi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Jd.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=fa[t].toReference,s=fa[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return fa[n].primaries},getTransfer:function(n){return n===Un?Ha:fa[n].transfer}};function Hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _s,Ya=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=qa("canvas")),_s.width=t.width,_s.height=t.height;let i=_s.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hs(e[i]/255)*255):e[i]=Hs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,$a=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Fr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(il(s[o].image)):r.push(il(s[o]))}else r=il(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,Tn=class n extends ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wn,s=Wn,r=on,o=Mr,a=vn,l=Oi,c=n.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Fr(),this.name="",this.source=new $a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Qi?Xe:Un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Xe?Qi:Vu}set encoding(t){vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Qi?Xe:Un}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Du;Tn.DEFAULT_ANISOTROPY=1;var en=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],v=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(v+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(c+1)/2,M=(u+1)/2,S=(p+1)/2,C=(h+f)/4,E=(d+y)/4,T=(v+g)/4;return m>M&&m>S?m<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(m),s=C/i,r=E/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=C/s,r=T/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=E/r,s=T/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-v)*(g-v)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-v)/b,this.y=(d-y)/b,this.z=(f-h)/b,this.w=Math.acos((c+u+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends ki{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(vr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Qi?Xe:Un),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $a(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Za=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ll=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],u=r[o+1],v=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=v,t[e+3]=y;return}if(d!==y||l!==f||c!==u||h!==v){let g=1-a,p=l*f+c*u+h*v+d*y,b=p>=0?1:-1,m=1-p*p;if(m>Number.EPSILON){let S=Math.sqrt(m),C=Math.atan2(S,p*b);g=Math.sin(g*C)/S,a=Math.sin(a*C)/S}let M=a*b;if(l=l*g+f*M,c=c*g+u*M,h=h*g+v*M,d=d*g+y*M,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],v=r[o+3];return t[e]=a*v+h*d+l*u-c*f,t[e+1]=l*v+h*f+c*d-a*u,t[e+2]=c*v+h*u+a*f-l*d,t[e+3]=h*v-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),f=l(i/2),u=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d-f*u*v;break;case"YXZ":this._x=f*h*d+c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d+f*u*v;break;case"ZXY":this._x=f*h*d-c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d-f*u*v;break;case"ZYX":this._x=f*h*d-c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d+f*u*v;break;case"YZX":this._x=f*h*d+c*u*v,this._y=c*u*d+f*h*v,this._z=c*h*v-f*u*d,this._w=c*h*d-f*u*v;break;case"XZY":this._x=f*h*d-c*u*v,this._y=c*u*d-f*h*v,this._z=c*h*v+f*u*d,this._w=c*h*d+f*u*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ct=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return sl.copy(this).projectOnVector(t),this.sub(sl)}reflect(t){return this.sub(sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sl=new ct,Wh=new Kn,mi=class{constructor(t=new ct(1/0,1/0,1/0),e=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),da.copy(i.boundingBox)),da.applyMatrix4(t.matrixWorld),this.union(da)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),pa.subVectors(this.max,dr),Ms.subVectors(t.a,dr),bs.subVectors(t.b,dr),ws.subVectors(t.c,dr),Ti.subVectors(bs,Ms),Ai.subVectors(ws,bs),Wi.subVectors(Ms,ws);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Wi.z,Wi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Wi.z,0,-Wi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Wi.y,Wi.x,0];return!rl(e,Ms,bs,ws,pa)||(e=[1,0,0,0,1,0,0,0,1],!rl(e,Ms,bs,ws,pa))?!1:(ma.crossVectors(Ti,Ai),e=[ma.x,ma.y,ma.z],rl(e,Ms,bs,ws,pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Bn=new ct,da=new mi,Ms=new ct,bs=new ct,ws=new ct,Ti=new ct,Ai=new ct,Wi=new ct,dr=new ct,pa=new ct,ma=new ct,Xi=new ct;function rl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xi.fromArray(n,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=i.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qd=new mi,pr=new ct,al=new ct,es=class{constructor(t=new ct,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(al)),this.expandByPoint(pr.copy(t.center).sub(al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new ct,ol=new ct,ga=new ct,Ci=new ct,ll=new ct,xa=new ct,cl=new ct,Ja=class{constructor(t=new ct,e=new ct(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ol.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ga),a=Ci.dot(this.direction),l=-Ci.dot(ga),c=Ci.lengthSq(),h=Math.abs(1-o*o),d,f,u,v;if(h>0)if(d=o*l-a,f=o*a-l,v=r*h,d>=0)if(f>=-v)if(f<=v){let y=1/h;d*=y,f*=y,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ol).addScaledVector(ga,f),u}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){ll.subVectors(e,t),xa.subVectors(i,t),cl.crossVectors(ll,xa);let o=this.direction.dot(cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);let l=a*this.direction.dot(xa.crossVectors(Ci,xa));if(l<0)return null;let c=a*this.direction.dot(ll.cross(Ci));if(c<0||l+c>o)return null;let h=-a*Ci.dot(cl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class n{constructor(t,e,i,s,r,o,a,l,c,h,d,f,u,v,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,f,u,v,y,g)}set(t,e,i,s,r,o,a,l,c,h,d,f,u,v,y,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=v,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,v=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+v*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=v+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,v=c*h,y=c*d;e[0]=f+y*a,e[4]=v*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-v,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,v=c*h,y=c*d;e[0]=f-y*a,e[4]=-o*d,e[8]=v+u*a,e[1]=u+v*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,v=a*h,y=a*d;e[0]=l*h,e[4]=v*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,v=a*l,y=a*c;e[0]=l*h,e[4]=y-f*d,e[8]=v*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+v,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*l,u=o*c,v=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=o*h,e[9]=u*d-v,e[2]=v*d-u,e[6]=a*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ri.crossVectors(i,wn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ri.crossVectors(i,wn)),Ri.normalize(),ya.crossVectors(wn,Ri),s[0]=Ri.x,s[4]=ya.x,s[8]=wn.x,s[1]=Ri.y,s[5]=ya.y,s[9]=wn.y,s[2]=Ri.z,s[6]=ya.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],v=i[2],y=i[6],g=i[10],p=i[14],b=i[3],m=i[7],M=i[11],S=i[15],C=s[0],E=s[4],T=s[8],w=s[12],x=s[1],A=s[5],U=s[9],B=s[13],P=s[2],z=s[6],V=s[10],W=s[14],j=s[3],Q=s[7],ft=s[11],k=s[15];return r[0]=o*C+a*x+l*P+c*j,r[4]=o*E+a*A+l*z+c*Q,r[8]=o*T+a*U+l*V+c*ft,r[12]=o*w+a*B+l*W+c*k,r[1]=h*C+d*x+f*P+u*j,r[5]=h*E+d*A+f*z+u*Q,r[9]=h*T+d*U+f*V+u*ft,r[13]=h*w+d*B+f*W+u*k,r[2]=v*C+y*x+g*P+p*j,r[6]=v*E+y*A+g*z+p*Q,r[10]=v*T+y*U+g*V+p*ft,r[14]=v*w+y*B+g*W+p*k,r[3]=b*C+m*x+M*P+S*j,r[7]=b*E+m*A+M*z+S*Q,r[11]=b*T+m*U+M*V+S*ft,r[15]=b*w+m*B+M*W+S*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],v=t[3],y=t[7],g=t[11],p=t[15];return v*(+r*l*d-s*c*d-r*a*f+i*c*f+s*a*u-i*l*u)+y*(+e*l*u-e*c*f+r*o*f-s*o*u+s*c*h-r*l*h)+g*(+e*c*d-e*a*u-r*o*d+i*o*u+r*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*o*d-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],v=t[12],y=t[13],g=t[14],p=t[15],b=d*g*c-y*f*c+y*l*u-a*g*u-d*l*p+a*f*p,m=v*f*c-h*g*c-v*l*u+o*g*u+h*l*p-o*f*p,M=h*y*c-v*d*c+v*a*u-o*y*u-h*a*p+o*d*p,S=v*d*l-h*y*l-v*a*f+o*y*f+h*a*g-o*d*g,C=e*b+i*m+s*M+r*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return t[0]=b*E,t[1]=(y*f*r-d*g*r-y*s*u+i*g*u+d*s*p-i*f*p)*E,t[2]=(a*g*r-y*l*r+y*s*c-i*g*c-a*s*p+i*l*p)*E,t[3]=(d*l*r-a*f*r-d*s*c+i*f*c+a*s*u-i*l*u)*E,t[4]=m*E,t[5]=(h*g*r-v*f*r+v*s*u-e*g*u-h*s*p+e*f*p)*E,t[6]=(v*l*r-o*g*r-v*s*c+e*g*c+o*s*p-e*l*p)*E,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*u+e*l*u)*E,t[8]=M*E,t[9]=(v*d*r-h*y*r-v*i*u+e*y*u+h*i*p-e*d*p)*E,t[10]=(o*y*r-v*a*r+v*i*c-e*y*c-o*i*p+e*a*p)*E,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*u-e*a*u)*E,t[12]=S*E,t[13]=(h*y*s-v*d*s+v*i*f-e*y*f-h*i*g+e*d*g)*E,t[14]=(v*a*s-o*y*s-v*i*l+e*y*l+o*i*g-e*a*g)*E,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*f+e*a*f)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,v=r*d,y=o*h,g=o*d,p=a*d,b=l*c,m=l*h,M=l*d,S=i.x,C=i.y,E=i.z;return s[0]=(1-(y+p))*S,s[1]=(u+M)*S,s[2]=(v-m)*S,s[3]=0,s[4]=(u-M)*C,s[5]=(1-(f+p))*C,s[6]=(g+b)*C,s[7]=0,s[8]=(v+m)*E,s[9]=(g-b)*E,s[10]=(1-(f+y))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),a=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let c=1/r,h=1/o,d=1/a;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,e.setFromRotationMatrix(Hn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=di){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),u,v;if(a===di)u=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Wa)u=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=di){let l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(o-r),f=(e+t)*c,u=(i+s)*h,v,y;if(a===di)v=(o+r)*d,y=-2*d;else if(a===Wa)v=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ss=new ct,Hn=new Ve,tp=new ct(0,0,0),ep=new ct(1,1,1),Ri=new ct,ya=new ct,wn=new ct,Xh=new Ve,qh=new Kn,ja=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(gn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ja.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Yh=new ct,Es=new Kn,li=new Ve,va=new ct,mr=new ct,ip=new ct,sp=new Kn,$h=new ct(1,0,0),Zh=new ct(0,1,0),Jh=new ct(0,0,1),rp={type:"added"},ap={type:"removed"},dn=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new ct,e=new ja,i=new Kn,s=new ct(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ve}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?va.copy(t):va.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(mr,va,this.up):li.lookAt(va,mr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(li),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(rp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};dn.DEFAULT_UP=new ct(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new ct,ci=new ct,hl=new ct,hi=new ct,Ts=new ct,As=new ct,jh=new ct,ul=new ct,fl=new ct,dl=new ct,_a=!1,Os=class n{constructor(t=new ct,e=new ct,i=new ct){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),ci.subVectors(i,e),hl.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(ci),l=Vn.dot(hl),c=ci.dot(ci),h=ci.dot(hl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,v=(o*h-a*l)*f;return r.set(1-u-v,v,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getUV(t,e,i,s,r,o,a,l){return _a===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_a=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),ci.subVectors(t,e),Vn.cross(ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Vn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return _a===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_a=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ts.subVectors(s,i),As.subVectors(r,i),ul.subVectors(t,i);let l=Ts.dot(ul),c=As.dot(ul);if(l<=0&&c<=0)return e.copy(i);fl.subVectors(t,s);let h=Ts.dot(fl),d=As.dot(fl);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ts,o);dl.subVectors(t,r);let u=Ts.dot(dl),v=As.dot(dl);if(v>=0&&u<=v)return e.copy(r);let y=u*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(As,a);let g=h*v-u*d;if(g<=0&&d-h>=0&&u-v>=0)return jh.subVectors(r,s),a=(d-h)/(d-h+(u-v)),e.copy(s).addScaledVector(jh,a);let p=1/(g+y+f);return o=y*p,a=f*p,e.copy(i).addScaledVector(Ts,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function pl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=$d(t,1),e=gn(e,0,1),i=gn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=pl(o,r,t+1/3),this.g=pl(o,r,t),this.b=pl(o,r,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=qu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=nl(t.r),this.g=nl(t.g),this.b=nl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Le.fromWorkingColorSpace(hn.copy(this),t),Math.round(gn(hn.r*255,0,255))*65536+Math.round(gn(hn.g*255,0,255))*256+Math.round(gn(hn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.fromWorkingColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Xe){Le.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Ma);let i=tl(Pi.h,Ma.h,e),s=tl(Pi.s,Ma.s,e),r=tl(Pi.l,Ma.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ce;ce.NAMES=qu;var op=0,ns=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Bs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=El,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sl&&(i.blendSrc=this.blendSrc),this.blendDst!==El&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ka&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qn=class extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fi=lp();function lp(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function cp(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=gn(n,-65504,65504),fi.floatView[0]=n;let t=fi.uint32View[0],e=t>>23&511;return fi.baseTable[e]+((t&8388607)>>fi.shiftTable[e])}function hp(n){let t=n>>10;return fi.uint32View[0]=fi.mantissaTable[fi.offsetTable[t]+(n&1023)]+fi.exponentTable[t],fi.floatView[0]}var Yu={toHalfFloat:cp,fromHalfFloat:hp},Ye=new ct,ba=new pe,En=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=yn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fr(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fr(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fr(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kh&&(t.usage=this.usage),t}};var Ka=class extends En{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qa=class extends En{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends En{constructor(t,e,i){super(new Float32Array(t),e,i)}};var up=0,Ln=new Ve,ml=new dn,Cs=new ct,Sn=new mi,gr=new mi,tn=new ct,An=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xu(t)?Qa:Ka)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ve().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ne(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ct,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Sn.min,gr.min),Sn.expandByPoint(tn),tn.addVectors(Sn.max,gr.max),Sn.expandByPoint(tn)):(Sn.expandByPoint(gr.min),Sn.expandByPoint(gr.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(t,c),tn.add(Cs)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let x=0;x<a;x++)c[x]=new ct,h[x]=new ct;let d=new ct,f=new ct,u=new ct,v=new pe,y=new pe,g=new pe,p=new ct,b=new ct;function m(x,A,U){d.fromArray(s,x*3),f.fromArray(s,A*3),u.fromArray(s,U*3),v.fromArray(o,x*2),y.fromArray(o,A*2),g.fromArray(o,U*2),f.sub(d),u.sub(d),y.sub(v),g.sub(v);let B=1/(y.x*g.y-g.x*y.y);isFinite(B)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(u,-y.y).multiplyScalar(B),b.copy(u).multiplyScalar(y.x).addScaledVector(f,-g.x).multiplyScalar(B),c[x].add(p),c[A].add(p),c[U].add(p),h[x].add(b),h[A].add(b),h[U].add(b))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let x=0,A=M.length;x<A;++x){let U=M[x],B=U.start,P=U.count;for(let z=B,V=B+P;z<V;z+=3)m(i[z+0],i[z+1],i[z+2])}let S=new ct,C=new ct,E=new ct,T=new ct;function w(x){E.fromArray(r,x*3),T.copy(E);let A=c[x];S.copy(A),S.sub(E.multiplyScalar(E.dot(A))).normalize(),C.crossVectors(T,A);let B=C.dot(h[x])<0?-1:1;l[x*4]=S.x,l[x*4+1]=S.y,l[x*4+2]=S.z,l[x*4+3]=B}for(let x=0,A=M.length;x<A;++x){let U=M[x],B=U.start,P=U.count;for(let z=B,V=B+P;z<V;z+=3)w(i[z+0]),w(i[z+1]),w(i[z+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new ct,r=new ct,o=new ct,a=new ct,l=new ct,c=new ct,h=new ct,d=new ct;if(t)for(let f=0,u=t.count;f<u;f+=3){let v=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,v=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let p=0;p<h;p++)f[v++]=c[u++]}return new En(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new Ve,qi=new Ja,wa=new es,Qh=new ct,Rs=new ct,Ps=new ct,Is=new ct,gl=new ct,Sa=new ct,Ea=new pe,Ta=new pe,Aa=new pe,tu=new ct,eu=new ct,nu=new ct,Ca=new ct,Ra=new ct,$e=class extends dn{constructor(t=new An,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(gl.fromBufferAttribute(d,t),o?Sa.addScaledVector(gl,h):Sa.addScaledVector(gl.sub(e),h))}e.add(Sa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(wa.containsPoint(qi.origin)===!1&&(qi.intersectSphere(wa,Qh)===null||qi.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Kh),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){let g=f[v],p=o[g.materialIndex],b=Math.max(g.start,u.start),m=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let M=b,S=m;M<S;M+=3){let C=a.getX(M),E=a.getX(M+1),T=a.getX(M+2);s=Pa(this,p,t,i,c,h,d,C,E,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let g=v,p=y;g<p;g+=3){let b=a.getX(g),m=a.getX(g+1),M=a.getX(g+2);s=Pa(this,o,t,i,c,h,d,b,m,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){let g=f[v],p=o[g.materialIndex],b=Math.max(g.start,u.start),m=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let M=b,S=m;M<S;M+=3){let C=M,E=M+1,T=M+2;s=Pa(this,p,t,i,c,h,d,C,E,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=v,p=y;g<p;g+=3){let b=g,m=g+1,M=g+2;s=Pa(this,o,t,i,c,h,d,b,m,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function fp(n,t,e,i,s,r,o,a){let l;if(t.side===fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;Ra.copy(a),Ra.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:n}}function Pa(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Rs),n.getVertexPosition(l,Ps),n.getVertexPosition(c,Is);let h=fp(n,t,e,i,Rs,Ps,Is,Ca);if(h){s&&(Ea.fromBufferAttribute(s,a),Ta.fromBufferAttribute(s,l),Aa.fromBufferAttribute(s,c),h.uv=Os.getInterpolation(Ca,Rs,Ps,Is,Ea,Ta,Aa,new pe)),r&&(Ea.fromBufferAttribute(r,a),Ta.fromBufferAttribute(r,l),Aa.fromBufferAttribute(r,c),h.uv1=Os.getInterpolation(Ca,Rs,Ps,Is,Ea,Ta,Aa,new pe),h.uv2=h.uv1),o&&(tu.fromBufferAttribute(o,a),eu.fromBufferAttribute(o,l),nu.fromBufferAttribute(o,c),h.normal=Os.getInterpolation(Ca,Rs,Ps,Is,tu,eu,nu,new ct),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new ct,materialIndex:0};Os.getNormal(Rs,Ps,Is,d.normal),h.face=d}return h}var is=class n extends An{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function v(y,g,p,b,m,M,S,C,E,T,w){let x=M/E,A=S/T,U=M/2,B=S/2,P=C/2,z=E+1,V=T+1,W=0,j=0,Q=new ct;for(let ft=0;ft<V;ft++){let k=ft*A-B;for(let at=0;at<z;at++){let J=at*x-U;Q[y]=J*b,Q[g]=k*m,Q[p]=P,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[g]=0,Q[p]=C>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(at/E),d.push(1-ft/T),W+=1}}for(let ft=0;ft<T;ft++)for(let k=0;k<E;k++){let at=f+k+z*ft,J=f+k+z*(ft+1),pt=f+(k+1)+z*(ft+1),wt=f+(k+1)+z*ft;l.push(at,J,wt),l.push(J,pt,wt),j+=6}a.addGroup(u,j,w),u+=j,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function mn(n){let t={};for(let e=0;e<n.length;e++){let i=qs(n[e]);for(let s in i)t[s]=i[s]}return t}function dp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $u(n){return n.getRenderTarget()===null?n.outputColorSpace:Le.workingColorSpace}var pp={clone:qs,merge:mn},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ys=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},un=class extends Ys{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Us=1,wr=class extends dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Ls,Us,t,e);s.layers=this.layers,this.add(s);let r=new un(Ls,Us,t,e);r.layers=this.layers,this.add(r);let o=new un(Ls,Us,t,e);o.layers=this.layers,this.add(o);let a=new un(Ls,Us,t,e);a.layers=this.layers,this.add(a);let l=new un(Ls,Us,t,e);l.layers=this.layers,this.add(l);let c=new un(Ls,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},to=class extends Tn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gs,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sr=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(vr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Qi?Xe:Un),this.texture=new to(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new is(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Di});r.uniforms.tEquirect.value=e;let o=new $e(s,r),a=e.minFilter;return e.minFilter===Mr&&(e.minFilter=on),new wr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},xl=new ct,xp=new ct,yp=new ve,Gn=class{constructor(t=new ct(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xl.subVectors(i,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(xl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||yp.getNormalMatrix(t),s=this.coplanarPoint(xl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new es,Ia=new ct,Er=class{constructor(t=new Gn,e=new Gn,i=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],u=s[8],v=s[9],y=s[10],g=s[11],p=s[12],b=s[13],m=s[14],M=s[15];if(i[0].setComponents(l-r,f-c,g-u,M-p).normalize(),i[1].setComponents(l+r,f+c,g+u,M+p).normalize(),i[2].setComponents(l+o,f+h,g+v,M+b).normalize(),i[3].setComponents(l-o,f-h,g-v,M-b).normalize(),i[4].setComponents(l-a,f-d,g-y,M-m).normalize(),e===di)i[5].setComponents(l+a,f+d,g+y,M+m).normalize();else if(e===Wa)i[5].setComponents(a,d,y,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vp(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let d=c.array,f=c.usage,u=d.byteLength,v=n.createBuffer();n.bindBuffer(h,v),n.bufferData(h,d,f),c.onUploadCallback();let y;if(d instanceof Float32Array)y=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=n.SHORT;else if(d instanceof Uint32Array)y=n.UNSIGNED_INT;else if(d instanceof Int32Array)y=n.INT;else if(d instanceof Int8Array)y=n.BYTE;else if(d instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function r(c,h,d){let f=h.array,u=h._updateRange,v=h.updateRanges;if(n.bindBuffer(d,c),u.count===-1&&v.length===0&&n.bufferSubData(d,0,f),v.length!==0){for(let y=0,g=v.length;y<g;y++){let p=v[y];e?n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}u.count!==-1&&(e?n.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f,u.offset,u.count):n.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}var zi=class n extends An{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],v=[],y=[],g=[];for(let p=0;p<h;p++){let b=p*f-o;for(let m=0;m<c;m++){let M=m*d-r;v.push(M,-b,0),y.push(0,0,1),g.push(m/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let m=b+c*p,M=b+c*(p+1),S=b+1+c*(p+1),C=b+1+c*p;u.push(m,M,C),u.push(M,S,C)}this.setIndex(u),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},_p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Gp=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Wp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Kp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,lm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,vm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,_m=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,i0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,r0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,o0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,p0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,A0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,L0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,N0=`#define LAMBERT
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
}`,O0=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,F0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,z0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H0=`#define PHONG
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
}`,V0=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,G0=`#define STANDARD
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
}`,W0=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,X0=`#define TOON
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
}`,q0=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Y0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Z0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,J0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,K0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,de={alphahash_fragment:_p,alphahash_pars_fragment:Mp,alphamap_fragment:bp,alphamap_pars_fragment:wp,alphatest_fragment:Sp,alphatest_pars_fragment:Ep,aomap_fragment:Tp,aomap_pars_fragment:Ap,batching_pars_vertex:Cp,batching_vertex:Rp,begin_vertex:Pp,beginnormal_vertex:Ip,bsdfs:Lp,iridescence_fragment:Up,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:kp,color_fragment:zp,color_pars_fragment:Bp,color_pars_vertex:Hp,color_vertex:Vp,common:Gp,cube_uv_reflection_fragment:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:qp,displacementmap_vertex:Yp,emissivemap_fragment:$p,emissivemap_pars_fragment:Zp,colorspace_fragment:Jp,colorspace_pars_fragment:jp,envmap_fragment:Kp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:tm,envmap_pars_vertex:em,envmap_physical_pars_fragment:dm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:am,gradientmap_pars_fragment:om,lightmap_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:ym,lights_physical_pars_fragment:vm,lights_fragment_begin:_m,lights_fragment_maps:Mm,lights_fragment_end:bm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Tm,map_fragment:Am,map_pars_fragment:Cm,map_particle_fragment:Rm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Lm,morphcolor_vertex:Um,morphnormal_vertex:Dm,morphtarget_pars_vertex:Nm,morphtarget_vertex:Om,normal_fragment_begin:Fm,normal_fragment_maps:km,normal_pars_fragment:zm,normal_pars_vertex:Bm,normal_vertex:Hm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:qm,opaque_fragment:Ym,packing:$m,premultiplied_alpha_fragment:Zm,project_vertex:Jm,dithering_fragment:jm,dithering_pars_fragment:Km,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:n0,shadowmap_vertex:i0,shadowmask_pars_fragment:s0,skinbase_vertex:r0,skinning_pars_vertex:a0,skinning_vertex:o0,skinnormal_vertex:l0,specularmap_fragment:c0,specularmap_pars_fragment:h0,tonemapping_fragment:u0,tonemapping_pars_fragment:f0,transmission_fragment:d0,transmission_pars_fragment:p0,uv_pars_fragment:m0,uv_pars_vertex:g0,uv_vertex:x0,worldpos_vertex:y0,background_vert:v0,background_frag:_0,backgroundCube_vert:M0,backgroundCube_frag:b0,cube_vert:w0,cube_frag:S0,depth_vert:E0,depth_frag:T0,distanceRGBA_vert:A0,distanceRGBA_frag:C0,equirect_vert:R0,equirect_frag:P0,linedashed_vert:I0,linedashed_frag:L0,meshbasic_vert:U0,meshbasic_frag:D0,meshlambert_vert:N0,meshlambert_frag:O0,meshmatcap_vert:F0,meshmatcap_frag:k0,meshnormal_vert:z0,meshnormal_frag:B0,meshphong_vert:H0,meshphong_frag:V0,meshphysical_vert:G0,meshphysical_frag:W0,meshtoon_vert:X0,meshtoon_frag:q0,points_vert:Y0,points_frag:$0,shadow_vert:Z0,shadow_frag:J0,sprite_vert:j0,sprite_frag:K0},Ht={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Jn={basic:{uniforms:mn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:mn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:mn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:mn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:mn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new ce(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:mn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:mn([Ht.points,Ht.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:mn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:mn([Ht.common,Ht.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:mn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:mn([Ht.sprite,Ht.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:mn([Ht.common,Ht.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:mn([Ht.lights,Ht.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Jn.physical={uniforms:mn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var La={r:0,b:0,g:0};function Q0(n,t,e,i,s,r,o){let a=new ce(0),l=r===!0?0:1,c,h,d=null,f=0,u=null;function v(g,p){let b=!1,m=p.isScene===!0?p.background:null;m&&m.isTexture&&(m=(p.backgroundBlurriness>0?e:t).get(m)),m===null?y(a,l):m&&m.isColor&&(y(m,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),m&&(m.isCubeTexture||m.mapping===fo)?(h===void 0&&(h=new $e(new is(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:qs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Le.getTransfer(m.colorSpace)!==Fe,(d!==m||f!==m.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=m,f=m.version,u=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new $e(new zi(2,2),new Mn({name:"BackgroundMaterial",uniforms:qs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Le.getTransfer(m.colorSpace)!==Fe,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||f!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=m,f=m.version,u=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function y(g,p){g.getRGB(La,$u(n)),i.buffers.color.setClear(La.r,La.g,La.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(g,p=1){a.set(g),l=p,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,y(a,l)},render:v}}function tg(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=g(null),c=l,h=!1;function d(P,z,V,W,j){let Q=!1;if(o){let ft=y(W,V,z);c!==ft&&(c=ft,u(c.object)),Q=p(P,W,V,j),Q&&b(P,W,V,j)}else{let ft=z.wireframe===!0;(c.geometry!==W.id||c.program!==V.id||c.wireframe!==ft)&&(c.geometry=W.id,c.program=V.id,c.wireframe=ft,Q=!0)}j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,T(P,z,V,W),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function u(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function v(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function y(P,z,V){let W=V.wireframe===!0,j=a[P.id];j===void 0&&(j={},a[P.id]=j);let Q=j[z.id];Q===void 0&&(Q={},j[z.id]=Q);let ft=Q[W];return ft===void 0&&(ft=g(f()),Q[W]=ft),ft}function g(P){let z=[],V=[],W=[];for(let j=0;j<s;j++)z[j]=0,V[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:V,attributeDivisors:W,object:P,attributes:{},index:null}}function p(P,z,V,W){let j=c.attributes,Q=z.attributes,ft=0,k=V.getAttributes();for(let at in k)if(k[at].location>=0){let pt=j[at],wt=Q[at];if(wt===void 0&&(at==="instanceMatrix"&&P.instanceMatrix&&(wt=P.instanceMatrix),at==="instanceColor"&&P.instanceColor&&(wt=P.instanceColor)),pt===void 0||pt.attribute!==wt||wt&&pt.data!==wt.data)return!0;ft++}return c.attributesNum!==ft||c.index!==W}function b(P,z,V,W){let j={},Q=z.attributes,ft=0,k=V.getAttributes();for(let at in k)if(k[at].location>=0){let pt=Q[at];pt===void 0&&(at==="instanceMatrix"&&P.instanceMatrix&&(pt=P.instanceMatrix),at==="instanceColor"&&P.instanceColor&&(pt=P.instanceColor));let wt={};wt.attribute=pt,pt&&pt.data&&(wt.data=pt.data),j[at]=wt,ft++}c.attributes=j,c.attributesNum=ft,c.index=W}function m(){let P=c.newAttributes;for(let z=0,V=P.length;z<V;z++)P[z]=0}function M(P){S(P,0)}function S(P,z){let V=c.newAttributes,W=c.enabledAttributes,j=c.attributeDivisors;V[P]=1,W[P]===0&&(n.enableVertexAttribArray(P),W[P]=1),j[P]!==z&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,z),j[P]=z)}function C(){let P=c.newAttributes,z=c.enabledAttributes;for(let V=0,W=z.length;V<W;V++)z[V]!==P[V]&&(n.disableVertexAttribArray(V),z[V]=0)}function E(P,z,V,W,j,Q,ft){ft===!0?n.vertexAttribIPointer(P,z,V,j,Q):n.vertexAttribPointer(P,z,V,W,j,Q)}function T(P,z,V,W){if(i.isWebGL2===!1&&(P.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;m();let j=W.attributes,Q=V.getAttributes(),ft=z.defaultAttributeValues;for(let k in Q){let at=Q[k];if(at.location>=0){let J=j[k];if(J===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let pt=J.normalized,wt=J.itemSize,it=e.get(J);if(it===void 0)continue;let yt=it.buffer,Tt=it.type,N=it.bytesPerElement,q=i.isWebGL2===!0&&(Tt===n.INT||Tt===n.UNSIGNED_INT||J.gpuType===Nu);if(J.isInterleavedBufferAttribute){let F=J.data,R=F.stride,et=J.offset;if(F.isInstancedInterleavedBuffer){for(let tt=0;tt<at.locationSize;tt++)S(at.location+tt,F.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let tt=0;tt<at.locationSize;tt++)M(at.location+tt);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let tt=0;tt<at.locationSize;tt++)E(at.location+tt,wt/at.locationSize,Tt,pt,R*N,(et+wt/at.locationSize*tt)*N,q)}else{if(J.isInstancedBufferAttribute){for(let F=0;F<at.locationSize;F++)S(at.location+F,J.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let F=0;F<at.locationSize;F++)M(at.location+F);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let F=0;F<at.locationSize;F++)E(at.location+F,wt/at.locationSize,Tt,pt,wt*N,wt/at.locationSize*F*N,q)}}else if(ft!==void 0){let pt=ft[k];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(at.location,pt);break;case 3:n.vertexAttrib3fv(at.location,pt);break;case 4:n.vertexAttrib4fv(at.location,pt);break;default:n.vertexAttrib1fv(at.location,pt)}}}}C()}function w(){U();for(let P in a){let z=a[P];for(let V in z){let W=z[V];for(let j in W)v(W[j].object),delete W[j];delete z[V]}delete a[P]}}function x(P){if(a[P.id]===void 0)return;let z=a[P.id];for(let V in z){let W=z[V];for(let j in W)v(W[j].object),delete W[j];delete z[V]}delete a[P.id]}function A(P){for(let z in a){let V=a[z];if(V[P.id]===void 0)continue;let W=V[P.id];for(let j in W)v(W[j].object),delete W[j];delete V[P.id]}}function U(){B(),h=!0,c!==l&&(c=l,u(c.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:U,resetDefaultState:B,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfProgram:A,initAttributes:m,enableAttribute:M,disableUnusedAttributes:C}}function eg(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,d){n.drawArrays(r,h,d),e.update(d,r,1)}function l(h,d,f){if(f===0)return;let u,v;if(s)u=n,v="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[v](r,h,d,f),e.update(d,r,f)}function c(h,d,f){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let v=0;v<f;v++)this.render(h[v],d[v]);else{u.multiDrawArraysWEBGL(r,h,0,d,0,f);let v=0;for(let y=0;y<f;y++)v+=d[y];e.update(v,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function ng(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),m=f>0,M=o||t.has("OES_texture_float"),S=m&&M,C=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:u,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:b,vertexTextures:m,floatFragmentTextures:M,floatVertexTextures:S,maxSamples:C}}function ig(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Gn,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let v=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||v===null||v.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,m=b*4,M=p.clippingState||null;l.value=M,M=h(v,f,m,u);for(let S=0;S!==m;++S)M[S]=e[S];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,v){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,v!==!0||g===null){let p=u+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let m=0,M=u;m!==y;++m,M+=4)o.copy(d[m]).applyMatrix4(b,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function sg(n){let t=new WeakMap;function e(o,a){return a===Tl?o.mapping=Gs:a===Al&&(o.mapping=Ws),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tl||a===Al)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Sr(l.height/2);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var eo=class extends Ys{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fs=4,iu=[.125,.215,.35,.446,.526,.582],Ji=20,yl=new eo,su=new ce,vl=null,_l=0,Ml=0,$i=(1+Math.sqrt(5))/2,Ds=1/$i,ru=[new ct(1,1,1),new ct(-1,1,1),new ct(1,1,-1),new ct(-1,1,-1),new ct(0,$i,Ds),new ct(0,$i,-Ds),new ct(Ds,0,$i),new ct(-Ds,0,$i),new ct($i,Ds,0),new ct(-$i,Ds,0)],$s=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){vl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vl,_l,Ml),t.scissorTest=!1,Ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:jn,format:vn,colorSpace:pi,depthBuffer:!1},s=au(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=au(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=ag(r,t,e)}return s}_compileMaterial(t){let e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,yl)}_sceneToCubeUV(t,e,i,s){let a=new un(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(su),h.toneMapping=Ni,h.autoClear=!1;let u=new Qn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),v=new $e(new is,u),y=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,y=!0):(u.color.copy(su),y=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let m=this._cubeSize;Ua(s,b*m,p>2?m:0,m,m),h.setRenderTarget(s),y&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Gs||t.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ua(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,yl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ru[(s-1)%ru.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new $e(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ji-1),y=r/v,g=isFinite(r)?1+Math.floor(h*y):Ji;g>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ji}`);let p=[],b=0;for(let E=0;E<Ji;++E){let T=E/y,w=Math.exp(-T*T/2);p.push(w),E===0?b+=w:E<g&&(b+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:m}=this;f.dTheta.value=v,f.mipInt.value=m-i;let M=this._sizeLods[s],S=3*M*(s>m-Fs?s-m+Fs:0),C=4*(this._cubeSize-M);Ua(e,S,C,3*M,2*M),l.setRenderTarget(e),l.render(d,yl)}};function rg(n){let t=[],e=[],i=[],s=n,r=n-Fs+1+iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Fs?l=iu[o-n+Fs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,v=6,y=3,g=2,p=1,b=new Float32Array(y*v*u),m=new Float32Array(g*v*u),M=new Float32Array(p*v*u);for(let C=0;C<u;C++){let E=C%3*2/3-1,T=C>2?0:-1,w=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];b.set(w,y*v*C),m.set(f,g*v*C);let x=[C,C,C,C,C,C];M.set(x,p*v*C)}let S=new An;S.setAttribute("position",new En(b,y)),S.setAttribute("uv",new En(m,g)),S.setAttribute("faceIndex",new En(M,p)),t.push(S),s>Fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function au(n,t,e){let i=new _n(n,t,e);return i.texture.mapping=fo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ua(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ag(n,t,e){let i=new Float32Array(Ji),s=new ct(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function ou(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function lu(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function og(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Tl||l===Al,h=l===Gs||l===Ws;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new $s(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new $s(n));let f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function lg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cg(n,t,e,i){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let y=f.morphAttributes[v];for(let g=0,p=y.length;g<p;g++)t.remove(y[g])}f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let v in f)t.update(f[v],n.ARRAY_BUFFER);let u=d.morphAttributes;for(let v in u){let y=u[v];for(let g=0,p=y.length;g<p;g++)t.update(y[g],n.ARRAY_BUFFER)}}function c(d){let f=[],u=d.index,v=d.attributes.position,y=0;if(u!==null){let b=u.array;y=u.version;for(let m=0,M=b.length;m<M;m+=3){let S=b[m+0],C=b[m+1],E=b[m+2];f.push(S,C,C,E,E,S)}}else if(v!==void 0){let b=v.array;y=v.version;for(let m=0,M=b.length/3-1;m<M;m+=3){let S=m+0,C=m+1,E=m+2;f.push(S,C,C,E,E,S)}}else return;let g=new(Xu(f)?Qa:Ka)(f,1);g.version=y;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function hg(n,t,e,i){let s=i.isWebGL2,r;function o(u){r=u}let a,l;function c(u){a=u.type,l=u.bytesPerElement}function h(u,v){n.drawElements(r,v,a,u*l),e.update(v,r,1)}function d(u,v,y){if(y===0)return;let g,p;if(s)g=n,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,v,a,u*l,y),e.update(v,r,y)}function f(u,v,y){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<y;p++)this.render(u[p]/l,v[p]);else{g.multiDrawElementsWEBGL(r,v,0,a,u,0,y);let p=0;for(let b=0;b<y;b++)p+=v[b];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function ug(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fg(n,t){return n[0]-t[0]}function dg(n,t){return Math.abs(t[1])-Math.abs(n[1])}function pg(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new en,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=u!==void 0?u.length:0,y=r.get(h);if(y===void 0||y.count!==v){let P=function(){U.dispose(),r.delete(h),h.removeEventListener("dispose",P)};y!==void 0&&y.texture.dispose();let b=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],T=0;b===!0&&(T=1),m===!0&&(T=2),M===!0&&(T=3);let w=h.attributes.position.count*T,x=1;w>t.maxTextureSize&&(x=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let A=new Float32Array(w*x*4*v),U=new Za(A,w,x,v);U.type=Li,U.needsUpdate=!0;let B=T*4;for(let z=0;z<v;z++){let V=S[z],W=C[z],j=E[z],Q=w*x*4*z;for(let ft=0;ft<V.count;ft++){let k=ft*B;b===!0&&(o.fromBufferAttribute(V,ft),A[Q+k+0]=o.x,A[Q+k+1]=o.y,A[Q+k+2]=o.z,A[Q+k+3]=0),m===!0&&(o.fromBufferAttribute(W,ft),A[Q+k+4]=o.x,A[Q+k+5]=o.y,A[Q+k+6]=o.z,A[Q+k+7]=0),M===!0&&(o.fromBufferAttribute(j,ft),A[Q+k+8]=o.x,A[Q+k+9]=o.y,A[Q+k+10]=o.z,A[Q+k+11]=j.itemSize===4?o.w:1)}}y={count:v,texture:U,size:new pe(w,x)},r.set(h,y),h.addEventListener("dispose",P)}let g=0;for(let b=0;b<f.length;b++)g+=f[b];let p=h.morphTargetsRelative?1:1-g;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",f),d.getUniforms().setValue(n,"morphTargetsTexture",y.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let u=f===void 0?0:f.length,v=i[h.id];if(v===void 0||v.length!==u){v=[];for(let m=0;m<u;m++)v[m]=[m,0];i[h.id]=v}for(let m=0;m<u;m++){let M=v[m];M[0]=m,M[1]=f[m]}v.sort(dg);for(let m=0;m<8;m++)m<u&&v[m][1]?(a[m][0]=v[m][0],a[m][1]=v[m][1]):(a[m][0]=Number.MAX_SAFE_INTEGER,a[m][1]=0);a.sort(fg);let y=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let m=0;m<8;m++){let M=a[m],S=M[0],C=M[1];S!==Number.MAX_SAFE_INTEGER&&C?(y&&h.getAttribute("morphTarget"+m)!==y[S]&&h.setAttribute("morphTarget"+m,y[S]),g&&h.getAttribute("morphNormal"+m)!==g[S]&&h.setAttribute("morphNormal"+m,g[S]),s[m]=C,p+=C):(y&&h.hasAttribute("morphTarget"+m)===!0&&h.deleteAttribute("morphTarget"+m),g&&h.hasAttribute("morphNormal"+m)===!0&&h.deleteAttribute("morphNormal"+m),s[m]=0)}let b=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",b),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function mg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var no=class extends Tn{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Ki,h!==Ki&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ki&&(i=Ii),i===void 0&&h===Xs&&(i=ji),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ju=new Tn,ju=new no(1,1);ju.compareFunction=Wu;var Ku=new Za,Qu=new Ll,tf=new to,cu=[],hu=[],uu=new Float32Array(16),fu=new Float32Array(9),du=new Float32Array(4);function js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cu[s];if(r===void 0&&(r=new Float32Array(s),cu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function mo(n,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function _g(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;du.set(i),n.uniformMatrix2fv(this.addr,!1,du),Ke(e,i)}}function Mg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;fu.set(i),n.uniformMatrix3fv(this.addr,!1,fu),Ke(e,i)}}function bg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;uu.set(i),n.uniformMatrix4fv(this.addr,!1,uu),Ke(e,i)}}function wg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function Ag(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function Rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function Pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function Ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?ju:Ju;e.setTexture2D(t||r,s)}function Lg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qu,s)}function Ug(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||tf,s)}function Dg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ku,s)}function Ng(n){switch(n){case 5126:return gg;case 35664:return xg;case 35665:return yg;case 35666:return vg;case 35674:return _g;case 35675:return Mg;case 35676:return bg;case 5124:case 35670:return wg;case 35667:case 35671:return Sg;case 35668:case 35672:return Eg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Cg;case 36295:return Rg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Dg}}function Og(n,t){n.uniform1fv(this.addr,t)}function Fg(n,t){let e=js(t,this.size,2);n.uniform2fv(this.addr,e)}function kg(n,t){let e=js(t,this.size,3);n.uniform3fv(this.addr,e)}function zg(n,t){let e=js(t,this.size,4);n.uniform4fv(this.addr,e)}function Bg(n,t){let e=js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Hg(n,t){let e=js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Vg(n,t){let e=js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Gg(n,t){n.uniform1iv(this.addr,t)}function Wg(n,t){n.uniform2iv(this.addr,t)}function Xg(n,t){n.uniform3iv(this.addr,t)}function qg(n,t){n.uniform4iv(this.addr,t)}function Yg(n,t){n.uniform1uiv(this.addr,t)}function $g(n,t){n.uniform2uiv(this.addr,t)}function Zg(n,t){n.uniform3uiv(this.addr,t)}function Jg(n,t){n.uniform4uiv(this.addr,t)}function jg(n,t,e){let i=this.cache,s=t.length,r=mo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ju,r[o])}function Kg(n,t,e){let i=this.cache,s=t.length,r=mo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qu,r[o])}function Qg(n,t,e){let i=this.cache,s=t.length,r=mo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tf,r[o])}function tx(n,t,e){let i=this.cache,s=t.length,r=mo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ku,r[o])}function ex(n){switch(n){case 5126:return Og;case 35664:return Fg;case 35665:return kg;case 35666:return zg;case 35674:return Bg;case 35675:return Hg;case 35676:return Vg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return $g;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return tx}}var Ul=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ng(e.type)}},Dl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ex(e.type)}},Nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},bl=/(\w+)(\])?(\[|\.)?/g;function pu(n,t){n.seq.push(t),n.map[t.id]=t}function nx(n,t,e){let i=n.name,s=i.length;for(bl.lastIndex=0;;){let r=bl.exec(i),o=bl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){pu(e,c===void 0?new Ul(a,n,t):new Dl(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Nl(a),pu(e,d)),e=d}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);nx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function mu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ix=37297,sx=0;function rx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function ax(n){let t=Le.getPrimaries(Le.workingColorSpace),e=Le.getPrimaries(n),i;switch(t===e?i="":t===Ga&&e===Va?i="LinearDisplayP3ToLinearSRGB":t===Va&&e===Ga&&(i="LinearSRGBToLinearDisplayP3"),n){case pi:case po:return[i,"LinearTransferOETF"];case Xe:case cc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function gu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+rx(n.getShaderSource(t),o)}else return s}function ox(n,t){let e=ax(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function lx(n,t){let e;switch(t){case Sd:e="Linear";break;case Ed:e="Reinhard";break;case Td:e="OptimizedCineon";break;case oc:e="ACESFilmic";break;case Cd:e="AgX";break;case Ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function cx(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ks).join(`
`)}function hx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ks).join(`
`)}function ux(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ks(n){return n!==""}function xu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(n){return n.replace(dx,mx)}var px=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function mx(n,t){let e=de[t];if(e===void 0){let i=px.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ol(e)}var gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(n){return n.replace(gx,xx)}function xx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ac?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function vx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gs:case Ws:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _x(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ws&&(t="ENVMAP_MODE_REFRACTION"),t}function Mx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uu:t="ENVMAP_BLENDING_MULTIPLY";break;case bd:t="ENVMAP_BLENDING_MIX";break;case wd:t="ENVMAP_BLENDING_ADD";break}return t}function bx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function wx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yx(e),c=vx(e),h=_x(e),d=Mx(e),f=bx(e),u=e.isWebGL2?"":cx(e),v=hx(e),y=ux(r),g=s.createProgram(),p,b,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ks).join(`
`),p.length>0&&(p+=`
`),b=[u,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ks).join(`
`),b.length>0&&(b+=`
`)):(p=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),b=[u,_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?de.tonemapping_pars_fragment:"",e.toneMapping!==Ni?lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,ox("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),o=Ol(o),o=xu(o,e),o=yu(o,e),a=Ol(a),a=xu(a,e),a=yu(a,e),o=vu(o),a=vu(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,p=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,b=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let M=m+p+o,S=m+b+a,C=mu(s,s.VERTEX_SHADER,M),E=mu(s,s.FRAGMENT_SHADER,S);s.attachShader(g,C),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(U){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(g).trim(),P=s.getShaderInfoLog(C).trim(),z=s.getShaderInfoLog(E).trim(),V=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,C,E);else{let j=gu(s,C,"vertex"),Q=gu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+j+`
`+Q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(P===""||z==="")&&(W=!1);W&&(U.diagnostics={runnable:V,programLog:B,vertexShader:{log:P,prefix:p},fragmentShader:{log:z,prefix:b}})}s.deleteShader(C),s.deleteShader(E),w=new Vs(s,g),x=fx(s,g)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,ix)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=E,this}var Sx=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kl(t),e.set(t,i)),i}},kl=class{constructor(t){this.id=Sx++,this.code=t,this.usedTimes=0}};function Ex(n,t,e,i,s,r,o){let a=new br,l=new Fl,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return w===0?"uv":`uv${w}`}function g(w,x,A,U,B){let P=U.fog,z=B.geometry,V=w.isMeshStandardMaterial?U.environment:null,W=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),j=W&&W.mapping===fo?W.image.height:null,Q=v[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let ft=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,k=ft!==void 0?ft.length:0,at=0;z.morphAttributes.position!==void 0&&(at=1),z.morphAttributes.normal!==void 0&&(at=2),z.morphAttributes.color!==void 0&&(at=3);let J,pt,wt,it;if(Q){let Pe=Jn[Q];J=Pe.vertexShader,pt=Pe.fragmentShader}else J=w.vertexShader,pt=w.fragmentShader,l.update(w),wt=l.getVertexShaderID(w),it=l.getFragmentShaderID(w);let yt=n.getRenderTarget(),Tt=B.isInstancedMesh===!0,N=B.isBatchedMesh===!0,q=!!w.map,F=!!w.matcap,R=!!W,et=!!w.aoMap,tt=!!w.lightMap,ht=!!w.bumpMap,$=!!w.normalMap,_t=!!w.displacementMap,ot=!!w.emissiveMap,O=!!w.metalnessMap,L=!!w.roughnessMap,nt=w.anisotropy>0,St=w.clearcoat>0,At=w.iridescence>0,bt=w.sheen>0,zt=w.transmission>0,kt=nt&&!!w.anisotropyMap,Bt=St&&!!w.clearcoatMap,jt=St&&!!w.clearcoatNormalMap,Qt=St&&!!w.clearcoatRoughnessMap,Lt=At&&!!w.iridescenceMap,me=At&&!!w.iridescenceThicknessMap,he=bt&&!!w.sheenColorMap,ne=bt&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,Xt=!!w.specularColorMap,dt=!!w.specularIntensityMap,st=zt&&!!w.transmissionMap,Dt=zt&&!!w.thicknessMap,Rt=!!w.gradientMap,gt=!!w.alphaMap,Z=w.alphaTest>0,It=!!w.alphaHash,Nt=!!w.extensions,Ot=!!z.attributes.uv1,Ut=!!z.attributes.uv2,$t=!!z.attributes.uv3,ge=Ni;return w.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(ge=n.toneMapping),{isWebGL2:h,shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:J,fragmentShader:pt,defines:w.defines,customVertexShaderID:wt,customFragmentShaderID:it,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:N,instancing:Tt,instancingColor:Tt&&B.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:pi,map:q,matcap:F,envMap:R,envMapMode:R&&W.mapping,envMapCubeUVHeight:j,aoMap:et,lightMap:tt,bumpMap:ht,normalMap:$,displacementMap:f&&_t,emissiveMap:ot,normalMapObjectSpace:$&&w.normalMapType===Bd,normalMapTangentSpace:$&&w.normalMapType===Gu,metalnessMap:O,roughnessMap:L,anisotropy:nt,anisotropyMap:kt,clearcoat:St,clearcoatMap:Bt,clearcoatNormalMap:jt,clearcoatRoughnessMap:Qt,iridescence:At,iridescenceMap:Lt,iridescenceThicknessMap:me,sheen:bt,sheenColorMap:he,sheenRoughnessMap:ne,specularMap:Kt,specularColorMap:Xt,specularIntensityMap:dt,transmission:zt,transmissionMap:st,thicknessMap:Dt,gradientMap:Rt,opaque:w.transparent===!1&&w.blending===Bs,alphaMap:gt,alphaTest:Z,alphaHash:It,combine:w.combine,mapUv:q&&y(w.map.channel),aoMapUv:et&&y(w.aoMap.channel),lightMapUv:tt&&y(w.lightMap.channel),bumpMapUv:ht&&y(w.bumpMap.channel),normalMapUv:$&&y(w.normalMap.channel),displacementMapUv:_t&&y(w.displacementMap.channel),emissiveMapUv:ot&&y(w.emissiveMap.channel),metalnessMapUv:O&&y(w.metalnessMap.channel),roughnessMapUv:L&&y(w.roughnessMap.channel),anisotropyMapUv:kt&&y(w.anisotropyMap.channel),clearcoatMapUv:Bt&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:me&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:he&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:ne&&y(w.sheenRoughnessMap.channel),specularMapUv:Kt&&y(w.specularMap.channel),specularColorMapUv:Xt&&y(w.specularColorMap.channel),specularIntensityMapUv:dt&&y(w.specularIntensityMap.channel),transmissionMapUv:st&&y(w.transmissionMap.channel),thicknessMapUv:Dt&&y(w.thicknessMap.channel),alphaMapUv:gt&&y(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($||nt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:Ot,vertexUv2s:Ut,vertexUv3s:$t,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(q||gt),fog:!!P,useFog:w.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:B.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:at,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,useLegacyLights:n._useLegacyLights,decodeVideoTexture:q&&w.map.isVideoTexture===!0&&Le.getTransfer(w.map.colorSpace)===Fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===xn,flipSided:w.side===fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:Nt&&w.extensions.derivatives===!0,extensionFragDepth:Nt&&w.extensions.fragDepth===!0,extensionDrawBuffers:Nt&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:Nt&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Nt&&w.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function p(w){let x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)x.push(A),x.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(b(x,w),m(x,w),x.push(n.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function b(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function m(w,x){a.disableAll(),x.isWebGL2&&a.enable(0),x.supportsVertexTextures&&a.enable(1),x.instancing&&a.enable(2),x.instancingColor&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),w.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.skinning&&a.enable(4),x.morphTargets&&a.enable(5),x.morphNormals&&a.enable(6),x.morphColors&&a.enable(7),x.premultipliedAlpha&&a.enable(8),x.shadowMapEnabled&&a.enable(9),x.useLegacyLights&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),w.push(a.mask)}function M(w){let x=v[w.type],A;if(x){let U=Jn[x];A=pp.clone(U.uniforms)}else A=w.uniforms;return A}function S(w,x){let A;for(let U=0,B=c.length;U<B;U++){let P=c[U];if(P.cacheKey===x){A=P,++A.usedTimes;break}}return A===void 0&&(A=new wx(n,x,w,r),c.push(A)),A}function C(w){if(--w.usedTimes===0){let x=c.indexOf(w);c[x]=c[c.length-1],c.pop(),w.destroy()}}function E(w){l.remove(w)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:S,releaseProgram:C,releaseShaderCache:E,programs:c,dispose:T}}function Tx(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Ax(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Mu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,f,u,v,y,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:v,renderOrder:d.renderOrder,z:y,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=y,p.group=g),t++,p}function a(d,f,u,v,y,g){let p=o(d,f,u,v,y,g);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,v,y,g){let p=o(d,f,u,v,y,g);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||Ax),i.length>1&&i.sort(f||Mu),s.length>1&&s.sort(f||Mu)}function h(){for(let d=t,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Cx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new bu,n.set(i,[o])):s>=r.length?(o=new bu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Rx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ct,color:new ce};break;case"SpotLight":e={position:new ct,direction:new ct,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ct,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ct,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return n[t.id]=e,e}}}function Px(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ix=0;function Lx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ux(n,t){let e=new Rx,i=Px(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new ct);let r=new ct,o=new Ve,a=new Ve;function l(h,d){let f=0,u=0,v=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let y=0,g=0,p=0,b=0,m=0,M=0,S=0,C=0,E=0,T=0,w=0;h.sort(Lx);let x=d===!0?Math.PI:1;for(let U=0,B=h.length;U<B;U++){let P=h[U],z=P.color,V=P.intensity,W=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=z.r*V*x,u+=z.g*V*x,v+=z.b*V*x;else if(P.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(P.sh.coefficients[Q],V);w++}else if(P.isDirectionalLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity*x),P.castShadow){let ft=P.shadow,k=i.get(P);k.shadowBias=ft.bias,k.shadowNormalBias=ft.normalBias,k.shadowRadius=ft.radius,k.shadowMapSize=ft.mapSize,s.directionalShadow[y]=k,s.directionalShadowMap[y]=j,s.directionalShadowMatrix[y]=P.shadow.matrix,M++}s.directional[y]=Q,y++}else if(P.isSpotLight){let Q=e.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(z).multiplyScalar(V*x),Q.distance=W,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,s.spot[p]=Q;let ft=P.shadow;if(P.map&&(s.spotLightMap[E]=P.map,E++,ft.updateMatrices(P),P.castShadow&&T++),s.spotLightMatrix[p]=ft.matrix,P.castShadow){let k=i.get(P);k.shadowBias=ft.bias,k.shadowNormalBias=ft.normalBias,k.shadowRadius=ft.radius,k.shadowMapSize=ft.mapSize,s.spotShadow[p]=k,s.spotShadowMap[p]=j,C++}p++}else if(P.isRectAreaLight){let Q=e.get(P);Q.color.copy(z).multiplyScalar(V),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),s.rectArea[b]=Q,b++}else if(P.isPointLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity*x),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let ft=P.shadow,k=i.get(P);k.shadowBias=ft.bias,k.shadowNormalBias=ft.normalBias,k.shadowRadius=ft.radius,k.shadowMapSize=ft.mapSize,k.shadowCameraNear=ft.camera.near,k.shadowCameraFar=ft.camera.far,s.pointShadow[g]=k,s.pointShadowMap[g]=j,s.pointShadowMatrix[g]=P.shadow.matrix,S++}s.point[g]=Q,g++}else if(P.isHemisphereLight){let Q=e.get(P);Q.skyColor.copy(P.color).multiplyScalar(V*x),Q.groundColor.copy(P.groundColor).multiplyScalar(V*x),s.hemi[m]=Q,m++}}b>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=u,s.ambient[2]=v;let A=s.hash;(A.directionalLength!==y||A.pointLength!==g||A.spotLength!==p||A.rectAreaLength!==b||A.hemiLength!==m||A.numDirectionalShadows!==M||A.numPointShadows!==S||A.numSpotShadows!==C||A.numSpotMaps!==E||A.numLightProbes!==w)&&(s.directional.length=y,s.spot.length=p,s.rectArea.length=b,s.point.length=g,s.hemi.length=m,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=C+E-T,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=T,s.numLightProbes=w,A.directionalLength=y,A.pointLength=g,A.spotLength=p,A.rectAreaLength=b,A.hemiLength=m,A.numDirectionalShadows=M,A.numPointShadows=S,A.numSpotShadows=C,A.numSpotMaps=E,A.numLightProbes=w,s.version=Ix++)}function c(h,d){let f=0,u=0,v=0,y=0,g=0,p=d.matrixWorldInverse;for(let b=0,m=h.length;b<m;b++){let M=h[b];if(M.isDirectionalLight){let S=s.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),f++}else if(M.isSpotLight){let S=s.spot[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),v++}else if(M.isRectAreaLight){let S=s.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let S=s.point[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let S=s.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:l,setupView:c,state:s}}function wu(n,t){let e=new Ux(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(d){i.push(d)}function a(d){s.push(d)}function l(d){e.setup(i,d)}function c(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Dx(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new wu(n,t),e.set(r,[l])):o>=a.length?(l=new wu(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var zl=class extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
}`;function Fx(n,t,e){let i=new Er,s=new pe,r=new pe,o=new en,a=new zl({depthPacking:zd}),l=new Bl,c={},h=e.maxTextureSize,d={[Fi]:fn,[fn]:Fi,[xn]:xn},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Nx,fragmentShader:Ox}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let v=new An;v.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $e(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lu;let p=this.type;this.render=function(C,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let w=n.getRenderTarget(),x=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Di),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==ui&&this.type===ui,P=p===ui&&this.type!==ui;for(let z=0,V=C.length;z<V;z++){let W=C[z],j=W.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Q=j.getFrameExtents();if(s.multiply(Q),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,j.mapSize.y=r.y)),j.map===null||B===!0||P===!0){let k=this.type!==ui?{minFilter:an,magFilter:an}:{};j.map!==null&&j.map.dispose(),j.map=new _n(s.x,s.y,k),j.map.texture.name=W.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let ft=j.getViewportCount();for(let k=0;k<ft;k++){let at=j.getViewport(k);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),U.viewport(o),j.updateMatrices(W,k),i=j.getFrustum(),M(E,T,j.camera,W,this.type)}j.isPointLightShadow!==!0&&this.type===ui&&b(j,T),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,x,A)};function b(C,E){let T=t.update(y);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new _n(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(E,null,T,f,y,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(E,null,T,u,y,null)}function m(C,E,T,w){let x=null,A=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)x=A;else if(x=T.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let U=x.uuid,B=E.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let z=P[B];z===void 0&&(z=x.clone(),P[B]=z,E.addEventListener("dispose",S)),x=z}if(x.visible=E.visible,x.wireframe=E.wireframe,w===ui?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:d[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let U=n.properties.get(x);U.light=T}return x}function M(C,E,T,w,x){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===ui)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let B=t.update(C),P=C.material;if(Array.isArray(P)){let z=B.groups;for(let V=0,W=z.length;V<W;V++){let j=z[V],Q=P[j.materialIndex];if(Q&&Q.visible){let ft=m(C,Q,w,x);C.onBeforeShadow(n,C,E,T,B,ft,j),n.renderBufferDirect(T,null,B,ft,C,j),C.onAfterShadow(n,C,E,T,B,ft,j)}}}else if(P.visible){let z=m(C,P,w,x);C.onBeforeShadow(n,C,E,T,B,z,null),n.renderBufferDirect(T,null,B,z,C,null),C.onAfterShadow(n,C,E,T,B,z,null)}}let U=C.children;for(let B=0,P=U.length;B<P;B++)M(U[B],E,T,w,x)}function S(C){C.target.removeEventListener("dispose",S);for(let T in c){let w=c[T],x=C.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}function kx(n,t,e){let i=e.isWebGL2;function s(){let Z=!1,It=new en,Nt=null,Ot=new en(0,0,0,0);return{setMask:function(Ut){Nt!==Ut&&!Z&&(n.colorMask(Ut,Ut,Ut,Ut),Nt=Ut)},setLocked:function(Ut){Z=Ut},setClear:function(Ut,$t,ge,Ie,Pe){Pe===!0&&(Ut*=Ie,$t*=Ie,ge*=Ie),It.set(Ut,$t,ge,Ie),Ot.equals(It)===!1&&(n.clearColor(Ut,$t,ge,Ie),Ot.copy(It))},reset:function(){Z=!1,Nt=null,Ot.set(-1,0,0,0)}}}function r(){let Z=!1,It=null,Nt=null,Ot=null;return{setTest:function(Ut){Ut?N(n.DEPTH_TEST):q(n.DEPTH_TEST)},setMask:function(Ut){It!==Ut&&!Z&&(n.depthMask(Ut),It=Ut)},setFunc:function(Ut){if(Nt!==Ut){switch(Ut){case md:n.depthFunc(n.NEVER);break;case gd:n.depthFunc(n.ALWAYS);break;case xd:n.depthFunc(n.LESS);break;case ka:n.depthFunc(n.LEQUAL);break;case yd:n.depthFunc(n.EQUAL);break;case vd:n.depthFunc(n.GEQUAL);break;case _d:n.depthFunc(n.GREATER);break;case Md:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=Ut}},setLocked:function(Ut){Z=Ut},setClear:function(Ut){Ot!==Ut&&(n.clearDepth(Ut),Ot=Ut)},reset:function(){Z=!1,It=null,Nt=null,Ot=null}}}function o(){let Z=!1,It=null,Nt=null,Ot=null,Ut=null,$t=null,ge=null,Ie=null,Pe=null;return{setTest:function(_e){Z||(_e?N(n.STENCIL_TEST):q(n.STENCIL_TEST))},setMask:function(_e){It!==_e&&!Z&&(n.stencilMask(_e),It=_e)},setFunc:function(_e,Oe,Ge){(Nt!==_e||Ot!==Oe||Ut!==Ge)&&(n.stencilFunc(_e,Oe,Ge),Nt=_e,Ot=Oe,Ut=Ge)},setOp:function(_e,Oe,Ge){($t!==_e||ge!==Oe||Ie!==Ge)&&(n.stencilOp(_e,Oe,Ge),$t=_e,ge=Oe,Ie=Ge)},setLocked:function(_e){Z=_e},setClear:function(_e){Pe!==_e&&(n.clearStencil(_e),Pe=_e)},reset:function(){Z=!1,It=null,Nt=null,Ot=null,Ut=null,$t=null,ge=null,Ie=null,Pe=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,d=new WeakMap,f={},u={},v=new WeakMap,y=[],g=null,p=!1,b=null,m=null,M=null,S=null,C=null,E=null,T=null,w=new ce(0,0,0),x=0,A=!1,U=null,B=null,P=null,z=null,V=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Q=0,ft=n.getParameter(n.VERSION);ft.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(ft)[1]),j=Q>=1):ft.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(ft)[1]),j=Q>=2);let k=null,at={},J=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),wt=new en().fromArray(J),it=new en().fromArray(pt);function yt(Z,It,Nt,Ot){let Ut=new Uint8Array(4),$t=n.createTexture();n.bindTexture(Z,$t),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ge=0;ge<Nt;ge++)i&&(Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY)?n.texImage3D(It,0,n.RGBA,1,1,Ot,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(It+ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return $t}let Tt={};Tt[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Tt[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Tt[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Tt[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),N(n.DEPTH_TEST),l.setFunc(ka),ot(!1),O(nh),N(n.CULL_FACE),$(Di);function N(Z){f[Z]!==!0&&(n.enable(Z),f[Z]=!0)}function q(Z){f[Z]!==!1&&(n.disable(Z),f[Z]=!1)}function F(Z,It){return u[Z]!==It?(n.bindFramebuffer(Z,It),u[Z]=It,i&&(Z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=It),Z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=It)),!0):!1}function R(Z,It){let Nt=y,Ot=!1;if(Z)if(Nt=v.get(It),Nt===void 0&&(Nt=[],v.set(It,Nt)),Z.isWebGLMultipleRenderTargets){let Ut=Z.texture;if(Nt.length!==Ut.length||Nt[0]!==n.COLOR_ATTACHMENT0){for(let $t=0,ge=Ut.length;$t<ge;$t++)Nt[$t]=n.COLOR_ATTACHMENT0+$t;Nt.length=Ut.length,Ot=!0}}else Nt[0]!==n.COLOR_ATTACHMENT0&&(Nt[0]=n.COLOR_ATTACHMENT0,Ot=!0);else Nt[0]!==n.BACK&&(Nt[0]=n.BACK,Ot=!0);Ot&&(e.isWebGL2?n.drawBuffers(Nt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Nt))}function et(Z){return g!==Z?(n.useProgram(Z),g=Z,!0):!1}let tt={[Zi]:n.FUNC_ADD,[td]:n.FUNC_SUBTRACT,[ed]:n.FUNC_REVERSE_SUBTRACT};if(i)tt[ah]=n.MIN,tt[oh]=n.MAX;else{let Z=t.get("EXT_blend_minmax");Z!==null&&(tt[ah]=Z.MIN_EXT,tt[oh]=Z.MAX_EXT)}let ht={[nd]:n.ZERO,[id]:n.ONE,[sd]:n.SRC_COLOR,[Sl]:n.SRC_ALPHA,[hd]:n.SRC_ALPHA_SATURATE,[ld]:n.DST_COLOR,[ad]:n.DST_ALPHA,[rd]:n.ONE_MINUS_SRC_COLOR,[El]:n.ONE_MINUS_SRC_ALPHA,[cd]:n.ONE_MINUS_DST_COLOR,[od]:n.ONE_MINUS_DST_ALPHA,[ud]:n.CONSTANT_COLOR,[fd]:n.ONE_MINUS_CONSTANT_COLOR,[dd]:n.CONSTANT_ALPHA,[pd]:n.ONE_MINUS_CONSTANT_ALPHA};function $(Z,It,Nt,Ot,Ut,$t,ge,Ie,Pe,_e){if(Z===Di){p===!0&&(q(n.BLEND),p=!1);return}if(p===!1&&(N(n.BLEND),p=!0),Z!==Qf){if(Z!==b||_e!==A){if((m!==Zi||C!==Zi)&&(n.blendEquation(n.FUNC_ADD),m=Zi,C=Zi),_e)switch(Z){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ih:n.blendFunc(n.ONE,n.ONE);break;case sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ih:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}M=null,S=null,E=null,T=null,w.set(0,0,0),x=0,b=Z,A=_e}return}Ut=Ut||It,$t=$t||Nt,ge=ge||Ot,(It!==m||Ut!==C)&&(n.blendEquationSeparate(tt[It],tt[Ut]),m=It,C=Ut),(Nt!==M||Ot!==S||$t!==E||ge!==T)&&(n.blendFuncSeparate(ht[Nt],ht[Ot],ht[$t],ht[ge]),M=Nt,S=Ot,E=$t,T=ge),(Ie.equals(w)===!1||Pe!==x)&&(n.blendColor(Ie.r,Ie.g,Ie.b,Pe),w.copy(Ie),x=Pe),b=Z,A=!1}function _t(Z,It){Z.side===xn?q(n.CULL_FACE):N(n.CULL_FACE);let Nt=Z.side===fn;It&&(Nt=!Nt),ot(Nt),Z.blending===Bs&&Z.transparent===!1?$(Di):$(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),l.setFunc(Z.depthFunc),l.setTest(Z.depthTest),l.setMask(Z.depthWrite),a.setMask(Z.colorWrite);let Ot=Z.stencilWrite;c.setTest(Ot),Ot&&(c.setMask(Z.stencilWriteMask),c.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),c.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),nt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):q(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(Z){U!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),U=Z)}function O(Z){Z!==jf?(N(n.CULL_FACE),Z!==B&&(Z===nh?n.cullFace(n.BACK):Z===Kf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):q(n.CULL_FACE),B=Z}function L(Z){Z!==P&&(j&&n.lineWidth(Z),P=Z)}function nt(Z,It,Nt){Z?(N(n.POLYGON_OFFSET_FILL),(z!==It||V!==Nt)&&(n.polygonOffset(It,Nt),z=It,V=Nt)):q(n.POLYGON_OFFSET_FILL)}function St(Z){Z?N(n.SCISSOR_TEST):q(n.SCISSOR_TEST)}function At(Z){Z===void 0&&(Z=n.TEXTURE0+W-1),k!==Z&&(n.activeTexture(Z),k=Z)}function bt(Z,It,Nt){Nt===void 0&&(k===null?Nt=n.TEXTURE0+W-1:Nt=k);let Ot=at[Nt];Ot===void 0&&(Ot={type:void 0,texture:void 0},at[Nt]=Ot),(Ot.type!==Z||Ot.texture!==It)&&(k!==Nt&&(n.activeTexture(Nt),k=Nt),n.bindTexture(Z,It||Tt[Z]),Ot.type=Z,Ot.texture=It)}function zt(){let Z=at[k];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function kt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Bt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function jt(){try{n.texSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Qt(){try{n.texSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function he(){try{n.texStorage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Kt(){try{n.texImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Xt(){try{n.texImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function dt(Z){wt.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),wt.copy(Z))}function st(Z){it.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),it.copy(Z))}function Dt(Z,It){let Nt=d.get(It);Nt===void 0&&(Nt=new WeakMap,d.set(It,Nt));let Ot=Nt.get(Z);Ot===void 0&&(Ot=n.getUniformBlockIndex(It,Z.name),Nt.set(Z,Ot))}function Rt(Z,It){let Ot=d.get(It).get(Z);h.get(It)!==Ot&&(n.uniformBlockBinding(It,Ot,Z.__bindingPointIndex),h.set(It,Ot))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},k=null,at={},u={},v=new WeakMap,y=[],g=null,p=!1,b=null,m=null,M=null,S=null,C=null,E=null,T=null,w=new ce(0,0,0),x=0,A=!1,U=null,B=null,P=null,z=null,V=null,wt.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:N,disable:q,bindFramebuffer:F,drawBuffers:R,useProgram:et,setBlending:$,setMaterial:_t,setFlipSided:ot,setCullFace:O,setLineWidth:L,setPolygonOffset:nt,setScissorTest:St,activeTexture:At,bindTexture:bt,unbindTexture:zt,compressedTexImage2D:kt,compressedTexImage3D:Bt,texImage2D:Kt,texImage3D:Xt,updateUBOMapping:Dt,uniformBlockBinding:Rt,texStorage2D:he,texStorage3D:ne,texSubImage2D:jt,texSubImage3D:Qt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:me,scissor:dt,viewport:st,reset:gt}}function zx(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(O,L){return u?new OffscreenCanvas(O,L):qa("canvas")}function y(O,L,nt,St){let At=1;if((O.width>St||O.height>St)&&(At=St/Math.max(O.width,O.height)),At<1||L===!0)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap){let bt=L?Pl:Math.floor,zt=bt(At*O.width),kt=bt(At*O.height);d===void 0&&(d=v(zt,kt));let Bt=nt?v(zt,kt):d;return Bt.width=zt,Bt.height=kt,Bt.getContext("2d").drawImage(O,0,0,zt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+zt+"x"+kt+")."),Bt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),O;return O}function g(O){return Bh(O.width)&&Bh(O.height)}function p(O){return a?!1:O.wrapS!==Wn||O.wrapT!==Wn||O.minFilter!==an&&O.minFilter!==on}function b(O,L){return O.generateMipmaps&&L&&O.minFilter!==an&&O.minFilter!==on}function m(O){n.generateMipmap(O)}function M(O,L,nt,St,At=!1){if(a===!1)return L;if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let bt=L;if(L===n.RED&&(nt===n.FLOAT&&(bt=n.R32F),nt===n.HALF_FLOAT&&(bt=n.R16F),nt===n.UNSIGNED_BYTE&&(bt=n.R8)),L===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(bt=n.R8UI),nt===n.UNSIGNED_SHORT&&(bt=n.R16UI),nt===n.UNSIGNED_INT&&(bt=n.R32UI),nt===n.BYTE&&(bt=n.R8I),nt===n.SHORT&&(bt=n.R16I),nt===n.INT&&(bt=n.R32I)),L===n.RG&&(nt===n.FLOAT&&(bt=n.RG32F),nt===n.HALF_FLOAT&&(bt=n.RG16F),nt===n.UNSIGNED_BYTE&&(bt=n.RG8)),L===n.RGBA){let zt=At?Ha:Le.getTransfer(St);nt===n.FLOAT&&(bt=n.RGBA32F),nt===n.HALF_FLOAT&&(bt=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(bt=zt===Fe?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT_4_4_4_4&&(bt=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(bt=n.RGB5_A1)}return(bt===n.R16F||bt===n.R32F||bt===n.RG16F||bt===n.RG32F||bt===n.RGBA16F||bt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function S(O,L,nt){return b(O,nt)===!0||O.isFramebufferTexture&&O.minFilter!==an&&O.minFilter!==on?Math.log2(Math.max(L.width,L.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?L.mipmaps.length:1}function C(O){return O===an||O===lh||O===qo?n.NEAREST:n.LINEAR}function E(O){let L=O.target;L.removeEventListener("dispose",E),w(L),L.isVideoTexture&&h.delete(L)}function T(O){let L=O.target;L.removeEventListener("dispose",T),A(L)}function w(O){let L=i.get(O);if(L.__webglInit===void 0)return;let nt=O.source,St=f.get(nt);if(St){let At=St[L.__cacheKey];At.usedTimes--,At.usedTimes===0&&x(O),Object.keys(St).length===0&&f.delete(nt)}i.remove(O)}function x(O){let L=i.get(O);n.deleteTexture(L.__webglTexture);let nt=O.source,St=f.get(nt);delete St[L.__cacheKey],o.memory.textures--}function A(O){let L=O.texture,nt=i.get(O),St=i.get(L);if(St.__webglTexture!==void 0&&(n.deleteTexture(St.__webglTexture),o.memory.textures--),O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let At=0;At<6;At++){if(Array.isArray(nt.__webglFramebuffer[At]))for(let bt=0;bt<nt.__webglFramebuffer[At].length;bt++)n.deleteFramebuffer(nt.__webglFramebuffer[At][bt]);else n.deleteFramebuffer(nt.__webglFramebuffer[At]);nt.__webglDepthbuffer&&n.deleteRenderbuffer(nt.__webglDepthbuffer[At])}else{if(Array.isArray(nt.__webglFramebuffer))for(let At=0;At<nt.__webglFramebuffer.length;At++)n.deleteFramebuffer(nt.__webglFramebuffer[At]);else n.deleteFramebuffer(nt.__webglFramebuffer);if(nt.__webglDepthbuffer&&n.deleteRenderbuffer(nt.__webglDepthbuffer),nt.__webglMultisampledFramebuffer&&n.deleteFramebuffer(nt.__webglMultisampledFramebuffer),nt.__webglColorRenderbuffer)for(let At=0;At<nt.__webglColorRenderbuffer.length;At++)nt.__webglColorRenderbuffer[At]&&n.deleteRenderbuffer(nt.__webglColorRenderbuffer[At]);nt.__webglDepthRenderbuffer&&n.deleteRenderbuffer(nt.__webglDepthRenderbuffer)}if(O.isWebGLMultipleRenderTargets)for(let At=0,bt=L.length;At<bt;At++){let zt=i.get(L[At]);zt.__webglTexture&&(n.deleteTexture(zt.__webglTexture),o.memory.textures--),i.remove(L[At])}i.remove(L),i.remove(O)}let U=0;function B(){U=0}function P(){let O=U;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),U+=1,O}function z(O){let L=[];return L.push(O.wrapS),L.push(O.wrapT),L.push(O.wrapR||0),L.push(O.magFilter),L.push(O.minFilter),L.push(O.anisotropy),L.push(O.internalFormat),L.push(O.format),L.push(O.type),L.push(O.generateMipmaps),L.push(O.premultiplyAlpha),L.push(O.flipY),L.push(O.unpackAlignment),L.push(O.colorSpace),L.join()}function V(O,L){let nt=i.get(O);if(O.isVideoTexture&&_t(O),O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){let St=O.image;if(St===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{wt(nt,O,L);return}}e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+L)}function W(O,L){let nt=i.get(O);if(O.version>0&&nt.__version!==O.version){wt(nt,O,L);return}e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+L)}function j(O,L){let nt=i.get(O);if(O.version>0&&nt.__version!==O.version){wt(nt,O,L);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+L)}function Q(O,L){let nt=i.get(O);if(O.version>0&&nt.__version!==O.version){it(nt,O,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+L)}let ft={[ts]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[Cl]:n.MIRRORED_REPEAT},k={[an]:n.NEAREST,[lh]:n.NEAREST_MIPMAP_NEAREST,[qo]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Rd]:n.LINEAR_MIPMAP_NEAREST,[Mr]:n.LINEAR_MIPMAP_LINEAR},at={[Hd]:n.NEVER,[Yd]:n.ALWAYS,[Vd]:n.LESS,[Wu]:n.LEQUAL,[Gd]:n.EQUAL,[qd]:n.GEQUAL,[Wd]:n.GREATER,[Xd]:n.NOTEQUAL};function J(O,L,nt){if(nt?(n.texParameteri(O,n.TEXTURE_WRAP_S,ft[L.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,ft[L.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,ft[L.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,k[L.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,k[L.minFilter])):(n.texParameteri(O,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(O,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(L.wrapS!==Wn||L.wrapT!==Wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(O,n.TEXTURE_MAG_FILTER,C(L.magFilter)),n.texParameteri(O,n.TEXTURE_MIN_FILTER,C(L.minFilter)),L.minFilter!==an&&L.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),L.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,at[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let St=t.get("EXT_texture_filter_anisotropic");if(L.magFilter===an||L.minFilter!==qo&&L.minFilter!==Mr||L.type===Li&&t.has("OES_texture_float_linear")===!1||a===!1&&L.type===jn&&t.has("OES_texture_half_float_linear")===!1)return;(L.anisotropy>1||i.get(L).__currentAnisotropy)&&(n.texParameterf(O,St.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy)}}function pt(O,L){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,L.addEventListener("dispose",E));let St=L.source,At=f.get(St);At===void 0&&(At={},f.set(St,At));let bt=z(L);if(bt!==O.__cacheKey){At[bt]===void 0&&(At[bt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),At[bt].usedTimes++;let zt=At[O.__cacheKey];zt!==void 0&&(At[O.__cacheKey].usedTimes--,zt.usedTimes===0&&x(L)),O.__cacheKey=bt,O.__webglTexture=At[bt].texture}return nt}function wt(O,L,nt){let St=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(St=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(St=n.TEXTURE_3D);let At=pt(O,L),bt=L.source;e.bindTexture(St,O.__webglTexture,n.TEXTURE0+nt);let zt=i.get(bt);if(bt.version!==zt.__version||At===!0){e.activeTexture(n.TEXTURE0+nt);let kt=Le.getPrimaries(Le.workingColorSpace),Bt=L.colorSpace===Un?null:Le.getPrimaries(L.colorSpace),jt=L.colorSpace===Un||kt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let Qt=p(L)&&g(L.image)===!1,Lt=y(L.image,Qt,!1,s.maxTextureSize);Lt=ot(L,Lt);let me=g(Lt)||a,he=r.convert(L.format,L.colorSpace),ne=r.convert(L.type),Kt=M(L.internalFormat,he,ne,L.colorSpace,L.isVideoTexture);J(St,L,me);let Xt,dt=L.mipmaps,st=a&&L.isVideoTexture!==!0&&Kt!==Hu,Dt=zt.__version===void 0||At===!0,Rt=S(L,Lt,me);if(L.isDepthTexture)Kt=n.DEPTH_COMPONENT,a?L.type===Li?Kt=n.DEPTH_COMPONENT32F:L.type===Ii?Kt=n.DEPTH_COMPONENT24:L.type===ji?Kt=n.DEPTH24_STENCIL8:Kt=n.DEPTH_COMPONENT16:L.type===Li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),L.format===Ki&&Kt===n.DEPTH_COMPONENT&&L.type!==lc&&L.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),L.type=Ii,ne=r.convert(L.type)),L.format===Xs&&Kt===n.DEPTH_COMPONENT&&(Kt=n.DEPTH_STENCIL,L.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),L.type=ji,ne=r.convert(L.type))),Dt&&(st?e.texStorage2D(n.TEXTURE_2D,1,Kt,Lt.width,Lt.height):e.texImage2D(n.TEXTURE_2D,0,Kt,Lt.width,Lt.height,0,he,ne,null));else if(L.isDataTexture)if(dt.length>0&&me){st&&Dt&&e.texStorage2D(n.TEXTURE_2D,Rt,Kt,dt[0].width,dt[0].height);for(let gt=0,Z=dt.length;gt<Z;gt++)Xt=dt[gt],st?e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Xt.width,Xt.height,he,ne,Xt.data):e.texImage2D(n.TEXTURE_2D,gt,Kt,Xt.width,Xt.height,0,he,ne,Xt.data);L.generateMipmaps=!1}else st?(Dt&&e.texStorage2D(n.TEXTURE_2D,Rt,Kt,Lt.width,Lt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt.width,Lt.height,he,ne,Lt.data)):e.texImage2D(n.TEXTURE_2D,0,Kt,Lt.width,Lt.height,0,he,ne,Lt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){st&&Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Kt,dt[0].width,dt[0].height,Lt.depth);for(let gt=0,Z=dt.length;gt<Z;gt++)Xt=dt[gt],L.format!==vn?he!==null?st?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,Xt.width,Xt.height,Lt.depth,he,Xt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,Kt,Xt.width,Xt.height,Lt.depth,0,Xt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,Xt.width,Xt.height,Lt.depth,he,ne,Xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,Kt,Xt.width,Xt.height,Lt.depth,0,he,ne,Xt.data)}else{st&&Dt&&e.texStorage2D(n.TEXTURE_2D,Rt,Kt,dt[0].width,dt[0].height);for(let gt=0,Z=dt.length;gt<Z;gt++)Xt=dt[gt],L.format!==vn?he!==null?st?e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,Xt.width,Xt.height,he,Xt.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,Kt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Xt.width,Xt.height,he,ne,Xt.data):e.texImage2D(n.TEXTURE_2D,gt,Kt,Xt.width,Xt.height,0,he,ne,Xt.data)}else if(L.isDataArrayTexture)st?(Dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Kt,Lt.width,Lt.height,Lt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Lt.width,Lt.height,Lt.depth,he,ne,Lt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Kt,Lt.width,Lt.height,Lt.depth,0,he,ne,Lt.data);else if(L.isData3DTexture)st?(Dt&&e.texStorage3D(n.TEXTURE_3D,Rt,Kt,Lt.width,Lt.height,Lt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Lt.width,Lt.height,Lt.depth,he,ne,Lt.data)):e.texImage3D(n.TEXTURE_3D,0,Kt,Lt.width,Lt.height,Lt.depth,0,he,ne,Lt.data);else if(L.isFramebufferTexture){if(Dt)if(st)e.texStorage2D(n.TEXTURE_2D,Rt,Kt,Lt.width,Lt.height);else{let gt=Lt.width,Z=Lt.height;for(let It=0;It<Rt;It++)e.texImage2D(n.TEXTURE_2D,It,Kt,gt,Z,0,he,ne,null),gt>>=1,Z>>=1}}else if(dt.length>0&&me){st&&Dt&&e.texStorage2D(n.TEXTURE_2D,Rt,Kt,dt[0].width,dt[0].height);for(let gt=0,Z=dt.length;gt<Z;gt++)Xt=dt[gt],st?e.texSubImage2D(n.TEXTURE_2D,gt,0,0,he,ne,Xt):e.texImage2D(n.TEXTURE_2D,gt,Kt,he,ne,Xt);L.generateMipmaps=!1}else st?(Dt&&e.texStorage2D(n.TEXTURE_2D,Rt,Kt,Lt.width,Lt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,he,ne,Lt)):e.texImage2D(n.TEXTURE_2D,0,Kt,he,ne,Lt);b(L,me)&&m(St),zt.__version=bt.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function it(O,L,nt){if(L.image.length!==6)return;let St=pt(O,L),At=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+nt);let bt=i.get(At);if(At.version!==bt.__version||St===!0){e.activeTexture(n.TEXTURE0+nt);let zt=Le.getPrimaries(Le.workingColorSpace),kt=L.colorSpace===Un?null:Le.getPrimaries(L.colorSpace),Bt=L.colorSpace===Un||zt===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let jt=L.isCompressedTexture||L.image[0].isCompressedTexture,Qt=L.image[0]&&L.image[0].isDataTexture,Lt=[];for(let gt=0;gt<6;gt++)!jt&&!Qt?Lt[gt]=y(L.image[gt],!1,!0,s.maxCubemapSize):Lt[gt]=Qt?L.image[gt].image:L.image[gt],Lt[gt]=ot(L,Lt[gt]);let me=Lt[0],he=g(me)||a,ne=r.convert(L.format,L.colorSpace),Kt=r.convert(L.type),Xt=M(L.internalFormat,ne,Kt,L.colorSpace),dt=a&&L.isVideoTexture!==!0,st=bt.__version===void 0||St===!0,Dt=S(L,me,he);J(n.TEXTURE_CUBE_MAP,L,he);let Rt;if(jt){dt&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Xt,me.width,me.height);for(let gt=0;gt<6;gt++){Rt=Lt[gt].mipmaps;for(let Z=0;Z<Rt.length;Z++){let It=Rt[Z];L.format!==vn?ne!==null?dt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Z,0,0,It.width,It.height,ne,It.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Z,Xt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Z,0,0,It.width,It.height,ne,Kt,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Z,Xt,It.width,It.height,0,ne,Kt,It.data)}}}else{Rt=L.mipmaps,dt&&st&&(Rt.length>0&&Dt++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Xt,Lt[0].width,Lt[0].height));for(let gt=0;gt<6;gt++)if(Qt){dt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Lt[gt].width,Lt[gt].height,ne,Kt,Lt[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Xt,Lt[gt].width,Lt[gt].height,0,ne,Kt,Lt[gt].data);for(let Z=0;Z<Rt.length;Z++){let Nt=Rt[Z].image[gt].image;dt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Z+1,0,0,Nt.width,Nt.height,ne,Kt,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Z+1,Xt,Nt.width,Nt.height,0,ne,Kt,Nt.data)}}else{dt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ne,Kt,Lt[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Xt,ne,Kt,Lt[gt]);for(let Z=0;Z<Rt.length;Z++){let It=Rt[Z];dt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Z+1,0,0,ne,Kt,It.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Z+1,Xt,ne,Kt,It.image[gt])}}}b(L,he)&&m(n.TEXTURE_CUBE_MAP),bt.__version=At.version,L.onUpdate&&L.onUpdate(L)}O.__version=L.version}function yt(O,L,nt,St,At,bt){let zt=r.convert(nt.format,nt.colorSpace),kt=r.convert(nt.type),Bt=M(nt.internalFormat,zt,kt,nt.colorSpace);if(!i.get(L).__hasExternalTextures){let Qt=Math.max(1,L.width>>bt),Lt=Math.max(1,L.height>>bt);At===n.TEXTURE_3D||At===n.TEXTURE_2D_ARRAY?e.texImage3D(At,bt,Bt,Qt,Lt,L.depth,0,zt,kt,null):e.texImage2D(At,bt,Bt,Qt,Lt,0,zt,kt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),$(L)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,At,i.get(nt).__webglTexture,0,ht(L)):(At===n.TEXTURE_2D||At>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,St,At,i.get(nt).__webglTexture,bt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(O,L,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,O),L.depthBuffer&&!L.stencilBuffer){let St=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(nt||$(L)){let At=L.depthTexture;At&&At.isDepthTexture&&(At.type===Li?St=n.DEPTH_COMPONENT32F:At.type===Ii&&(St=n.DEPTH_COMPONENT24));let bt=ht(L);$(L)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,St,L.width,L.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,St,L.width,L.height)}else n.renderbufferStorage(n.RENDERBUFFER,St,L.width,L.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,O)}else if(L.depthBuffer&&L.stencilBuffer){let St=ht(L);nt&&$(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,n.DEPTH24_STENCIL8,L.width,L.height):$(L)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,n.DEPTH24_STENCIL8,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,O)}else{let St=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let At=0;At<St.length;At++){let bt=St[At],zt=r.convert(bt.format,bt.colorSpace),kt=r.convert(bt.type),Bt=M(bt.internalFormat,zt,kt,bt.colorSpace),jt=ht(L);nt&&$(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Bt,L.width,L.height):$(L)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt,Bt,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Bt,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function N(O,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(L.depthTexture).__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),V(L.depthTexture,0);let St=i.get(L.depthTexture).__webglTexture,At=ht(L);if(L.depthTexture.format===Ki)$(L)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,St,0,At):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,St,0);else if(L.depthTexture.format===Xs)$(L)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,St,0,At):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function q(O){let L=i.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(O.depthTexture&&!L.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");N(L.__webglFramebuffer,O)}else if(nt){L.__webglDepthbuffer=[];for(let St=0;St<6;St++)e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[St]),L.__webglDepthbuffer[St]=n.createRenderbuffer(),Tt(L.__webglDepthbuffer[St],O,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer=n.createRenderbuffer(),Tt(L.__webglDepthbuffer,O,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function F(O,L,nt){let St=i.get(O);L!==void 0&&yt(St.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&q(O)}function R(O){let L=O.texture,nt=i.get(O),St=i.get(L);O.addEventListener("dispose",T),O.isWebGLMultipleRenderTargets!==!0&&(St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture()),St.__version=L.version,o.memory.textures++);let At=O.isWebGLCubeRenderTarget===!0,bt=O.isWebGLMultipleRenderTargets===!0,zt=g(O)||a;if(At){nt.__webglFramebuffer=[];for(let kt=0;kt<6;kt++)if(a&&L.mipmaps&&L.mipmaps.length>0){nt.__webglFramebuffer[kt]=[];for(let Bt=0;Bt<L.mipmaps.length;Bt++)nt.__webglFramebuffer[kt][Bt]=n.createFramebuffer()}else nt.__webglFramebuffer[kt]=n.createFramebuffer()}else{if(a&&L.mipmaps&&L.mipmaps.length>0){nt.__webglFramebuffer=[];for(let kt=0;kt<L.mipmaps.length;kt++)nt.__webglFramebuffer[kt]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(bt)if(s.drawBuffers){let kt=O.texture;for(let Bt=0,jt=kt.length;Bt<jt;Bt++){let Qt=i.get(kt[Bt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&O.samples>0&&$(O)===!1){let kt=bt?L:[L];nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Bt=0;Bt<kt.length;Bt++){let jt=kt[Bt];nt.__webglColorRenderbuffer[Bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[Bt]);let Qt=r.convert(jt.format,jt.colorSpace),Lt=r.convert(jt.type),me=M(jt.internalFormat,Qt,Lt,jt.colorSpace,O.isXRRenderTarget===!0),he=ht(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,me,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,nt.__webglColorRenderbuffer[Bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(nt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,St.__webglTexture),J(n.TEXTURE_CUBE_MAP,L,zt);for(let kt=0;kt<6;kt++)if(a&&L.mipmaps&&L.mipmaps.length>0)for(let Bt=0;Bt<L.mipmaps.length;Bt++)yt(nt.__webglFramebuffer[kt][Bt],O,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Bt);else yt(nt.__webglFramebuffer[kt],O,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0);b(L,zt)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){let kt=O.texture;for(let Bt=0,jt=kt.length;Bt<jt;Bt++){let Qt=kt[Bt],Lt=i.get(Qt);e.bindTexture(n.TEXTURE_2D,Lt.__webglTexture),J(n.TEXTURE_2D,Qt,zt),yt(nt.__webglFramebuffer,O,Qt,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,0),b(Qt,zt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let kt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(a?kt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(kt,St.__webglTexture),J(kt,L,zt),a&&L.mipmaps&&L.mipmaps.length>0)for(let Bt=0;Bt<L.mipmaps.length;Bt++)yt(nt.__webglFramebuffer[Bt],O,L,n.COLOR_ATTACHMENT0,kt,Bt);else yt(nt.__webglFramebuffer,O,L,n.COLOR_ATTACHMENT0,kt,0);b(L,zt)&&m(kt),e.unbindTexture()}O.depthBuffer&&q(O)}function et(O){let L=g(O)||a,nt=O.isWebGLMultipleRenderTargets===!0?O.texture:[O.texture];for(let St=0,At=nt.length;St<At;St++){let bt=nt[St];if(b(bt,L)){let zt=O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,kt=i.get(bt).__webglTexture;e.bindTexture(zt,kt),m(zt),e.unbindTexture()}}}function tt(O){if(a&&O.samples>0&&$(O)===!1){let L=O.isWebGLMultipleRenderTargets?O.texture:[O.texture],nt=O.width,St=O.height,At=n.COLOR_BUFFER_BIT,bt=[],zt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(O),Bt=O.isWebGLMultipleRenderTargets===!0;if(Bt)for(let jt=0;jt<L.length;jt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let jt=0;jt<L.length;jt++){bt.push(n.COLOR_ATTACHMENT0+jt),O.depthBuffer&&bt.push(zt);let Qt=kt.__ignoreDepthValues!==void 0?kt.__ignoreDepthValues:!1;if(Qt===!1&&(O.depthBuffer&&(At|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&(At|=n.STENCIL_BUFFER_BIT)),Bt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[jt]),Qt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[zt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[zt])),Bt){let Lt=i.get(L[jt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,nt,St,0,0,nt,St,At,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Bt)for(let jt=0;jt<L.length;jt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[jt]);let Qt=i.get(L[jt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}}function ht(O){return Math.min(s.maxSamples,O.samples)}function $(O){let L=i.get(O);return a&&O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function _t(O){let L=o.render.frame;h.get(O)!==L&&(h.set(O,L),O.update())}function ot(O,L){let nt=O.colorSpace,St=O.format,At=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||O.format===Rl||nt!==pi&&nt!==Un&&(Le.getTransfer(nt)===Fe?a===!1?t.has("EXT_sRGB")===!0&&St===vn?(O.format=Rl,O.minFilter=on,O.generateMipmaps=!1):L=Ya.sRGBToLinear(L):(St!==vn||At!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),L}this.allocateTextureUnit=P,this.resetTextureUnits=B,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=Q,this.rebindTextures=F,this.setupRenderTarget=R,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=$}function Bx(n,t,e){let i=e.isWebGL2;function s(r,o=Un){let a,l=Le.getTransfer(o);if(r===Oi)return n.UNSIGNED_BYTE;if(r===Ou)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Fu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Pd)return n.BYTE;if(r===Id)return n.SHORT;if(r===lc)return n.UNSIGNED_SHORT;if(r===Nu)return n.INT;if(r===Ii)return n.UNSIGNED_INT;if(r===Li)return n.FLOAT;if(r===jn)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Ld)return n.ALPHA;if(r===vn)return n.RGBA;if(r===Ud)return n.LUMINANCE;if(r===Dd)return n.LUMINANCE_ALPHA;if(r===Ki)return n.DEPTH_COMPONENT;if(r===Xs)return n.DEPTH_STENCIL;if(r===Rl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Nd)return n.RED;if(r===ku)return n.RED_INTEGER;if(r===Od)return n.RG;if(r===zu)return n.RG_INTEGER;if(r===Bu)return n.RGBA_INTEGER;if(r===Yo||r===$o||r===Zo||r===Jo)if(l===Fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Yo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===$o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Yo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===$o)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Jo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ch||r===hh||r===uh||r===fh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ch)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Hu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===dh||r===ph)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===dh)return l===Fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ph)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mh||r===gh||r===xh||r===yh||r===vh||r===_h||r===Mh||r===bh||r===wh||r===Sh||r===Eh||r===Th||r===Ah||r===Ch)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===mh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===yh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_h)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===wh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Sh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Eh)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Th)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ah)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ch)return l===Fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===jo||r===Rh||r===Ph)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===jo)return l===Fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Rh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ph)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Fd||r===Ih||r===Lh||r===Uh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===jo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ih)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Lh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Uh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ji?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Hl=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ui=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hx={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,v=.005;c.inputState.pinching&&f>u+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ui;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Vl=class extends ki{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,v=null,y=e.getContextAttributes(),g=null,p=null,b=[],m=[],M=new pe,S=null,C=new un;C.layers.enable(1),C.viewport=new en;let E=new un;E.layers.enable(2),E.viewport=new en;let T=[C,E],w=new Hl;w.layers.enable(1),w.layers.enable(2);let x=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=b[J];return pt===void 0&&(pt=new _r,b[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=b[J];return pt===void 0&&(pt=new _r,b[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=b[J];return pt===void 0&&(pt=new _r,b[J]=pt),pt.getHandSpace()};function U(J){let pt=m.indexOf(J.inputSource);if(pt===-1)return;let wt=b[pt];wt!==void 0&&(wt.update(J.inputSource,J.frame,c||o),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",P);for(let J=0;J<b.length;J++){let pt=m[J];pt!==null&&(m[J]=null,b[J].disconnect(pt))}x=null,A=null,t.setRenderTarget(g),u=null,f=null,d=null,s=null,p=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",P),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let pt={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),p=new _n(u.framebufferWidth,u.framebufferHeight,{format:vn,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let pt=null,wt=null,it=null;y.depth&&(it=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=y.stencil?Xs:Ki,wt=y.stencil?ji:Ii);let yt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new _n(f.textureWidth,f.textureHeight,{format:vn,type:Oi,depthTexture:new no(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Tt=t.properties.get(p);Tt.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(J){for(let pt=0;pt<J.removed.length;pt++){let wt=J.removed[pt],it=m.indexOf(wt);it>=0&&(m[it]=null,b[it].disconnect(wt))}for(let pt=0;pt<J.added.length;pt++){let wt=J.added[pt],it=m.indexOf(wt);if(it===-1){for(let Tt=0;Tt<b.length;Tt++)if(Tt>=m.length){m.push(wt),it=Tt;break}else if(m[Tt]===null){m[Tt]=wt,it=Tt;break}if(it===-1)break}let yt=b[it];yt&&yt.connect(wt)}}let z=new ct,V=new ct;function W(J,pt,wt){z.setFromMatrixPosition(pt.matrixWorld),V.setFromMatrixPosition(wt.matrixWorld);let it=z.distanceTo(V),yt=pt.projectionMatrix.elements,Tt=wt.projectionMatrix.elements,N=yt[14]/(yt[10]-1),q=yt[14]/(yt[10]+1),F=(yt[9]+1)/yt[5],R=(yt[9]-1)/yt[5],et=(yt[8]-1)/yt[0],tt=(Tt[8]+1)/Tt[0],ht=N*et,$=N*tt,_t=it/(-et+tt),ot=_t*-et;pt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ot),J.translateZ(_t),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let O=N+_t,L=q+_t,nt=ht-ot,St=$+(it-ot),At=F*q/L*O,bt=R*q/L*O;J.projectionMatrix.makePerspective(nt,St,At,bt,O,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function j(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;w.near=E.near=C.near=J.near,w.far=E.far=C.far=J.far,(x!==w.near||A!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),x=w.near,A=w.far);let pt=J.parent,wt=w.cameras;j(w,pt);for(let it=0;it<wt.length;it++)j(wt[it],pt);wt.length===2?W(w,C,E):w.projectionMatrix.copy(C.projectionMatrix),Q(J,w,pt)};function Q(J,pt,wt){wt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Xa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)};let ft=null;function k(J,pt){if(h=pt.getViewerPose(c||o),v=pt,h!==null){let wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(p,u.framebuffer),t.setRenderTarget(p));let it=!1;wt.length!==w.cameras.length&&(w.cameras.length=0,it=!0);for(let yt=0;yt<wt.length;yt++){let Tt=wt[yt],N=null;if(u!==null)N=u.getViewport(Tt);else{let F=d.getViewSubImage(f,Tt);N=F.viewport,yt===0&&(t.setRenderTargetTextures(p,F.colorTexture,f.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(p))}let q=T[yt];q===void 0&&(q=new un,q.layers.enable(yt),q.viewport=new en,T[yt]=q),q.matrix.fromArray(Tt.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Tt.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(N.x,N.y,N.width,N.height),yt===0&&(w.matrix.copy(q.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),it===!0&&w.cameras.push(q)}}for(let wt=0;wt<b.length;wt++){let it=m[wt],yt=b[wt];it!==null&&yt!==void 0&&yt.update(it,pt,c||o)}ft&&ft(J,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),v=null}let at=new Zu;at.setAnimationLoop(k),this.setAnimationLoop=function(J){ft=J},this.dispose=function(){}}};function Vx(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,$u(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,m,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,m):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p).envMap;if(b&&(g.envMap.value=b,g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let m=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*m,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,m){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=m*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gx(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,m){let M=m.program;i.uniformBlockBinding(b,M)}function c(b,m){let M=s[b.id];M===void 0&&(v(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",g));let S=m.program;i.updateUBOMapping(b,S);let C=t.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function h(b){let m=d();b.__bindingPointIndex=m;let M=n.createBuffer(),S=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,m,M),M}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let m=s[b.id],M=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,m);for(let C=0,E=M.length;C<E;C++){let T=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,x=T.length;w<x;w++){let A=T[w];if(u(A,C,w,S)===!0){let U=A.__offset,B=Array.isArray(A.value)?A.value:[A.value],P=0;for(let z=0;z<B.length;z++){let V=B[z],W=y(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,U+P,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,P),P+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,m,M,S){let C=b.value,E=m+"_"+M;if(S[E]===void 0)return typeof C=="number"||typeof C=="boolean"?S[E]=C:S[E]=C.clone(),!0;{let T=S[E];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return S[E]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function v(b){let m=b.uniforms,M=0,S=16;for(let E=0,T=m.length;E<T;E++){let w=Array.isArray(m[E])?m[E]:[m[E]];for(let x=0,A=w.length;x<A;x++){let U=w[x],B=Array.isArray(U.value)?U.value:[U.value];for(let P=0,z=B.length;P<z;P++){let V=B[P],W=y(V),j=M%S;j!==0&&S-j<W.boundary&&(M+=S-j),U.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=W.storage}}}let C=M%S;return C>0&&(M+=S-C),b.__size=M,b.__cache={},this}function y(b){let m={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(m.boundary=4,m.storage=4):b.isVector2?(m.boundary=8,m.storage=8):b.isVector3||b.isColor?(m.boundary=16,m.storage=12):b.isVector4?(m.boundary=16,m.storage=16):b.isMatrix3?(m.boundary=48,m.storage=48):b.isMatrix4?(m.boundary=64,m.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),m}function g(b){let m=b.target;m.removeEventListener("dispose",g);let M=o.indexOf(m.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[m.id]),delete s[m.id],delete r[m.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Tr=class{constructor(t={}){let{canvas:e=Zd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let u=new Uint32Array(4),v=new Int32Array(4),y=null,g=null,p=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this._useLegacyLights=!1,this.toneMapping=Ni,this.toneMappingExposure=1;let m=this,M=!1,S=0,C=0,E=null,T=-1,w=null,x=new en,A=new en,U=null,B=new ce(0),P=0,z=e.width,V=e.height,W=1,j=null,Q=null,ft=new en(0,0,z,V),k=new en(0,0,z,V),at=!1,J=new Er,pt=!1,wt=!1,it=null,yt=new Ve,Tt=new pe,N=new ct,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function F(){return E===null?W:1}let R=i;function et(H,ut){for(let mt=0;mt<H.length;mt++){let vt=H[mt],xt=e.getContext(vt,ut);if(xt!==null)return xt}return null}try{let H={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",It,!1),R===null){let ut=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&ut.shift(),R=et(ut,H),R===null)throw et(ut)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&R instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),R.getShaderPrecisionFormat===void 0&&(R.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let tt,ht,$,_t,ot,O,L,nt,St,At,bt,zt,kt,Bt,jt,Qt,Lt,me,he,ne,Kt,Xt,dt,st;function Dt(){tt=new lg(R),ht=new ng(R,tt,t),tt.init(ht),Xt=new Bx(R,tt,ht),$=new kx(R,tt,ht),_t=new ug(R),ot=new Tx,O=new zx(R,tt,$,ot,ht,Xt,_t),L=new sg(m),nt=new og(m),St=new vp(R,ht),dt=new tg(R,tt,St,ht),At=new cg(R,St,_t,dt),bt=new mg(R,At,St,_t),he=new pg(R,ht,O),Qt=new ig(ot),zt=new Ex(m,L,nt,tt,ht,dt,Qt),kt=new Vx(m,ot),Bt=new Cx,jt=new Dx(tt,ht),me=new Q0(m,L,nt,$,bt,f,l),Lt=new Fx(m,bt,ht),st=new Gx(R,_t,ht,$),ne=new eg(R,tt,_t,ht),Kt=new hg(R,tt,_t,ht),_t.programs=zt.programs,m.capabilities=ht,m.extensions=tt,m.properties=ot,m.renderLists=Bt,m.shadowMap=Lt,m.state=$,m.info=_t}Dt();let Rt=new Vl(m,R);this.xr=Rt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let H=tt.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=tt.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(H){H!==void 0&&(W=H,this.setSize(z,V,!1))},this.getSize=function(H){return H.set(z,V)},this.setSize=function(H,ut,mt=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=H,V=ut,e.width=Math.floor(H*W),e.height=Math.floor(ut*W),mt===!0&&(e.style.width=H+"px",e.style.height=ut+"px"),this.setViewport(0,0,H,ut)},this.getDrawingBufferSize=function(H){return H.set(z*W,V*W).floor()},this.setDrawingBufferSize=function(H,ut,mt){z=H,V=ut,W=mt,e.width=Math.floor(H*mt),e.height=Math.floor(ut*mt),this.setViewport(0,0,H,ut)},this.getCurrentViewport=function(H){return H.copy(x)},this.getViewport=function(H){return H.copy(ft)},this.setViewport=function(H,ut,mt,vt){H.isVector4?ft.set(H.x,H.y,H.z,H.w):ft.set(H,ut,mt,vt),$.viewport(x.copy(ft).multiplyScalar(W).floor())},this.getScissor=function(H){return H.copy(k)},this.setScissor=function(H,ut,mt,vt){H.isVector4?k.set(H.x,H.y,H.z,H.w):k.set(H,ut,mt,vt),$.scissor(A.copy(k).multiplyScalar(W).floor())},this.getScissorTest=function(){return at},this.setScissorTest=function(H){$.setScissorTest(at=H)},this.setOpaqueSort=function(H){j=H},this.setTransparentSort=function(H){Q=H},this.getClearColor=function(H){return H.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(H=!0,ut=!0,mt=!0){let vt=0;if(H){let xt=!1;if(E!==null){let Gt=E.texture.format;xt=Gt===Bu||Gt===zu||Gt===ku}if(xt){let Gt=E.texture.type,Zt=Gt===Oi||Gt===Ii||Gt===lc||Gt===ji||Gt===Ou||Gt===Fu,qt=me.getClearColor(),ae=me.getClearAlpha(),_=qt.r,I=qt.g,D=qt.b;Zt?(u[0]=_,u[1]=I,u[2]=D,u[3]=ae,R.clearBufferuiv(R.COLOR,0,u)):(v[0]=_,v[1]=I,v[2]=D,v[3]=ae,R.clearBufferiv(R.COLOR,0,v))}else vt|=R.COLOR_BUFFER_BIT}ut&&(vt|=R.DEPTH_BUFFER_BIT),mt&&(vt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Bt.dispose(),jt.dispose(),ot.dispose(),L.dispose(),nt.dispose(),bt.dispose(),dt.dispose(),st.dispose(),zt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Pe),Rt.removeEventListener("sessionend",_e),it&&(it.dispose(),it=null),Oe.stop()};function gt(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let H=_t.autoReset,ut=Lt.enabled,mt=Lt.autoUpdate,vt=Lt.needsUpdate,xt=Lt.type;Dt(),_t.autoReset=H,Lt.enabled=ut,Lt.autoUpdate=mt,Lt.needsUpdate=vt,Lt.type=xt}function It(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function Nt(H){let ut=H.target;ut.removeEventListener("dispose",Nt),Ot(ut)}function Ot(H){Ut(H),ot.remove(H)}function Ut(H){let ut=ot.get(H).programs;ut!==void 0&&(ut.forEach(function(mt){zt.releaseProgram(mt)}),H.isShaderMaterial&&zt.releaseShaderCache(H))}this.renderBufferDirect=function(H,ut,mt,vt,xt,Gt){ut===null&&(ut=q);let Zt=xt.isMesh&&xt.matrixWorld.determinant()<0,qt=pn(H,ut,mt,vt,xt);$.setMaterial(vt,Zt);let ae=mt.index,_=1;if(vt.wireframe===!0){if(ae=At.getWireframeAttribute(mt),ae===void 0)return;_=2}let I=mt.drawRange,D=mt.attributes.position,X=I.start*_,Y=(I.start+I.count)*_;Gt!==null&&(X=Math.max(X,Gt.start*_),Y=Math.min(Y,(Gt.start+Gt.count)*_)),ae!==null?(X=Math.max(X,0),Y=Math.min(Y,ae.count)):D!=null&&(X=Math.max(X,0),Y=Math.min(Y,D.count));let G=Y-X;if(G<0||G===1/0)return;dt.setup(xt,vt,qt,mt,ae);let rt,lt=ne;if(ae!==null&&(rt=St.get(ae),lt=Kt,lt.setIndex(rt)),xt.isMesh)vt.wireframe===!0?($.setLineWidth(vt.wireframeLinewidth*F()),lt.setMode(R.LINES)):lt.setMode(R.TRIANGLES);else if(xt.isLine){let Mt=vt.linewidth;Mt===void 0&&(Mt=1),$.setLineWidth(Mt*F()),xt.isLineSegments?lt.setMode(R.LINES):xt.isLineLoop?lt.setMode(R.LINE_LOOP):lt.setMode(R.LINE_STRIP)}else xt.isPoints?lt.setMode(R.POINTS):xt.isSprite&&lt.setMode(R.TRIANGLES);if(xt.isBatchedMesh)lt.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else if(xt.isInstancedMesh)lt.renderInstances(X,G,xt.count);else if(mt.isInstancedBufferGeometry){let Mt=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Vt=Math.min(mt.instanceCount,Mt);lt.renderInstances(X,G,Vt)}else lt.render(X,G)};function $t(H,ut,mt){H.transparent===!0&&H.side===xn&&H.forceSinglePass===!1?(H.side=fn,H.needsUpdate=!0,bn(H,ut,mt),H.side=Fi,H.needsUpdate=!0,bn(H,ut,mt),H.side=xn):bn(H,ut,mt)}this.compile=function(H,ut,mt=null){mt===null&&(mt=H),g=jt.get(mt),g.init(),b.push(g),mt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(ut.layers)&&(g.pushLight(xt),xt.castShadow&&g.pushShadow(xt))}),H!==mt&&H.traverseVisible(function(xt){xt.isLight&&xt.layers.test(ut.layers)&&(g.pushLight(xt),xt.castShadow&&g.pushShadow(xt))}),g.setupLights(m._useLegacyLights);let vt=new Set;return H.traverse(function(xt){let Gt=xt.material;if(Gt)if(Array.isArray(Gt))for(let Zt=0;Zt<Gt.length;Zt++){let qt=Gt[Zt];$t(qt,mt,xt),vt.add(qt)}else $t(Gt,mt,xt),vt.add(Gt)}),b.pop(),g=null,vt},this.compileAsync=function(H,ut,mt=null){let vt=this.compile(H,ut,mt);return new Promise(xt=>{function Gt(){if(vt.forEach(function(Zt){ot.get(Zt).currentProgram.isReady()&&vt.delete(Zt)}),vt.size===0){xt(H);return}setTimeout(Gt,10)}tt.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let ge=null;function Ie(H){ge&&ge(H)}function Pe(){Oe.stop()}function _e(){Oe.start()}let Oe=new Zu;Oe.setAnimationLoop(Ie),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(H){ge=H,Rt.setAnimationLoop(H),H===null?Oe.stop():Oe.start()},Rt.addEventListener("sessionstart",Pe),Rt.addEventListener("sessionend",_e),this.render=function(H,ut){if(ut!==void 0&&ut.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(ut),ut=Rt.getCamera()),H.isScene===!0&&H.onBeforeRender(m,H,ut,E),g=jt.get(H,b.length),g.init(),b.push(g),yt.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),J.setFromProjectionMatrix(yt),wt=this.localClippingEnabled,pt=Qt.init(this.clippingPlanes,wt),y=Bt.get(H,p.length),y.init(),p.push(y),Ge(H,ut,0,m.sortObjects),y.finish(),m.sortObjects===!0&&y.sort(j,Q),this.info.render.frame++,pt===!0&&Qt.beginShadows();let mt=g.state.shadowsArray;if(Lt.render(mt,H,ut),pt===!0&&Qt.endShadows(),this.info.autoReset===!0&&this.info.reset(),me.render(y,H),g.setupLights(m._useLegacyLights),ut.isArrayCamera){let vt=ut.cameras;for(let xt=0,Gt=vt.length;xt<Gt;xt++){let Zt=vt[xt];Fn(y,H,Zt,Zt.viewport)}}else Fn(y,H,ut);E!==null&&(O.updateMultisampleRenderTarget(E),O.updateRenderTargetMipmap(E)),H.isScene===!0&&H.onAfterRender(m,H,ut),dt.resetDefaultState(),T=-1,w=null,b.pop(),b.length>0?g=b[b.length-1]:g=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Ge(H,ut,mt,vt){if(H.visible===!1)return;if(H.layers.test(ut.layers)){if(H.isGroup)mt=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(ut);else if(H.isLight)g.pushLight(H),H.castShadow&&g.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||J.intersectsSprite(H)){vt&&N.setFromMatrixPosition(H.matrixWorld).applyMatrix4(yt);let Zt=bt.update(H),qt=H.material;qt.visible&&y.push(H,Zt,qt,mt,N.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||J.intersectsObject(H))){let Zt=bt.update(H),qt=H.material;if(vt&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),N.copy(H.boundingSphere.center)):(Zt.boundingSphere===null&&Zt.computeBoundingSphere(),N.copy(Zt.boundingSphere.center)),N.applyMatrix4(H.matrixWorld).applyMatrix4(yt)),Array.isArray(qt)){let ae=Zt.groups;for(let _=0,I=ae.length;_<I;_++){let D=ae[_],X=qt[D.materialIndex];X&&X.visible&&y.push(H,Zt,X,mt,N.z,D)}}else qt.visible&&y.push(H,Zt,qt,mt,N.z,null)}}let Gt=H.children;for(let Zt=0,qt=Gt.length;Zt<qt;Zt++)Ge(Gt[Zt],ut,mt,vt)}function Fn(H,ut,mt,vt){let xt=H.opaque,Gt=H.transmissive,Zt=H.transparent;g.setupLightsView(mt),pt===!0&&Qt.setGlobalState(m.clippingPlanes,mt),Gt.length>0&&_i(xt,Gt,ut,mt),vt&&$.viewport(x.copy(vt)),xt.length>0&&si(xt,ut,mt),Gt.length>0&&si(Gt,ut,mt),Zt.length>0&&si(Zt,ut,mt),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function _i(H,ut,mt,vt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;let Gt=ht.isWebGL2;it===null&&(it=new _n(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?jn:Oi,minFilter:Mr,samples:Gt?4:0})),m.getDrawingBufferSize(Tt),Gt?it.setSize(Tt.x,Tt.y):it.setSize(Pl(Tt.x),Pl(Tt.y));let Zt=m.getRenderTarget();m.setRenderTarget(it),m.getClearColor(B),P=m.getClearAlpha(),P<1&&m.setClearColor(16777215,.5),m.clear();let qt=m.toneMapping;m.toneMapping=Ni,si(H,mt,vt),O.updateMultisampleRenderTarget(it),O.updateRenderTargetMipmap(it);let ae=!1;for(let _=0,I=ut.length;_<I;_++){let D=ut[_],X=D.object,Y=D.geometry,G=D.material,rt=D.group;if(G.side===xn&&X.layers.test(vt.layers)){let lt=G.side;G.side=fn,G.needsUpdate=!0,Vi(X,mt,vt,Y,G,rt),G.side=lt,G.needsUpdate=!0,ae=!0}}ae===!0&&(O.updateMultisampleRenderTarget(it),O.updateRenderTargetMipmap(it)),m.setRenderTarget(Zt),m.setClearColor(B,P),m.toneMapping=qt}function si(H,ut,mt){let vt=ut.isScene===!0?ut.overrideMaterial:null;for(let xt=0,Gt=H.length;xt<Gt;xt++){let Zt=H[xt],qt=Zt.object,ae=Zt.geometry,_=vt===null?Zt.material:vt,I=Zt.group;qt.layers.test(mt.layers)&&Vi(qt,ut,mt,ae,_,I)}}function Vi(H,ut,mt,vt,xt,Gt){H.onBeforeRender(m,ut,mt,vt,xt,Gt),H.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),xt.onBeforeRender(m,ut,mt,vt,H,Gt),xt.transparent===!0&&xt.side===xn&&xt.forceSinglePass===!1?(xt.side=fn,xt.needsUpdate=!0,m.renderBufferDirect(mt,ut,vt,xt,H,Gt),xt.side=Fi,xt.needsUpdate=!0,m.renderBufferDirect(mt,ut,vt,xt,H,Gt),xt.side=xn):m.renderBufferDirect(mt,ut,vt,xt,H,Gt),H.onAfterRender(m,ut,mt,vt,xt,Gt)}function bn(H,ut,mt){ut.isScene!==!0&&(ut=q);let vt=ot.get(H),xt=g.state.lights,Gt=g.state.shadowsArray,Zt=xt.state.version,qt=zt.getParameters(H,xt.state,Gt,ut,mt),ae=zt.getProgramCacheKey(qt),_=vt.programs;vt.environment=H.isMeshStandardMaterial?ut.environment:null,vt.fog=ut.fog,vt.envMap=(H.isMeshStandardMaterial?nt:L).get(H.envMap||vt.environment),_===void 0&&(H.addEventListener("dispose",Nt),_=new Map,vt.programs=_);let I=_.get(ae);if(I!==void 0){if(vt.currentProgram===I&&vt.lightsStateVersion===Zt)return xs(H,qt),I}else qt.uniforms=zt.getUniforms(H),H.onBuild(mt,qt,m),H.onBeforeCompile(qt,m),I=zt.acquireProgram(qt,ae),_.set(ae,I),vt.uniforms=qt.uniforms;let D=vt.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(D.clippingPlanes=Qt.uniform),xs(H,qt),vt.needsLights=ra(H),vt.lightsStateVersion=Zt,vt.needsLights&&(D.ambientLightColor.value=xt.state.ambient,D.lightProbe.value=xt.state.probe,D.directionalLights.value=xt.state.directional,D.directionalLightShadows.value=xt.state.directionalShadow,D.spotLights.value=xt.state.spot,D.spotLightShadows.value=xt.state.spotShadow,D.rectAreaLights.value=xt.state.rectArea,D.ltc_1.value=xt.state.rectAreaLTC1,D.ltc_2.value=xt.state.rectAreaLTC2,D.pointLights.value=xt.state.point,D.pointLightShadows.value=xt.state.pointShadow,D.hemisphereLights.value=xt.state.hemi,D.directionalShadowMap.value=xt.state.directionalShadowMap,D.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,D.spotShadowMap.value=xt.state.spotShadowMap,D.spotLightMatrix.value=xt.state.spotLightMatrix,D.spotLightMap.value=xt.state.spotLightMap,D.pointShadowMap.value=xt.state.pointShadowMap,D.pointShadowMatrix.value=xt.state.pointShadowMatrix),vt.currentProgram=I,vt.uniformsList=null,I}function ri(H){if(H.uniformsList===null){let ut=H.currentProgram.getUniforms();H.uniformsList=Vs.seqWithValue(ut.seq,H.uniforms)}return H.uniformsList}function xs(H,ut){let mt=ot.get(H);mt.outputColorSpace=ut.outputColorSpace,mt.batching=ut.batching,mt.instancing=ut.instancing,mt.instancingColor=ut.instancingColor,mt.skinning=ut.skinning,mt.morphTargets=ut.morphTargets,mt.morphNormals=ut.morphNormals,mt.morphColors=ut.morphColors,mt.morphTargetsCount=ut.morphTargetsCount,mt.numClippingPlanes=ut.numClippingPlanes,mt.numIntersection=ut.numClipIntersection,mt.vertexAlphas=ut.vertexAlphas,mt.vertexTangents=ut.vertexTangents,mt.toneMapping=ut.toneMapping}function pn(H,ut,mt,vt,xt){ut.isScene!==!0&&(ut=q),O.resetTextureUnits();let Gt=ut.fog,Zt=vt.isMeshStandardMaterial?ut.environment:null,qt=E===null?m.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:pi,ae=(vt.isMeshStandardMaterial?nt:L).get(vt.envMap||Zt),_=vt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,I=!!mt.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),D=!!mt.morphAttributes.position,X=!!mt.morphAttributes.normal,Y=!!mt.morphAttributes.color,G=Ni;vt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(G=m.toneMapping);let rt=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,lt=rt!==void 0?rt.length:0,Mt=ot.get(vt),Vt=g.state.lights;if(pt===!0&&(wt===!0||H!==w)){let we=H===w&&vt.id===T;Qt.setState(vt,H,we)}let Pt=!1;vt.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==Vt.state.version||Mt.outputColorSpace!==qt||xt.isBatchedMesh&&Mt.batching===!1||!xt.isBatchedMesh&&Mt.batching===!0||xt.isInstancedMesh&&Mt.instancing===!1||!xt.isInstancedMesh&&Mt.instancing===!0||xt.isSkinnedMesh&&Mt.skinning===!1||!xt.isSkinnedMesh&&Mt.skinning===!0||xt.isInstancedMesh&&Mt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Mt.instancingColor===!1&&xt.instanceColor!==null||Mt.envMap!==ae||vt.fog===!0&&Mt.fog!==Gt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Qt.numPlanes||Mt.numIntersection!==Qt.numIntersection)||Mt.vertexAlphas!==_||Mt.vertexTangents!==I||Mt.morphTargets!==D||Mt.morphNormals!==X||Mt.morphColors!==Y||Mt.toneMapping!==G||ht.isWebGL2===!0&&Mt.morphTargetsCount!==lt)&&(Pt=!0):(Pt=!0,Mt.__version=vt.version);let Yt=Mt.currentProgram;Pt===!0&&(Yt=bn(vt,ut,xt));let ue=!1,Ee=!1,ee=!1,oe=Yt.getUniforms(),be=Mt.uniforms;if($.useProgram(Yt.program)&&(ue=!0,Ee=!0,ee=!0),vt.id!==T&&(T=vt.id,Ee=!0),ue||w!==H){oe.setValue(R,"projectionMatrix",H.projectionMatrix),oe.setValue(R,"viewMatrix",H.matrixWorldInverse);let we=oe.map.cameraPosition;we!==void 0&&we.setValue(R,N.setFromMatrixPosition(H.matrixWorld)),ht.logarithmicDepthBuffer&&oe.setValue(R,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&oe.setValue(R,"isOrthographic",H.isOrthographicCamera===!0),w!==H&&(w=H,Ee=!0,ee=!0)}if(xt.isSkinnedMesh){oe.setOptional(R,xt,"bindMatrix"),oe.setOptional(R,xt,"bindMatrixInverse");let we=xt.skeleton;we&&(ht.floatVertexTextures?(we.boneTexture===null&&we.computeBoneTexture(),oe.setValue(R,"boneTexture",we.boneTexture,O)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}xt.isBatchedMesh&&(oe.setOptional(R,xt,"batchingTexture"),oe.setValue(R,"batchingTexture",xt._matricesTexture,O));let rn=mt.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0&&ht.isWebGL2===!0)&&he.update(xt,mt,Yt),(Ee||Mt.receiveShadow!==xt.receiveShadow)&&(Mt.receiveShadow=xt.receiveShadow,oe.setValue(R,"receiveShadow",xt.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(be.envMap.value=ae,be.flipEnvMap.value=ae.isCubeTexture&&ae.isRenderTargetTexture===!1?-1:1),Ee&&(oe.setValue(R,"toneMappingExposure",m.toneMappingExposure),Mt.needsLights&&Mi(be,ee),Gt&&vt.fog===!0&&kt.refreshFogUniforms(be,Gt),kt.refreshMaterialUniforms(be,vt,W,V,it),Vs.upload(R,ri(Mt),be,O)),vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(Vs.upload(R,ri(Mt),be,O),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&oe.setValue(R,"center",xt.center),oe.setValue(R,"modelViewMatrix",xt.modelViewMatrix),oe.setValue(R,"normalMatrix",xt.normalMatrix),oe.setValue(R,"modelMatrix",xt.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){let we=vt.uniformsGroups;for(let kn=0,Pn=we.length;kn<Pn;kn++)if(ht.isWebGL2){let ie=we[kn];st.update(ie,Yt),st.bind(ie,Yt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yt}function Mi(H,ut){H.ambientLightColor.needsUpdate=ut,H.lightProbe.needsUpdate=ut,H.directionalLights.needsUpdate=ut,H.directionalLightShadows.needsUpdate=ut,H.pointLights.needsUpdate=ut,H.pointLightShadows.needsUpdate=ut,H.spotLights.needsUpdate=ut,H.spotLightShadows.needsUpdate=ut,H.rectAreaLights.needsUpdate=ut,H.hemisphereLights.needsUpdate=ut}function ra(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(H,ut,mt){ot.get(H.texture).__webglTexture=ut,ot.get(H.depthTexture).__webglTexture=mt;let vt=ot.get(H);vt.__hasExternalTextures=!0,vt.__hasExternalTextures&&(vt.__autoAllocateDepthBuffer=mt===void 0,vt.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),vt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(H,ut){let mt=ot.get(H);mt.__webglFramebuffer=ut,mt.__useDefaultFramebuffer=ut===void 0},this.setRenderTarget=function(H,ut=0,mt=0){E=H,S=ut,C=mt;let vt=!0,xt=null,Gt=!1,Zt=!1;if(H){let ae=ot.get(H);ae.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(R.FRAMEBUFFER,null),vt=!1):ae.__webglFramebuffer===void 0?O.setupRenderTarget(H):ae.__hasExternalTextures&&O.rebindTextures(H,ot.get(H.texture).__webglTexture,ot.get(H.depthTexture).__webglTexture);let _=H.texture;(_.isData3DTexture||_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Zt=!0);let I=ot.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(I[ut])?xt=I[ut][mt]:xt=I[ut],Gt=!0):ht.isWebGL2&&H.samples>0&&O.useMultisampledRTT(H)===!1?xt=ot.get(H).__webglMultisampledFramebuffer:Array.isArray(I)?xt=I[mt]:xt=I,x.copy(H.viewport),A.copy(H.scissor),U=H.scissorTest}else x.copy(ft).multiplyScalar(W).floor(),A.copy(k).multiplyScalar(W).floor(),U=at;if($.bindFramebuffer(R.FRAMEBUFFER,xt)&&ht.drawBuffers&&vt&&$.drawBuffers(H,xt),$.viewport(x),$.scissor(A),$.setScissorTest(U),Gt){let ae=ot.get(H.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ae.__webglTexture,mt)}else if(Zt){let ae=ot.get(H.texture),_=ut||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,ae.__webglTexture,mt||0,_)}T=-1},this.readRenderTargetPixels=function(H,ut,mt,vt,xt,Gt,Zt){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=ot.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&Zt!==void 0&&(qt=qt[Zt]),qt){$.bindFramebuffer(R.FRAMEBUFFER,qt);try{let ae=H.texture,_=ae.format,I=ae.type;if(_!==vn&&Xt.convert(_)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let D=I===jn&&(tt.has("EXT_color_buffer_half_float")||ht.isWebGL2&&tt.has("EXT_color_buffer_float"));if(I!==Oi&&Xt.convert(I)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_TYPE)&&!(I===Li&&(ht.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!D){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=H.width-vt&&mt>=0&&mt<=H.height-xt&&R.readPixels(ut,mt,vt,xt,Xt.convert(_),Xt.convert(I),Gt)}finally{let ae=E!==null?ot.get(E).__webglFramebuffer:null;$.bindFramebuffer(R.FRAMEBUFFER,ae)}}},this.copyFramebufferToTexture=function(H,ut,mt=0){let vt=Math.pow(2,-mt),xt=Math.floor(ut.image.width*vt),Gt=Math.floor(ut.image.height*vt);O.setTexture2D(ut,0),R.copyTexSubImage2D(R.TEXTURE_2D,mt,0,0,H.x,H.y,xt,Gt),$.unbindTexture()},this.copyTextureToTexture=function(H,ut,mt,vt=0){let xt=ut.image.width,Gt=ut.image.height,Zt=Xt.convert(mt.format),qt=Xt.convert(mt.type);O.setTexture2D(mt,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,mt.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,mt.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,mt.unpackAlignment),ut.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,vt,H.x,H.y,xt,Gt,Zt,qt,ut.image.data):ut.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,vt,H.x,H.y,ut.mipmaps[0].width,ut.mipmaps[0].height,Zt,ut.mipmaps[0].data):R.texSubImage2D(R.TEXTURE_2D,vt,H.x,H.y,Zt,qt,ut.image),vt===0&&mt.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(H,ut,mt,vt,xt=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Gt=H.max.x-H.min.x+1,Zt=H.max.y-H.min.y+1,qt=H.max.z-H.min.z+1,ae=Xt.convert(vt.format),_=Xt.convert(vt.type),I;if(vt.isData3DTexture)O.setTexture3D(vt,0),I=R.TEXTURE_3D;else if(vt.isDataArrayTexture||vt.isCompressedArrayTexture)O.setTexture2DArray(vt,0),I=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,vt.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,vt.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,vt.unpackAlignment);let D=R.getParameter(R.UNPACK_ROW_LENGTH),X=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Y=R.getParameter(R.UNPACK_SKIP_PIXELS),G=R.getParameter(R.UNPACK_SKIP_ROWS),rt=R.getParameter(R.UNPACK_SKIP_IMAGES),lt=mt.isCompressedTexture?mt.mipmaps[xt]:mt.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,lt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,lt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,H.min.x),R.pixelStorei(R.UNPACK_SKIP_ROWS,H.min.y),R.pixelStorei(R.UNPACK_SKIP_IMAGES,H.min.z),mt.isDataTexture||mt.isData3DTexture?R.texSubImage3D(I,xt,ut.x,ut.y,ut.z,Gt,Zt,qt,ae,_,lt.data):mt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),R.compressedTexSubImage3D(I,xt,ut.x,ut.y,ut.z,Gt,Zt,qt,ae,lt.data)):R.texSubImage3D(I,xt,ut.x,ut.y,ut.z,Gt,Zt,qt,ae,_,lt),R.pixelStorei(R.UNPACK_ROW_LENGTH,D),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,X),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Y),R.pixelStorei(R.UNPACK_SKIP_ROWS,G),R.pixelStorei(R.UNPACK_SKIP_IMAGES,rt),xt===0&&vt.generateMipmaps&&R.generateMipmap(I),$.unbindTexture()},this.initTexture=function(H){H.isCubeTexture?O.setTextureCube(H,0):H.isData3DTexture?O.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?O.setTexture2DArray(H,0):O.setTexture2D(H,0),$.unbindTexture()},this.resetState=function(){S=0,C=0,E=null,$.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===cc?"display-p3":"srgb",e.unpackColorSpace=Le.workingColorSpace===po?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Xe?Qi:Vu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Qi?Xe:pi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Gl=class extends Tr{};Gl.prototype.isWebGL1Renderer=!0;var Ar=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Cr=class extends Tn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=an,h=an,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var io=class extends En{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new Ve,Su=new Ve,Da=[],Eu=new mi,Wx=new Ve,xr=new $e,yr=new es,Rr=class extends $e{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new io(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),Eu.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ns),yr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(i),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Su.multiplyMatrices(i,Ns),xr.matrixWorld=Su,xr.raycast(t,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,e.push(l)}Da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new io(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Zs=class extends Tn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var so=class n extends An{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new ct,h=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pr=class n extends An{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],v=0,y=[],g=i/2,p=0;b(),o===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(u,2));function b(){let M=new ct,S=new ct,C=0,E=(e-t)/i;for(let T=0;T<=r;T++){let w=[],x=T/r,A=x*(e-t)+t;for(let U=0;U<=s;U++){let B=U/s,P=B*l+a,z=Math.sin(P),V=Math.cos(P);S.x=A*z,S.y=-x*i+g,S.z=A*V,d.push(S.x,S.y,S.z),M.set(z,E,V).normalize(),f.push(M.x,M.y,M.z),u.push(B,1-x),w.push(v++)}y.push(w)}for(let T=0;T<s;T++)for(let w=0;w<r;w++){let x=y[w][T],A=y[w+1][T],U=y[w+1][T+1],B=y[w][T+1];h.push(x,A,B),h.push(A,U,B),C+=6}c.addGroup(p,C,0),p+=C}function m(M){let S=v,C=new pe,E=new ct,T=0,w=M===!0?t:e,x=M===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*x,0),f.push(0,x,0),u.push(.5,.5),v++;let A=v;for(let U=0;U<=s;U++){let P=U/s*l+a,z=Math.cos(P),V=Math.sin(P);E.x=w*V,E.y=g*x,E.z=w*z,d.push(E.x,E.y,E.z),f.push(0,x,0),C.x=z*.5+.5,C.y=V*.5*x+.5,u.push(C.x,C.y),v++}for(let U=0;U<s;U++){let B=S+U,P=A+U;M===!0?h.push(P,P+1,B):h.push(P+1,P,B),T+=3}c.addGroup(p,T,M===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wl=class n extends An{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let m=new ct,M=new ct,S=new ct;for(let C=0;C<e.length;C+=3)u(e[C+0],m),u(e[C+1],M),u(e[C+2],S),l(m,M,S,b)}function l(b,m,M,S){let C=S+1,E=[];for(let T=0;T<=C;T++){E[T]=[];let w=b.clone().lerp(M,T/C),x=m.clone().lerp(M,T/C),A=C-T;for(let U=0;U<=A;U++)U===0&&T===C?E[T][U]=w:E[T][U]=w.clone().lerp(x,U/A)}for(let T=0;T<C;T++)for(let w=0;w<2*(C-T)-1;w++){let x=Math.floor(w/2);w%2===0?(f(E[T][x+1]),f(E[T+1][x]),f(E[T][x])):(f(E[T][x+1]),f(E[T+1][x+1]),f(E[T+1][x]))}}function c(b){let m=new ct;for(let M=0;M<r.length;M+=3)m.x=r[M+0],m.y=r[M+1],m.z=r[M+2],m.normalize().multiplyScalar(b),r[M+0]=m.x,r[M+1]=m.y,r[M+2]=m.z}function h(){let b=new ct;for(let m=0;m<r.length;m+=3){b.x=r[m+0],b.y=r[m+1],b.z=r[m+2];let M=g(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;o.push(M,1-S)}v(),d()}function d(){for(let b=0;b<o.length;b+=6){let m=o[b+0],M=o[b+2],S=o[b+4],C=Math.max(m,M,S),E=Math.min(m,M,S);C>.9&&E<.1&&(m<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),S<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function u(b,m){let M=b*3;m.x=t[M+0],m.y=t[M+1],m.z=t[M+2]}function v(){let b=new ct,m=new ct,M=new ct,S=new ct,C=new pe,E=new pe,T=new pe;for(let w=0,x=0;w<r.length;w+=9,x+=6){b.set(r[w+0],r[w+1],r[w+2]),m.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),C.set(o[x+0],o[x+1]),E.set(o[x+2],o[x+3]),T.set(o[x+4],o[x+5]),S.copy(b).add(m).add(M).divideScalar(3);let A=g(S);y(C,x+0,b,A),y(E,x+2,m,A),y(T,x+4,M,A)}}function y(b,m,M,S){S<0&&b.x===1&&(o[m]=b.x-1),M.x===0&&M.z===0&&(o[m]=S/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Xx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ef(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,f,u;if(i&&(r=Jx(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let v=e;v<s;v+=e)d=n[v],f=n[v+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Ir(r,o,e,a,l,u,0),o}};function ef(n,t,e,i,s){let r,o;if(s===o1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Tu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Tu(r,n[r],n[r+1],o);return o&&go(o,o.next)&&(Ur(o),o=o.next),o}function ss(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(go(e,e.next)||We(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ir(n,t,e,i,s,r,o){if(!n)return;!o&&r&&e1(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Yx(n,i,s,r):qx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Ur(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=$x(ss(n),t,e),Ir(n,t,e,i,s,r,2)):o===2&&Zx(n,t,e,i,s,r):Ir(ss(n),t,e,i,s,r,1);break}}}function qx(n){let t=n.prev,e=n,i=n.next;if(We(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,u=a>l?a>c?a:c:l>c?l:c,v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=d&&v.y<=u&&zs(s,a,r,l,o,c,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Yx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(We(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=a<l?a<c?a:c:l<c?l:c,v=h<d?h<f?h:f:d<f?d:f,y=a>l?a>c?a:c:l>c?l:c,g=h>d?h>f?h:f:d>f?d:f,p=Xl(u,v,t,e,i),b=Xl(y,g,t,e,i),m=n.prevZ,M=n.nextZ;for(;m&&m.z>=p&&M&&M.z<=b;){if(m.x>=u&&m.x<=y&&m.y>=v&&m.y<=g&&m!==s&&m!==o&&zs(a,h,l,d,c,f,m.x,m.y)&&We(m.prev,m,m.next)>=0||(m=m.prevZ,M.x>=u&&M.x<=y&&M.y>=v&&M.y<=g&&M!==s&&M!==o&&zs(a,h,l,d,c,f,M.x,M.y)&&We(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;m&&m.z>=p;){if(m.x>=u&&m.x<=y&&m.y>=v&&m.y<=g&&m!==s&&m!==o&&zs(a,h,l,d,c,f,m.x,m.y)&&We(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;M&&M.z<=b;){if(M.x>=u&&M.x<=y&&M.y>=v&&M.y<=g&&M!==s&&M!==o&&zs(a,h,l,d,c,f,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function $x(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!go(s,r)&&nf(s,i,i.next,r)&&Lr(s,r)&&Lr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Ur(i),Ur(i.next),i=n=r),i=i.next}while(i!==n);return ss(i)}function Zx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s1(o,a)){let l=sf(o,a);o=ss(o,o.next),l=ss(l,l.next),Ir(o,t,e,i,s,r,0),Ir(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Jx(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=ef(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(i1(c));for(s.sort(jx),r=0;r<s.length;r++)e=Kx(s[r],e);return e}function jx(n,t){return n.x-t.x}function Kx(n,t){let e=Qx(n,t);if(!e)return t;let i=sf(e,n);return ss(i,i.next),ss(e,e.next)}function Qx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&zs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Lr(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&t1(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function t1(n,t){return We(n.prev,n,t.prev)<0&&We(t.next,n,n.next)<0}function e1(n,t,e,i){let s=n;do s.z===0&&(s.z=Xl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,n1(s)}function n1(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Xl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function i1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function zs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function s1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!r1(n,t)&&(Lr(n,t)&&Lr(t,n)&&a1(n,t)&&(We(n.prev,n,t.prev)||We(n,t.prev,t))||go(n,t)&&We(n.prev,n,n.next)>0&&We(t.prev,t,t.next)>0)}function We(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function go(n,t){return n.x===t.x&&n.y===t.y}function nf(n,t,e,i){let s=Oa(We(n,t,e)),r=Oa(We(n,t,i)),o=Oa(We(e,i,n)),a=Oa(We(e,i,t));return!!(s!==r&&o!==a||s===0&&Na(n,e,t)||r===0&&Na(n,i,t)||o===0&&Na(e,n,i)||a===0&&Na(e,t,i))}function Na(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Oa(n){return n>0?1:n<0?-1:0}function r1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&nf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Lr(n,t){return We(n.prev,n,n.next)<0?We(n,t,n.next)>=0&&We(n,n.prev,t)>=0:We(n,t,n.prev)<0||We(n,n.next,t)<0}function a1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function sf(n,t){let e=new ql(n.i,n.x,n.y),i=new ql(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Tu(n,t,e,i){let s=new ql(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ur(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ql(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function o1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ro=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Au(t),Cu(i,t);let o=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Cu(i,e[l]);let a=Xx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Au(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Cu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ao=class n extends Wl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var oo=class n extends An{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new ct,f=new ct,u=[],v=[],y=[],g=[];for(let p=0;p<=i;p++){let b=[],m=p/i,M=0;p===0&&o===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let C=S/e;d.x=-t*Math.cos(s+C*r)*Math.sin(o+m*a),d.y=t*Math.cos(o+m*a),d.z=t*Math.sin(s+C*r)*Math.sin(o+m*a),v.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(C+M,1-m),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let m=h[p][b+1],M=h[p][b],S=h[p+1][b],C=h[p+1][b+1];(p!==0||o>0)&&u.push(m,M,C),(p!==i-1||l<Math.PI)&&u.push(M,S,C)}this.setIndex(u),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dr=class extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gu,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function l1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Js=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends Js{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nh:r=t,a=2*e-i;break;case Oh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:o=t,l=2*i-e;break;case Oh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,v=(i-e)/(s-e),y=v*v,g=y*v,p=-f*g+2*f*y-f*v,b=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*v+1,m=(-1-u)*g+(1.5+u)*y+.5*v,M=u*g-u*y;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+b*o[c+S]+m*o[l+S]+M*o[d+S];return r}},$l=class extends Js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Zl=class extends Js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fa(e,this.TimeBufferType),this.values=Fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fa(t.times,Array),values:Fa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&l1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let v=0;v!==i;++v){let y=e[d+v];if(y!==e[f+v]||y!==e[u+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Ba;var rs=class extends Xn{};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=za;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Xn{};Jl.prototype.ValueTypeName="color";var jl=class extends Xn{};jl.prototype.ValueTypeName="number";var Kl=class extends Js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Nr=class extends Xn{InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.DefaultInterpolation=Ba;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Xn{};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=za;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends Xn{};Ql.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],v=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return v}return null}}},c1=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:c1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var wl=new Ve,Ru=new ct,Pu=new ct,co=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nc=class extends co{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=Xa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ho=class extends lo{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ic=class extends co{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new ic}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uc="\\[\\]\\.:\\/",h1=new RegExp("["+uc+"]","g"),fc="[^"+uc+"]",u1="[^"+uc.replace("\\.","")+"]",f1=/((?:WC+[\/:])*)/.source.replace("WC",fc),d1=/(WCOD+)?/.source.replace("WCOD",u1),p1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),m1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),g1=new RegExp("^"+f1+d1+p1+m1+"$"),x1=["material","materials","bones","map"],sc=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h1,"")}static parseTrackName(t){let e=g1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);x1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=sc;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var uo=class{constructor(t,e,i=0,s=1/0){this.ray=new Ja(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return rc(t,this,i,e),i.sort(Iu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)rc(t[s],this,i,e);return i.sort(Iu),i}};function Iu(n,t){return n.distance-t.distance}function rc(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)rc(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var kr=new ct;function Dn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;kr.copy(t),kr[i]=0,kr.normalize();let c=.5*o/(o+a),h=1-kr.angleTo(n)/l;return Math.sign(kr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var xo=class extends is{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new ct,l=new ct,c=new ct(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,u=h.length/6,v=new ct,y=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/u)){case 0:v.set(1,0,0),f[p+0]=Dn(v,l,"z","y",r,i),f[p+1]=1-Dn(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),f[p+0]=1-Dn(v,l,"z","y",r,i),f[p+1]=1-Dn(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),f[p+0]=1-Dn(v,l,"x","z",r,t),f[p+1]=Dn(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),f[p+0]=1-Dn(v,l,"x","z",r,t),f[p+1]=1-Dn(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),f[p+0]=1-Dn(v,l,"x","y",r,t),f[p+1]=1-Dn(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),f[p+0]=Dn(v,l,"x","y",r,t),f[p+1]=1-Dn(v,l,"y","x",r,e);break}}};var zr=n=>()=>(n=n*16807%2147483647)/2147483647,Ks=(n,t,e)=>{let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i},os=(n,t,e,i)=>{let s=new Zs(n);return s.wrapS=s.wrapT=ts,s.repeat.set(1/t,1/e),s.anisotropy=8,i&&(s.colorSpace=Xe),s},yo=(n,t,e)=>`hsl(${n} ${t}% ${e}%)`;function Br([n,t,e],i=!0){let s=zr(7),r=1024,o=1024,a=i?6:1,l=o/a,c=[],h=[],d=f=>{let u;return Ks(r,o,v=>{for(let y=0;y<a;y++){let g=i?y*397%r:0;for(let p of i?[g-r,g]:[0]){u=zr(1100+y*77),u(),u(),u();let b=i?(u()-.5)*9:0;v.save(),v.beginPath(),v.rect(p,y*l,r,l),v.clip(),v.fillStyle=f?"#a0a0a0":yo(n+(u()-.5)*4,t,e+b),v.fillRect(p,y*l,r,l);for(let m=0;m<90/a*3;m++){let M=y*l+u()*l,S=u()*6+1,C=u()*6;v.strokeStyle=f?`rgba(40,40,40,${.05+u()*.14})`:`hsl(${n-3} ${t}% ${e+b-8-u()*10}% / ${.08+u()*.2})`,v.lineWidth=.6+u()*1.8,v.beginPath();for(let E=0;E<=r;E+=32)v.lineTo(p+E,M+Math.sin(E/r*6.283+C)*S);v.stroke()}i&&(v.fillStyle=f?"#000":`hsl(${n} ${t}% ${e*.35}%)`,v.fillRect(p,y*l,r,1.6),v.fillRect(p,y*l,1.8,l)),v.restore()}}})};return{map:os(d(!1),i?1.9:1.2,i?1.08:1.2,!0),bump:os(d(!0),i?1.9:1.2,i?1.08:1.2)}}function Hr([n,t,e],i,s=1.2,r=!0){let o=zr(23),a=Ks(1024,1024,(l,c)=>{l.fillStyle=yo(n,t,e),l.fillRect(0,0,c,c);for(let h=0;h<46;h++){let d=e+(o()-.5)*14,f=o()*c,u=o()*c,v=80+o()*200,y=50+o()*100,g=o()*3;for(let p of[0,-c,c])for(let b of[0,-c,c]){l.save(),l.translate(f+p,u+b),l.rotate(g),l.scale(v,y);let m=l.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,`hsla(${n}, ${t}%, ${d}%, .34)`),m.addColorStop(.55,`hsla(${n}, ${t}%, ${d}%, .2)`),m.addColorStop(1,`hsla(${n}, ${t}%, ${d}%, 0)`),l.fillStyle=m,l.fillRect(-1,-1,2,2),l.restore()}}for(let h=0;h<26;h++){let d=o()*c,f=o()*c,u=.7+(o()-.5)*.7,v=.1+o()*.3,y=.7+o()*2.4,g=[[d,f]];for(let p=0;p<18;p++)u+=(o()-.5)*.75,d+=Math.cos(u)*36,f+=Math.sin(u)*36,g.push([d,f]);l.lineJoin="round";for(let[p,b]of[[4.5,.18],[2.4,.3],[1,.75]]){l.strokeStyle=i.replace("A",(v*b).toFixed(3)),l.lineWidth=y*p,l.beginPath();for(let m of g)l.lineTo(...m);l.stroke()}}r&&(l.fillStyle=`hsl(${n} ${t}% ${e*.72}% / .8)`,l.fillRect(0,0,c,2.5),l.fillRect(0,0,2.5,c))});return{map:os(a,s,s,!0)}}function dc([n,t,e],i=.6,s=.3){let r=zr(5),o=a=>Ks(512,512,l=>{for(let c=0;c<2;c++)for(let h=0;h<2;h++)l.fillStyle=a?"#ccc":yo(n,t,e+(r()-.5)*2.5),l.fillRect(h*256,c*256,256,256),l.fillStyle=a?"#000":yo(n,t,e*.82),l.fillRect(h*256,c*256,256,3*i/s),l.fillRect(h*256,c*256,3,256)});return{map:os(o(!1),i*2,s*2,!0),bump:os(o(!0),i*2,s*2)}}function af(n=1.5,t=40,e=2){let i=zr(31);return os(Ks(512,512,(s,r)=>{let o=Math.round(r/(e*2)),a=Ks(o,o,l=>{let c=l.createImageData(o,o);for(let h=0;h<o*o;h++){let d=128+(i()-.5)*t*.6;c.data.set([d,d,d,255],h*4)}l.putImageData(c,0,0)});s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high",s.drawImage(a,0,0,r,r)}),n,n)}function of(){return os(Ks(256,256,n=>{for(let t=0;t<32;t++)for(let e=0;e<32;e++){let i=(e+t)%2;n.fillStyle=i?"#c9c9c9":"#777",n.fillRect(e*8+(i?0:1),t*8+(i?1:0),7,7)}}),.14,.14)}var v1={spec:{name:"\u05DC\u05E4\u05D9 \u05D4\u05DE\u05E4\u05E8\u05D8",floor:()=>Hr([35,8,74],"hsl(30 8% 50% / A)",1.2),wall:15789543,ceil:16250611,tile:[30,6,62],wood:[22,30,20],fabric:14274496,fabric2:7827562,accent:11569738,cab:2302755,cab2:2302755,stone:[0,0,94],vein:"hsl(215 8% 48% / A)",handle:12096847,rug:13222066,frame:1447446,linen:10129282,door:2762533},light:{name:"\u05D8\u05D1\u05E2\u05D9 \u05D5\u05D1\u05D4\u05D9\u05E8",floor:()=>Br([31,34,60]),wall:15855336,ceil:16316404,tile:[40,8,84],wood:[30,36,52],fabric:13616824,fabric2:9276544,accent:11823434,cab:15328990,cab2:15328990,stone:[40,8,88],vein:"hsl(35 10% 55% / A)",handle:9077624,rug:14867663,frame:2829099,linen:14274752,door:15789542},dark:{name:"\u05D9\u05D5\u05E7\u05E8\u05D4 \u05DB\u05D4\u05D4",floor:()=>Br([24,24,25]),wall:12169896,ceil:15328734,tile:[30,5,32],wood:[22,34,22],fabric:14208443,fabric2:3947065,accent:11108415,cab:2302755,cab2:2302755,stone:[30,5,15],vein:"hsl(38 25% 72% / A)",handle:12884562,rug:10326918,frame:1447446,linen:7169372,door:2762533},white:{name:"\u05DE\u05D5\u05D3\u05E8\u05E0\u05D9 \u05DC\u05D1\u05DF",floor:()=>Hr([40,6,83],"hsl(30 8% 60% / A)",1.2),wall:16185076,ceil:16777215,tile:[0,0,91],wood:[33,28,44],fabric:10133664,fabric2:4146246,accent:3104098,cab:16250869,cab2:10190432,stone:[0,0,93],vein:"hsl(0 0% 50% / A)",handle:4934475,rug:14606301,frame:3815994,linen:12896969,door:16777215}},_1=.16,Ae={uGI:{value:null},uGS:{value:new pe(1,1)},uSky:{value:new ce},uLamp:{value:new ce},uSunB:{value:new ce},uReady:{value:0},uOpen:{value:0},uGI2:{value:null},uPh:{value:0},uB0:{value:new ct},uB1:{value:new ct},uBC:{value:new ct(0,-99,0)}},M1=de.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );",`if(uBC.y>-50.&&all(greaterThan(vWP,uB0-.3))&&all(lessThan(vWP,uB1+.3))){vec3 a=(uB1-vWP)/reflectVec,b=(uB0-vWP)/reflectVec,m=max(a,b);float t=min(min(m.x,m.y),m.z);reflectVec=normalize(vWP+reflectVec*max(t,0.)-uBC);}
vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );`);function b1(n){return n.onBeforeCompile=t=>{Object.assign(t.uniforms,Ae),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uvl;varying vec2 vL;varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=uvl;vWP=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vL;varying vec3 vWP;uniform vec3 uB0,uB1,uBC;uniform float uPh;uniform sampler2D uGI2;uniform sampler2D uGI;uniform vec2 uGS;uniform vec3 uSky,uLamp,uSunB;uniform float uReady,uOpen;`).replace("#include <envmap_physical_pars_fragment>",M1).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
{vec3 g=mix(vec3(.12,.12,.02),texture2D(uGI,(vL+.5)/uGS).rgb,uReady);if(uPh>.5){vec2 h=texture2D(uGI2,(vL+.5)/uGS).rg;g.x=h.x;g.y=h.y;}g.x+=uOpen;vec3 e=g.x*uSky+g.y*uLamp+g.z*uSunB;irradiance+=e;
#ifdef USE_ENVMAP
iblIrradiance=vec3(0.);
#endif
}`)},n.customProgramCacheKey=()=>"gi",n}var lf=(n,t,e)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>e!=n[r][1]>e&&t<(n[r][0]-n[s][0])*(e-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i},vo=class{constructor(){this.p=[],this.n=[],this.u=[],this.l=[]}quad(t,e,i,s,r,o,a,l,c,h,d,f,u){for(let[v,y,g]of[[t,o,h],[e,a,d],[i,l,f],[t,o,h],[i,l,f],[s,c,u]])this.p.push(v[0],v[1],v[2]),this.n.push(r[0],r[1],r[2]),this.u.push(y[0],y[1]),this.l.push(g[0],g[1])}mesh(t){let e=new An;return e.setAttribute("position",new Ne(this.p,3)),e.setAttribute("normal",new Ne(this.n,3)),e.setAttribute("uv",new Ne(this.u,2)),e.setAttribute("uvl",new Ne(this.l,2)),new $e(e,t)}},pc=class{constructor(){this.W=1024,this.x=0,this.y=0,this.row=0,this.g=[],this.pos=[],this.nor=[],this.alb=[],this.px=[]}grid(t,e,i,s,r,o=_1){let a=Math.hypot(...e),l=Math.hypot(...i),c=se(Math.round(a/o)+1,2,1e3),h=se(Math.round(l/o)+1,2,1e3);this.x+c>this.W&&(this.x=0,this.y+=this.row,this.row=0);let d=this.x,f=this.y;this.x+=c,this.row=Math.max(this.row,h),this.g.push([this.pos.length/3,c,h,d,f]);for(let u=0;u<h;u++)for(let v=0;v<c;v++){let y=se(v/(c-1),.02,.98),g=se(u/(h-1),.02,.98);for(let p=0;p<3;p++)this.pos.push(t[p]+e[p]*y+i[p]*g+s[p]*.015),this.nor.push(s[p]);this.alb.push(r)}return(u,v)=>[d+se(u,0,1)*(c-1),f+se(v,0,1)*(h-1)]}strip(t,e,i,s,r,o=.16){let a=t.length,l=[0];for(let v=0;v<a;v++){let y=t[v],g=t[(v+1)%a];l.push(l[v]+Math.hypot(g[0]-y[0],g[1]-y[1]))}let c=l[a],h=se(Math.round(c/o)+1,4,1e3),d=se(Math.round(s/o)+1,2,100);this.x+h>this.W&&(this.x=0,this.y+=this.row,this.row=0);let f=this.x,u=this.y;this.x+=h,this.row=Math.max(this.row,d),this.g.push([this.pos.length/3,h,d,f,u]);for(let v=0;v<d;v++)for(let y=0;y<h;y++){let g=y/(h-1)*c*.9999,p=0;for(;l[p+1]<g;)p++;let b=t[p],m=t[(p+1)%a],M=(g-l[p])/(l[p+1]-l[p]||1),S=e[p];this.pos.push(b[0]+(m[0]-b[0])*M+S[0]*.02,i+s*se(v/(d-1),.03,.97),b[1]+(m[1]-b[1])*M+S[1]*.02),this.nor.push(S[0],0,S[1]),this.alb.push(r)}return(v,y,g)=>[f+(l[v]+(l[v+1]-l[v])*y)/c*(h-1),u+g*(d-1)]}};function w1(n,t,e){let i=31.8*Math.PI/180,s=t*Math.PI/180,r=(n-12)*Math.PI/12,o=Math.asin(Math.sin(i)*Math.sin(s)+Math.cos(i)*Math.cos(s)*Math.cos(r)),a=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(i)-Math.tan(s)*Math.cos(i)),l=-Math.sin(a)*Math.cos(o),c=Math.cos(a)*Math.cos(o),h=e*Math.PI/180;return{v:[l*Math.cos(h)-c*Math.sin(h),Math.sin(o),l*Math.sin(h)+c*Math.cos(h)],alt:o}}var _o=class{constructor(t){this.mobile=matchMedia("(pointer:coarse)").matches;let e=this.r=new Tr({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(devicePixelRatio||1,2)),e.shadowMap.enabled=!0,e.shadowMap.type=ac,e.shadowMap.autoUpdate=!1,e.toneMapping=oc,this.scene=new Ar,this.cam=new un(68,1,.05,400),this.cam.rotation.order="YXZ",this.sun=new Or(16777215,1),this.sun.castShadow=!0;let i=this.mobile?2048:4096;this.sun.shadow.mapSize.set(i,i),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.018,this.scene.add(this.sun,this.sun.target),this.sky=new $e(new oo(180,32,20),new Mn({side:fn,depthWrite:!1,uniforms:{t:{value:new ce},b:{value:new ce},k:{value:1}},vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 t,b;uniform float k;void main(){vec3 d=normalize(v);float y=max(d.y,0.),a=atan(d.z,d.x);vec3 c=mix(b,t,pow(y,.55));float lum=dot(b,vec3(.33));float h1=.055+.02*sin(a*3.+1.)+.012*sin(a*7.)+.005*sin(a*19.);float h2=.028+.014*sin(a*4.+4.)+.007*sin(a*11.+2.)+.003*sin(a*31.);c=mix(c,mix(b,vec3(.34,.42,.5)*lum,.45),1.-smoothstep(h1-.002,h1+.002,d.y));c=mix(c,mix(b,vec3(.3,.36,.26)*lum,.7),1.-smoothstep(h2-.002,h2+.002,d.y));gl_FragColor=vec4(c*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.scene.add(this.sky),this.ground=new $e(new so(170,48),new Mn({uniforms:{q:{value:0},c:{value:new ce},f:{value:new ce}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 c,f;float n(vec2 q){return fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5);}float s(vec2 q){vec2 i=floor(q),u=fract(q);u=u*u*(3.-2.*u);return mix(mix(n(i),n(i+vec2(1,0)),u.x),mix(n(i+vec2(0,1)),n(i+vec2(1,1)),u.x),u.y);}uniform float q;void main(){if(q>.5){gl_FragColor=vec4(f,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
return;}float d=length(p);vec3 g=c*(.82+.2*s(p*.6)+.16*s(p*2.7));gl_FragColor=vec4(mix(g,f,smoothstep(20.,150.,d)*.85),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.ground.rotation.x=-Math.PI/2,this.ground.position.y=-.12,this.scene.add(this.ground),this.tree=new Rr(new ao(1,2),new Mn({uniforms:{c:{value:new ce},s:{value:new ct}},vertexShader:"varying vec3 n;varying float r;void main(){vec4 w=instanceMatrix*vec4(position,1.);float b=sin(w.x*5.)*sin(w.y*6.)*sin(w.z*5.);w.xyz+=normalize(position)*b*.16;n=normalize(position)+b*.4;r=fract(instanceMatrix[3].x*3.7);gl_Position=projectionMatrix*modelViewMatrix*w;}",fragmentShader:`varying vec3 n;varying float r;uniform vec3 c,s;void main(){float l=.42+.42*max(dot(normalize(n),s),0.)+.16*n.y;gl_FragColor=vec4(c*l*(.8+.4*r),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),160),this.tree.frustumCulled=!1,this.scene.add(this.tree),this.street=this.facade(),this.scene.add(this.street),this.style="light",this.hour=15,this.decl=0,this.lamps=!1,this.furn=!0,this.mode="walk",this.yaw=0,this.pitch=0,this.pos=[0,0],this.keys={},this.joy=[0,0],this.path=null,this.mats={},this.bakeId=0,this.orb={az:.7,el:.95,d:16,x:0,z:0},this.pm=new $s(e),this.envs={},this.onroom=()=>{},this.onbake=()=>{},this.dirty=2}facade(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");["#d9cdb9","#cfc8bd","#e0d6c4","#c9bfae"].forEach((o,a)=>{e.fillStyle=o,e.fillRect(a*256,0,256,512),e.fillStyle="#0002",e.fillRect(a*256,0,3,512);for(let l=0;l<4;l++)for(let c=0;c<3;c++){let h=a*256+26+c*76,d=28+l*98;e.fillStyle="#4a5358",e.fillRect(h,d,48,56),e.fillStyle="#a7b3b8",e.fillRect(h+3,d+3,20,50),e.fillStyle="#efe8da",e.fillRect(h-4,d+56,56,5),(c+l+a)%3===0&&(e.fillStyle="#b9ae9c",e.fillRect(h-10,d+44,68,24))}e.fillStyle="#5a5248",e.fillRect(a*256+14,424,228,88),e.fillStyle="#8c969a",e.fillRect(a*256+24,446,208,66),e.fillStyle=["#7d3a2c","#2f4a5a","#5b5a3a","#4a3a55"][a],e.fillRect(a*256+14,420,228,22)});let s=new Zs(t);s.colorSpace=Xe,s.wrapS=ts,s.anisotropy=8;let r=new $e(new zi(96,15),new Qn({map:s,side:xn}));return s.repeat.x=2,r.visible=!1,r}materials(){let t=v1[this.style],e=(f,u)=>b1(new Dr({shadowSide:xn,roughness:.8,envMapIntensity:1.15,...f,...u}));for(let f of Object.values(this.mats)){for(let u of["map","bumpMap"])f[u]?.dispose();f.dispose()}let i=t.floor(),s=Br(t.wood,!1),r=Hr(t.stone,t.vein,1.4,!1),o=dc(t.tile),a=Hr([t.tile[0],t.tile[1],t.tile[2]*.86],t.vein,.8),l=Br([24,12,15],!1),c=af(1.2,60,2),h=of(),d={side:xn};this.mats={floor:e({map:i.map,bumpMap:i.bump,bumpScale:.5,roughness:this.style==="white"?.22:.42}),floorTile:e({map:a.map,roughness:.3}),deck:e({map:dc([30,8,62],.6,.6).map,roughness:.8}),wall:e({color:t.wall,bumpMap:c,bumpScale:.25,roughness:.93}),wallExt:e({color:15130579,bumpMap:c,bumpScale:.8,roughness:.96}),wallTile:e({map:o.map,bumpMap:o.bump,bumpScale:.6,roughness:.22}),ceil:e({color:t.ceil,roughness:.97},d),beam:e({color:t.ceil,roughness:.97}),veneer:e({map:l.map,bumpMap:l.bump,bumpScale:.3,roughness:.48}),graphite:e({color:4869199,roughness:.7}),poche:new Qn({color:1842204}),poche2:new Qn({color:1842204}),skirt:e({color:t.door===2762533?2762533:16777215,roughness:.5}),door:e({color:t.door,roughness:.45}),frame:e({color:t.frame,roughness:.4,metalness:.5}),fabric:e({color:t.fabric,bumpMap:h,bumpScale:.9,roughness:.96}),fabric2:e({color:t.fabric2,bumpMap:h,bumpScale:.9,roughness:.95}),linen:e({color:t.linen,bumpMap:h,bumpScale:.5,roughness:.95}),rug:e({color:t.rug,bumpMap:h,bumpScale:2,roughness:1}),accent:e({color:t.accent,roughness:.8}),wood:e({map:s.map,bumpMap:s.bump,bumpScale:.25,roughness:.5}),cab:e({color:t.cab,roughness:.42}),cab2:e({color:t.cab2,roughness:.42}),stone:e({map:r.map,roughness:.18}),metal:e({color:2500394,roughness:.42,metalness:.6}),handle:e({color:t.handle,roughness:.26,metalness:1}),white:e({color:15987180,roughness:.9}),ceramic:e({color:16514042,roughness:.08}),screen:e({color:658189,roughness:.12}),mirror:e({color:15265006,roughness:.02,metalness:1}),shade:e({color:16050904,roughness:.9,emissive:16767392,emissiveIntensity:0}),leaf:e({color:6124870,roughness:.7},d),moss:e({color:6714703,bumpMap:c,bumpScale:3,roughness:1}),glass:new Dr({color:14675694,transparent:!0,opacity:.13,roughness:.03,metalness:.1,depthWrite:!1}),bulb:new Qn({color:16777215})},this.applySun(!0)}build(t,e){this.plan=t;let i=this.Q=Ei(t),s=t.h,r=this.A=new pc,o={},a=x=>o[x]||(o[x]=new vo),l=[],c=hr(t),h=[];this.root&&(this.scene.remove(this.root),this.root.traverse(x=>x.geometry?.dispose())),this.beam=null,this.cutM=null,this.rb=null,Ae.uBC.value.y=-99,this.root=new Ui,this.scene.add(this.root),this.envs={};let d=(x,A)=>{let U=i.at(x,A);return U<0?-1:i.solid[U]?-2:i.zone[U]},f=x=>i.zones[x]?.type,u=new Uint8Array(i.N),v=new Set(i.rooms.filter(x=>i.zones.slice(x.z0,x.z1).every(A=>A.type==="balcony")).map(x=>x.reg));for(let x=0;x<i.N;x++)u[x]=i.solid[x]||i.reg[x]>1&&!v.has(i.reg[x])?1:0;this.cover=u;let y=(x,A,U,B,P,z,V,W)=>l.push(x,A,U,B,P,z,V,W,0),g=(x,A,U,B,P,z,V,W,j,Q={})=>{let ft=(it,yt,Tt)=>[A+B*it*z/2-P*yt*V/2,Tt,U+P*it*z/2+B*yt*V/2],k=a(x),at=Q.alb??.5,J=j-W,pt=[[[1,1],[1,-1],[B,0,P],V],[[-1,-1],[-1,1],[-B,0,-P],V],[[-1,1],[1,1],[-P,0,B],z],[[1,-1],[-1,-1],[P,0,-B],z]],wt=Q.step||.3;pt.forEach(([it,yt,Tt,N],q)=>{if(Q.skip?.includes(q))return;let F=ft(...it,W),R=ft(...yt,W),et=ft(...yt,j),tt=ft(...it,j),ht=r.grid(F,[R[0]-F[0],0,R[2]-F[2]],[0,J,0],Tt,at,wt),$=J>N,_t=(ot,O)=>$?[O,ot]:[ot,O];k.quad(F,R,et,tt,Tt,_t(0,0),_t(N,0),_t(N,J),_t(0,J),ht(0,0),ht(1,0),ht(1,1),ht(0,1))});for(let[it,yt]of[[j,1],[W,-1]]){if(yt<0&&W<.02)continue;let Tt=yt>0?[ft(-1,1,it),ft(1,1,it),ft(1,-1,it),ft(-1,-1,it)]:[ft(-1,-1,it),ft(1,-1,it),ft(1,1,it),ft(-1,1,it)],N=[0,yt,0],q=r.grid(Tt[0],Tt[1].map((F,R)=>F-Tt[0][R]),Tt[3].map((F,R)=>F-Tt[0][R]),N,at,wt);k.quad(...Tt,N,[0,0],[z,0],[z,V],[0,V],q(0,0),q(1,0),q(1,1),q(0,1))}};this.leaves=[];for(let x of t.walls){let A=Ue(x),U=c[x.id],B=-U.e0,P=A.L+U.e1,z=zn(t,x),V=x.t/2,W=(k,at,J)=>[x.x1+A.ux*k+A.nx*at,J,x.y1+A.uy*k+A.ny*at],j=[],Q=B;for(let k of z)j.push([Q,k.a,0,s]),k.lo>.02&&j.push([k.a,k.b,0,k.lo]),k.hi<s-.02&&j.push([k.a,k.b,k.hi,s]),Q=k.b;j.push([Q,P,0,s]);for(let[k,at,J,pt]of j)if(at-k>.005){let wt=W((k+at)/2,0,0);y(wt[0],wt[2],A.ux,A.uy,(at-k)/2,V,J,pt);let it=[W(k,V,pt),W(at,V,pt),W(at,-V,pt),W(k,-V,pt)];if(s>3&&J<2.65&&pt>2.66){let yt=Tt=>[Tt[0],2.655,Tt[2]];a("poche2").quad(...it.map(yt),[0,1,0],...Array(8).fill([0,0]))}pt>s-.01&&a("poche").quad(...it,[0,1,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0])}for(let k of[1,-1]){let at=[A.nx*k,0,A.ny*k],J=r.grid(W(B,V*k,0),[A.ux*(P-B),0,A.uy*(P-B)],[0,s,0],at,.75),pt=(it,yt)=>J((it-B)/(P-B),yt/s),wt=it=>{let yt=W(it,k*(V+i.c*1.6),0),Tt=d(yt[0],yt[2]);return Tt===-1?"wallExt":Tt===-2?null:f(Tt)==="bath"?"wallTile":f(Tt)==="balcony"?"wallExt":"wall"};for(let[it,yt,Tt,N]of j){if(yt-it<.005)continue;let q=[],F=Math.max(1,Math.ceil((yt-it)/.05));for(let R=0;R<F;R++){let et=it+(yt-it)*R/F,tt=it+(yt-it)*(R+1)/F,ht=wt((et+tt)/2),$=q[q.length-1];$&&($.t===ht||!ht)?$.b=tt:$&&!$.t?($.t=ht,$.b=tt):q.push({a:et,b:tt,t:ht})}for(let R of q){let et=W(R.a,k*V,Tt),tt=W(R.b,k*V,Tt),ht=L=>[L[0],N,L[2]],$=[et,tt,ht(tt),ht(et)],_t=[[R.a,Tt],[R.b,Tt],[R.b,N],[R.a,N]],ot=[pt(R.a,Tt),pt(R.b,Tt),pt(R.b,N),pt(R.a,N)],O=R.t||"wall";if(k>0?a(O).quad(...$,at,..._t,...ot):a(O).quad($[1],$[0],$[3],$[2],at,_t[1],_t[0],_t[3],_t[2],ot[1],ot[0],ot[3],ot[2]),Tt===0&&O==="wall"){let L=k*(V+.012),nt=[W(R.a,L,0),W(R.b,L,0),W(R.b,L,.075),W(R.a,L,.075)],St=[W(R.a,L,.075),W(R.b,L,.075),W(R.b,k*V,.075),W(R.a,k*V,.075)],At=pt(R.a,.12),bt=pt(R.b,.12),zt=(kt,Bt)=>k>0?a("skirt").quad(...kt,Bt,..._t,At,bt,bt,At):a("skirt").quad(kt[1],kt[0],kt[3],kt[2],Bt,_t[1],_t[0],_t[3],_t[2],bt,At,At,bt);zt(nt,at),zt(St,at)}}}}let ft=(k,at,J,pt,wt)=>{let it=W(k,-V*at,J),yt=W(k,V*at,J),Tt=[A.ux*at,0,A.uy*at],N=[yt,it,[it[0],pt,it[2]],[yt[0],pt,yt[2]]],q=r.grid(N[0],[N[1][0]-N[0][0],0,N[1][2]-N[0][2]],[0,pt-J,0],Tt,.75);a(wt).quad(...N,Tt,[0,J],[x.t,J],[x.t,pt],[0,pt],q(0,0),q(1,0),q(1,1),q(0,1))};ft(B,-1,0,s,"wall"),ft(P,1,0,s,"wall");for(let k of z){ft(k.a,1,k.lo,k.hi,"wall"),ft(k.b,-1,k.lo,k.hi,"wall");let at=k.b-k.a,J=W((k.a+k.b)/2,0,0),pt=(it,yt,Tt)=>{let N=yt?[W(k.a,V,it),W(k.b,V,it),W(k.b,-V,it),W(k.a,-V,it)]:[W(k.a,-V,it),W(k.b,-V,it),W(k.b,V,it),W(k.a,V,it)],q=r.grid(N[0],N[1].map((F,R)=>F-N[0][R]),N[3].map((F,R)=>F-N[0][R]),[0,yt?1:-1,0],.7);a(Tt).quad(...N,[0,yt?1:-1,0],[0,0],[at,0],[at,x.t],[0,x.t],q(0,0),q(1,0),q(1,1),q(0,1))};k.hi<s-.02&&pt(k.hi,!1,"wall"),k.lo>.02&&pt(k.lo,!0,"stone");let wt=(it,yt,Tt,N,q,F="frame",R=0)=>{let et=W((it+yt)/2,R,0);g(F,et[0],et[2],A.ux,A.uy,yt-it,q,Tt,N,{step:.6})};if(k.o.type==="window"||k.o.type==="slide"){wt(k.a,k.a+.05,k.lo,k.hi,.07),wt(k.b-.05,k.b,k.lo,k.hi,.07),wt(k.a+.05,k.b-.05,k.hi-.05,k.hi,.07),wt(k.a+.05,k.b-.05,k.lo,k.lo+(k.o.type==="slide"?.025:.05),.07);let yt=Math.max(1,Math.round(at/(k.o.type==="slide"?1.3:1.05)));for(let N=1;N<yt;N++){let q=k.a+at*N/yt;wt(q-.028,q+.028,k.lo,k.hi,.055)}let Tt=new $e(new zi(at-.06,k.hi-k.lo-.06),this.mats.glass||(this.materials(),this.mats.glass));Tt.position.set(J[0],(k.lo+k.hi)/2,J[2]),Tt.rotation.y=-Math.atan2(A.uy,A.ux),Tt.userData.k="glass",h.push(Tt)}if(k.o.type==="gdoor"){wt(k.a,k.a+.05,0,k.hi,.08),wt(k.b-.05,k.b,0,k.hi,.08),wt(k.a+.05,k.b-.05,k.hi-.05,k.hi,.08);let yt=k.o.flip?k.b-.05:k.a+.05,Tt=k.o.side?1:-1,N=at-2*.05,q=W(yt,0,0),F=A.nx*Tt,R=A.ny*Tt,et=[q[0]+F*N/2,q[2]+R*N/2];for(let[ht,$,_t,ot]of[[0,.05,.01,k.hi-.05],[N-.05,N,.01,k.hi-.05],[.05,N-.05,.01,.1],[.05,N-.05,k.hi-.05-.05,k.hi-.05]]){let O=(ht+$)/2;g("frame",q[0]+F*O,q[2]+R*O,F,R,$-ht,.045,_t,ot,{step:.6})}g("handle",q[0]+F*(N-.13),q[2]+R*(N-.13),F,R,.03,.14,.8,1.7,{step:.6});let tt=new $e(new zi(N-.1,k.hi-.15),this.mats.glass||(this.materials(),this.mats.glass));tt.position.set(et[0],k.hi/2,et[1]),tt.rotation.y=-Math.atan2(R,F),tt.userData.k="glass",h.push(tt)}if(k.o.type==="door"){let yt=x.t+.03;wt(k.a,k.a+.04,0,k.hi,yt,"door"),wt(k.b-.04,k.b,0,k.hi,yt,"door"),wt(k.a+.04,k.b-.04,k.hi-.04,k.hi,yt,"door");let Tt=k.o.flip?k.b-.04:k.a+.04,N=k.o.side?1:-1,q=at-2*.04-.01,F=k.o.flip?-1:1,R=W(Tt,N*(V+.01),0),et=86*Math.PI/180,tt=A.ux*F*Math.cos(et)+A.nx*N*Math.sin(et),ht=A.uy*F*Math.cos(et)+A.ny*N*Math.sin(et),$=[R[0]+tt*q/2,R[2]+ht*q/2];g("door",$[0],$[1],tt,ht,q,.042,.008,k.hi-.04-.005,{step:.4});for(let _t of[1,-1])g("handle",R[0]+tt*(q-.1)-ht*_t*.05,R[2]+ht*(q-.1)+tt*_t*.05,tt,ht,.12,.016,1.02,1.04,{step:1})}}}for(let x of t.boxes||[]){let A=x.x+x.w/2,U=x.y+x.d/2,B=x.lo<.1,P=Math.min(x.hi,s);g(B?"wall":"beam",A,U,1,0,x.w,x.d,x.lo,P,{alb:.75,step:.16}),y(A,U,1,0,x.w/2,x.d/2,x.lo,P),B&&s>3&&a("poche2").quad([x.x,2.655,x.y+x.d],[x.x+x.w,2.655,x.y+x.d],[x.x+x.w,2.655,x.y],[x.x,2.655,x.y],[0,1,0],...Array(8).fill([0,0])),B&&a("poche").quad([x.x,P+.002,x.y+x.d],[x.x+x.w,P+.002,x.y+x.d],[x.x+x.w,P+.002,x.y],[x.x,P+.002,x.y],[0,1,0],...Array(8).fill([0,0]))}let p=(x,A)=>{let U=new Uint8Array(i.N);for(let B=0;B<i.ny;B++)for(let P=0;P<i.nx;P++){let z=B*i.nx+P;if(U[z]||!x(z))continue;let V=P;for(;V+1<i.nx&&!U[z+V+1-P]&&x(z+V+1-P);)V++;let W=B;for(;W+1<i.ny;W++){let j=!0;for(let Q=P;Q<=V;Q++){let ft=(W+1)*i.nx+Q;if(U[ft]||!x(ft)){j=!1;break}}if(!j)break}for(let j=B;j<=W;j++)for(let Q=P;Q<=V;Q++)U[j*i.nx+Q]=1;A(i.x0+P*i.c,i.y0+B*i.c,i.x0+(V+1)*i.c,i.y0+(W+1)*i.c)}},b=(x,A,U,B,P)=>{let z=1e9,V=1e9,W=-1e9,j=-1e9,Q=[];if(p(x,(...J)=>{Q.push(J),z=Math.min(z,J[0]),V=Math.min(V,J[1]),W=Math.max(W,J[2]),j=Math.max(j,J[3])}),!Q.length)return;let ft=[0,B?1:-1,0],k=r.grid([z,U,V],[W-z,0,0],[0,0,j-V],ft,P),at=(J,pt)=>k((J-z)/(W-z),(pt-V)/(j-V));for(let[J,pt,wt,it]of Q){let yt=B?[[J,it],[wt,it],[wt,pt],[J,pt]]:[[J,pt],[wt,pt],[wt,it],[J,it]];a(A).quad(...yt.map(Tt=>[Tt[0],U,Tt[1]]),ft,...yt,...yt.map(Tt=>at(...Tt)))}};for(let x of i.rooms){let A=i.zones[x.z0].type;b(U=>i.grown[U]===x.reg&&u[U]|v.has(x.reg),A==="bath"?"floorTile":A==="balcony"?"deck":"floor",0,!0,.42)}b(x=>u[x],"ceil",s,!1,.85);{let x=new vo,A=.06;p(U=>u[U],(U,B,P,z)=>{U-=A,B-=A,P+=A,z+=A,x.quad([U,s+.02,B],[P,s+.02,B],[P,s+.02,z],[U,s+.02,z],[0,1,0],...Array(8).fill([0,0]))}),this.roof=x.mesh(new Qn({colorWrite:!1,depthWrite:!1,side:xn,shadowSide:xn})),this.roof.castShadow=!0,this.roof.userData.k="glassroof",this.root.add(this.roof)}let m=[];for(let[x,A]of i.zones.entries()){if(A.type==="balcony"||A.area<1)continue;let U=se(Math.round(A.area/5.5),1,8),B=[],P=i.dist0;for(let z=0;z<U;z++){let V=-1,W=-1;for(let Q=0;Q<i.N;Q+=2){if(i.zone[Q]!==x)continue;let ft=i.pos(Q),k=Math.min(P[Q],1.1);for(let at of B)k=Math.min(k,Math.hypot(at[0]-ft[0],at[1]-ft[1])*.5);k>W+1e-6&&(W=k,V=Q)}if(V<0||W<.3)break;let j=i.pos(V);B.push(j),m.push([j[0],s-.03,j[1]])}}this.F=this.furn?t.items?ha(t):th(t,i):{items:[],busy:i.solid};let M=Uint8Array.from(i.block);for(let x of this.F.items){let{x:A,z:U,ux:B,uz:P,P:z}=x;for(let V of z.p){if(V[0]==="p"){this.poly(a(V[4]),r,V,(yt,Tt)=>[A+B*yt-P*Tt,U+P*yt+B*Tt],y,z.flat);continue}let[W,j,Q,ft,k,at,J,pt]=V,wt=A+B*j-P*ft,it=U+P*j+B*ft;if(W==="b")g(pt,wt,it,B,P,k,J,Q,Q+at,{step:.3}),pt!=="glass"&&Math.min(k,J)>.04&&y(wt,it,B,P,k/2,J/2,Q,Q+at);else if(W==="l"){let yt=J+(x.k==="greenwall"?Math.atan2(P,B):0),Tt=V[8]||1,N=Math.cos(yt)*.28*Tt,q=Math.sin(yt)*.28*Tt,F=[wt,Q,it],R=[wt+N*.5,Q+at*.65,it+q*.5],et=[wt+N,Q+at*(.8+.2*Math.sin(yt*3)),it+q],tt=-Math.sin(yt)*k/2,ht=Math.cos(yt)*k/2,$=r.grid([wt,Q+.3,it],[N,0,q],[0,at*.6,0],[0,1,0],.2,.4),_t=[Math.cos(yt)*.4,.9,Math.sin(yt)*.4],ot=(O,L)=>[O[0]+tt*L,O[1],O[2]+ht*L];a("leaf").quad(ot(F,.15),ot(F,-.15),ot(R,-1),ot(R,1),_t,[0,0],[1,0],[1,1],[0,1],$(0,0),$(0,0),$(.5,.5),$(.5,.5)),a("leaf").quad(ot(R,1),ot(R,-1),ot(et,-.08),ot(et,.08),_t,[0,0],[1,0],[1,1],[0,1],$(.5,.5),$(.5,.5),$(1,1),$(1,1))}else{let yt=W==="r"?new xo(k,at,J,3,Math.min(k,at,J)*.32>.06?.055:Math.min(k,at,J)*.32):new Pr(k/2,k/2*(pt==="shade"?1.2:1),at,28).toNonIndexed(),Tt=yt.attributes.position,N=yt.attributes.normal,q=a(pt),F=(tt,ht,$)=>[wt+B*tt-P*$,Q+at/2+ht,it+P*tt+B*$],R={},et=tt=>R[tt]||(R[tt]=(()=>{let ht=tt%2?-1:1,$=tt>>1,_t=k/2,ot=at/2,O=J/2,L=$===0?F(ht*_t,-ot,-O):$===1?F(-_t,ht*ot,-O):F(-_t,-ot,ht*O),nt=$===0?[-P*J,0,B*J]:[B*k,0,P*k],St=$===1?[-P*J,0,B*J]:[0,at,0],At=$===0?[B*ht,0,P*ht]:$===1?[0,ht,0]:[-P*ht,0,B*ht];return r.grid(L,nt,St,At,.5,.25)})());for(let tt=0;tt<Tt.count;tt+=3){let ht=[0,1,2].map(L=>[N.getX(tt+L),N.getY(tt+L),N.getZ(tt+L)]),$=[0,1,2].map(L=>ht[0][L]+ht[1][L]+ht[2][L]),_t=$.map(Math.abs),ot=_t[1]>=_t[0]&&_t[1]>=_t[2]?1:_t[0]>=_t[2]?0:2,O=et(ot*2+($[ot]<0?1:0));for(let L=0;L<3;L++){let nt=Tt.getX(tt+L),St=Tt.getY(tt+L),At=Tt.getZ(tt+L),bt=ht[L];q.p.push(...F(nt,St,At)),q.n.push(B*bt[0]-P*bt[2],bt[1],P*bt[0]+B*bt[2]),q.u.push(...ot===0?[At,St]:ot===1?[nt,At]:[nt,St]),q.l.push(...ot===0?O(At/J+.5,St/at+.5):ot===1?O(nt/k+.5,At/J+.5):O(nt/k+.5,St/at+.5))}}yt.dispose(),Math.min(k,J)>.08&&y(wt,it,B,P,k*(W==="c"?.42:.49),J*(W==="c"?.42:.49),Q+.01,Q+at-.01)}}if(z.pend){m.push([A,1.72,U]);for(let V of[-.45,.45]){let W=A+B*V,j=U+P*V;g("metal",W,j,1,0,.006,.006,1.98,s,{step:2}),g("metal",W,j,B,P,.1,.1,1.78,1.98,{step:1})}}if(!z.flat)for(let V of z.p){let W=V[0]==="p",j=V[2],Q=W?V[3]:V[5];if(j>1.7||j+Q<.12||V[0]==="l")continue;let ft=W?V[1]:[[-1,-1],[1,-1],[1,1],[-1,1]].map(it=>[V[1]+it[0]*V[4]/2,V[3]+it[1]*V[6]/2]),k=ft.map(([it,yt])=>[A+B*it-P*yt,U+P*it+B*yt]),at=Math.min(...k.map(it=>it[0])),J=Math.max(...k.map(it=>it[0])),pt=Math.min(...k.map(it=>it[1])),wt=Math.max(...k.map(it=>it[1]));for(let it=pt+i.c/2;it<wt;it+=i.c)for(let yt=at+i.c/2;yt<J;yt+=i.c)if(lf(k,yt,it)){let Tt=i.at(yt,it);Tt>=0&&(M[Tt]=1)}}if(!z.flat&&!t.items){let V=Math.ceil(z.w/i.c),W=Math.ceil(z.d/i.c);for(let j=0;j<=W;j++)for(let Q=0;Q<=V;Q++){let ft=(Q/V-.5)*z.w,k=(j/W-.5)*z.d,at=i.at(A+B*ft-P*k,U+P*ft+B*k);at>=0&&(M[at]=1)}}}for(let x=0;x<i.N;x++)i.reg[x]===1&&(M[x]=1);this.clear=ur(i,x=>M[x]),this.lampPos=m,this.mats.wall||this.materials();for(let[x,A]of Object.entries(o)){let U=A.mesh(this.mats[x]);U.userData.k=x,U.castShadow=x!=="glass"&&x!=="poche"&&x!=="poche2",U.receiveShadow=!0,this.root.add(U),x==="ceil"&&(this.ceil=U),x==="beam"&&(this.beam=U),x==="poche2"&&(this.cutM=U)}for(let x of h)this.root.add(x);let S=new Rr(new Pr(.045,.045,.012,20),this.mats.bulb,m.length||1),C=new Ve;m.forEach((x,A)=>S.setMatrixAt(A,C.makeTranslation(x[0],x[1]>s-.1?s-.006:1.775,x[2]))),S.count=m.length,S.userData.k="bulb",this.spots=S,this.root.add(S);let E=Math.max(1,r.y+r.row);Ae.uGS.value.set(r.W,E),Ae.uReady.value=0,this.lm=new Float32Array(r.W*E*4),Ae.uGI.value?.dispose();let T=Ae.uGI.value=new Cr(new Uint16Array(r.W*E*4),r.W,E,vn,jn);T.minFilter=T.magFilter=on,T.needsUpdate=!0,Ae.uGI2.value?.dispose();let w=Ae.uGI2.value=new Cr(new Uint16Array(r.W*E*4),r.W,E,vn,jn);w.minFilter=w.magFilter=on,w.needsUpdate=!0,this.cx=i.x0+i.nx*i.c/2,this.cz=i.y0+i.ny*i.c/2,this.rad=Math.hypot(i.nx,i.ny)*i.c/2,this.orb.x=this.cx,this.orb.z=this.cz;{let x=new Ve,A=new Kn,U=i.nx*i.c/2,B=i.ny*i.c/2,P=0,z=W=>{let j=Math.sin(W*91.7)*4375.5;return j-Math.floor(j)};for(let W=0;W<32;W++){let j=W/32*6.283+z(W)*.15,Q=5+z(W+50)*16,ft=this.cx+Math.cos(j)*(U*1.3+Q),k=this.cz+Math.sin(j)*(B*1.3+Q),at=1.3+z(W+90)*2.6;for(let J=0;J<5;J++){let pt=at*(.36+.22*z(W*5+J));x.compose(new ct(ft+(z(W*7+J)-.5)*at*.8,at*(.35+.16*J),k+(z(W*9+J)-.5)*at*.8),A,new ct(pt,pt*.85,pt)),this.tree.setMatrixAt(P++,x)}}this.tree.instanceMatrix.needsUpdate=!0;let V=t.env==="street";this.tree.visible=!V,this.street.visible=V;{let W=(t.face||0)*Math.PI/180,j=Math.abs(Math.cos(W))*i.nx*i.c/2+Math.abs(Math.sin(W))*i.ny*i.c/2+11;this.street.position.set(this.cx+Math.cos(W)*j,7.35,this.cz+Math.sin(W)*j),this.street.rotation.y=-W-Math.PI/2}this.ground.position.x=this.cx,this.ground.position.z=this.cz}e||(this.orb.d=this.rad*2.35,this.orbNew=!0,this.spawn(),this.mode==="orbit"&&this.home()),this.bakeInit={box:new Float32Array(l),nb:l.length/9,x0:i.x0,z0:i.y0,x1:i.x0+i.nx*i.c,z1:i.y0+i.ny*i.c,h:s,n:r.pos.length/3,pos:new Float32Array(r.pos),nor:new Float32Array(r.nor),alb:new Float32Array(r.alb),fine:!this.mobile,lamps:m,cover:u,nx:i.nx,nz:i.ny,c:i.c,grids:r.g.map(x=>x.slice(0,3))},this.applySun(!1),this.bake(!0),this.setMode(this.mode)}poly(t,e,i,s,r,o){let a=i[1].map(x=>s(x[0],x[1])),l=0,c=i[2],h=i[3],d=Math.min(i[5]||0,h*.45),f=a.length;for(let x=0;x<f;x++){let A=(x+1)%f;l+=a[x][0]*a[A][1]-a[A][0]*a[x][1]}l<0&&a.reverse();let u=a.map((x,A)=>{let U=a[(A+1)%f],B=Math.hypot(U[0]-x[0],U[1]-x[1])||1;return[(U[1]-x[1])/B,-(U[0]-x[0])/B,B]}),v=a.map((x,A)=>{let U=u[(A+f-1)%f],B=u[A];if(U[0]*B[0]+U[1]*B[1]<.5)return null;let z=U[0]+B[0],V=U[1]+B[1],W=Math.hypot(z,V);return[z/W,V/W]}),y=a.map((x,A)=>{let U=u[(A+f-1)%f],B=u[A],P=U[0]+B[0],z=U[1]+B[1],V=Math.hypot(P,z)||1,W=d/Math.max(.4,V/2);return[x[0]-P/V*W,x[1]-z/V*W]}),g=c+h-d,p=c+h,b=0,m=e.strip(a,u,c,h,.5);for(let x=0;x<f;x++){let A=(x+1)%f,U=u[x],B=a[x],P=a[A],z=v[x]||U,V=v[A]||U,W=(ft,k)=>m(x,ft,k),j=(ft,k,at,J)=>{for(let pt of[0,2,1,0,3,2])t.p.push(...ft[pt]),t.n.push(...k[pt]),t.u.push(...at[pt]),t.l.push(...J[pt])},Q=.7071;j([[B[0],c,B[1]],[P[0],c,P[1]],[P[0],g,P[1]],[B[0],g,B[1]]],[[z[0],0,z[1]],[V[0],0,V[1]],[V[0],.15,V[1]],[z[0],.15,z[1]]],[[b,c],[b+U[2],c],[b+U[2],g],[b,g]],[W(0,0),W(1,0),W(1,1),W(0,1)]),d&&j([[B[0],g,B[1]],[P[0],g,P[1]],[y[A][0],p,y[A][1]],[y[x][0],p,y[x][1]]],[[z[0],.15,z[1]],[V[0],.15,V[1]],[V[0]*.2,1,V[1]*.2],[z[0]*.2,1,z[1]*.2]],[[b,g],[b+U[2],g],[b+U[2],p],[b,p]],[W(0,.8),W(1,.8),W(1,1),W(0,1)]),b+=U[2]}let M=Math.min(...a.map(x=>x[0])),S=Math.max(...a.map(x=>x[0])),C=Math.min(...a.map(x=>x[1])),E=Math.max(...a.map(x=>x[1])),T=e.grid([M,p,C],[S-M,0,0],[0,0,E-C],[0,1,0],.5,.16),w=ro.triangulateShape(y.map(x=>new pe(...x)),[]);for(let x of w){let[A,U,B]=x.map(z=>y[z]),P=(U[0]-A[0])*(B[1]-A[1])-(U[1]-A[1])*(B[0]-A[0])<0;for(let z of P?[A,U,B]:[A,B,U])t.p.push(z[0],p,z[1]),t.n.push(0,1,0),t.u.push(z[0],z[1]),t.l.push(...T((z[0]-M)/(S-M),(z[1]-C)/(E-C)))}if(!o)for(let A=C+.14/2;A<E;A+=.14){let U=null;for(let B=M+.14/2;B<S+.14;B+=.14){let P=B<S&&lf(a,B,A);P&&U===null&&(U=B),!P&&U!==null&&(r((U+B-.14)/2,A,1,0,(B-U)/2-.02,.14/2,c+.01,p-.02),U=null)}}}async bake(t){if(!this.wk){let e=eh;this.wk=new Worker(URL.createObjectURL(new Blob([e],{type:"text/javascript"}))),this.wk.onmessage=i=>{if(i.data.id!==this.bakeId)return;let s=i.data.out,r=Ae.uGI.value,o=r.image.data,a=Ae.uGI2.value,l=a.image.data,c=5,h=this.A.W,d=Yu.toHalfFloat;for(let[f,u,v,y,g]of this.A.g)for(let p=0;p<v;p++)for(let b=0;b<u;b++){let m=((g+p)*h+y+b)*4,M=(f+p*u+b)*c;o[m]=d(s[M]),o[m+1]=d(s[M+1]),o[m+2]=d(s[M+2]),o[m+3]=15360,l[m]=d(s[M+3]),l[m+1]=d(s[M+4]),l[m+3]=15360}r.needsUpdate=!0,a.needsUpdate=!0,Ae.uReady.value=1;{let f=this.A.pos,u=this.A.nor,v=this.Q.zones.map(()=>[0,0,0,0]);for(let y=0;y<f.length/3;y++){if(u[y*3+1]<-.5||f[y*3+1]>2.2)continue;let g=this.Q.at(f[y*3],f[y*3+2]),p=g<0?-1:this.Q.zone[g];if(p<0)continue;let b=v[p];b[0]+=s[y*c],b[1]+=s[y*c+1],b[2]+=s[y*c+2],b[3]++}this.zl=v.map(y=>[y[0]/(y[3]||1),y[1]/(y[3]||1),y[2]/(y[3]||1)]),this.expose(this.target())}this.envs={},this.envZone=null,this.dirty=2,this.onbake(!0)}}this.bakeId++,this.onbake(!1),this.wk.postMessage({id:this.bakeId,init:t?this.bakeInit:null,sun:this.sunV})}applySun(t){let{v:e,alt:i}=w1(this.hour,this.decl,this.plan?.north||0);this.sunV=e;let s=se(Math.sin(i)*3+.25,0,1),r=se(1-i/.55,0,1),o=i>0?se(i/.08,0,1):0,a=new ce(1,.95-.22*r,.87-.47*r);this.sun.color.copy(a),this.sun.intensity=6.5*o*(1-.45*r),this.sun.castShadow=o>0,Ae.uSunB.value.copy(a).multiplyScalar(this.sun.intensity*1.25),Ae.uSky.value.setRGB(1,.98,.95).multiplyScalar(9*s+.12),Ae.uLamp.value.setRGB(1,.88,.72).multiplyScalar(this.lamps?3.1*Math.pow(Math.max(1,(this.plan?.h||2.7)/2.75),1.7):0),this.mats.shade&&(this.mats.shade.emissiveIntensity=this.lamps?1.6:0,this.mats.bulb.color.setRGB(...this.lamps?[6,5,3.6]:[.75,.75,.73]));let l=this.target(),c=this.sky.material.uniforms;if(c.t.value.setRGB(.2,.42,.85).lerp(new ce(.012,.02,.06),1-s),c.b.value.setRGB(.8,.88,.96).lerp(new ce(1.1,.52,.22),r*s*.8).lerp(new ce(.05,.06,.12),1-s),this.day=s,this.expose(l),this.rad){let h=this.rad+6,d=this.sun.shadow.camera;this.sun.target.position.set(this.cx,0,this.cz),this.sun.position.set(this.cx+e[0]*h,e[1]*h,this.cz+e[2]*h);let f=this.rad+1;d.left=-f,d.right=f,d.top=f,d.bottom=-f,d.near=.5,d.far=h*2+4,d.updateProjectionMatrix()}this.r.shadowMap.needsUpdate=!0,this.dirty=2,t&&this.bakeInit&&(clearTimeout(this.bt),this.bt=setTimeout(()=>this.bake(!1),160)),this.envs={},this.envZone=null}expose(t){this.expo=t,this.r.toneMappingExposure=t;let e=(.05+.95*this.day)/t,i=this.sky.material.uniforms,s=this.ground.material.uniforms,r=this.tree.material.uniforms;i.k.value=1.5/t,this.plan?.env==="street"?(s.c.value.setRGB(.3,.295,.285),this.street.material.color.setScalar(1.5*e)):s.c.value.setRGB(.34,.4,.22).multiplyScalar(1.15*e),s.f.value.copy(i.b.value).multiplyScalar(1.15/t),s.q.value=this.mode==="orbit"?1:0,this.mode==="orbit"&&s.f.value.setRGB(.86,.84,.8).multiplyScalar(.9/t),r.c.value.setRGB(.24,.33,.15).multiplyScalar(1.5*e),r.s.value.set(...this.sunV)}target(){if(this.mode==="orbit")return .5+.35*(1-(this.day??1));let t=this.zl?.[this.zoneHere()];if(!t)return 1;let e=t[0]*Ae.uSky.value.g+t[1]*Ae.uLamp.value.g+t[2]*Ae.uSunB.value.g;return se(1.6/Math.pow(Math.max(e,.02),.82),.35,5)}setStyle(t){this.style=t,this.materials(),this.root?.traverse(e=>{this.mats[e.userData.k]&&(e.material=this.mats[e.userData.k])}),this.envs={},this.envZone=null,this.dirty=2}spawn(){if(this.plan.start){this.pos=this.plan.start.slice(0,2),this.yaw=this.plan.start[2]*Math.PI/180,this.pitch=-.03;return}let t=this.Q,e=Math.max(0,t.zones.findIndex(r=>r.type==="living")),i=t.zones[e];if(!i){this.pos=[this.cx,this.cz];return}let s=-1;for(let r=0;r<t.N;r+=11){if(t.zone[r]!==e||this.clear[r]<.4)continue;let o=t.pos(r);for(let a=0;a<16;a++){let l=a*Math.PI/8,c=0;for(let d of[-.45,-.2,0,.2,.45]){let f=0;for(;f<9;){f+=.2;let u=t.at(o[0]-Math.sin(l+d)*f,o[1]-Math.cos(l+d)*f);if(u<0||t.solid[u]||t.reg[u]<2)break}c+=Math.min(f,7)}let h=Math.hypot(i.c[0]-(o[0]-Math.sin(l)*2.5),i.c[1]-(o[1]-Math.cos(l)*2.5));c-=h*2.2,c>s&&(s=c,this.pos=o,this.yaw=l)}}this.pitch=-.09}setMode(t){this.mode=t;{let e=t==="orbit",i=e&&this.plan?.h>3;if(this.tree.visible=!e&&this.plan?.env!=="street",this.street.visible=!e&&this.plan?.env==="street",this.cutM&&(this.cutM.visible=!!i),this.r.localClippingEnabled=!0,this.cutP||=new Gn(new ct(0,-1,0),2.66),this.isCut!==!!i||this.cutFor!==this.mats){this.isCut=!!i,this.cutFor=this.mats;for(let[s,r]of Object.entries(this.mats))s!=="poche2"&&(r.clippingPlanes=i?[this.cutP]:null,r.clipShadows=!0,r.needsUpdate=!0)}}this.path=null,this.tour=null,this.ceil&&(this.ceil.visible=t==="walk"),this.beam&&(this.beam.visible=t==="walk"),this.spots&&(this.spots.visible=t==="walk"),this.roof&&(this.roof.visible=t==="walk"),Ae.uOpen.value=t==="orbit"?.22:0,this.sunV&&this.expose(this.target()),this.r.shadowMap.needsUpdate=!0,this.scene.environment=null,this.envZone=null,this.dirty=2}fovFix(){let t=this.cam.aspect;this.cam.fov=this.mode==="orbit"?t<1?58:38:t<.8?84:66,this.cam.updateProjectionMatrix()}size(t,e){if(this.held){this.held.next=[t,e];return}this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.dirty=2}zoneHere(){let t=this.Q.at(...this.pos);return t<0?-1:this.Q.zone[t]}env(t){if(t<0||!Ae.uReady.value)return;if(!this.envs[t]){let s=new Sr(this.mobile?128:256,{type:jn}),r=new wr(.1,60,s),o=this.Q.zones[t].c;r.position.set(o[0],1.35,o[1]);let a=this.r.toneMapping;this.scene.environment=null,Ae.uBC.value.y=-99,this.scene.add(r),r.update(this.r,this.scene),this.scene.remove(r),this.r.toneMapping=a,this.envs[t]=this.pm.fromCubemap(s.texture).texture,s.dispose()}this.scene.environment=this.envs[t];let e=this.roomBox(t),i=this.Q.zones[t].c;Ae.uB0.value.set(e[0],0,e[1]),Ae.uB1.value.set(e[2],this.plan.h,e[3]),Ae.uBC.value.set(i[0],1.35,i[1])}roomBox(t){let e=this.Q.zones[t].reg;if(this.rb||={},!this.rb[e]){let i=this.Q,s=1e9,r=1e9,o=-1,a=-1;for(let l=0;l<i.N;l++)if(i.reg[l]===e){let c=l%i.nx,h=l/i.nx|0;s=Math.min(s,c),o=Math.max(o,c),r=Math.min(r,h),a=Math.max(a,h)}this.rb[e]=[i.x0+s*i.c,i.y0+r*i.c,i.x0+(o+1)*i.c,i.y0+(a+1)*i.c]}return this.rb[e]}goTo(t,e){let i=la(this.Q,this.clear,this.pos,[t,e]);return i&&i.length>1?(this.path={p:i,s:0},this.dirty=2,!0):!1}tallMask(){if(this.tm&&this.tmF===this.F)return this.tm;let t=this.Q,e=Uint8Array.from(t.solid);for(let i of this.F.items)for(let s of i.P.p){if(s[0]==="p"||s[0]==="l"||s[2]+s[5]<1.45||s[2]>1.7||s[7]==="glass")continue;let[,r,,o,a,,l]=s;for(let c=0;c<=Math.ceil(a/t.c);c++)for(let h=0;h<=Math.ceil(l/t.c);h++){let d=r-a/2+a*c/Math.ceil(a/t.c||1),f=o-l/2+l*h/Math.ceil(l/t.c||1),u=t.at(i.x+i.ux*d-i.uz*f,i.z+i.uz*d+i.ux*f);u>=0&&(e[u]=1)}}return this.tmF=this.F,this.tm=e}sees(t,e){let i=this.tallMask(),s=Math.hypot(e[0]-t[0],e[1]-t[1]),r=Math.ceil(s/.08),o=0;for(let a=1;a<r&&!(s*(1-a/r)<.35);a++){let l=this.Q.at(t[0]+(e[0]-t[0])*a/r,t[1]+(e[1]-t[1])*a/r);(l<0||i[l])&&o++}return o===0}viewLen(t,e){let i=this.Q,s=this.tallMask(),r=0;for(let o of[-.5,-.25,0,.25,.5]){let a=0;for(;a<10;){a+=.15;let l=i.at(t[0]-Math.sin(e+o)*a,t[1]-Math.cos(e+o)*a);if(l<0||s[l]||i.reg[l]<2)break}r+=Math.min(a,8)-(a<1.15?3:0)}return r}itemAt(){return this.ia!==this.F&&(this.ia=this.F,this.ic=this.F.items.filter(t=>!t.P.flat).map(t=>{if(t.P.w)return[t.x,t.z,t.P.w*t.P.d];let e=0,i=0,s=0;for(let r of t.P.p)for(let o of r[0]==="p"?r[1]:[[r[1],r[3]]])e+=o[0],i+=o[1],s++;return[t.x+e/(s||1),t.z+i/(s||1),.8]})),this.ic}bestYaw(t,e){let i=0,s=-1e9,r=this.itemAt();for(let o=0;o<24;o++){let a=o*Math.PI/12,l=this.viewLen(t,a)*.5;for(let c of r){let h=c[0]-t[0],d=c[1]-t[1],f=Math.hypot(h,d);if(f<.7||f>8)continue;let u=(-Math.sin(a)*h-Math.cos(a)*d)/f;if(u<.72||!this.sees(t,c))continue;let v=this.Q.at(c[0],c[1]);l+=(v>=0&&this.Q.zone[v]===e?3:1.2)*Math.min(1.4,.5+c[2])*u/Math.max(1,f/3.2)}l>s&&(s=l,i=a)}return i}startTour(){let t=this.Q,e=new Map(this.shots().filter(a=>a.pos).map(a=>[a.z,a])),i=t.zones.map((a,l)=>l).filter(a=>e.has(a)||t.zones[a].area>11).filter(a=>t.zones[a].area>2.4&&t.zones[a].type!=="store"&&(t.zones.length<3||t.zones[a].open||t.zones[a].area>11||this.itemAt().some(l=>{let c=t.at(l[0],l[1]);return c>=0&&t.zone[c]===a}))),s=this.pos,r=[],o=a=>{let l=null,c=-1;for(let h=0;h<t.N;h+=5)if(t.zone[h]===a&&this.clear[h]>.27){let d=t.pos(h),f=Math.min(this.clear[h],.8)-.18*Math.hypot(d[0]-t.zones[a].c[0],d[1]-t.zones[a].c[1]);f>c&&(c=f,l=d)}return l};for(;i.length;){let a=-1,l=1e9,c;for(let h of i){let d=null,f=e.get(h);if(f&&(d=la(t,this.clear,s,f.pos)),!d){e.delete(h);let v=o(h);if(!v)continue;d=la(t,this.clear,s,v)}if(!d)continue;let u=0;for(let v=1;v<d.length;v++)u+=Math.hypot(d[v][0]-d[v-1][0],d[v][1]-d[v-1][1]);u<l&&(l=u,a=h,c=d)}if(a<0)break;r.push({p:c,z:a,look:e.get(a)?.yaw??this.bestYaw(c[c.length-1],a),t:t.zones[a].area<5&&!t.zones[a].open?2.8:4.4}),s=c[c.length-1],i.splice(i.indexOf(a),1)}return r.length?(this.tour={legs:r,i:0,pan:0},this.path={p:r[0].p,s:0},!0):!1}tick(t,e){let i=this.cam;if(!(!this.Q||(this.busy||this.film)&&!e)){if(this.mode==="orbit"){let s=this.orb;i.position.set(s.x+Math.sin(s.az)*Math.cos(s.el)*s.d,Math.sin(s.el)*s.d,s.z+Math.cos(s.az)*Math.cos(s.el)*s.d),i.lookAt(s.x,.6,s.z)}else{let s=this.keys,r=(s.f?1:0)-(s.b?1:0)-this.joy[1],o=(s.r?1:0)-(s.l?1:0)+this.joy[0];if((s.tl||s.tr)&&(this.yaw+=(s.tl?1:-1)*1.6*t,this.dirty=2),Math.abs(r)+Math.abs(o)>.05){this.path=null,this.tour&&(this.tour=null,this.ontour?.(!1));let c=(s.run?3:1.7)*t,h=(-Math.sin(this.yaw)*r+Math.cos(this.yaw)*o)*c,d=(-Math.cos(this.yaw)*r-Math.sin(this.yaw)*o)*c,f=(u,v)=>{let y=this.Q.at(u,v);return y>=0&&(this.clear[y]>.2||this.clear[y]>this.clear[this.Q.at(...this.pos)])};f(this.pos[0]+h,this.pos[1])&&(this.pos[0]+=h),f(this.pos[0],this.pos[1]+d)&&(this.pos[1]+=d),this.dirty=2}let a=(c,h)=>{let d=(c-this.yaw)%(2*Math.PI);return d>Math.PI&&(d-=2*Math.PI),d<-Math.PI&&(d+=2*Math.PI),this.yaw+=d*Math.min(1,h*t),Math.abs(d)};if(this.path){this.dirty=2;let c=this.path.p;this.path.s+=t*(this.tour?1.05:2);let h=this.path.s,d=1,f=g=>{let p=1;for(;p<c.length;p++){let b=Math.hypot(c[p][0]-c[p-1][0],c[p][1]-c[p-1][1]);if(g<=b||p===c.length-1){let m=se(g/(b||1),0,1);return[c[p-1][0]+(c[p][0]-c[p-1][0])*m,c[p-1][1]+(c[p][1]-c[p-1][1])*m,g>b&&p===c.length-1]}g-=b}return[...c[0],!0]},u=f(h),v=f(h+1.1);this.pos=[u[0],u[1]],Math.hypot(v[0]-u[0],v[1]-u[1])>.25&&a(Math.atan2(-(v[0]-u[0]),-(v[1]-u[1])),this.tour?2:3.5),this.pitch+=(-.07-this.pitch)*Math.min(1,2*t),u[2]&&(this.path=null,this.tour&&(this.tour.pan=0))}else if(this.tour){this.dirty=2;let c=this.tour;c.pan+=t;let h=c.legs[c.i],d=se(c.pan/h.t,0,1),f=d*d*(3-2*d);if(c.pan<=t*1.5){let v=(h.look-(h.t>3?.24:.12)-this.yaw)%(2*Math.PI);v>Math.PI&&(v-=2*Math.PI),v<-Math.PI&&(v+=2*Math.PI),c.y0=this.yaw,c.yd=v}let u=h.t>3?.48:.24;this.yaw=c.y0+c.yd*Math.min(1,f*1.9)*(2-Math.min(1,f*1.9))+u*Math.max(0,(d-.3)/.7)**1*(h.t>3,1),c.pan>h.t&&(c.i++,c.i<c.legs.length?this.path={p:c.legs[c.i].p,s:0}:(this.tour=null,this.ontour?.(!1)))}i.position.set(this.pos[0],1.62,this.pos[1]),i.rotation.set(this.pitch,this.yaw,0);let l=this.zoneHere();l!==this.lastZ&&(this.lastZ=l,this.onroom(this.Q.zones[l])),l>=0&&l!==this.envZone&&Ae.uReady.value&&(this.envZone=l,this.env(l),this.dirty=2)}{let s=this.target();Math.abs(s-this.expo)>.012*s&&(this.expose(this.expo+(s-this.expo)*Math.min(1,t*2.6+.02)),this.dirty=Math.max(this.dirty,2))}if(this.film){this.dirty=0;return}this.dirty>0?(this.ref=null,this.idle=0,this.dirty--,this.fovFix(),this.sky.position.copy(i.position),this.r.render(this.scene,i),this.onframe?.()):this.refine!==!1&&!this.film&&Ae.uReady.value&&!this.path&&!this.tour&&(this.idle=(this.idle||0)+t,this.idle>.4&&this.refineStep())}}pick(t,e){let i=new uo;return i.setFromCamera(new pe(t,e),this.cam),i.intersectObjects(this.root.children.filter(s=>s.visible&&s.userData.k!=="glassroof"&&s.userData.k!=="glass"&&s.userData.k!=="bulb"))[0]}project(t){let e=new ct(...t).project(this.cam);return[e.x,e.y,e.z]}rig(){if(this.skyL)return;let t=this.mobile;this.skyL=new Or(16777215,1),this.skyL.castShadow=!0,this.skyL.shadow.mapSize.set(t?1024:2048,t?1024:2048),this.skyL.shadow.bias=-8e-4,this.skyL.shadow.normalBias=.035,this.lampL=new ho(16777215,1,0,1.45,1,2),this.lampL.castShadow=!0,this.lampL.shadow.mapSize.set(1024,1024),this.lampL.shadow.bias=-.0012,this.lampL.shadow.normalBias=.025,this.lampL.shadow.camera.near=.04,this.lampL.shadow.camera.far=22;for(let s of[this.skyL,this.lampL])s.visible=!1,this.scene.add(s,s.target);let e="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",i=(s,r)=>new Mn({uniforms:s,vertexShader:e,fragmentShader:r,depthTest:!1,depthWrite:!1});this.addM=i({a:{value:null},b:{value:null}},"varying vec2 v;uniform sampler2D a,b;void main(){gl_FragColor=min(texture2D(a,v)+min(texture2D(b,v),vec4(24.)),vec4(60000.));}"),this.addM.toneMapped=!1,this.outM=i({a:{value:null},b:{value:null},n:{value:1},w:{value:1}},`varying vec2 v;uniform sampler2D a,b;uniform float n,w;void main(){gl_FragColor=vec4(mix(texture2D(b,v).rgb,texture2D(a,v).rgb/n,w),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`),this.fq=new $e(new zi(2,2),this.outM),this.fq.frustumCulled=!1,this.fs=new Ar,this.fs.add(this.fq),this.fc=new Ys}frame(t,e,i,s){this.cam.setViewOffset(t,e,i,s+(this.shift||0)*e,t,e)}begin(t,e){if(this.rig(),!this.rt||this.rt[0].width!==t||this.rt[0].height!==e){this.rt?.forEach(a=>a.dispose());let o={type:jn,minFilter:on,magFilter:on};this.rt=[new _n(t,e,o),new _n(t,e,{...o,depthBuffer:!1}),new _n(t,e,{...o,depthBuffer:!1}),new _n(t,e,{...o,samples:4})]}let i=this.r,s=new ce;i.getClearColor(s),i.setRenderTarget(this.rt[1]),i.clear(),i.setRenderTarget(this.rt[3]),this.shift&&this.frame(t,e,0,0),i.render(this.scene,this.cam),this.cam.clearViewOffset(),i.setRenderTarget(null),this.sm=0;let r=this.lamps&&this.lampPos.length?this.lampPos.length:1;return Math.max(r,Math.ceil(84/r)*r)}sampleOnce(){let t=this.sm++,e=(V,W)=>{let j=1,Q=0;for(V++;V>0;)j/=W,Q+=j*(V%W),V=Math.floor(V/W);return Q},i=this.r,s=this.mode==="orbit",r=this.skyL,o=this.lampL,a=this.sun.position.clone(),l=Ae.uOpen.value,c=this.rad+6,h=e(t,2)*6.2832,d=.013*Math.sqrt(e(t,3)),f=new ct(...this.sunV),u=new ct(-f.z,0,f.x).normalize(),v=new ct().crossVectors(f,u);f.addScaledVector(u,d*Math.cos(h)).addScaledVector(v,d*Math.sin(h)),this.sun.position.set(this.cx+f.x*c,f.y*c,this.cz+f.z*c);let y=.03+.97*e(t,5),g=e(t,7)*6.2832,p=Math.sqrt(1-y*y);r.target.position.set(this.cx,0,this.cz),r.position.set(this.cx+Math.cos(g)*p*c,y*c,this.cz+Math.sin(g)*p*c),r.color.copy(Ae.uSky.value),r.intensity=2*(.55+.45*y)*(s?.34:1);let b=r.shadow.camera,m=this.rad+1;b.left=-m,b.right=m,b.top=m,b.bottom=-m,b.near=.5,b.far=c*2+4,b.updateProjectionMatrix();let M=this.lampPos.length,S=this.lampPos[t%Math.max(1,M)]||[this.cx,2,this.cz],C=this.lamps&&M&&!s,E=e(t,11)*6.2832,T=.06*Math.sqrt(e(t,13));o.position.set(S[0]+T*Math.cos(E),S[1]-.02,S[2]+T*Math.sin(E)),o.target.position.set(o.position.x,0,o.position.z+.001),o.color.copy(Ae.uLamp.value),o.intensity=C?M:0,r.visible=o.visible=!0,Ae.uPh.value=s&&this.lamps?0:1,s&&(Ae.uOpen.value=.06,this.lamps&&(r.intensity*=.5)),i.shadowMap.needsUpdate=!0;let w=this.rt[0].width,x=this.rt[0].height;this.frame(w,x,e(t,2)-.5,e(t,3)-.5),i.setRenderTarget(this.rt[0]),i.render(this.scene,this.cam),this.cam.clearViewOffset();let[,A,U]=this.rt,B=t%2?U:A,P=t%2?A:U;this.addM.uniforms.a.value=B.texture,this.addM.uniforms.b.value=this.rt[0].texture,this.fq.material=this.addM,i.setRenderTarget(P);let z=i.autoClear;i.autoClear=!1,i.shadowMap.needsUpdate=!1,i.render(this.fs,this.fc),i.setRenderTarget(null),i.autoClear=z,this.acc=P,r.visible=o.visible=!1,Ae.uPh.value=0,Ae.uOpen.value=l,this.sun.position.copy(a),i.shadowMap.needsUpdate=!0}show(t){let e=this.outM.uniforms;e.a.value=this.acc.texture,e.b.value=this.rt[3].texture,e.n.value=this.sm,e.w.value=t,this.fq.material=this.outM,this.r.setRenderTarget(null);let i=this.r.shadowMap.needsUpdate;this.r.shadowMap.needsUpdate=!1,this.r.render(this.fs,this.fc),this.r.shadowMap.needsUpdate=i}refineStep(){if(!this.ref){let i=new pe;this.r.getDrawingBufferSize(i),this.ref={N:this.begin(i.x,i.y),t:performance.now(),k:0}}let t=this.ref;if(this.sm>=t.N)return;this.sampleOnce();let e=Math.min(1,this.sm/26);this.show(e*e*(3-2*e)),t.k++,t.k===6&&(performance.now()-t.t)/6>170&&(this.refine=!1,this.dirty=2)}hold(t,e){let i=new pe;this.r.getSize(i),this.held={x:i.x,y:i.y,pr:this.r.getPixelRatio(),a:this.cam.aspect},this.r.setPixelRatio(1),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.busy=!0,this.ref=null,this.fovFix()}release(){let t=this.held;this.r.setPixelRatio(t.pr),this.r.setSize(t.x,t.y,!1),this.cam.aspect=t.a,this.busy=!1,this.held=null,this.ref=null,this.rt?.forEach(e=>e.dispose()),this.rt=null,t.next&&this.size(...t.next),this.dirty=3,this.fovFix()}place(){let t=this.cam;if(this.mode==="orbit"){let e=this.orb;t.position.set(e.x+Math.sin(e.az)*Math.cos(e.el)*e.d,Math.sin(e.el)*e.d,e.z+Math.cos(e.az)*Math.cos(e.el)*e.d),t.lookAt(e.x,.6,e.z)}else{t.position.set(this.pos[0],1.62,this.pos[1]),t.rotation.set(this.pitch,this.yaw,0);let e=this.zoneHere();e>=0&&e!==this.envZone&&Ae.uReady.value&&(this.envZone=e,this.env(e))}this.sky.position.copy(t.position),this.fovFix(),this.expose(this.target())}async movie(t,e,i,s,r,o){this.hold(t,e),this.film=!0;let a={mode:this.mode,pos:[...this.pos],yaw:this.yaw,pitch:this.pitch,orb:{...this.orb}};try{let l=this.face(t/e),c=0,h=Math.round(i*4.2),d=async()=>{this.dirty=0,this.sky.position.copy(this.cam.position),this.shift&&this.frame(t,e,0,0),this.r.render(this.scene,this.cam),await s(c++),this.cam.clearViewOffset()};if(this.setMode("walk"),this.spawn(),this.pitch=0,!this.startTour())return 0;let f=this.tour.legs,u=0;for(let b of f)for(let m=1;m<b.p.length;m++)u+=Math.hypot(b.p[m][0]-b.p[m-1][0],b.p[m][1]-b.p[m-1][1]);let v=h+Math.round(i*(3+u/1.05+f.reduce((b,m)=>b+m.t,0))),y=this.tour,g=this.path;this.setMode("orbit");for(let b=0;b<h;b++){let m=b/h,M=m*m*(3-2*m);if(this.orb.az=l+.62-.42*M,this.orb.el=1.12-.3*M,this.orb.d=this.fit(this.orb.az,this.orb.el,t/e)*(1.06-.12*M),this.orb.x=this.cx,this.orb.z=this.cz,this.place(),await d(),r?.(c/v),o?.())return 0}for(this.setMode("walk"),this.spawn(),this.tour=y,this.path=g,this.shift=.055,this.fovFix(),this.expose(this.target());this.tour&&c<v+i*6;){this.pitch=0,this.tick(1/i,!0),this.pitch=0;let b=this.cam;if(b.position.set(this.pos[0],1.55,this.pos[1]),b.rotation.set(0,this.yaw,0),await d(),r?.(Math.min(.99,c/v)),o?.())return 0}this.shift=0,this.tour=this.path=null,this.setMode("orbit"),this.fovFix();let p=Math.round(i*3);for(let b=0;b<p;b++){let m=b/p,M=1-(1-m)*(1-m);if(this.orb.az=l+.2-.2*M,this.orb.el=.95+.45*M,this.orb.d=this.fit(this.orb.az,this.orb.el,t/e)*(.96+.08*M),this.orb.x=this.cx,this.orb.z=this.cz,this.place(),await d(),r?.(Math.min(.99,c/v)),o?.())return 0}return r?.(1),c}finally{this.film=!1,this.shift=0,this.tour=null,this.path=null,this.setMode(a.mode),this.pos=a.pos,this.yaw=a.yaw,this.pitch=a.pitch,Object.assign(this.orb,a.orb),this.release()}}async still(t,e,i,s=1,r=!0){this.hold(t,e);let o=this.pitch;try{r&&this.mode==="walk"&&(this.shift=se(-this.pitch*.8,-.2,.2),this.pitch=0),this.place();let a=Math.round(this.begin(t,e)*s);for(let c=0;c<a;c++)this.sampleOnce(),c%4===3&&(i?.((c+1)/a),await new Promise(h=>setTimeout(h)));this.show(1);let l=document.createElement("canvas");return l.width=t,l.height=e,l.getContext("2d").drawImage(this.r.domElement,0,0),await new Promise(c=>l.toBlob(c,"image/jpeg",.94))}finally{this.pitch=o,this.shift=0,this.release()}}shots(){let t=this.Q,e=[],i=this.itemAt();return t.zones.forEach((s,r)=>{if(s.area<3&&!s.open)return;let o=i.some(c=>{let h=t.at(c[0],c[1]);return h>=0&&t.zone[h]===r});if(!o&&s.area<7&&t.zones.length>3)return;let a=null,l=-1e9;for(let c=0;c<t.N;c+=t.N>6e4?23:11){if(this.clear[c]<.16||t.reg[c]!==s.reg)continue;let h=t.pos(c),d=Math.hypot(h[0]-s.c[0],h[1]-s.c[1]);if(d>6.5||t.zone[c]!==r&&!s.open)continue;let f=Math.atan2(-(s.c[0]-h[0]),-(s.c[1]-h[1]));for(let u of[-.35,0,.35]){let v=f+u,y=0,g=this.viewLen(h,v)*(s.area<9&&!s.open?.08:.2)-Math.abs(d-Math.min(3.4,Math.sqrt(s.area)*.8))*1.6;for(let p of i){let b=p[0]-h[0],m=p[1]-h[1],M=Math.hypot(b,m);if(M>9)continue;let S=(-Math.sin(v)*b-Math.cos(v)*m)/(M||1);if(M<.75){S>.3&&(g-=4);continue}if(S<.74||!this.sees(h,p))continue;let C=t.at(p[0],p[1]);C>=0&&t.zone[C]===r&&y++,g+=(C>=0&&t.zone[C]===r?1.3:.3)*Math.min(1.5,.5+p[2])}for(let p=.1;p<1.3;p+=.15){let b=t.at(h[0]-Math.sin(v)*p,h[1]-Math.cos(v)*p);if(b<0||t.solid[b]||this.clear[b]<.02){g-=3;break}}if(!y&&o&&(g-=9),g>l){let p=this.tallMask();for(let b of[-.8,-.62,.62,.8])for(let m=.1;m<1.7;m+=.12){let M=t.at(h[0]-Math.sin(v+b)*m,h[1]-Math.cos(v+b)*m);if(M<0||p[M]){g-=(b>-.7&&b<.7?3:1.8)*(1.9-m)/(s.area<9&&!s.open?3:1);break}}}g>l&&(l=g,a={vis:y,z:r,name:s.name,pos:h,yaw:v,pitch:-.1})}}a&&(a.vis||!o)&&e.push(a)}),e.push({name:"\u05DE\u05D1\u05D8 \u05E2\u05DC",orbit:{az:.55,el:.95}},{name:"\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",orbit:{az:0,el:1.56}}),e}fit(t,e,i,s=.92){let r=this.Q,o=Math.min(this.plan.h,2.7),a=r.nx*r.c/2-.5,l=r.ny*r.c/2-.5,c=Math.tan((i<1?58:38)*Math.PI/360)*s,h=Math.sin(t),d=Math.cos(t),f=Math.sin(e),u=Math.cos(e),v=3;for(let y of[-a,a])for(let g of[-l,l])for(let p of[-.6,o-.6]){let b=y*h*u+p*f+g*d*u,m=Math.abs(y*d-g*h),M=Math.abs(-y*h*f+p*u-g*d*f);v=Math.max(v,b+m/(c*i),b+M/c)}return v}home(){let t=this.cam.aspect;this.orbNew=!1,Object.assign(this.orb,{az:this.face(t)+.5,el:.98,x:this.cx,z:this.cz}),this.orb.d=this.fit(this.orb.az,this.orb.el,t),this.dirty=3}face(t){return this.Q.nx>this.Q.ny==t>=1?0:Math.PI/2}aim(t,e){t.orbit?(this.setMode("orbit"),Object.assign(this.orb,t.orbit,{x:this.cx,z:this.cz}),this.orb.d=this.fit(t.orbit.az,t.orbit.el,e)):(this.setMode("walk"),this.pos=[...t.pos],this.yaw=t.yaw,this.pitch=t.pitch)}};var Ce=Math.hypot,qn=n=>Math.round(n*1e3)/1e3,mc=n=>{let t=1e9,e=1e9,i=-1e9,s=-1e9;for(let r of n)t=Math.min(t,r[0]),i=Math.max(i,r[0]),e=Math.min(e,r[1]),s=Math.max(s,r[1]);return[t,e,i,s]},hf=n=>{let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=n[i][0]*n[e][1]-n[e][0]*n[i][1];return Math.abs(t/2)};function S1(n){n=[...n].sort((e,i)=>e[0]-i[0]||e[1]-i[1]);let t=e=>{let i=[];for(let s of e){for(;i.length>1&&(i[i.length-1][0]-i[i.length-2][0])*(s[1]-i[i.length-2][1])-(i[i.length-1][1]-i[i.length-2][1])*(s[0]-i[i.length-2][0])<=1e-9;)i.pop();i.push(s)}return i.pop(),i};return[...t(n),...t([...n].reverse())]}function tr(n){let t=S1(n),e=null,i=(s,r)=>{let o=Math.cos(s),a=Math.sin(s),l=1e9,c=-1e9,h=1e9,d=-1e9;for(let u of t){let v=u[0]*o+u[1]*a,y=-u[0]*a+u[1]*o;l=Math.min(l,v),c=Math.max(c,v),h=Math.min(h,y),d=Math.max(d,y)}let f=(c-l)*(d-h)*r;if(!e||f<e.A){let u=(l+c)/2,v=(h+d)/2;e={A:f,a:s,x:u*o-v*a,y:u*a+v*o,w:c-l,d:d-h}}};i(0,.95);for(let s=0;s<t.length;s++){let r=t[(s+1)%t.length];if(Ce(r[0]-t[s][0],r[1]-t[s][1])<.05)continue;let a=Math.atan2(r[1]-t[s][1],r[0]-t[s][0])%(Math.PI/2);a>Math.PI/4&&(a-=Math.PI/2),a<-Math.PI/4&&(a+=Math.PI/2),Math.abs(a)>.01&&i(a,1)}return e}var Mo=(n,t)=>{let e=[],i=n.closed?[...n.pts,n.pts[0]]:n.pts;for(let s=1;s<i.length;s++){let r=Ce(i[s][0]-i[s-1][0],i[s][1]-i[s-1][1]),o=Math.max(1,Math.ceil(r/t));for(let a=s===1?0:1;a<=o;a++)e.push([i[s-1][0]+(i[s][0]-i[s-1][0])*a/o,i[s-1][1]+(i[s][1]-i[s-1][1])*a/o])}return e};function cf(n,t=.014){let e=n.map((o,a)=>a),i=o=>{for(;e[o]!==o;)o=e[o]=e[e[o]];return o},s=new Map;n.forEach((o,a)=>{for(let l of o.smp||=Mo(o,t*.9)){let c=Math.floor(l[0]/t),h=Math.floor(l[1]/t);for(let f=-1;f<=1;f++)for(let u=-1;u<=1;u++){let v=s.get((c+f)*100003+h+u);v!==void 0&&i(v)!==i(a)&&(e[i(v)]=i(a))}let d=c*100003+h;s.has(d)||s.set(d,a)}});let r={};return n.forEach((o,a)=>(r[i(a)]||=[]).push(o)),Object.values(r)}var gc=n=>n.flatMap(t=>t.pts);function Vr(n){if(!n.closed&&Ce(n.pts[0][0]-n.pts[n.pts.length-1][0],n.pts[0][1]-n.pts[n.pts.length-1][1])>.02||n.pts.length<9)return null;let t=tr(n.pts);if(t.w<.08||t.d<.08)return null;let e=hf(n.pts)/(t.w*t.d);if(Math.abs(e-Math.PI/4)>.035)return null;let i=Math.cos(t.a),s=Math.sin(t.a);for(let r of n.pts){let o=r[0]-t.x,a=r[1]-t.y,l=(o*i+a*s)/(t.w/2),c=(-o*s+a*i)/(t.d/2);if(Math.abs(Ce(l,c)-1)>.07)return null}return t}function Qs(n){let t=[];for(let s of n){let r=s.closed?[...s.pts,s.pts[0]]:s.pts;for(let o=1;o<r.length;o++){let a=Ce(r[o][0]-r[o-1][0],r[o][1]-r[o-1][1]);a>.16&&t.push({a:r[o-1],b:r[o],l:a,p:s})}}let e=[];if(t.length>260)return e;let i=(s,r)=>{let o=Ce(r[0]-s[0],r[1]-s[1]),a=(r[0]-s[0])/o,l=(r[1]-s[1])/o,c=[];for(let f of t){let u=p=>Math.abs(-(p[0]-s[0])*l+(p[1]-s[1])*a);if(u(f.a)>.02||u(f.b)>.02)continue;let v=p=>(p[0]-s[0])*a+(p[1]-s[1])*l,y=v(f.a),g=v(f.b);c.push([Math.max(0,Math.min(y,g)),Math.min(o,Math.max(y,g))])}c=c.filter(f=>f[1]>f[0]).sort((f,u)=>f[0]-u[0]);let h=0,d=0;for(let f of c)f[1]<=h||(d+=f[1]-Math.max(h,f[0]),h=f[1]);return d/o};for(let s=0;s<t.length;s++)for(let r=s+1;r<t.length;r++){let o=t[s],a=t[r];if(Math.abs(o.l-a.l)>.04+o.l*.02)continue;let l=(o.b[0]-o.a[0])/o.l,c=(o.b[1]-o.a[1])/o.l,h=l*(a.b[0]-a.a[0])+c*(a.b[1]-a.a[1]);if(Math.abs(h)<a.l*.999)continue;let[d,f]=h>0?[a.a,a.b]:[a.b,a.a],u=(d[0]-o.a[0])*l+(d[1]-o.a[1])*c,v=-(d[0]-o.a[0])*c+(d[1]-o.a[1])*l;Math.abs(u)>.035||Math.abs(v)<.15||Math.abs(v)>o.l*1.01+.02||i(o.a,d)<.72||i(o.b,f)<.72||e.push({x:(o.a[0]+f[0])/2,y:(o.a[1]+f[1])/2,w:o.l,d:Math.abs(v),a:Math.atan2(c,l),on:y=>{let g=Math.abs((y[0]-(o.a[0]+f[0])/2)*l+(y[1]-(o.a[1]+f[1])/2)*c)-o.l/2,p=Math.abs(-(y[0]-(o.a[0]+f[0])/2)*c+(y[1]-(o.a[1]+f[1])/2)*l)-Math.abs(v)/2;return Math.abs(Math.max(g,p))<.02&&Math.min(g,p)<.02}})}return e.sort((s,r)=>r.w*r.d-s.w*s.d),e.filter((s,r)=>e.findIndex(o=>Ce(o.x-s.x,o.y-s.y)<.03&&Math.abs(o.w*o.d-s.w*s.d)<.05*s.w*s.d)===r)}var Yn=(n,t)=>{let e=Math.cos(n.a),i=Math.sin(n.a),s=t[0]-n.x,r=t[1]-n.y;return[s*e+r*i,-s*i+r*e]};function E1(n,t){let s=Math.ceil(t.b[2]/.012-t.b[0]/.012)+8,r=Math.ceil(t.b[3]/.012-t.b[1]/.012)+8;if(s*r>4e5)return[];let o=new Int32Array(s*r),a=f=>Math.floor((f[0]-t.b[0])/.012)+4+(Math.floor((f[1]-t.b[1])/.012)+4)*s;for(let f of n)for(let u of Mo(f,.012*.45))o[a(u)]=-1;let l=[0],c=[];o[0]=1;let h=(f,u)=>{let v=[f],y=[];for(o[f]=u;v.length;){let g=v.pop();y.push(g);let p=g%s;for(let[b,m]of[[p>0,g-1],[p<s-1,g+1],[g>=s,g-s],[g<s*(r-1),g+s]])b&&o[m]===0&&(o[m]=u,v.push(m))}return y};o[0]=0,h(0,1);let d=1;for(let f=0;f<s*r;f++)if(o[f]===0){let u=h(f,++d);u.length*.012*.012>.006&&c.push({id:d,cells:u,A:u.length*.012*.012})}for(let f of c){let u=0,v=0,y=new Map,g=[];for(let A of f.cells){let U=!1;for(let[B,P]of[[-1,-2],[1,2],[-s,-2*s],[s,2*s]])o[A+B]!==f.id&&(U=!0,u++,(o[A+B]===1||o[A+P]===1||o[A+B+P]===1)&&v++);U&&(y.set(A,1),g.push(A))}let p=1;for(;g.length;){let A=[];for(let U of g)for(let B of[-1,1,-s,s])o[U+B]===f.id&&!y.has(U+B)&&(y.set(U+B,p+1),A.push(U+B));if(!A.length)break;g=A,p++}f.t=2*p*.012,f.out=v/(u||1),f.L=f.A/f.t;let b=f.cells.reduce((A,U)=>Math.min(A,U)),m=(A,U)=>o[U*s+A]===f.id,M=b%s,S=b/s|0,C=0,E=[],T=M,w=S;for(let A=0;A<6e4;A++){E.push([M,S]);let U=[[1,0],[0,1],[-1,0],[0,-1]],B=[[0,0],[-1,0],[-1,-1],[0,-1]],P=[[0,-1],[0,0],[-1,0],[-1,-1]];M+=U[C][0],S+=U[C][1];let z=m(M+B[C][0],S+B[C][1]);if(m(M+P[C][0],S+P[C][1])?C=(C+3)%4:z||(C=(C+1)%4),M===T&&S===w)break}let x=E.map(A=>[(A[0]-4)*.012+t.b[0],(A[1]-4)*.012+t.b[1]]);f.pts=T1(x,.012)}return c.filter(f=>f.pts.length>=3)}function bo(n,t){if(n.length<3)return n;let e=n[0],i=n[n.length-1],s=Ce(i[0]-e[0],i[1]-e[1])||1e-9,r=0,o=0;for(let a=1;a<n.length-1;a++){let l=s<1e-6?Ce(n[a][0]-e[0],n[a][1]-e[1]):Math.abs((n[a][0]-e[0])*(i[1]-e[1])-(n[a][1]-e[1])*(i[0]-e[0]))/s;l>r&&(r=l,o=a)}return r>t?[...bo(n.slice(0,o+1),t).slice(0,-1),...bo(n.slice(o),t)]:[e,i]}function T1(n,t){let e=n.length,i=3,s=n.map((a,l)=>{let c=0,h=0;for(let d=-i;d<=i;d++){let f=n[(l+d+e*9)%e];c+=f[0],h+=f[1]}return[c/(2*i+1),h/(2*i+1)]}),r=e>>1,o=[...bo(s.slice(0,r+1),t*.55).slice(0,-1),...bo([...s.slice(r),s[0]],t*.55).slice(0,-1)];return o.length>90?o.filter((a,l)=>l%2===0):o}function uf({P:n,A:t,T:e,Q:i,plan:s,cov:r,cat:o,segsOf:a,pend:l,boxes:c,W:h,flipText:d,D2:f}){let u=[],v=[],y=[],g=0,p=s.h,b=Math.min(2.6,p-.12),m=(N,q,F,R,et,tt)=>{u.push({k:N,x:qn(q),y:qn(F),r:qn(R),a:(et||[]).map(qn)}),tt&&y.push({m:tt,x:q,y:F,s:tt==="bed"?3:2})},M=(N,q,F,R,et)=>{u.push({k:"raw",x:0,y:0,r:0,p:N,flat:!!et}),q&&y.push({m:q,x:F,y:R,s:2})},S=(N,q)=>{let F=i.at(N,q);return F<0||i.solid[F]},C=(N,q)=>{let F=i.at(N,q);return F<0?1:i.reg[F]},E=(N,q,F,R,et=6)=>{let tt=0;for(;tt<et&&!S(N+F*tt,q+R*tt);)tt+=.05;return tt},T=N=>o(N.layer),w=(N,q)=>r(N,q)||r(N+.03,q)||r(N-.03,q)||r(N,q+.03)||r(N,q-.03),x=n.filter(N=>{if(!N.stroke||N.dash&&!T(N).furn)return!1;let q=T(N);if(q.door||q.dim||q.text||q.grid||q.beam||q.clng||q.stair||q.site||q.win||q.hatch&&!q.furn||f.some(tt=>tt.path.includes(N)))return!1;let F=mc(N.pts);if(F[2]-F[0]>9||F[3]-F[1]>9||F[2]-F[0]<.004&&F[3]-F[1]<.004)return!1;let R=N.smp2=Mo(N,.06);return R.filter(tt=>w(tt[0],tt[1])).length/R.length>.8?!1:R.filter(tt=>C(tt[0],tt[1])>1).length/R.length>.35});x=x.flatMap(N=>{if(N.closed||N.curved)return[N];let q=a(N),F=q.filter(([R,et])=>Ce(et[0]-R[0],et[1]-R[1])<3.6);return F.length===q.length?[N]:F.map(([R,et])=>({...N,pts:[R,et],smp:null}))});{let N=x.filter($=>$.curved&&!$.closed),q=$=>Math.round($[0]*200)+","+Math.round($[1]*200),F=new Map;N.forEach($=>{for(let _t of[$.pts[0],$.pts[$.pts.length-1]]){let ot=q(_t);(F.get(ot)||F.set(ot,[]).get(ot)).push($)}});let R=new Set,et=[],tt=($,_t)=>{for(let ot=-1;ot<=1;ot++)for(let O=-1;O<=1;O++)for(let L of F.get(Math.round($[0]*200)+ot+","+(Math.round($[1]*200)+O))||[])if(L!==_t&&!R.has(L)&&L.layer===_t.layer){let nt=L.pts[0],St=L.pts[L.pts.length-1];if(Ce(nt[0]-$[0],nt[1]-$[1])<.004)return[L,L.pts];if(Ce(St[0]-$[0],St[1]-$[1])<.004)return[L,[...L.pts].reverse()]}return null},ht=($,_t)=>{let ot=$[$.length-2],O=$[$.length-1],L=_t[1],nt=Math.atan2(L[1]-O[1],L[0]-O[0])-Math.atan2(O[1]-ot[1],O[0]-ot[0]);for(;nt>Math.PI;)nt-=2*Math.PI;for(;nt<-Math.PI;)nt+=2*Math.PI;return Math.abs(nt)};for(let $ of N){if(R.has($))continue;R.add($);let _t=[...$.pts],ot=1;for(let O=0;O<80;O++){let L=tt(_t[_t.length-1],$);if(!L||ht(_t,L[1])>.6)break;R.add(L[0]),_t.push(...L[1].slice(1)),ot++}ot>1?et.push({...$,pts:_t,closed:Ce(_t[0][0]-_t[_t.length-1][0],_t[0][1]-_t[_t.length-1][1])<.01,smp:null}):et.push($)}x=[...x.filter($=>!($.curved&&!$.closed)),...et]}for(let N of x){if(N.closed||N.pts.length!==4)continue;let[q,F,R,et]=N.pts,tt=Ce(F[0]-q[0],F[1]-q[1]),ht=Ce(et[0]-R[0],et[1]-R[1]),$=(F[0]-q[0])/tt,_t=(F[1]-q[1])/tt;if(Math.abs(tt-ht)>.06||tt<.15||Math.abs($*(R[0]-F[0])+_t*(R[1]-F[1]))>.04)continue;let ot=[(q[0]+et[0])/2-$*.12,(q[1]+et[1])/2-_t*.12];(S(...ot)||S((q[0]+et[0])/2-$*.03,(q[1]+et[1])/2-_t*.03))&&(N.closed=!0)}let A=new Set,U=()=>x.filter(N=>!A.has(N)),B=(N,q)=>h.some(F=>{let R=F.h?N:q,et=F.h?q:N;return R>F.s0&&R<F.s1&&Math.abs(et-F.c)<F.t/2+.01});for(let N of t){if(N.r<.9||N.r>3||Math.abs(N.sw)<2.4)continue;let q=N.path.filter(R=>x.includes(R));if(!q.length)continue;q.forEach(R=>A.add(R));let F=[];for(let R=0;R<72;R++){let et=R*Math.PI/36,tt=N.r;for(let ht=.2;ht<N.r;ht+=.02)if(B(N.c[0]+ht*Math.cos(et),N.c[1]+ht*Math.sin(et))){tt=ht-.01;break}F.push([qn(N.c[0]+tt*Math.cos(et)),qn(N.c[1]+tt*Math.sin(et))])}M([["p",F,0,.012,"rug",0]],null,0,0,!0)}let P=[];{let N=[];for(let R of U())for(let[et,tt]of a(R)){let ht=Math.abs(et[0]-tt[0]),$=Math.abs(et[1]-tt[1]);ht>.14&&$>.14&&Ce(ht,$)>.32&&N.push({a:et,b:tt,w:ht,d:$,x:(et[0]+tt[0])/2,y:(et[1]+tt[1])/2,s:Math.sign((tt[0]-et[0])*(tt[1]-et[1])),p:R})}for(let R=0;R<N.length;R++)for(let et=R+1;et<N.length;et++){let tt=N[R],ht=N[et];if(tt.s===ht.s||Ce(tt.x-ht.x,tt.y-ht.y)>.035||Math.abs(tt.w-ht.w)>.05||Math.abs(tt.d-ht.d)>.05)continue;let $={x:(tt.x+ht.x)/2,y:(tt.y+ht.y)/2,w:Math.max(tt.w,ht.w),d:Math.max(tt.d,ht.d)};Math.max($.w,$.d)>5||P.some(_t=>Ce(_t.x-$.x,_t.y-$.y)<.06)||P.push($)}let q=(R,et,tt)=>Math.abs(et[0]-R.x)<R.w/2+tt&&Math.abs(et[1]-R.y)<R.d/2+tt;x=x.flatMap(R=>{if(A.has(R))return[R];let et=P.filter($=>R.pts.some(_t=>q($,_t,.03)));if(!et.length)return[R];let tt=R.curved?null:a(R);if(!tt)return et.some($=>R.pts.every(_t=>q($,_t,.03)))?[]:[R];let ht=tt.filter(([$,_t])=>!et.some(ot=>q(ot,$,.035)&&q(ot,_t,.035)));return ht.length===tt.length?[R]:ht.map(([$,_t])=>({...R,pts:[$,_t],closed:!1,smp:null}))});let F=(R,et,tt)=>S(R,et)||P.some(ht=>ht!==tt&&q(ht,[R,et],0));for(let R of P){let et=R.w>=R.d,tt=et?R.w:R.d,ht=et?R.d:R.w;if(ht>.95&&tt>.95&&tt/ht<1.6){s.boxes.push({x:R.x-R.w/2,y:R.y-R.d/2,w:R.w,d:R.d,lo:0,hi:p});continue}let $=[[1],[-1]].map(([ot])=>{let O=0,L=0;for(let nt=-.45;nt<=.46;nt+=.15){let St=.06;for(;St<3&&!F(R.x+(et?nt*tt:ot*(ht/2+St)),R.y+(et?ot*(ht/2+St):nt*tt),R);)St+=.06;O+=St,L++}return O/L}),_t=$[0]>=$[1]?1:-1;m("cabinet",R.x,R.y,et?_t*90:_t>0?0:180,[tt,ht,b])}}for(let N of U()){let q=mc(N.pts),F=q[2]-q[0],R=q[3]-q[1],et=[(q[0]+q[2])/2,(q[1]+q[3])/2];(N.pts.length>30&&F>.2&&F<2.6&&Math.abs(F-R)<.3*F&&(()=>{let ht=0,$=null;for(let ot=1;ot<N.pts.length;ot++){let O=Ce(N.pts[ot][0]-et[0],N.pts[ot][1]-et[1])>Ce(N.pts[ot-1][0]-et[0],N.pts[ot-1][1]-et[1]);$!==null&&O!==$&&ht++,$=O}let _t=N.pts.map(ot=>Ce(ot[0]-et[0],ot[1]-et[1]));return ht>14&&Math.min(..._t)<.72*Math.max(..._t)})()||T(N).plant&&F>.2&&R>.2&&F<2.6)&&(A.add(N),u.some(ht=>ht.k==="plant2"&&Ce(ht.x-et[0],ht.y-et[1])<.12)||m("plant2",et[0],et[1],0,[Math.min(1.5,Math.max(F,R))]))}for(let N of U()){let q=tr(N.pts),F=Math.max(q.w,q.d),R=Math.min(q.w,q.d);if(R>.1||F<.45||F>3.2||R<.015||N.pts.length<4)continue;let et=q.w>q.d,tt=[[1],[-1]].map(([$])=>S(q.x+(et?0:$*(R/2+.08)),q.y+(et?$*(R/2+.08):0)));if(tt[0]===tt[1])continue;A.add(N);let ht=tt[0]?-1:1;P.some($=>Math.abs($.x-q.x)<$.w/2&&Math.abs($.y-q.y)<$.d/2+.1)||m(T(N).plant?"greenwall":"panel",q.x,q.y,et?ht*90:ht>0?0:180,[F,Math.max(.03,R),Math.min(2.4,p-.3)])}let z=cf(U()).map(N=>({c:N})),V=[],W=[],j=[],Q=N=>{let q=gc(N),F=tr(q);return F.b=mc(q),F.san=N.filter(R=>T(R).san).length>N.length/2,F.fur=N.some(R=>T(R).furn),F},ft=(N,q=.35)=>{let F=null,R=1e9;for(let et=0;et<4;et++){let tt=N.a+et*Math.PI/2,ht=Math.cos(tt),$=Math.sin(tt),_t=et%2?N.d/2:N.w/2,ot=0;for(;ot<q&&!S(N.x+ht*(_t+ot),N.y+$*(_t+ot));)ot+=.02;(ot<R-.03||Math.abs(ot-R)<=.03&&_t<F.half-.04)&&(R=ot,F={dx:ht,dy:$,d:ot,half:_t,i:et})}return R<q?F:null},k=(N,q)=>Math.atan2(q,N)*180/Math.PI,at=(N,q,F)=>{if(N.e){let _t=Yn(N,[q,F]),ot=Ce(_t[0]/(N.w/2),_t[1]/(N.d/2)),O=ot>1e-6?[_t[0]/ot,_t[1]/ot]:[0,N.d/2];return{in:ot<1,d:Ce(_t[0]-O[0],_t[1]-O[1]),dir:ot>1e-6?[-_t[0],-_t[1]]:[0,-1]}}let R=Yn(N,[q,F]),et=Math.abs(R[0])-N.w/2,tt=Math.abs(R[1])-N.d/2,ht=et<0&&tt<0,$=et>tt;return{in:ht,d:ht?-Math.max(et,tt):Ce(Math.max(0,et),Math.max(0,tt)),dir:$?[-Math.sign(R[0]),0]:[0,-Math.sign(R[1])]}},J=(N,q,F)=>{let R=at(q,N.x,N.y),et=Math.cos(q.a),tt=Math.sin(q.a),ht=R.dir[0]*et-R.dir[1]*tt,$=R.dir[0]*tt+R.dir[1]*et,_t=Ce(ht,$)||1;ht/=_t,$/=_t,V.push(N);let ot=Math.abs(ht*Math.cos(N.a)+$*Math.sin(N.a))*N.w+Math.abs(-ht*Math.sin(N.a)+$*Math.cos(N.a))*N.d,O=Math.abs(-$*Math.cos(N.a)+ht*Math.sin(N.a))*N.w+Math.abs($*Math.sin(N.a)+ht*Math.cos(N.a))*N.d,L=ot<.3,nt=F?.4:L?.5:Math.max(.36,Math.min(.6,ot)),St=Math.max(0,nt-ot)/2;m(F?"stool":"seat",N.x+ht*St,N.y+$*St,k(ht,$),F?[.46]:[Math.max(.36,Math.min(.6,O)),nt])},pt=N=>Math.max(N.w,N.d)<.82&&Math.min(N.w,N.d)>.2&&Math.max(N.w,N.d)>.26,wt=(N,q)=>{W.push({...N,n:q});let F=N.w,R=N.d,et=Math.max(F,R);if(N.e)m("oval",N.x,N.y,N.a*180/Math.PI+90,[F,R,q||et>.95?.75:.42],q>1?"dining":null);else{let tt=F>=R,ht=tt?F:R,$=tt?R:F,_t=(N.a+(tt?0:Math.PI/2))*180/Math.PI+90,ot=ft(N,.3),O=q&&q<=3&&($<.62||ot);!q&&et<1.25&&Math.min(F,R)/et>.6?m("square2",N.x,N.y,_t,[ht,$,.4]):m(O?"desk2":"table",N.x,N.y,O&&ot?k(-ot.dx,-ot.dy):_t,O&&ot?ot.i%2?[F,R,.75]:[R,F,.75]:[ht,$,q||et>1.25?.75:.4],q>2?"dining":q?"desk":null)}},it=N=>{if(N.length>4)return null;if(N.length===1||N.every(R=>Vr(R))){let R=N.map(Vr).filter(Boolean).sort((et,tt)=>tt.w-et.w)[0];if(R)return{...R,e:!0}}let q=tr(gc(N));if(N.length===1&&(N[0].closed||Ce(N[0].pts[0][0]-N[0].pts[N[0].pts.length-1][0],N[0].pts[0][1]-N[0].pts[N[0].pts.length-1][1])<.02)&&hf(N[0].pts)>.88*q.w*q.d)return{...q,rect:!0};let F=N.every(R=>!R.curved)?Qs(N):[];return F.length===1&&F[0].w*F[0].d>.9*q.w*q.d?{...q,rect:!0}:null};{let N=z.map(F=>({t:F,o:Q(F.c),s:it(F.c)})),q=new Set;for(let F of N.filter(R=>R.s&&R.s.w*R.s.d>.2&&Math.min(R.s.w,R.s.d)>.38&&Math.max(R.s.w,R.s.d)<4).sort((R,et)=>et.s.w*et.s.d-R.s.w*R.s.d)){if(q.has(F.t))continue;let R=N.filter($=>$!==F&&!q.has($.t)&&pt($.o)&&$.o.w*$.o.d<.6*F.s.w*F.s.d&&(()=>{let _t=at(F.s,$.o.x,$.o.y);return!_t.in&&_t.d<Math.max($.o.w,$.o.d)/2+.32||_t.in&&_t.d<.25})()),et=new Set(R.map($=>{let _t=Yn(F.s,[$.o.x,$.o.y]);return Math.round(Math.atan2(_t[1]/F.s.d,_t[0]/F.s.w)/(Math.PI/4))}));if(R.length<2||et.size<2||R.length<3&&F.o.san)continue;let tt=i.zone[i.at(F.o.x,F.o.y)],ht=tt>=0&&i.zones[tt]?i.zones[tt].type:"";if(!(ht==="bath"||(ht==="bed"||ht==="master")&&Math.max(F.s.w,F.s.d)>1.7)){q.add(F.t),wt(F.s,R.length);for(let $ of R)q.add($.t),J($.o,F.s,!!($.s&&$.s.e))}}for(let F=z.length-1;F>=0;F--)q.has(z[F])&&z.splice(F,1)}let yt=0;for(;z.length&&yt++<600;){let{c:N,sub:q}=z.shift(),F=Q(N),R=Math.max(F.w,F.d),et=Math.min(F.w,F.d);if(R<.1||R>8)continue;let tt=N.every(dt=>!dt.curved);if(et<.05&&R<4)continue;let ht=N.map(dt=>({p:dt,e:Vr(dt)})).filter(dt=>dt.e&&Math.max(dt.e.w,dt.e.d)>.27&&Math.max(dt.e.w,dt.e.d)<3.2),$=Qs(N).filter(dt=>dt.w>.5&&dt.d>.28&&dt.w<5&&dt.d<1.9),_t=!1;if(N.length>1&&!F.san){let dt=null;for(let st of[...ht.map(Dt=>({...Dt.e,e:!0,p:Dt.p})),...$.slice(0,12)]){let Dt=N.flatMap(Ut=>{if(Ut===st.p)return[];if(st.e)return[Ut];let $t=Ut.curved?null:a(Ut);if(!$t)return[Ut];let ge=$t.filter(([Ie,Pe])=>!(st.on(Ie)&&st.on(Pe)&&st.on([(Ie[0]+Pe[0])/2,(Ie[1]+Pe[1])/2])));return ge.length===$t.length?[Ut]:ge.map(([Ie,Pe])=>({...Ut,pts:[Ie,Pe],closed:!1,smp:null}))}),Rt=cf(Dt),gt=Rt.map(Ut=>({q:Ut,o:Q(Ut)})),Z=gt.filter(Ut=>{if(!pt(Ut.o)||Ut.q.length<1||gc(Ut.q).length<4||Ut.o.w*Ut.o.d>.62*st.w*st.d)return!1;let $t=at(st,Ut.o.x,Ut.o.y);return $t.d<($t.in?.3:.62)&&!($t.in&&$t.d>.3)}),It=gt.filter(Ut=>!Z.includes(Ut)&&Math.max(Ut.o.w,Ut.o.d)>.5&&!(Ut.q.every($t=>!$t.curved)&&Ut.q.reduce(($t,ge)=>$t+ge.pts.length-1,0)<5)),Nt=Z.filter(Ut=>!at(st,Ut.o.x,Ut.o.y).in||st.e).length;if(!Nt||st.w*st.d<(st.e?.3:.2))continue;let Ot=Nt*2-It.length*1.5+(st.w*st.d>.5?.6:0);(!dt||Ot>dt.score)&&(dt={t:st,S:gt,ch:Z,n:Nt,score:Ot})}if(dt&&(dt.n>=2&&dt.score>1.5||dt.n===1&&dt.score>1.4&&!q&&N.length<40&&Math.min(dt.t.w,dt.t.d)<1)){let{t:st,S:Dt,ch:Rt}=dt;wt(st,dt.n);for(let gt of Dt)Rt.includes(gt)?J(gt.o,st,gt.q.some(Z=>{let It=Vr(Z);return It&&It.w>.16&&It.w<.42})&&Math.max(gt.o.w,gt.o.d)<.5):Math.max(gt.o.w,gt.o.d)>.3&&z.push({c:gt.q,sub:!0});_t=!0}}if(_t)continue;let ot=ft(F),O=()=>{let st=new Uint8Array(576);for(let Rt of N)for(let gt of Mo(Rt,.015)){let Z=Yn(F,gt),It=Math.min(23,Math.max(0,Math.floor((Z[0]/F.w+.5)*24))),Nt=Math.min(23,Math.max(0,Math.floor((Z[1]/F.d+.5)*24)));st[Nt*24+It]=1}let Dt=Rt=>{let gt=0;for(let Z=0;Z<24;Z++)for(let It=0;It<24;It++)st[Z*24+It]&&Rt(It/24,Z/24)&&gt++;return gt};return{xm:Dt(Rt=>Rt<.35),xp:Dt(Rt=>Rt>=.65),ym:Dt((Rt,gt)=>gt<.35),yp:Dt((Rt,gt)=>gt>=.65)}},L=N.map(dt=>({p:dt,o:dt.pts.length>3?tr(dt.pts):null})).filter(dt=>dt.o&&Math.max(dt.o.w,dt.o.d)<F.w*F.d&&dt.p.pts.length>3),nt=(dt,st)=>{let Dt=Math.cos(F.a),Rt=Math.sin(F.a);return k(dt*Dt-st*Rt,dt*Rt+st*Dt)},St=N.some(dt=>{if(dt.pts.length<11)return!1;let st=tr(dt.pts);return Math.max(st.w,st.d)<.72&&Math.max(st.w,st.d)>.25&&Math.min(st.w,st.d)>.19});if(R<.85&&et>.28&&et<.5&&R>.42&&St&&(F.san||!F.fur&&ot)&&R/et>1.15){let dt=F.w>F.d,st=ot&&(dt?ot.i%2===0:ot.i%2===1)?ot:null,Dt=O(),Rt=st?-Math.sign(Yn({...F,x:0,y:0},[st.dx,st.dy])[dt?0:1]):dt?Dt.xm>Dt.xp?1:-1:Dt.ym>Dt.yp?1:-1,gt=dt?nt(Rt,0):nt(0,Rt),Z=(R-.68)/2;m("toilet",F.x-Math.cos(gt*Math.PI/180)*Z,F.y-Math.sin(gt*Math.PI/180)*Z,gt,[]),j.push(F);continue}let At=i.zone[i.at(F.x,F.y)],bt=At>=0&&i.zones[At]?i.zones[At].type:"",zt=it(N);if(!F.san&&bt==="bath"&&zt&&zt.e&&R>.33&&R<.75){let dt=F.w>F.d?ot&&ot.i%2===0?k(-ot.dx,-ot.dy):nt(1,0):ot&&ot.i%2?k(-ot.dx,-ot.dy):nt(0,1);m("toilet",F.x-Math.cos(dt*Math.PI/180)*.09,F.y-Math.sin(dt*Math.PI/180)*.09,dt,[]),j.push(F);continue}if(F.san&&R<1.35&&et>.68){m("shower2",F.x,F.y,ot?k(-ot.dx,-ot.dy):0,[F.w,F.d]),j.push({...F,tub:!0});continue}if(F.san&&R>1.3&&R<2.1&&et>.52&&et<1){m("tub",F.x,F.y,F.w>F.d?nt(0,1):nt(1,0),[R,et]),j.push({...F,tub:!0});continue}if(F.san&&R>.25&&R<1.6&&et>.2&&et<.75){if(et>.65&&R<1.25&&R/et<1.5){m("shower2",F.x,F.y,ot?k(-ot.dx,-ot.dy):0,[F.w,F.d]),j.push({...F,tub:!0});continue}let dt=ot?[-ot.dx,-ot.dy]:null,st=F.w>F.d,Dt=dt?k(dt[0],dt[1]):st?nt(0,1):nt(1,0),Rt=ot?ot.i%2?[F.w,F.d]:[F.d,F.w]:[R,et];if(!ot){let gt=Math.atan2(0,1)}m(Rt[0]>.75?"vanity2":"basin2",F.x,F.y,Dt,Rt),j.push({...F,sink:!0});continue}let kt=$.concat(Qs(N)).filter(dt=>Math.min(dt.w,dt.d)>.75&&Math.max(dt.w,dt.d)>1.75&&Math.max(dt.w,dt.d)<2.35&&Math.min(dt.w,dt.d)<2.25);if(R>1.75&&R<2.75&&et>.78&&et<2.6&&!F.san){let dt=kt.sort((Dt,Rt)=>Rt.w*Rt.d-Dt.w*Dt.d)[0],st=dt&&dt.w*dt.d>.45*F.w*F.d?dt:et>1.3&&R/et<1.4&&!ht.length?F:null;if(st){let Dt=L.filter(Ot=>{let Ut=Math.max(Ot.o.w,Ot.o.d),$t=Math.min(Ot.o.w,Ot.o.d);return Ut>.28&&Ut<1.25&&$t>.16&&$t<.75&&Ot.o.w*Ot.o.d<.35*st.w*st.d}).map(Ot=>Yn(st,[Ot.o.x,Ot.o.y])),Rt=[[1,0],[-1,0],[0,1],[0,-1]].map(([Ot,Ut])=>({u:Ot,v:Ut,L:Ot?st.w:st.d,X:Ot?st.d:st.w,n:Dt.filter($t=>(Ot?$t[0]*Ot/st.w:$t[1]*Ut/st.d)>.2).length})).filter(Ot=>Ot.L>1.75&&Ot.X>.75),gt=Rt.sort((Ot,Ut)=>Ut.n-Ot.n||Ut.L-Ot.L)[0],Z=gt&&gt.X<1.15,It=O(),Nt=Z&&!gt.n;if(gt&&(gt.n||dt&&st.w>1.3&&st.d>1.3&&N.length<12)&&!Nt){let Ot=gt;if(!gt.n){let _e=ft({...st});if(_e){let Oe=Yn({...st,x:0,y:0},[_e.dx,_e.dy]);Ot=Rt.find(Ge=>Ge.u===Math.round(Oe[0])&&Ge.v===Math.round(Oe[1]))||gt}}let Ut=Math.cos(st.a),$t=Math.sin(st.a),ge=-(Ot.u*Ut-Ot.v*$t),Ie=-(Ot.u*$t+Ot.v*Ut),Pe=Ot.X;if(st===F){let _e=0;for(let Oe of N)for(let[Ge,Fn]of a(Oe)){let _i=Yn(st,Ge),si=Yn(st,Fn),Vi=ri=>Ot.u?-ri[0]*Ot.u:-ri[1]*Ot.v,bn=Ce(Ge[0]-Fn[0],Ge[1]-Fn[1]);Vi(_i)>Ot.L/2-.08&&Vi(si)>Ot.L/2-.08&&bn>_e&&(_e=bn)}_e>.8&&(Pe=Math.min(Pe,_e))}m("bed2",st.x,st.y,k(ge,Ie),[Pe,Ot.L],"bed");continue}}}let Bt=N.reduce((dt,st)=>dt+st.pts.length,0)<14&&tt||!!(zt&&zt.rect),jt=ht.length===1&&N.length<=2?ht[0].e:null;if(jt){if(Math.max(jt.w,jt.d)<.16)continue;wt({...jt,e:!0},0);continue}if(N.length>1&&ht.length&&N.length<=4&&ht.length===N.length){for(let dt of ht)dt.e.w>.2&&wt({...dt.e,e:!0},0);continue}{let dt=bt==="kitchen"&&N.length<40?Qs(N).filter(Dt=>Math.min(Dt.w,Dt.d)>.44&&Math.min(Dt.w,Dt.d)<.85&&Math.max(Dt.w,Dt.d)>.55):[],st=[];for(let Dt of dt)st.some(Rt=>Math.abs(Yn(Rt,[Dt.x,Dt.y])[0])<Rt.w/2&&Math.abs(Yn(Rt,[Dt.x,Dt.y])[1])<Rt.d/2)||st.push(Dt);if(st.length>1){for(let Dt of st){let Rt=ft(Dt,.25),gt=Rt?k(-Rt.dx,-Rt.dy):Dt.a*180/Math.PI+90;m("counter",Dt.x,Dt.y,gt,Rt&&Rt.i%2===0?[Dt.d,Dt.w]:[Dt.w,Dt.d])}continue}}if(Bt&&(zt&&zt.rect||$.length+Qs(N).length)){let dt=zt&&zt.rect?[zt]:Qs(N),st=dt[0];if(dt.length>1&&dt.slice(1).some(Ut=>Ut.w*Ut.d>.25*st.w*st.d&&Ce(Ut.x-st.x,Ut.y-st.y)>.15)&&!ot){let Ut=[st,...dt.slice(1).filter($t=>$t.w*$t.d>.7*st.w*st.d&&Ce($t.x-st.x,$t.y-st.y)>.15).slice(0,1)];if(Ut.length===2){Ut.forEach(($t,ge)=>m("square2",$t.x,$t.y,$t.a*180/Math.PI+90,[$t.w,$t.d,ge?.3:.42])),W.push(...Ut);continue}}let Dt=Math.max(st.w,st.d),Rt=Math.min(st.w,st.d),gt=ft(st,.25);if(Rt<.12)continue;let Z=i.zone[i.at(st.x,st.y)],It=Z>=0&&i.zones[Z]?i.zones[Z].type:"",Nt=gt?gt.i%2?[st.w,st.d]:[st.d,st.w]:[Dt,Rt],Ot=gt?k(-gt.dx,-gt.dy):(st.a+(st.w>=st.d?0:Math.PI/2))*180/Math.PI+90;if(It==="bath"||It==="kitchen"&&Rt>.5){It==="bath"?Dt>1.35&&Rt>.6?m("tub",st.x,st.y,Ot,gt&&gt.i%2===(st.w>st.d?1:0)?[Dt,Rt]:[Dt,Rt]):Rt>.68?m("shower2",st.x,st.y,Ot,[st.w,st.d]):Dt<.75&&Rt>.32&&Rt<.5&&Dt>.5&&gt?m("toilet",st.x,st.y,Ot,[]):m(Dt>.75?"vanity2":"basin2",st.x,st.y,Ot,Nt):m(gt?"counter":"island2",st.x,st.y,Ot,Nt);continue}if(It==="bed"||It==="master"){if(Dt>1.7&&Rt>.8){m("bed2",st.x,st.y,Ot,gt?Nt:[Rt,Dt],"bed");continue}if(Dt<.62){m("nightstand",st.x,st.y,Ot,Nt);continue}if(gt&&Rt<.75&&Nt[0]>=Nt[1]){m(Rt>.5?"closet":"dresser",st.x,st.y,Ot,Rt>.5?[...Nt,Math.min(2.35,p-.15)]:Nt);continue}}if(zt&&zt.rect&&N[0].curved&&Dt>1.4&&Dt<3.4&&Rt>.7&&Rt<1.2&&It!=="bed"&&It!=="master"){m("sofa2",st.x,st.y,Ot,gt?Nt:[Dt,Rt],"sofa");continue}if(It==="living"&&gt&&Dt<1.1&&Rt>.68){m("sofa2",st.x,st.y,Ot,Nt);continue}if(It==="living"&&Dt>1.5&&Rt>.7&&Rt<1.15){m("sofa2",st.x,st.y,Ot,gt?Nt:[Dt,Rt],"sofa");continue}if(gt&&Rt<.62&&Dt>.7){m(It==="living"?"dresser":Dt<1.9&&Rt<.5?"desk2":"dresser",st.x,st.y,Ot,It==="living"||!(Dt<1.9&&Rt<.5)?Nt:[...Nt,.75]);continue}wt(st,0);continue}if(R<.16)continue;let Qt=E1(N,F).sort((dt,st)=>st.A-dt.A),Lt=Qt.reduce((dt,st)=>dt+st.A,0);if(!Qt.length||Lt<.05){R>.5&&g++;continue}let me=N.map(Vr).find(dt=>dt&&dt.w>.16&&dt.w<.42);if(pt(F)&&R<.56){let dt=me&&R<.5,st=O(),Dt;if(dt)Dt=k(me.x-F.x,me.y-F.y);else{let Z=Math.max(st.xm,st.xp,st.ym,st.yp);Dt=Z===st.xm?nt(1,0):Z===st.xp?nt(-1,0):Z===st.ym?nt(0,1):nt(0,-1)}let Rt=null,gt=.75;for(let Z of W){let It=at(Z,F.x,F.y);It.d<gt&&(gt=It.d,Rt=Z)}Rt?J(F,Rt,dt):m(dt?"stool":"seat",F.x,F.y,Dt,dt?[.46]:[]);continue}let he=0,ne=[],Kt=R>1.25,Xt=Kt||u.length%2?"fabric":"fabric2";if(Qt.length===1&&Qt[0].A>.3&&tt&&R<3.6){if(R>1.3&&et>.6&&et<1.15){m("sofa2",F.x,F.y,ot?k(-ot.dx,-ot.dy):F.w>F.d?nt(0,1):nt(1,0),ot?ot.i%2?[F.w,F.d]:[F.d,F.w]:[R,et],"sofa");continue}wt(F,0);continue}for(let dt of Qt.slice(0,40)){if(dt.A<.012)continue;let st=dt.t<.33&&dt.L/dt.t>1.8&&dt.out>.24,Dt=st&&dt.L<.95&&Kt;ne.push(["p",dt.pts.map(Rt=>Rt.map(qn)),st?.06:.08,st?Dt?.52:.68:dt.t<.26&&dt.A<.16&&Qt.length>3?.5:.34,st||!(dt.t<.26&&dt.A<.16&&Qt.length>3)?Xt:he++%3===1&&he<6?"accent":Xt,Math.min(.05,dt.t*.22)])}if(ne.length){if(!ne.some(dt=>dt[3]>.5)&&R<1.2&&Qt.length<3)for(let dt of ne)dt[3]=.4;M(ne,Kt&&et>.5?"sofa":null,F.x,F.y),u[u.length-1].c=[qn(F.x),qn(F.y),qn(F.w),qn(F.d)]}else R>.5&&g++}for(let N of l){let q=L=>n.some(nt=>nt!==N.path[0]&&T(nt).door&&a(nt).some(([St,At])=>{if(Ce(At[0]-St[0],At[1]-St[1])<N.r*.6)return!1;let zt=(L[0]-N.c[0])/N.r,kt=(L[1]-N.c[1])/N.r;return[St,At].every(Bt=>Math.abs(-(Bt[0]-N.c[0])*kt+(Bt[1]-N.c[1])*zt)<.08&&(Bt[0]-N.c[0])*zt+(Bt[1]-N.c[1])*kt>-.1)}))?0:1,[F,R]=[N.p0,N.p1].map(L=>({q:L,w:q(L)})).sort((L,nt)=>L.w-nt.w);if(!P.length||C(N.c[0],N.c[1])<2)continue;let et=R.q,tt=Math.abs(et[0]-N.c[0])>Math.abs(et[1]-N.c[1]),ht=F.q,$=(N.c[0]+ht[0])/2,_t=(N.c[1]+ht[1])/2,ot=ht[0]-N.c[0],O=ht[1]-N.c[1];m("leaf",$,_t,k(-O,ot),[N.r,.04,2.1])}let Tt={bed:"\u05D0\u05D6\u05D5\u05E8 \u05E9\u05D9\u05E0\u05D4",sofa:"\u05E4\u05D9\u05E0\u05EA \u05D9\u05E9\u05D9\u05D1\u05D4",dining:"\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05DB\u05DC",desk:"\u05E4\u05D9\u05E0\u05EA \u05E2\u05D1\u05D5\u05D3\u05D4",entry:"\u05DB\u05E0\u05D9\u05E1\u05D4",wash:"\u05D0\u05D6\u05D5\u05E8 \u05DB\u05D9\u05D5\u05E8"};for(let N of i.rooms){if(N.labels.length&&N.labels[0].name)continue;let q=y.filter($=>C($.x,$.y)===N.reg),F=j.filter($=>C($.x,$.y)===N.reg),R=i.zones[N.z0],et=R.c;if(F.some($=>!$.sink)){v.push({x:et[0],y:et[1],name:F.some($=>$.tub)?"\u05D7\u05D3\u05E8 \u05E8\u05D7\u05E6\u05D4":"\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD"});continue}if(F.length&&N.area<9){v.push({x:et[0],y:et[1],name:Tt.wash});continue}if(N.area<26){let $=q.find(_t=>_t.m==="bed");v.push({x:et[0],y:et[1],name:$?"\u05D7\u05D3\u05E8 \u05E9\u05D9\u05E0\u05D4":q[0]?{sofa:"\u05E1\u05DC\u05D5\u05DF",dining:"\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05DB\u05DC",desk:"\u05D7\u05D3\u05E8 \u05E2\u05D1\u05D5\u05D3\u05D4"}[q[0].m]:N.area<2.2?"\u05D2\u05D5\u05DE\u05D7\u05D4":"\u05D7\u05D3\u05E8"});continue}let tt=[];for(let $ of q.sort((_t,ot)=>ot.s-_t.s))tt.some(_t=>Ce(_t.x-$.x,_t.y-$.y)<2.3)||tt.push({x:$.x,y:$.y,name:Tt[$.m]});let ht={};for(let $ of tt)ht[$.name]=(ht[$.name]||0)+1,ht[$.name]>1&&($.name+=" "+ht[$.name]);v.push(...tt.length?tt:[{x:et[0],y:et[1],name:"\u05D7\u05DC\u05DC \u05DE\u05E8\u05DB\u05D6\u05D9"}])}return{items:u,labels:v,count:u.length,unknown:g}}var A1={wall:/wall|קיר|muro\b|\bmur\b|wand|beton|concrete|masonry|בטון|בלוק|גבס|gypsum/i,col:/col[su]|-cols?\b|\bcols?\b|עמוד|pillar/i,door:/door|דלת/i,win:/glaz|wind(?!er)|-win\b|\bwin\b|חלונ?|curt|זיגוג|vitr|store.?front|אלומיניום/i,dim:/dim|מידות|מידה/i,text:/text|txt|anno|iden|note|טקסט|symb|title|legend|טבלה|leader/i,hatch:/patt?\b|hatch|-pat|מילוי/i,grid:/grid|axis|axes|צירים/i,beam:/beam|fstn|קורה|קורות|girder/i,clng:/clng|ceil|תקרה|light|elec|חשמל|תאורה/i,san:/sanr|sanit|plumb|fixt|כלים|סניט|אינסטל|toilet|bath/i,plant:/plnt|plant|tree|צמח|עצים/i,furn:/furn|ריהוט|רהוט|equip|casework|carpent|millwork|נגר/i,stair:/stair|strs|מדרג/i,site:/site|pave|prop|slab|area|footprint|courtyard|גבול|frame|vport|viewport|מסגרת/i},C1={},ke=n=>C1[n]||=Object.fromEntries(Object.entries(A1).map(([t,e])=>[t,e.test(n||"")])),Gr=n=>{let t=1e18,e=1e18,i=-1e18,s=-1e18;for(let r of n)r[0]<t&&(t=r[0]),r[0]>i&&(i=r[0]),r[1]<e&&(e=r[1]),r[1]>s&&(s=r[1]);return[t,e,i,s]},er=n=>{let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=n[i][0]*n[e][1]-n[e][0]*n[i][1];return t/2},xc=n=>n.reduce((t,e,i)=>t+Math.hypot(e[0]-n[(i+1)%n.length][0],e[1]-n[(i+1)%n.length][1]),0),$n=n=>{let t=[];for(let e=1;e<n.pts.length;e++)t.push([n.pts[e-1],n.pts[e]]);return n.closed&&n.pts.length>2&&t.push([n.pts[n.pts.length-1],n.pts[0]]),t};function ff(n){let t=0,e=0,i=n.length;for(let p of n)t+=p[0],e+=p[1];t/=i,e/=i;let s=0,r=0,o=0,a=0,l=0;for(let p of n){let b=p[0]-t,m=p[1]-e,M=b*b+m*m;s+=b*b,r+=m*m,o+=b*m,a+=b*M/2,l+=m*M/2}let c=s*r-o*o;if(Math.abs(c)<1e-12)return null;let h=(a*r-l*o)/c,d=(l*s-a*o)/c,f=[t+h,e+d],u=0;for(let p of n)u+=Math.hypot(p[0]-f[0],p[1]-f[1]);u/=i;let v=0,y=0,g=0;for(let p of n)v=Math.max(v,Math.abs(Math.hypot(p[0]-f[0],p[1]-f[1])-u));for(let p=1;p<i;p++){let b=Math.atan2(n[p][1]-f[1],n[p][0]-f[0])-Math.atan2(n[p-1][1]-f[1],n[p-1][0]-f[0]);for(;b>Math.PI;)b-=2*Math.PI;for(;b<-Math.PI;)b+=2*Math.PI;y+=b,g=Math.max(g,Math.abs(b))}return{c:f,r:u,e:v,sw:y,st:g}}function df(n){let t=[],e=null,i=()=>{if(e&&e.pts.length>=5){let s=ff(e.pts);s&&s.e<s.r*.025&&s.st<.75&&t.push({...s,p0:e.pts[0],p1:e.pts[e.pts.length-1],layer:e.layer,path:e.src})}e=null};for(let s of n)if(s.stroke){if(s.pts.length>=5){if(i(),e={pts:s.pts,layer:s.layer,src:[s]},s.closed&&s.pts.length>5&&(e.pts=[...s.pts,s.pts[0]]),i(),!t.length||t[t.length-1].path[0]!==s)for(let[r,o]of[[1,0],[2,0],[0,1],[0,2]]){let a=s.pts.slice(r,s.pts.length-o);if(a.length<6)continue;let l=ff(a);if(l&&l.e<l.r*.012&&l.st<.75&&Math.abs(l.sw)>.7){t.push({...l,p0:a[0],p1:a[a.length-1],layer:s.layer,path:[s]});break}}continue}if(s.pts.length===2){let r=e&&e.pts[e.pts.length-1];e&&e.layer===s.layer&&Math.hypot(r[0]-s.pts[0][0],r[1]-s.pts[0][1])<.001*(1+Math.abs(r[0]))?(e.pts.push(s.pts[1]),e.src.push(s)):(i(),e={pts:[...s.pts],layer:s.layer,src:[s]})}else i()}return i(),t}function pf(n,t){let e=n.texts.map(u=>({t:u,m:u.s.replace(",",".").match(/^(\d{1,5}(?:\.\d+)?)$/)})).filter(u=>u.m).map(u=>({...u.t,v:+u.m[1]})).filter(u=>u.v>0),i=n.paths.some(u=>ke(u.layer).dim),s=[];for(let u of n.paths)if(u.stroke&&(!i||ke(u.layer).dim))for(let[v,y]of $n(u)){let g=Math.hypot(y[0]-v[0],y[1]-v[1]);g>(n.w||1e3)*.002&&s.push({a:v,b:y,l:g,ux:(y[0]-v[0])/g,uy:(y[1]-v[1])/g})}let r=[];for(let u of e){let v=0;for(let y of s){if(Math.abs(y.ux*u.uy-y.uy*u.ux)>.02)continue;let g=u.cx-y.a[0],p=u.cy-y.a[1],b=g*y.ux+p*y.uy;if(!(Math.abs(-g*y.uy+p*y.ux)>u.h*2.3||b<-u.h*2.5||b>y.l+u.h*2.5)&&(r.push({q:u,v:u.v,l:y.l,off:Math.abs(b-y.l/2)/y.l,s:y}),++v>7))break}}let o=null,a=(u,v)=>{let y=new Map;for(let p of r){let b=Math.abs(p.l-u*p.v-v);b<.25+.004*p.l&&(!y.has(p.q)||b<y.get(p.q).e)&&y.set(p.q,{c:p,e:b})}let g=new Set([...y.values()].map(p=>p.c.v));return{a:u,b:v,hit:y,n:y.size,u:g.size}},l=new Set(r.map(u=>u.q)).size,c=Math.min(r.length,260),h=(u,v)=>{if(!(u>0))return;let y=a(u,v);(!o||y.u*3+y.n>o.u*3+o.n+(v?.5:0))&&(o=y)};for(let u=0;u<c;u++){h(r[u].l/r[u].v,0);for(let v=u+1;v<c;v++){let y=r[u].v-r[v].v;if(Math.abs(y)<.2*Math.max(r[u].v,r[v].v)||r[u].q===r[v].q)continue;let g=(r[u].l-r[v].l)/y,p=r[u].l-g*r[u].v;g<=0||p<-.5||p>24||c>120&&(u*7+v)%Math.ceil(c/90)||h(g,p)}}if(o&&o.u>=2)for(let u=0;u<3;u++){let v=[...o.hit.values()].map(T=>T.c),y=0,g=0,p=0,b=0;for(let T of v)y+=T.v,g+=T.l,p+=T.v*T.v,b+=T.v*T.l;let m=v.length,M=m*p-y*y;if(Math.abs(M)<1e-9)break;let S=o.b?(m*b-y*g)/M:b/p,C=o.b?(g-S*y)/m:0,E=a(S,C);E.n>=o.n&&(o=E)}else o=null;let d=t.filter(u=>Math.abs(Math.abs(u.sw)-Math.PI/2)<.35&&(!n.paths.some(v=>ke(v.layer).door)||ke(u.layer).door)).map(u=>u.r).sort((u,v)=>u-v),f=d[d.length>>1];if(o){let u=[...o.hit.values()].map(b=>b.c.v).sort((b,m)=>b-m),v=u[u.length-1],y=u[u.length>>1],g=0,p=-1;for(let b of[.01,.001,1]){let m=b/o.a,M=0;f&&f*m>.5&&f*m<1.5&&(M+=3),v*b>2&&v*b<90&&(M+=1.5),y*b>.15&&y*b<25&&(M+=1),n.w&&m/35278e-8>15&&m/35278e-8<520&&(M+=1),b===1&&u.every(S=>Number.isInteger(S)&&S>30)&&(M-=3),M>p&&(p=M,g=m)}return{k:g,from:"dims",n:o.n,tot:l,unit:g*o.a,miss:[...new Set(r.map(b=>b.q))].filter(b=>!o.hit.has(b)).map(b=>b.v)}}for(let u of n.texts){let v=u.s.match(/1\s*[:/]\s*(\d{2,3})\b/);if(v&&n.w&&+v[1]>=20&&+v[1]<=500){let y=35278e-8*+v[1];if(!f||f*y>.55&&f*y<1.3)return{k:y,from:"page",n:0,tot:l}}}return f?{k:.82/f,from:"door",n:0,tot:l}:null}function yc(n,t={}){let e={notes:[],layers:new Set(n.paths.map(_=>_.layer)).size},i=df(n.paths),s=n.unit?{k:n.unit,from:"units",n:0,tot:0}:pf(n,i);if(n.unit){let _=pf({...n,w:0},i);_&&_.from==="dims"&&(e.dims=[_.n,_.tot],(n.guessed||Math.abs(_.k/n.unit-1)>.02&&_.n>=4&&_.k/n.unit>1.5)&&(s=_))}s||(s={k:n.w?.01764:1,from:"guess",n:0,tot:0}),e.scale=s,e.map=null,s.from==="dims"&&(e.dims=[s.n,s.tot]);let r=s.k,o=_=>[_[0]*r,_[1]*r],a=n.paths.map(_=>({..._,pts:_.pts.map(o),src:_})),l=n.texts.map(_=>({..._,x:_.x*r,y:_.y*r,cx:_.cx*r,cy:_.cy*r,h:_.h*r,w:_.w*r})),c=a.some(_=>ke(_.layer).wall),h=_=>/^(25[0-5]|24\d),(25[0-5]|24\d),(25[0-5]|24\d)$/.test(_),d=_=>2*Math.abs(er(_.pts))/(xc(_.pts)||1),f=_=>{let I=ke(_.layer);return(I.wall||I.col)&&!I.text&&!I.dim&&!I.furn},u=_=>{let I=new Map;for(let D of _){let X=I.get(D.g)||[];X.push(D),I.set(D.g,X)}return[...I.values()]},v=a.filter(_=>_.fill&&!h(_.fc)&&Math.abs(er(_.pts))>4e-4),y=_=>Math.abs(er(_.pts))>.012&&d(_)>.018&&d(_)<.42;if(c)v=v.filter(_=>f(_)&&(y(_)||ke(_.layer).col||d(_)<.3));else{let _={};for(let I of v.filter(y))(_[I.layer+I.fc]||=[]).push(I);v=Object.values(_).filter(I=>I.length>=3&&I.reduce((D,X)=>D+Math.abs(er(X.pts)),0)>.5).flat()}let g="fill",p=_=>_.reduce((I,D)=>I+Math.abs(er(D.pts)),0);if(p(v)<.8){let _=a.filter(I=>I.stroke&&(I.closed||Math.hypot(I.pts[0][0]-I.pts[I.pts.length-1][0],I.pts[0][1]-I.pts[I.pts.length-1][1])<.01)&&I.pts.length>3&&(!c||f(I))&&y(I));c&&p(_)>.8?(v=_,g="outline"):(v=[],g="lines")}let b={},m=v.length?v:a.filter(_=>_.stroke&&(!c||f(_)));for(let _ of m)for(let[I,D]of $n(_)){let X=Math.hypot(D[0]-I[0],D[1]-I[1]);if(X<.25)continue;let Y=Math.atan2(D[1]-I[1],D[0]-I[0])*180/Math.PI;Y=(Y%90+90)%90;let G=Math.round(Y*2)/2%90;b[G]||=[0,0],b[G][0]+=X,b[G][1]+=X*(Y>89.7?Y-90:Y)}let M=Object.values(b).sort((_,I)=>I[0]-_[0])[0],S=M?M[1]/M[0]:0;if(S>45&&(S-=90),Math.abs(S)<.12&&(S=0),S){let _=Math.cos(-S*Math.PI/180),I=Math.sin(-S*Math.PI/180),D=X=>[X[0]*_-X[1]*I,X[0]*I+X[1]*_];for(let X of a)X.pts=X.pts.map(D);for(let X of l)[X.x,X.y]=D([X.x,X.y]),[X.cx,X.cy]=D([X.cx,X.cy]),[X.ux,X.uy]=D([X.ux,X.uy]);e.turn=S}let C=(v.length?[...v,...a.filter(_=>_.stroke&&(ke(_.layer).win||ke(_.layer).door)&&xc(_.pts)<40)]:a.filter(_=>_.stroke&&(!c||f(_))&&!ke(_.layer).hatch)).map(_=>({p:_,b:Gr(_.pts)})),E=C.map((_,I)=>I),T=_=>{for(;E[_]!==_;)_=E[_]=E[E[_]];return _},w=1.6;if(C.length<4e3)for(let _=0;_<C.length;_++)for(let I=_+1;I<C.length;I++){let D=C[_].b,X=C[I].b;D[0]-w<X[2]&&X[0]-w<D[2]&&D[1]-w<X[3]&&X[1]-w<D[3]&&(E[T(_)]=T(I))}let x={};C.forEach((_,I)=>{let D=x[T(I)]||={b:[1e9,1e9,-1e9,-1e9],n:0,s:0};D.b=[Math.min(D.b[0],_.b[0]),Math.min(D.b[1],_.b[1]),Math.max(D.b[2],_.b[2]),Math.max(D.b[3],_.b[3])],D.n++,D.s+=v.length?Math.abs(er(_.p.pts)):xc(_.p.pts)*.1});let A=Object.values(x).sort((_,I)=>I.s-_.s)[0];if(!A)throw new Error("no-walls");e.others=Object.values(x).filter(_=>_!==A&&_.s>A.s*.3).length;let U=[A.b[0]-2.2,A.b[1]-2.2,A.b[2]+2.2,A.b[3]+2.2],B=[A.b[0],A.b[1]],P=_=>(_[0]+_[2])/2>U[0]&&(_[0]+_[2])/2<U[2]&&(_[1]+_[3])/2>U[1]&&(_[1]+_[3])/2<U[3];a=a.filter(_=>P(Gr(_.pts))),v=v.filter(_=>P(Gr(_.pts)));for(let _ of a)_.pts=_.pts.map(I=>[I[0]-B[0],I[1]-B[1]]);l=l.filter(_=>_.cx>U[0]-1&&_.cx<U[2]+1&&_.cy>U[1]-1&&_.cy<U[3]+1);for(let _ of l)_.x-=B[0],_.y-=B[1],_.cx-=B[0],_.cy-=B[1];e.map={k:r,th:S,O:B},i=df(a);let z=_=>$n(_).every(([I,D])=>Math.abs(I[0]-D[0])<.004||Math.abs(I[1]-D[1])<.004),V=[],W=[],j=_=>{let I=0,D=[];for(let X of[!0,!1]){let Y=_.filter(G=>G.h===X).sort((G,rt)=>G.c-rt.c);for(let G=0;G<Y.length;G++){let rt=[[Y[G].s,Y[G].e]];for(let lt=G+1;lt<Y.length&&Y[lt].c-Y[G].c<.46&&rt.length;lt++){let Mt=Y[lt].c-Y[G].c,Vt=[];for(let[Pt,Yt]of rt){let ue=Math.max(Pt,Y[lt].s),Ee=Math.min(Yt,Y[lt].e);Ee-ue>.02?(Mt>.045&&Ee-ue>Math.max(.14,Mt*.7)&&(D.push({h:X,c0:Y[G].c,c1:Y[lt].c,a:ue,b:Ee}),Ee-ue>.8&&(I+=Ee-ue)),ue-Pt>.02&&Vt.push([Pt,ue]),Yt-Ee>.02&&Vt.push([Ee,Yt])):Vt.push([Pt,Yt])}rt=Vt}}}return{n:I,g:D}},Q=_=>$n(_).map(([I,D])=>Math.abs(I[1]-D[1])<.004?{h:!0,c:(I[1]+D[1])/2,s:Math.min(I[0],D[0]),e:Math.max(I[0],D[0])}:Math.abs(I[0]-D[0])<.004?{h:!1,c:(I[0]+D[0])/2,s:Math.min(I[1],D[1]),e:Math.max(I[1],D[1])}:null).filter(I=>I&&I.e-I.s>.015),ft=null;if(g==="lines"&&!c){let _={};for(let X of a){let Y=ke(X.layer);!X.stroke||Y.dim||Y.text||Y.hatch||Y.furn||Y.san||Y.plant||Y.grid||Y.win||Y.door||(_[[X.layer,X.sc,X.lw.toFixed(2)].join("|")]||=[]).push(X)}let I=Object.values(_).map(X=>({l:X,lw:X[0].lw,n:X.length<6e3?j(X.flatMap(Q)).n:0})).sort((X,Y)=>Y.n-X.n),D=I[0];if(D&&D.n>4){let X=I.filter(Y=>Y.n>D.n*.4).sort((Y,G)=>G.lw-Y.lw)[0];ft=new Set(I.filter(Y=>Y===X||Y.lw>=X.lw&&Y.n>1).flatMap(Y=>Y.l))}}if(g==="lines"){for(let _ of a)if(_.stroke&&(ft?ft.has(_):!c||f(_))&&!ke(_.layer).hatch&&!ke(_.layer).dim&&!ke(_.layer).text)for(let I of $n(_))V.push(I)}let k=v.filter(_=>_.pts.length===3||_.pts.length===4&&Math.hypot(_.pts[0][0]-_.pts[3][0],_.pts[0][1]-_.pts[3][1])<1e-6),at=v.filter(_=>!k.includes(_)),J=[];{let _=new Map;for(let I of k){let D=Gr(I.pts),X=D.map(G=>Math.round(G*250)).join(),Y=_.get(X);Y?Y.done||(Y.done=!0,J.push({g:"q"+J.length,pts:[[D[0],D[1]],[D[2],D[1]],[D[2],D[3]],[D[0],D[3]]]})):_.set(X,{t:I})}for(let I of _.values())I.done||at.push(I.t)}let pt=u([...at,...J]),wt=[],it=[],yt=[];for(let _ of pt)if(_.every(z)){wt.push(_);for(let I of _)for(let D of I.pts)it.push(D[0]),yt.push(D[1])}else W.push(..._);let Tt=_=>{_.sort((G,rt)=>G-rt);let I=[],D=0,X=0,Y=-1e9;for(let G of _)G-Y>.004&&X&&(I.push(D/X),D=X=0),D+=G,X++,Y=G;return X&&I.push(D/X),I},N=[],q=[],F=0,R=0,et=new Uint8Array(0),tt=(_,I)=>{let D=0,X=_.length-1;if(I<_[0]||I>=_[X])return-1;for(;X-D>1;){let Y=D+X>>1;_[Y]<=I?D=Y:X=Y}return D},ht=(_,I)=>{let D=tt(N,_),X=tt(q,I);return D>=0&&X>=0&&et[X*F+D]===1},$=(_,I,D)=>{let X=!1;for(let Y of _){let G=Y.pts;for(let rt=0,lt=G.length-1;rt<G.length;lt=rt++)G[rt][1]>D!=G[lt][1]>D&&I<(G[lt][0]-G[rt][0])*(D-G[rt][1])/(G[lt][1]-G[rt][1])+G[rt][0]&&(X=!X)}return X},_t=()=>{N=Tt(it),q=Tt(yt),F=N.length-1,R=q.length-1,et=new Uint8Array(Math.max(0,F*R))};if(wt.length){_t();for(let _ of wt){let I=Gr(_.flatMap(D=>D.pts));for(let D=0;D<R;D++){let X=(q[D]+q[D+1])/2;if(!(X<I[1]||X>I[3]))for(let Y=0;Y<F;Y++){let G=(N[Y]+N[Y+1])/2;G>I[0]&&G<I[2]&&!et[D*F+Y]&&$(_,G,X)&&(et[D*F+Y]=1)}}}}let ot=null;if(g==="lines"){let _=V.map(([D,X])=>Math.abs(D[1]-X[1])<.004?{h:!0,c:(D[1]+X[1])/2,s:Math.min(D[0],X[0]),e:Math.max(D[0],X[0])}:Math.abs(D[0]-X[0])<.004?{h:!1,c:(D[0]+X[0])/2,s:Math.min(D[1],X[1]),e:Math.max(D[1],X[1])}:null).filter(D=>D&&D.e-D.s>.015);for(let D of _)D.h?(yt.push(D.c),it.push(D.s,D.e)):(it.push(D.c),yt.push(D.s,D.e));if(_.length>5){_t();let D=new Uint8Array((F+1)*(R+1)),X=new Uint8Array((F+1)*(R+1)),Y=(lt,Mt)=>{let Vt=0,Pt=1e9,Yt=Math.max(0,tt(lt,Mt)-1);for(let ue=Yt;ue<Math.min(lt.length,Yt+4);ue++)Math.abs(lt[ue]-Mt)<Pt&&(Pt=Math.abs(lt[ue]-Mt),Vt=ue);return Mt>=lt[lt.length-1]-.005&&(Vt=lt.length-1),Vt};for(let lt of _)if(lt.h){let Mt=Y(q,lt.c);for(let Vt=Y(N,lt.s);Vt<Y(N,lt.e);Vt++)D[Mt*(F+1)+Vt]=1}else{let Mt=Y(N,lt.c);for(let Vt=Y(q,lt.s);Vt<Y(q,lt.e);Vt++)X[Vt*(F+1)+Mt]=1}let G=new Int32Array(F*R).fill(-1),rt=0;for(let lt=0;lt<F*R;lt++){if(G[lt]>=0)continue;let Mt=[lt],Vt=[];G[lt]=rt;let Pt=0,Yt=0,ue=!1;for(;Mt.length;){let ee=Mt.pop(),oe=ee%F,be=ee/F|0,rn=N[oe+1]-N[oe],we=q[be+1]-q[be];Vt.push(ee),Pt+=rn*we;for(let[kn,Pn,ie,Me]of[[D[be*(F+1)+oe],be>0,-F,rn],[D[(be+1)*(F+1)+oe],be<R-1,F,rn],[X[be*(F+1)+oe],oe>0,-1,we],[X[be*(F+1)+oe+1],oe<F-1,1,we]]){if(kn){Yt+=Me;continue}if(!Pn){ue=!0;continue}G[ee+ie]<0&&(G[ee+ie]=rt,Mt.push(ee+ie))}}let Ee=2*Pt/(Yt||1);if(!ue&&Ee>.02&&Ee<.42){let ee=1e9;for(let oe of Vt)et[oe]=2;if(Ee>.02)for(let oe of Vt)et[oe]=1}rt++}}if(_.length>5)for(let D of j(_).g){let[X,Y,G,rt]=D.h?[D.a,D.b,D.c0,D.c1]:[D.c0,D.c1,D.a,D.b];for(let lt=Math.max(0,tt(q,G)-1);lt<R&&q[lt]<rt;lt++){let Mt=(q[lt]+q[lt+1])/2;if(!(Mt<G||Mt>rt))for(let Vt=Math.max(0,tt(N,X)-1);Vt<F&&N[Vt]<Y;Vt++){let Pt=(N[Vt]+N[Vt+1])/2;Pt>X&&Pt<Y&&(et[lt*F+Vt]=1)}}}let I=0;for(let D=0;D<R;D++)for(let X=0;X<F;X++)et[D*F+X]&&(I+=(N[X+1]-N[X])*(q[D+1]-q[D]));if(I<.8){let D=[...new Set(a.map(rt=>rt.layer))],X=new Set(c?D.filter(rt=>ke(rt).wall):D.filter(rt=>{let lt=ke(rt);return!(lt.dim||lt.text||lt.hatch||lt.furn||lt.san||lt.plant||lt.grid||lt.door||lt.win)})),Y={segs:a.filter(rt=>rt.stroke).flatMap(rt=>$n(rt).map(([lt,Mt])=>({a:lt,b:Mt,layer:rt.layer,blk:""}))),arcs:i.map(rt=>({c:rt.c,r:rt.r,sw:Math.abs(rt.sw)*180/Math.PI,p0:rt.p0,p1:rt.p1,layer:rt.layer})),texts:[],ins:[]};if(ot=Xo(Y,[...X],t.name||""),g=ot.single?"single":"pairs",ot.walls.length<3)throw new Error("no-walls");let G=ot.off||[0,0];for(let rt of ot.walls)rt.x1+=G[0],rt.x2+=G[0],rt.y1+=G[1],rt.y2+=G[1]}}e.mode=g;for(let _=0;_<2;_++)for(let[I,D,X,Y]of[[R,F,N,(G,rt)=>G*F+rt],[F,R,q,(G,rt)=>rt*F+G]])for(let G=0;G<I;G++)for(let rt=0;rt<D;){if(et[Y(G,rt)]){rt++;continue}let lt=rt;for(;lt<D&&!et[Y(G,lt)];)lt++;if(rt>0&&lt<D&&X[lt]-X[rt]<.03)for(let Mt=rt;Mt<lt;Mt++)et[Y(G,Mt)]=1;rt=lt}let O=new Map,L=(_,I,D,X)=>{let Y=[_,I,D,X].join();O.has(Y)||O.set(Y,{i0:_,i1:I,j0:D,j1:X,x0:N[_],x1:N[I+1],y0:q[D],y1:q[X+1]})},nt=(_,I,D,X)=>{for(let Y=D;Y<=X;Y++)for(let G=_;G<=I;G++)if(!et[Y*F+G])return!1;return!0};for(let _=0;_<R;_++)for(let I=0;I<F;I++)if(et[_*F+I]&&(!I||!et[_*F+I-1])){let D=I;for(;D+1<F&&et[_*F+D+1];)D++;let X=_,Y=_;for(;X>0&&nt(I,D,X-1,X-1);)X--;for(;Y<R-1&&nt(I,D,Y+1,Y+1);)Y++;L(I,D,X,Y)}for(let _=0;_<F;_++)for(let I=0;I<R;I++)if(et[I*F+_]&&(!I||!et[(I-1)*F+_])){let D=I;for(;D+1<R&&et[(D+1)*F+_];)D++;let X=_,Y=_;for(;X>0&&nt(X-1,X-1,I,D);)X--;for(;Y<F-1&&nt(Y+1,Y+1,I,D);)Y++;L(X,Y,I,D)}let St=new Uint8Array(F*R),At=_=>{let I=0;for(let D=_.j0;D<=_.j1;D++)for(let X=_.i0;X<=_.i1;X++)St[D*F+X]||(I+=(N[X+1]-N[X])*(q[D+1]-q[D]));return I},bt=[];for(let _ of[...O.values()].map(I=>{let D=I.x1-I.x0,X=I.y1-I.y0;return{...I,h:D>=X,L:Math.max(D,X),t:Math.min(D,X)}}).filter(I=>I.t>.035&&I.t<=.55&&I.L>.12&&I.L>1.7*I.t).sort((I,D)=>D.L-I.L))if(!(At(_)<.45*_.L*_.t||At(_)<.008)){for(let I=_.j0;I<=_.j1;I++)for(let D=_.i0;D<=_.i1;D++)St[I*F+D]=1;bt.push({h:_.h,c:_.h?(_.y0+_.y1)/2:(_.x0+_.x1)/2,t:_.t,s0:_.h?_.x0:_.y0,s1:_.h?_.x1:_.y1,ops:[]})}let zt=[];for(let _=0;_<R;_++)for(let I=0;I<F;I++){if(!et[_*F+I]||St[_*F+I])continue;let D=I,X=(Vt,Pt)=>et[Pt*F+Vt]&&!St[Pt*F+Vt];for(;D+1<F&&X(D+1,_);)D++;let Y=_;for(;Y+1<R;Y++){let Vt=!0;for(let Pt=I;Pt<=D;Pt++)X(Pt,Y+1)||(Vt=!1);if(!Vt)break}for(let Vt=_;Vt<=Y;Vt++)for(let Pt=I;Pt<=D;Pt++)St[Vt*F+Pt]=1;let G=N[I],rt=q[_],lt=N[D+1]-G,Mt=q[Y+1]-rt;lt>.02&&Mt>.02&&lt*Mt>.004&&zt.push({x:G,y:rt,w:lt,d:Mt})}let kt=(_,I,D)=>_?[D,I]:[I,D],Bt=(_,I,D)=>ht(...kt(_,I,D)),jt=(_,I,D,X,Y)=>{for(let G=.005;G<=Y;G+=.01)if(Bt(_,I,D+X*G))return G-.005;return null},Qt=(_,I,D,X)=>{let Y=_?N:q,G=D+X*.02,rt=D,lt=.03;for(let Mt of Y)Math.abs(Mt-D)<lt&&(lt=Math.abs(Mt-D),rt=Mt);return rt},Lt=(_,I,D,X=.02)=>_.h===I&&Math.abs(_.c-D)<Math.max(_.t/2,.04)+X,me=(_,I,D)=>bt.find(X=>X.h!==_&&Math.abs(X.c-D)<=X.t/2+.03&&I>X.s0-.03&&I<X.s1+.03);function he(_,I,D,X,Y){let G=bt.find(Pt=>Lt(Pt,_,I)&&Math.abs(Pt.s1-X)<.06),rt=bt.find(Pt=>Pt!==G&&Lt(Pt,_,I)&&Math.abs(Pt.s0-Y)<.06);if(G&&rt)return G.s1=rt.s1,G.ops.push(...rt.ops),rt.s1-rt.s0>G.s1-G.s0&&(G.c=rt.c,G.t=rt.t),bt.splice(bt.indexOf(rt),1),G;if(G){G.s1=Y;let Pt=me(_,G.c,Y+.03);return Pt?G.s1=Pt.c:G.s1+=.02,G}if(rt){rt.s0=X;let Pt=me(_,rt.c,X-.03);return Pt?rt.s0=Pt.c:rt.s0-=.02,rt}let lt={h:_,c:I,t:D,s0:X-.02,s1:Y+.02,ops:[]},Mt=me(_,I,X-.03),Vt=me(_,I,Y+.03);return Mt&&(lt.s0=Mt.c),Vt&&(lt.s1=Vt.c),bt.push(lt),lt}let ne=l.map(_=>({..._,v:+(_.s.match(/^(\d{3,4})$/)||[])[1]})).filter(_=>_.v).map(_=>({..._,m:s.unit?_.v*s.unit:_.v>1e3?_.v/1e3:_.v/100})).filter(_=>_.m>=1.9&&_.m<=3.2),Kt=(_,I)=>{let D=null,X=.9;for(let Y of ne){let G=Math.hypot(Y.cx-_,Y.cy-I);G<X&&(X=G,D=Y.m)}return D},Xt=a.some(_=>ke(_.layer).door),dt=i.filter(_=>_.r>.42&&_.r<2.2&&Math.abs(_.sw)>.7&&Math.abs(_.sw)<2.1&&(!Xt||ke(_.layer).door)),st=[],Dt=[];dt=dt.filter(_=>Dt.some(I=>Math.hypot(_.c[0]-I.c[0],_.c[1]-I.c[1])<.08&&Math.abs(_.r-I.r)<.05&&Math.hypot(_.p0[0]-I.p0[0],_.p0[1]-I.p0[1])<.2)?!1:(Dt.push(_),!0)),e.arcs=dt.length;let Rt=(_,I)=>{let D=null;for(let[X,Y]of[[_.p0,_.p1],[_.p1,_.p0]]){let G=X[0]-_.c[0],rt=X[1]-_.c[1],lt=Math.abs(G)>Math.abs(rt);if(Math.min(Math.abs(G),Math.abs(rt))>_.r*.22)continue;let Mt=lt?_.c[0]:_.c[1],Vt=lt?X[0]:X[1],Pt=lt?_.c[1]:_.c[0],Yt=Math.sign(Vt-Mt),ue=Math.sign((lt?Y[1]:Y[0])-Pt),Ee=[],ee=null;for(let Me=-.34;Me<=.341;Me+=.02){let qe=Pt+Me,bi=(Mt+Vt)/2;if(Bt(lt,qe,bi))continue;let Gi=jt(lt,qe,bi,Yt,_.r/2+I),wi=jt(lt,qe,bi,-Yt,_.r/2+I);if(wi==null)continue;let Go=dt.some(aa=>aa!==_&&Math.abs(aa.r-_.r)<.15&&[aa.p0,aa.p1].some(Jc=>Math.hypot(Jc[0]-X[0],Jc[1]-X[1])<.16));Gi==null&&!Go||Ee.push({c:qe,s0:wi,s1:Gi??_.r/2,dbl:Gi==null})}if(!Ee.length)continue;Ee.sort((Me,qe)=>Me.s0+Me.s1-(qe.s0+qe.s1));let oe=Ee[0].s0+Ee[0].s1,be=Ee.filter(Me=>Me.s0+Me.s1<oe+.05);ee=be.sort((Me,qe)=>Math.abs(Me.c-Pt)-Math.abs(qe.c-Pt))[0];let rn=(Mt+Vt)/2,we=Qt(lt,ee.c,Yt>0?rn-ee.s0:rn-ee.s1),kn=Qt(lt,ee.c,Yt>0?rn+ee.s1:rn+ee.s0),Pn=be.length*.1-Math.abs(ee.c-Pt)-Math.abs(oe-_.r),ie=bt.filter(Me=>Me.h===lt&&(Math.abs(Me.s1-we)<.06||Math.abs(Me.s0-kn)<.06)&&Math.abs(Me.c-Pt)<Me.t/2+.2).sort((Me,qe)=>Math.abs(Me.c-Pt)-Math.abs(qe.c-Pt))[0];(!D||Pn+(ie?1:0)>D.score)&&(D={score:Pn+(ie?1:0),h:lt,c:ie?ie.c:(be[0].c+be[be.length-1].c)/2,t:ie?ie.t:se(be[be.length-1].c-be[0].c+.02,.08,.25),g0:we,g1:kn,flip:Yt<0,sw:ue,dbl:ee.dbl,cs:Mt,es:Vt,r:_.r})}return D};for(let _ of dt){let I=Rt(_,.3);if(!I){st.push(_);continue}let D=I.g0,X=I.g1;if(I.dbl){let Mt=jt(I.h,I.c,I.es,Math.sign(I.es-I.cs),2.4);if(Mt==null){st.push(_);continue}I.es>I.cs?X=Qt(I.h,I.c,I.es+Mt):D=Qt(I.h,I.c,I.es-Mt)}if(X-D>4.2){st.push(_);continue}let Y=bt.find(Mt=>Lt(Mt,I.h,I.c)&&Mt.s0<D-.001&&Mt.s1>X+.001);Y||(Y=he(I.h,I.c,I.t,D,X));let G=D,rt=X;if(I.dbl?I.es>I.cs?rt=I.es:G=I.es:X-D>I.r+.35&&(I.es>I.cs?rt=Math.min(X,D+I.r+.06):G=Math.max(D,X-I.r-.06)),Y.ops.some(Mt=>Math.min(Mt.o1,rt)-Math.max(Mt.o0,G)>.15))continue;let lt=kt(I.h,Y.c,(G+rt)/2);Y.ops.push({o0:G,o1:rt,type:"door",flip:I.flip,sw:I.sw,head:Kt(...lt)||2.1})}for(let _ of[...st])for(let[I,D]of[[_.p0,_.p1],[_.p1,_.p0]]){let X=I[0]-_.c[0],Y=I[1]-_.c[1],G=Math.abs(X)>Math.abs(Y);if(Math.min(Math.abs(X),Math.abs(Y))>_.r*.12)continue;let rt=G?_.c[0]:_.c[1],lt=G?I[0]:I[1],Mt=G?_.c[1]:_.c[0],Vt=Math.min(rt,lt),Pt=Math.max(rt,lt),Yt=bt.filter(ue=>ue.h===G&&Math.abs(ue.c-Mt)<ue.t/2+.13&&Vt>ue.s0-.05&&Pt<ue.s1+.05).sort((ue,Ee)=>Math.abs(ue.c-Mt)-Math.abs(Ee.c-Mt))[0];if(!(!Yt||!Bt(G,Yt.c,(Vt+Pt)/2)||Yt.ops.some(ue=>Math.min(ue.o1,Pt)-Math.max(ue.o0,Vt)>.1))){Yt.ops.push({o0:Vt,o1:Pt,type:"door",flip:lt<rt,sw:Math.sign((G?D[1]:D[0])-Mt),head:Kt(...kt(G,Yt.c,(Vt+Pt)/2))||2.1}),st.splice(st.indexOf(_),1);break}}let gt=a.some(_=>ke(_.layer).win),Z=_=>{let I=ke(_.layer);return _.stroke&&(gt?I.win:!(I.dim||I.text||I.hatch||I.grid||I.beam||I.clng||I.furn||I.san||I.plant||I.site))},It=a.filter(Z).flatMap(_=>$n(_)).map(([_,I])=>Math.abs(_[1]-I[1])<.006?{h:!0,c:_[1],s0:Math.min(_[0],I[0]),s1:Math.max(_[0],I[0])}:Math.abs(_[0]-I[0])<.006?{h:!1,c:_[0],s0:Math.min(_[1],I[1]),s1:Math.max(_[1],I[1])}:null).filter(_=>_&&_.s1-_.s0>.2),Nt=_=>{_.sort((D,X)=>D[0]-X[0]);let I=[];for(let D of _){let X=I[I.length-1];X&&D[0]<=X[1]+.09?X[1]=Math.max(X[1],D[1]):I.push([...D])}return I},Ot=t.h||0,Ut=(_,I,D,X,Y)=>{let G=It.filter(lt=>lt.h===_&&Math.abs(lt.c-I)<D/2+.07&&lt.s1>X+.02&&lt.s0<Y-.02);return{f:Nt(G.map(lt=>[Math.max(X,lt.s0),Math.min(Y,lt.s1)])).reduce((lt,Mt)=>lt+Mt[1]-Mt[0],0)/(Y-X),n:new Set(G.map(lt=>Math.round(lt.c*60))).size}},$t=(_,I,D,X,Y)=>a.some(G=>ke(G.layer).door&&$n(G).some(([rt,lt])=>{let Mt=_?[rt[1],lt[1],rt[0],lt[0]]:[rt[0],lt[0],rt[1],lt[1]];return Math.abs(Mt[0]-I)<D/2+.1&&Math.abs(Mt[1]-I)<D/2+.1&&Math.abs(Mt[2]-Mt[3])>.3&&Math.min(Mt[2],Mt[3])>X-.3&&Math.max(Mt[2],Mt[3])<Y+.3})),ge=(_,I)=>{let D=I-_;return{o0:_,o1:I,type:D>2.25?"slide":"window"}};for(let _=!0,I=0;_&&I<400;I++){_=!1;for(let D of bt){let X=bt.filter(Yt=>Yt!==D&&Lt(Yt,D.h,D.c,.01)&&Math.abs(Yt.t-D.t)<.16&&Yt.s0>=D.s1-.01).sort((Yt,ue)=>Yt.s0-ue.s0)[0];if(!X)continue;let Y=D.s1,G=X.s0,rt=G-Y;if(rt>7.5)continue;if(rt<.03){he(D.h,D.c,D.t,Y,G),_=!0;break}let lt=!1;for(let Yt=Y+.02;Yt<G-.01;Yt+=.05)if(Bt(D.h,D.c,Yt)){lt=!0;break}if(lt)continue;let Mt=Ut(D.h,Math.abs(D.t-X.t)<.03?D.c:(D.c+X.c)/2,Math.max(D.t,X.t),Y,G),Vt=null;if(Mt.f>.62&&(gt||Mt.n>=2)?Vt=ge(Y,G):$t(D.h,D.c,D.t,Y,G)&&rt<6.5?Vt={o0:Y,o1:G,type:"open",head:rt>3.2?2.4:2.1}:rt<=1.45&&(Vt={o0:Y,o1:G,type:"open"}),!Vt)continue;he(D.h,D.c,D.t,Y,G).ops.push(Vt),_=!0;break}}let Ie=()=>{let _=bt.map((D,X)=>{let Y=kt(D.h,D.c,D.s0),G=kt(D.h,D.c,D.s1);return{id:"k"+X,x1:Y[0],y1:Y[1],x2:G[0],y2:G[1],t:D.t}}),I=Ei(In({walls:_,boxes:zt.map(D=>({...D,lo:0,hi:3}))}));return Math.max(0,...I.rooms.map(D=>D.area))<.4*(N[N.length-1]-N[0])*(q[q.length-1]-q[0])},Pe=!gt&&!ot&&N.length>2&&Ie(),_e=(_,I)=>{let D=_?q:N;return Math.min(Math.abs(I-D[0]),Math.abs(I-D[D.length-1]))<.4};if(gt||Pe){let _=It.filter(Y=>gt||_e(Y.h,Y.c)).map((Y,G)=>({...Y,i:G})),I=_.map((Y,G)=>G),D=Y=>{for(;I[Y]!==Y;)Y=I[Y]=I[I[Y]];return Y};for(let Y=0;Y<_.length;Y++)for(let G=Y+1;G<_.length;G++)_[Y].h===_[G].h&&Math.abs(_[Y].c-_[G].c)<.3&&_[Y].s0<_[G].s1+.16&&_[G].s0<_[Y].s1+.16&&(I[D(Y)]=D(G));let X={};_.forEach((Y,G)=>(X[D(G)]||=[]).push(Y));for(let Y of Object.values(X)){let G=Y[0].h,rt=Math.min(...Y.map(ee=>ee.c)),lt=Math.max(...Y.map(ee=>ee.c)),Mt=Math.min(...Y.map(ee=>ee.s0)),Vt=Math.max(...Y.map(ee=>ee.s1));if(Vt-Mt<.4||lt-rt>.5)continue;let Pt=(rt+lt)/2,Yt=Math.max(.01,(lt-rt)/2-.01),ue=[],Ee=null;for(let ee=Mt+.005;ee<=Vt+.001;ee+=.01){let oe=[Pt-Yt,Pt,Pt+Yt].some(be=>Bt(G,be,ee))||bt.some(be=>Lt(be,G,Pt,-.02)&&ee>be.s0&&ee<be.s1);!oe&&Ee==null&&(Ee=ee),(oe||ee+.01>Vt)&&Ee!=null&&(ue.push([Ee-.005,ee]),Ee=null)}for(let[ee,oe]of ue){if(oe-ee<.4)continue;let be=Math.min(...[Pt-Yt,Pt,Pt+Yt].map(ie=>jt(G,ie,ee+.01,-1,.4)??9)),rn=Math.min(...[Pt-Yt,Pt,Pt+Yt].map(ie=>jt(G,ie,oe-.01,1,.4)??9));if(be>1&&rn>1||Pe&&(be>1||rn>1||oe-ee<1))continue;if(Pe){let ie=0,Me=0;for(let qe=ee+.1;qe<oe-.1;qe+=.2)ie++,(Bt(G,Pt-Yt-.12,qe)||Bt(G,Pt+Yt+.12,qe))&&Me++;if(Me>ie*.25)continue}be<1&&(ee=Qt(G,Pt,ee+.01-be)),rn<1&&(oe=Qt(G,Pt,oe-.01+rn));let we=he(G,Pt,se(lt-rt,.08,.3),ee,oe);we.t>.3&&(we.t=se(lt-rt,.08,.3));for(let ie of[0,1]){let Me=me(G,we.c,ie?we.s1+.45:we.s0-.45)||me(G,we.c,ie?we.s1+.2:we.s0-.2);Me&&Math.abs(Me.c-(ie?we.s1:we.s0))<.75&&(ie?we.s1=Me.c:we.s0=Me.c)}let kn=st.map(ie=>{let Me=G?ie.c[0]:ie.c[1],qe=G?ie.c[1]:ie.c[0];if(Math.abs(qe-we.c)>.25||Me<ee-.2||Me>oe+.2)return null;for(let[bi,Gi]of[[ie.p0,ie.p1],[ie.p1,ie.p0]]){let wi=G?bi[0]:bi[1],Go=G?bi[1]:bi[0];if(Math.abs(Go-qe)<ie.r*.2&&wi>ee-.2&&wi<oe+.2)return{p:ie,o0:Math.min(Me,wi),o1:Math.max(Me,wi),flip:wi<Me,sw:Math.sign((G?Gi[1]:Gi[0])-qe)}}return null}).filter(Boolean).sort((ie,Me)=>ie.o0-Me.o0),Pn=ee;for(let ie of kn)st.splice(st.indexOf(ie.p),1),ie.o0-=.03,ie.o1+=.03,ie.o0-Pn>.12&&we.ops.push({...ge(Pn,ie.o0),store:!0}),we.ops.push({o0:ie.o0,o1:ie.o1,type:"gdoor",flip:ie.flip,sw:ie.sw}),Pn=ie.o1;oe-Pn>.12&&we.ops.push({...ge(Pn,oe),store:kn.length>0||oe-ee>2.6})}}}for(let _ of bt){let I=It.filter(D=>D.h===_.h&&Math.abs(D.c-_.c)<_.t/2-.012&&D.s1-D.s0>.35&&D.s0>_.s0-.05&&D.s1<_.s1+.05);if(!(!gt&&g!=="lines"))for(let[D,X]of Nt(I.map(Y=>[Y.s0,Y.s1])))X-D>.35&&X-D<(_.s1-_.s0)*.97&&!_.ops.some(Y=>Math.min(Y.o1,X)-Math.max(Y.o0,D)>.1)&&_.ops.push(ge(D,X))}for(let _ of[...bt])for(let I of[0,1]){let D=I?_.s1:_.s0,X=I?1:-1;if(Bt(_.h,_.c,D+X*.02)||me(_.h,_.c,D))continue;let Y=jt(_.h,_.c,D+X*.01,X,1.35);if(Y==null||Y<.05)continue;let G=D+X*(Y+.01),rt=Ut(_.h,_.c,_.t,Math.min(D,G),Math.max(D,G));I?_.s1=G:_.s0=G;let lt=me(_.h,_.c,G+X*.03);lt&&(I?_.s1=lt.c:_.s0=lt.c),_.ops.push(rt.f>.62&&(gt||rt.n>=2)?ge(Math.min(D,G),Math.max(D,G)):{o0:Math.min(D,G),o1:Math.max(D,G),type:"open"})}for(let _ of[...st]){let I=null,D=.6;for(let X of bt)for(let Y of X.ops)if(Y.type==="open"&&Math.abs(Y.o1-Y.o0-_.r)<.25)for(let[G,rt]of[[Y.o0,!1],[Y.o1,!0]]){let lt=kt(X.h,X.c,G),Mt=Math.hypot(lt[0]-_.c[0],lt[1]-_.c[1]);Mt<D&&(D=Mt,I={q:Y,w:X,fl:rt})}if(I){let{q:X,w:Y,fl:G}=I,rt=[_.p0,_.p1].map(lt=>(Y.h?lt[1]:lt[0])-Y.c).sort((lt,Mt)=>Math.abs(Mt)-Math.abs(lt))[0];X.type="door",X.flip=G,X.sw=Math.sign(rt),X.head=2.1,st.splice(st.indexOf(_),1)}}for(let _ of bt)for(let I of[0,1]){let D=I?_.s1:_.s0,X=I?1:-1,Y=bt.find(G=>G.h!==_.h&&_.c>G.s0-.03&&_.c<G.s1+.03&&(I?D>=G.c-G.t/2-.03&&D<=G.c+G.t/2+.03:D<=G.c+G.t/2+.03&&D>=G.c-G.t/2-.03));Y&&(I?_.s1=Y.c:_.s0=Y.c)}let Oe=[(N[0]+N[N.length-1])/2,(q[0]+q[q.length-1])/2];for(let _ of bt)for(let I of bt)if(I!==_&&I.h===_.h&&Math.abs(Math.abs(I.c-_.c)-(I.t+_.t)/2)<.02){if(!(Math.abs(_.c-(_.h?Oe[1]:Oe[0]))>Math.abs(I.c-(_.h?Oe[1]:Oe[0]))))continue;Math.abs(_.s1-I.s0)<.03?_.s1+=.2:Math.abs(_.s0-I.s1)<.03&&(_.s0-=.2)}let Ge=[],Fn=[];for(let _ of bt){if(_.s1-_.s0<.1)continue;let I=Je(),D=kt(_.h,_.c,_.s0),X=kt(_.h,_.c,_.s1);Ge.push({id:I,x1:D[0],y1:D[1],x2:X[0],y2:X[1],t:_.t});for(let Y of _.ops)Fn.push({id:Je(),w:I,p:(Y.o0+Y.o1)/2-_.s0,len:Y.o1-Y.o0,type:Y.type,flip:!!Y.flip,side:_.h?Y.sw>0:Y.sw<0,head:Y.head,store:Y.store})}if(ot&&(Ge.push(...ot.walls),Fn.push(...ot.ops)),W.length){let _=[],I=W.flatMap(D=>$n(D)).map(([D,X])=>({a:D,b:X,layer:"w",blk:""}));try{let D=Xo({segs:I,arcs:[],texts:[],ins:[]},["w"],""),X=D.off||[0,0];if(!D.single)for(let Y of D.walls)Ge.push({...Y,x1:Y.x1+X[0],x2:Y.x2+X[0],y1:Y.y1+X[1],y2:Y.y2+X[1]})}catch{}}if(Ge.length<3)throw new Error("no-walls");let _i=_=>[..._].reverse().join(""),si=(_,I)=>I.test(_.s)||I.test(_i(_.s)),Vi=_=>s.unit?_*s.unit:_>1e3?_/1e3:_>20?_/100:_,bn=[];for(let _ of l){let I=_.s.match(/H\s*=?\s*\+?(\d+(?:\.\d+)?)/i)||_.s.match(/(\d+(?:\.\d+)?)\s*=\s*H/i),D=I?+I[1]:null;if(!I&&/^H\s*=?$|^=\s*H$/i.test(_.s)){let rt=null,lt=1.1;for(let Mt of l){if(!/^\d{3,4}$|^\d\.\d+$/.test(Mt.s)||Math.abs(Mt.ux*_.uy-Mt.uy*_.ux)>.05)continue;let Vt=Math.hypot(Mt.cx-_.cx,Mt.cy-_.cy);Vt<lt&&(lt=Vt,rt=Mt)}rt&&(D=+rt.s)}if(D==null)continue;let X=Vi(D);if(X<2||X>9)continue;let Y=null,G=1.6;for(let rt of l)for(let[lt,Mt]of[["ceil",/תקר|ceil|cl\.?h/i],["beam",/קור[הות]|beam/i]])if(si(rt,Mt)){let Vt=Math.hypot(rt.cx-_.cx,rt.cy-_.cy);Vt<G&&(G=Vt,Y=lt)}bn.push({h:X,kw:Y,x:_.cx,y:_.cy})}let ri=bn.filter(_=>_.kw==="ceil").map(_=>_.h),xs=bn.filter(_=>_.kw!=="beam").map(_=>_.h),pn=se(ri.length?Math.max(...ri):xs.length?Math.max(...xs):2.75,2.2,8);e.h=ri.length||xs.length?pn:null;let Mi=Math.min(...bn.filter(_=>_.kw==="beam"&&_.h<pn-.05).map(_=>_.h));Mi===1/0&&(Mi=Math.min(...bn.filter(_=>!_.kw&&_.h<pn-.1&&_.h>pn*.6).map(_=>_.h)));let ra={name:t.name||"\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8",h:pn,walls:Ge,ops:Fn,labels:[],boxes:zt.map(_=>({..._,lo:0,hi:pn}))};for(let _ of Fn){let I=_.store&&pn>3.1;_.type==="window"?(_.sill=I?0:_.len<.75?1.4:.95,_.head=I?3:Math.min(2.2,pn-.2)):_.type==="slide"?(_.sill=0,_.head=I?3:Math.min(2.35,pn-.15)):_.type==="gdoor"?(_.sill=0,_.head=pn>3.1?3:2.3):(_.sill=0,_.head=_.type==="open"?_.head||9:_.head||2.1),I&&_.type==="window"&&(_.type="slide")}if(Mi<9){let _=a.filter(G=>{let rt=ke(G.layer);return G.stroke&&!(rt.wall||rt.col||rt.door||rt.win||rt.dim||rt.text||rt.furn||rt.san)}).flatMap(G=>$n(G)).map(([G,rt])=>Math.abs(G[1]-rt[1])<.01?{h:!0,c:G[1],s0:Math.min(G[0],rt[0]),s1:Math.max(G[0],rt[0])}:Math.abs(G[0]-rt[0])<.01?{h:!1,c:G[0],s0:Math.min(G[1],rt[1]),s1:Math.max(G[1],rt[1])}:null).filter(G=>G&&G.s1-G.s0>1.2),I=[],D=new Set,X=[],Y=[];for(let G of _){let rt=Y.find(lt=>lt.h===G.h&&Math.abs(lt.c-G.c)<.02&&G.s0<lt.s1+1.3&&G.s1>lt.s0-1.3);rt?(rt.s0=Math.min(rt.s0,G.s0),rt.s1=Math.max(rt.s1,G.s1)):Y.push({...G})}for(let G of bt)for(let rt of[-1,1])Y.push({h:G.h,c:G.c+rt*G.t/2,s0:G.s0,s1:G.s1,f:!0});for(let G of Y)for(let rt of Y){if(G.f&&rt.f||G.h!==rt.h||rt.c-G.c<.15||rt.c-G.c>1.5)continue;let lt=Math.max(G.s0,rt.s0),Mt=Math.min(G.s1,rt.s1);if(Mt-lt<1.2)continue;zt.filter(Pt=>Pt.w>.12&&Pt.d>.12).some(Pt=>{let Yt=G.h?Pt.y:Pt.x,ue=G.h?Pt.y+Pt.d:Pt.x+Pt.w,Ee=G.h?Pt.x:Pt.y,ee=G.h?Pt.x+Pt.w:Pt.y+Pt.d;return Math.min(ue,rt.c)-Math.max(Yt,G.c)>.5*Math.min(ue-Yt,rt.c-G.c)&&ee>lt-.3&&Ee<Mt+.3})&&X.push({h:G.h,c0:G.c,c1:rt.c,s0:lt,s1:Mt})}X.sort((G,rt)=>G.c1-G.c0-(rt.c1-rt.c0));for(let G of X)I.some(rt=>rt.h===G.h&&Math.min(rt.c1,G.c1)-Math.max(rt.c0,G.c0)>.05&&Math.min(rt.s1,G.s1)-Math.max(rt.s0,G.s0)>.5)||(I.push(G),ra.boxes.push(G.h?{x:G.s0,y:G.c0,w:G.s1-G.s0,d:G.c1-G.c0,lo:Mi,hi:pn}:{x:G.c0,y:G.s0,w:G.c1-G.c0,d:G.s1-G.s0,lo:Mi,hi:pn}));e.beams=[I.length,Mi]}let H=_=>/[\u0590-\u05ff]/.test(_)?ys(_)!=="other"?_:ys(_i(_))!=="other"?_i(_):null:ys(_)!=="other"?_:null,ut=[];for(let _ of l){if(_.s.length>28||/\d{3,}/.test(_.s))continue;let I=H(_.s);I&&!/^(room|חדר|door|דלת)$/i.test(I)&&!ke(_.layer||"").dim&&ut.push({x:_.w?_.cx:_.x+_.ux*_.s.length*_.h*.3,y:_.w?_.cy:_.y,name:I.trim()})}let mt=In(ra),vt=Ei(mt),xt=_=>{let I=vt.at(_.x,_.y);return I>=0&&vt.reg[I]>1};mt.labels=ut.filter(xt).filter((_,I,D)=>D.findIndex(X=>X.name===_.name&&Math.hypot(X.x-_.x,X.y-_.y)<1)===I).map(_=>({id:Je(),..._})),vt=Ei(mt),e.rooms=vt.rooms.length;let Zt=uf({P:a,A:i,T:l,Q:vt,plan:mt,cov:ht,cat:ke,segsOf:$n,pend:st,boxes:zt,W:bt,flipText:_i,D2:dt});mt.items=Zt.count?Zt.items:null,mt.labels.push(...Zt.labels.map(_=>({id:Je(),..._}))),e.furn=Zt.count,e.unk=Zt.unknown,st.length&&e.notes.push("doors:"+st.length),e.walls=mt.walls.length,e.cols=zt.filter(_=>_.w>.15&&_.d>.15).length,e.ops=mt.ops.filter(_=>_.type!=="open").length;let qt=null,ae=-1;for(let _ of mt.ops){if(_.type!=="door"&&_.type!=="gdoor")continue;let I=mt.walls.find(Yt=>Yt.id===_.w),D=Math.hypot(I.x2-I.x1,I.y2-I.y1),X=(I.x2-I.x1)/D,Y=(I.y2-I.y1)/D,G=I.x1+X*_.p,rt=I.y1+Y*_.p,lt=[1,-1].map(Yt=>{let ue=vt.at(G-Y*Yt*(I.t/2+.35),rt+X*Yt*(I.t/2+.35));return ue<0?1:vt.reg[ue]}),Mt=lt[0]===1&&lt[1]>1?1:lt[1]===1&&lt[0]>1?-1:0;if(!Mt)continue;let Vt=l.some(Yt=>si(Yt,/כניסה|entran|entry/i)&&Math.hypot(Yt.cx-G,Yt.cy-rt)<3),Pt=_.len+(_.type==="gdoor"?2:0)+(Vt?3:0);Pt>ae&&(ae=Pt,qt={x:G,y:rt,nx:-Y*Mt,ny:X*Mt,t:I.t})}if(qt){let _=[qt.x-qt.nx*(qt.t/2+.75),qt.y-qt.ny*(qt.t/2+.75)];mt.start=[_[0],_[1],Math.atan2(qt.nx,qt.ny)*180/Math.PI],mt.ops.some(I=>I.type==="gdoor")&&pn>3.1&&(mt.env="street",mt.face=Math.atan2(qt.ny,qt.nx)*180/Math.PI)}return e.entry=!!qt,{plan:mt,report:e,dbg:t.dbg?a.filter(_=>_.stroke&&!ke(_.layer).dim).map(_=>_.closed?[..._.pts,_.pts[0]]:_.pts):null}}function mf(n){let t=n.split(/\r\n|\r|\n/),e=[];for(let S=0;S+1<t.length;S+=2)e.push([parseInt(t[S],10),t[S+1].trim()]);if(!e.some(S=>S[0]===0&&S[1]==="SECTION"))throw new Error("not-dxf");let i=0,s=0,r={},o=[],a=new Set;for(let S=0;S<e.length;S++)if(e[S][0]===9&&e[S][1]==="$INSUNITS"){i=+e[S+1][1];break}let l=(S,C,E)=>{if(!E)return[C];let T=4*Math.atan(E),w=C[0]-S[0],x=C[1]-S[1],A=Math.hypot(w,x),U=A/2/Math.sin(T/2),B=(S[0]+C[0])/2,P=(S[1]+C[1])/2,z=U*Math.cos(T/2),V=B-x/A*z,W=P+w/A*z,j=Math.atan2(S[1]-W,S[0]-V),Q=Math.max(3,Math.ceil(Math.abs(T)/.2)),ft=[];for(let k=1;k<=Q;k++)ft.push([V+Math.abs(U)*Math.cos(j+T*k/Q),W+Math.abs(U)*Math.sin(j+T*k/Q)]);return ft},c=(S,C,E,T,w,x,A)=>{let U=Math.max(6,Math.ceil(Math.abs(A-x)/.13)),B=[],P=Math.cos(w),z=Math.sin(w);for(let V=0;V<=U;V++){let W=x+(A-x)*V/U,j=E*Math.cos(W),Q=T*Math.sin(W);B.push([S+j*P-Q*z,C+j*z+Q*P])}return B},h=(S,C)=>{if(S.length<2)return S.map(T=>[T[0],T[1]]);let E=[[S[0][0],S[0][1]]];for(let T=1;T<S.length;T++)E.push(...l(S[T-1],S[T],S[T-1][2]));return C&&S[S.length-1][2]&&E.push(...l(S[S.length-1],S[0],S[S.length-1][2])),E},d=S=>{let C=[],E=S.findIndex(T=>T[0]===91);if(E<0)return C;for(;E<S.length&&!(S[E][0]===75||S[E][0]===98);E++){if(S[E][0]!==92)continue;let T=+S[E][1];if(E++,T&2){let w=[];for(;E<S.length&&![92,97,75].includes(S[E][0]);E++){let[x,A]=S[E];x===10?w.push([+A,0,0]):x===20&&w.length?w[w.length-1][1]=+A:x===42&&w.length&&(w[w.length-1][2]=+A)}C.push(h(w,!0))}else{let w=[],x=null,A=()=>{if(x){if(x.t===1)w.push([x[10],x[20]],[x[11],x[21]]);else if(x.t===2){let U=x[73]?1:-1;w.push(...c(x[10],x[20],x[40],x[40],0,U*x[50]*Math.PI/180,U*x[51]*Math.PI/180))}x=null}};for(;E<S.length&&![92,97,75].includes(S[E][0]);E++){let[U,B]=S[E];U===72?(A(),x={t:+B}):x&&!(U in x)&&(x[U]=+B)}A(),w.length>2&&C.push(w)}E--}return C},f=(S,C)=>{let E=null;for(;s<e.length;){if(e[s][0]!==0){s++;continue}let T=e[s][1];if(C.includes(T))return;s++;let w=[];for(;s<e.length&&e[s][0]!==0;)w.push(e[s++]);let x=(P,z=0)=>{let V=w.find(W=>W[0]===P);return V?parseFloat(V[1]):z},A=P=>(w.find(z=>z[0]===P)||[0,""])[1],U={type:T,layer:A(8)||"0"},B=Math.PI/180;if(!x(67))if(T==="LINE")S.push({...U,pts:[[x(10),x(20)],[x(11),x(21)]]});else if(T==="LWPOLYLINE"){let P=[];for(let[V,W]of w)V===10?P.push([+W,0,0]):P.length&&V===20?P[P.length-1][1]=+W:P.length&&V===42&&(P[P.length-1][2]=+W);let z=!!(x(70)&1);S.push({...U,pts:h(P,z),closed:z,curved:P.some(V=>V[2])})}else if(T==="POLYLINE")E={...U,V:[],closed:!!(x(70)&1)},S.push(E);else if(T==="VERTEX"&&E)E.V.push([x(10),x(20),x(42)]);else if(T==="SEQEND")E&&(E.pts=h(E.V,E.closed),E=null);else if(T==="ARC"){let P=x(50)*B,z=x(51)*B;z<=P&&(z+=2*Math.PI),S.push({...U,pts:c(x(10),x(20),x(40),x(40),0,P,z),curved:!0})}else if(T==="CIRCLE")S.push({...U,pts:c(x(10),x(20),x(40),x(40),0,0,2*Math.PI),closed:!0,curved:!0});else if(T==="ELLIPSE"){let P=x(11),z=x(21),V=Math.hypot(P,z),W=x(41),j=x(42,2*Math.PI);j<=W&&(j+=2*Math.PI),S.push({...U,pts:c(x(10),x(20),V,V*x(40,1),Math.atan2(z,P),W,j),closed:j-W>6.2,curved:!0})}else if(T==="SPLINE"){let P=[],z=[];for(let[W,j]of w)W===11?P.push([+j,0]):W===21&&P.length?P[P.length-1][1]=+j:W===10?z.push([+j,0]):W===20&&z.length&&(z[z.length-1][1]=+j);let V=P.length>1?P:z;V.length>1&&S.push({...U,pts:V,closed:!!(x(70)&1),curved:!0})}else if(T==="SOLID"||T==="TRACE")S.push({...U,pts:[[x(10),x(20)],[x(11),x(21)],[x(13,x(12)),x(23,x(22))],[x(12),x(22)]],closed:!0,fill:!0});else if(T==="HATCH"){let P=d(w).filter(z=>z.length>2);P.length&&S.push({...U,loops:P,solid:x(70)===1})}else T==="INSERT"?S.push({...U,name:A(2),p:[x(10),x(20)],sx:x(41,1),sy:x(42,1),rot:x(50)*B}):T==="DIMENSION"?S.push({...U,dim:!0,name:A(2),p:[0,0],sx:1,sy:1,rot:0,abs:!0}):(T==="TEXT"||T==="MTEXT"||T==="ATTRIB")&&S.push({...U,type:"TEXT",p:T!=="MTEXT"&&w.some(P=>P[0]===11)&&x(72)?[x(11),x(21)]:[x(10),x(20)],h:x(40,1),rot:x(50)*1*B,text:w.filter(P=>P[0]===3||P[0]===1).map(P=>P[1]).join("")})}};for(;s<e.length;)if(e[s][0]===2&&e[s][1]==="BLOCKS")for(s++;s<e.length&&!(e[s][0]===0&&e[s][1]==="ENDSEC");)if(e[s][0]===0&&e[s][1]==="BLOCK"){s++;let S="",C=[0,0];for(;e[s]&&e[s][0]!==0;)e[s][0]===2&&(S=e[s][1]),e[s][0]===10&&(C[0]=+e[s][1]),e[s][0]===20&&(C[1]=+e[s][1]),s++;let E=[];f(E,["ENDBLK","ENDSEC"]),r[S]={b:C,a:E}}else s++;else if(e[s][0]===2&&e[s][1]==="LAYER"&&e[s-1][1]==="TABLE")for(s++;s<e.length&&!(e[s][0]===0&&e[s][1]==="ENDTAB");)if(e[s][0]===0&&e[s][1]==="LAYER"){s++;let S="",C=!1;for(;e[s]&&e[s][0]!==0;)e[s][0]===2&&(S=e[s][1]),e[s][0]===62&&+e[s][1]<0&&(C=!0),e[s][0]===70&&+e[s][1]&1&&(C=!0),s++;C&&a.add(S)}else s++;else e[s][0]===2&&e[s][1]==="ENTITIES"&&e[s-1][1]==="SECTION"?(s++,f(o,["ENDSEC"])):s++;let u={paths:[],texts:[],w:0,h:0,pages:1},v=0,y=S=>S.replace(/\\U\+([0-9a-f]{4})/gi,(C,E)=>String.fromCharCode(parseInt(E,16))).replace(/\\P/g," ").replace(/\\[A-Za-z][^;\\]*;/g,"").replace(/[{}]/g,"").replace(/%%./g,"").trim(),g=(S,C,E,T,w,x)=>{for(let A of S){let U=A.layer==="0"&&E?E:A.layer;if(!a.has(A.layer)){if(A.loops){v++;for(let B of A.loops)u.paths.push({pts:B.map(C),closed:!0,fill:!0,stroke:!1,fc:A.solid?"solid":"pattern",sc:"",lw:0,layer:U,g:v,blk:T,ins:w})}else if(A.pts&&A.pts.length>1)u.paths.push({pts:A.pts.map(C),closed:!!A.closed,curved:!!A.curved,stroke:!A.fill,fill:!!A.fill,fc:A.fill?"solid":"",sc:"",lw:1,layer:U,g:++v,blk:T,ins:w});else if(A.type==="TEXT"){let B=C(A.p),P=C([A.p[0]+Math.cos(A.rot),A.p[1]+Math.sin(A.rot)]),z=Math.hypot(P[0]-B[0],P[1]-B[1])||1,V=y(A.text),W=A.h*z;V&&u.texts.push({s:V,x:B[0],y:B[1],ux:(P[0]-B[0])/z,uy:(P[1]-B[1])/z,w:0,h:W,cx:B[0],cy:B[1],layer:U})}else if(A.name&&r[A.name]&&x<8){let B=r[A.name],P=Math.cos(A.rot),z=Math.sin(A.rot),V=A.abs?C:W=>{let j=(W[0]-B.b[0])*A.sx,Q=(W[1]-B.b[1])*A.sy;return C([A.p[0]+j*P-Q*z,A.p[1]+j*z+Q*P])};g(B.a,V,A.dim?"dim "+U:U,A.dim?"":T||A.name,w||++v,x+1)}}}};if(g(o,S=>[S[0],-S[1]],"","",0,0),!u.paths.length)throw new Error("empty-dxf");for(let S of u.paths)/^dim /.test(S.layer)&&(S.layer="dims");for(let S of u.texts)/^dim /.test(S.layer)&&(S.layer="dims");let p={1:.0254,2:.3048,4:.001,5:.01,6:1,14:.1}[i],b=1e18,m=-1e18;for(let S of u.paths)if(!/dim|text|anno|title/i.test(S.layer))for(let C of S.pts)b=Math.min(b,C[0]),m=Math.max(m,C[0]);let M=m-b;return(!p||M*p<2||M*p>600)&&(p=M>2500?.001:M>150?.01:1,u.guessed=!0),u.unit=p,u}async function gf(n,t,e){let i=await n.getPage(t),s=i.getViewport({scale:1}),r=await i.getOperatorList(),o={};try{let m=await n.getOptionalContentConfig(),M=m.getGroups()||{};for(let S in M)o[S]=M[S].name}catch{}let a=(m,M)=>[m[0]*M[0]+m[2]*M[1],m[1]*M[0]+m[3]*M[1],m[0]*M[2]+m[2]*M[3],m[1]*M[2]+m[3]*M[3],m[0]*M[4]+m[2]*M[5]+m[4],m[1]*M[4]+m[3]*M[5]+m[5]],l={m:s.transform,lw:1,sc:"0,0,0",fc:"0,0,0",dash:!1},c=[],h=[],d=[],f=null,u=0,v=m=>Array.from(Object.values(m)).slice(0,3).join(","),y=(m,M)=>[l.m[0]*m+l.m[2]*M+l.m[4],l.m[1]*m+l.m[3]*M+l.m[5]],g=(m,M,S)=>{if(!f)return;u++;let C=Math.sqrt(Math.abs(l.m[0]*l.m[3]-l.m[1]*l.m[2]));for(let E of f)E.pts.length<2||(S&&(E.closed=!0),d.push({pts:E.pts,closed:E.closed,curved:E.curved,stroke:m,fill:M,sc:l.sc,fc:l.fc,lw:l.lw*C,dash:l.dash,layer:h.length&&h[h.length-1]||"",g:u}));f=null};for(let m=0;m<r.fnArray.length;m++){let M=r.fnArray[m],S=r.argsArray[m];switch(M){case e.save:c.push({...l});break;case e.restore:c.length&&(l=c.pop());break;case e.transform:l={...l,m:a(l.m,S)};break;case e.paintFormXObjectBegin:c.push({...l}),S[0]&&(l={...l,m:a(l.m,S[0])});break;case e.paintFormXObjectEnd:c.length&&(l=c.pop());break;case e.setLineWidth:l.lw=S[0];break;case e.setDash:l.dash=!!(S[0]&&S[0].length);break;case e.setStrokeRGBColor:l.sc=v(S);break;case e.setFillRGBColor:l.fc=v(S);break;case e.setFillColorN:l.fc="pattern";break;case e.beginMarkedContentProps:h.push(S[0]==="OC"&&S[1]?o[S[1].id]??(S[1].ids?o[S[1].ids[0]]:"")??"":h[h.length-1]||"");break;case e.beginMarkedContent:h.push(h[h.length-1]||"");break;case e.endMarkedContent:h.pop();break;case e.constructPath:{let C=S[0],E=S[1],T=0,w=null,x=[0,0];f||=[];let A=(B,P)=>{w={pts:[y(B,P)],closed:!1,curved:!1},f.push(w),x=[B,P]},U=(B,P,z,V,W,j)=>{w||A(x[0],x[1]);let Q=8;for(let ft=1;ft<=Q;ft++){let k=ft/Q,at=1-k;w.pts.push(y(at*at*at*x[0]+3*at*at*k*B+3*at*k*k*z+k*k*k*W,at*at*at*x[1]+3*at*at*k*P+3*at*k*k*V+k*k*k*j))}w.curved=!0,x=[W,j]};for(let B of C)if(B===e.moveTo)A(E[T],E[T+1]),T+=2;else if(B===e.lineTo)w||A(x[0],x[1]),w.pts.push(y(E[T],E[T+1])),x=[E[T],E[T+1]],T+=2;else if(B===e.curveTo)U(E[T],E[T+1],E[T+2],E[T+3],E[T+4],E[T+5]),T+=6;else if(B===e.curveTo2)U(x[0],x[1],E[T],E[T+1],E[T+2],E[T+3]),T+=4;else if(B===e.curveTo3)U(E[T],E[T+1],E[T+2],E[T+3],E[T+2],E[T+3]),T+=4;else if(B===e.rectangle){let[P,z,V,W]=E.slice(T,T+4);T+=4,A(P,z),w.pts.push(y(P+V,z),y(P+V,z+W),y(P,z+W)),w.closed=!0,x=[P,z],w=null}else B===e.closePath&&w&&(w.closed=!0);break}case e.stroke:g(!0,!1);break;case e.closeStroke:g(!0,!1,!0);break;case e.fill:case e.eoFill:g(!1,!0,!0);break;case e.fillStroke:case e.eoFillStroke:g(!0,!0);break;case e.closeFillStroke:case e.closeEOFillStroke:g(!0,!0,!0);break;case e.endPath:f=null;break}}let p=await i.getTextContent(),b=[];for(let m of p.items){let M=(m.str||"").trim();if(!M)continue;let S=a(s.transform,m.transform),C=Math.hypot(S[0],S[1])||1,E=Math.hypot(S[2],S[3]),T=S[0]/C,w=S[1]/C;b.push({s:M,x:S[4],y:S[5],ux:T,uy:w,w:m.width,h:E,cx:S[4]+T*m.width/2+w*E*.33,cy:S[5]+w*m.width/2-T*E*.33})}try{for(let m of await i.getAnnotations()){let M=(m.contentsObj?.str||m.contents||"").trim();if(!M||M.length>60||!/SHX/i.test(m.titleObj?.str||m.title||""))continue;let S=s.convertToViewportRectangle(m.rect),C=Math.min(S[0],S[2]),E=Math.max(S[0],S[2]),T=Math.min(S[1],S[3]),w=Math.max(S[1],S[3]),x=M.length>1&&w-T>(E-C)*1.2,A=x?w-T:E-C,U=x?E-C:w-T,B=(C+E)/2,P=(T+w)/2;b.some(z=>z.s===M&&Math.hypot(z.cx-B,z.cy-P)<U)||b.push({s:M,ux:x?0:1,uy:x?-1:0,x:x?E:C,y:w,w:A,h:U,cx:B,cy:P})}}catch{}return{w:s.width,h:s.height,paths:d,texts:b,pages:n.numPages}}var Rc=(n,t,e)=>{if(!t.has(n))throw TypeError("Cannot "+e)},K=(n,t,e)=>(Rc(n,t,"read from private field"),e?e.call(n):t.get(n)),xe=(n,t,e)=>{if(t.has(n))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(n):t.set(n,e)},sn=(n,t,e,i)=>(Rc(n,t,"write to private field"),i?i.call(n,e):t.set(n,e),e),R1=(n,t,e,i)=>({set _(s){sn(n,t,s,e)},get _(){return K(n,t,i)}}),Se=(n,t,e)=>(Rc(n,t,"access private method"),e),Te=new Uint8Array(8),ii=new DataView(Te.buffer),Qe=n=>[(n%256+256)%256],Re=n=>(ii.setUint16(0,n,!1),[Te[0],Te[1]]),P1=n=>(ii.setInt16(0,n,!1),[Te[0],Te[1]]),yf=n=>(ii.setUint32(0,n,!1),[Te[1],Te[2],Te[3]]),Wt=n=>(ii.setUint32(0,n,!1),[Te[0],Te[1],Te[2],Te[3]]),I1=n=>(ii.setInt32(0,n,!1),[Te[0],Te[1],Te[2],Te[3]]),ds=n=>(ii.setUint32(0,Math.floor(n/2**32),!1),ii.setUint32(4,n,!1),[Te[0],Te[1],Te[2],Te[3],Te[4],Te[5],Te[6],Te[7]]),Pc=n=>(ii.setInt16(0,2**8*n,!1),[Te[0],Te[1]]),ei=n=>(ii.setInt32(0,2**16*n,!1),[Te[0],Te[1],Te[2],Te[3]]),vc=n=>(ii.setInt32(0,2**30*n,!1),[Te[0],Te[1],Te[2],Te[3]]),Nn=(n,t=!1)=>{let e=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return t&&e.push(0),e},Co=n=>n&&n[n.length-1],Ic=n=>{let t;for(let e of n)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},ni=(n,t,e=!0)=>{let i=n*t;return e?Math.round(i):i},vf=n=>{let t=n*(Math.PI/180),e=Math.cos(t),i=Math.sin(t);return[e,i,0,-i,e,0,0,0,1]},_f=vf(0),Mf=n=>[ei(n[0]),ei(n[1]),vc(n[2]),ei(n[3]),ei(n[4]),vc(n[5]),ei(n[6]),ei(n[7]),vc(n[8])],qr=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(qr):Object.fromEntries(Object.entries(n).map(([t,e])=>[t,qr(e)])),rr=n=>n>=0&&n<2**32,Ze=(n,t,e)=>({type:n,contents:t&&new Uint8Array(t.flat(10)),children:e}),ze=(n,t,e,i,s)=>Ze(n,[Qe(t),yf(e),i??[]],s),L1=n=>{let t=512;return n.fragmented?Ze("ftyp",[Nn("iso5"),Wt(t),Nn("iso5"),Nn("iso6"),Nn("mp41")]):Ze("ftyp",[Nn("isom"),Wt(t),Nn("isom"),n.holdsAvc?Nn("avc1"):[],Nn("mp41")])},_c=n=>({type:"mdat",largeSize:n}),U1=n=>({type:"free",size:n}),wo=(n,t,e=!1)=>Ze("moov",null,[D1(t,n),...n.map(i=>N1(i,t)),e?fy(n):null]),D1=(n,t)=>{let e=ni(Math.max(0,...t.filter(o=>o.samples.length>0).map(o=>{let a=Ic(o.samples);return a.presentationTimestamp+a.duration})),wc),i=Math.max(...t.map(o=>o.id))+1,s=!rr(n)||!rr(e),r=s?ds:Wt;return ze("mvhd",+s,0,[r(n),r(n),Wt(wc),r(e),ei(1),Pc(1),Array(10).fill(0),Mf(_f),Array(24).fill(0),Wt(i)])},N1=(n,t)=>Ze("trak",null,[O1(n,t),F1(n,t)]),O1=(n,t)=>{let e=Ic(n.samples),i=ni(e?e.presentationTimestamp+e.duration:0,wc),s=!rr(t)||!rr(i),r=s?ds:Wt,o;return n.info.type==="video"?o=typeof n.info.rotation=="number"?vf(n.info.rotation):n.info.rotation:o=_f,ze("tkhd",+s,3,[r(t),r(t),Wt(n.id),Wt(0),r(i),Array(8).fill(0),Re(0),Re(0),Pc(n.info.type==="audio"?1:0),Re(0),Mf(o),ei(n.info.type==="video"?n.info.width:0),ei(n.info.type==="video"?n.info.height:0)])},F1=(n,t)=>Ze("mdia",null,[k1(n,t),z1(n.info.type==="video"?"vide":"soun"),B1(n)]),k1=(n,t)=>{let e=Ic(n.samples),i=ni(e?e.presentationTimestamp+e.duration:0,n.timescale),s=!rr(t)||!rr(i),r=s?ds:Wt;return ze("mdhd",+s,0,[r(t),r(t),Wt(n.timescale),r(i),Re(21956),Re(0)])},z1=n=>ze("hdlr",0,0,[Nn("mhlr"),Nn(n),Wt(0),Wt(0),Wt(0),Nn("mp4-muxer-hdlr",!0)]),B1=n=>Ze("minf",null,[n.info.type==="video"?H1():V1(),G1(),q1(n)]),H1=()=>ze("vmhd",0,1,[Re(0),Re(0),Re(0),Re(0)]),V1=()=>ze("smhd",0,0,[Re(0),Re(0)]),G1=()=>Ze("dinf",null,[W1()]),W1=()=>ze("dref",0,0,[Wt(1)],[X1()]),X1=()=>ze("url ",0,1),q1=n=>{let t=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return Ze("stbl",null,[Y1(n),ay(n),oy(n),ly(n),cy(n),hy(n),t?uy(n):null])},Y1=n=>ze("stsd",0,0,[Wt(1)],[n.info.type==="video"?$1(by[n.info.codec],n):iy(Sy[n.info.codec],n)]),$1=(n,t)=>Ze(n,[Array(6).fill(0),Re(1),Re(0),Re(0),Array(12).fill(0),Re(t.info.width),Re(t.info.height),Wt(4718592),Wt(4718592),Wt(0),Re(1),Array(32).fill(0),Re(24),P1(65535)],[wy[t.info.codec](t),t.info.decoderConfig.colorSpace?K1(t):null]),Z1={bt709:1,bt470bg:5,smpte170m:6},J1={bt709:1,smpte170m:6,"iec61966-2-1":13},j1={rgb:0,bt709:1,bt470bg:5,smpte170m:6},K1=n=>Ze("colr",[Nn("nclx"),Re(Z1[n.info.decoderConfig.colorSpace.primaries]),Re(J1[n.info.decoderConfig.colorSpace.transfer]),Re(j1[n.info.decoderConfig.colorSpace.matrix]),Qe((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),Q1=n=>n.info.decoderConfig&&Ze("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),ty=n=>n.info.decoderConfig&&Ze("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),ey=n=>{if(!n.info.decoderConfig)return null;let t=n.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),i=Number(e[1]),s=Number(e[2]),a=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return ze("vpcC",1,0,[Qe(i),Qe(s),Qe(a),Qe(2),Qe(2),Qe(2),Re(0)])},ny=()=>{let e=(1<<7)+1;return Ze("av1C",[e,0,0,0])},iy=(n,t)=>Ze(n,[Array(6).fill(0),Re(1),Re(0),Re(0),Wt(0),Re(t.info.numberOfChannels),Re(16),Re(0),Re(0),ei(t.info.sampleRate)],[Ey[t.info.codec](t)]),sy=n=>{let t=new Uint8Array(n.info.decoderConfig.description);return ze("esds",0,0,[Wt(58753152),Qe(32+t.byteLength),Re(1),Qe(0),Wt(75530368),Qe(18+t.byteLength),Qe(64),Qe(21),yf(0),Wt(130071),Wt(130071),Wt(92307584),Qe(t.byteLength),...t,Wt(109084800),Qe(1),Qe(2)])},ry=n=>{let t=3840,e=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);t=s.getUint16(10,!0),e=s.getInt16(14,!0)}return Ze("dOps",[Qe(0),Qe(n.info.numberOfChannels),Re(t),Wt(n.info.sampleRate),Pc(e),Qe(0)])},ay=n=>ze("stts",0,0,[Wt(n.timeToSampleTable.length),n.timeToSampleTable.map(t=>[Wt(t.sampleCount),Wt(t.sampleDelta)])]),oy=n=>{if(n.samples.every(e=>e.type==="key"))return null;let t=[...n.samples.entries()].filter(([,e])=>e.type==="key");return ze("stss",0,0,[Wt(t.length),t.map(([e])=>Wt(e+1))])},ly=n=>ze("stsc",0,0,[Wt(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(t=>[Wt(t.firstChunk),Wt(t.samplesPerChunk),Wt(1)])]),cy=n=>ze("stsz",0,0,[Wt(0),Wt(n.samples.length),n.samples.map(t=>Wt(t.size))]),hy=n=>n.finalizedChunks.length>0&&Co(n.finalizedChunks).offset>=2**32?ze("co64",0,0,[Wt(n.finalizedChunks.length),n.finalizedChunks.map(t=>ds(t.offset))]):ze("stco",0,0,[Wt(n.finalizedChunks.length),n.finalizedChunks.map(t=>Wt(t.offset))]),uy=n=>ze("ctts",0,0,[Wt(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(t=>[Wt(t.sampleCount),Wt(t.sampleCompositionTimeOffset)])]),fy=n=>Ze("mvex",null,n.map(dy)),dy=n=>ze("trex",0,0,[Wt(n.id),Wt(1),Wt(0),Wt(0),Wt(0)]),xf=(n,t)=>Ze("moof",null,[py(n),...t.map(my)]),py=n=>ze("mfhd",0,0,[Wt(n)]),bf=n=>{let t=0,e=0,i=0,s=0,r=n.type==="delta";return e|=+r,r?t|=1:t|=2,t<<24|e<<16|i<<8|s},my=n=>Ze("traf",null,[gy(n),xy(n),yy(n)]),gy=n=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:e.timescaleUnitsToNextSample,size:e.size,flags:bf(e)};return ze("tfhd",0,t,[Wt(n.id),Wt(i.duration),Wt(i.size),Wt(i.flags)])},xy=n=>ze("tfdt",1,0,[ds(ni(n.currentChunk.startTimestamp,n.timescale))]),yy=n=>{let t=n.currentChunk.samples.map(y=>y.timescaleUnitsToNextSample),e=n.currentChunk.samples.map(y=>y.size),i=n.currentChunk.samples.map(bf),s=n.currentChunk.samples.map(y=>ni(y.presentationTimestamp-y.decodeTimestamp,n.timescale)),r=new Set(t),o=new Set(e),a=new Set(i),l=new Set(s),c=a.size===2&&i[0]!==i[1],h=r.size>1,d=o.size>1,f=!c&&a.size>1,u=l.size>1||[...l].some(y=>y!==0),v=0;return v|=1,v|=4*+c,v|=256*+h,v|=512*+d,v|=1024*+f,v|=2048*+u,ze("trun",1,v,[Wt(n.currentChunk.samples.length),Wt(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?Wt(i[0]):[],n.currentChunk.samples.map((y,g)=>[h?Wt(t[g]):[],d?Wt(e[g]):[],f?Wt(i[g]):[],u?I1(s[g]):[]])])},vy=n=>Ze("mfra",null,[...n.map(_y),My()]),_y=(n,t)=>ze("tfra",1,0,[Wt(n.id),Wt(63),Wt(n.finalizedChunks.length),n.finalizedChunks.map(i=>[ds(ni(i.startTimestamp,n.timescale)),ds(i.moofOffset),Wt(t+1),Wt(1),Wt(1)])]),My=()=>ze("mfro",0,0,[Wt(0)]),by={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},wy={avc:Q1,hevc:ty,vp9:ey,av1:ny},Sy={aac:"mp4a",opus:"Opus"},Ey={aac:sy,opus:ry};var Do=class{},Lc=class extends Do{constructor(){super(...arguments),this.buffer=null}},wf=class extends Do{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},Ty=class extends Do{constructor(n,t){if(super(),this.stream=n,this.options=t,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},ls,nr,Sf=class{constructor(){this.pos=0,xe(this,ls,new Uint8Array(8)),xe(this,nr,new DataView(K(this,ls).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){K(this,nr).setUint32(0,n,!1),this.write(K(this,ls).subarray(0,4))}writeU64(n){K(this,nr).setUint32(0,Math.floor(n/2**32),!1),K(this,nr).setUint32(4,n,!1),this.write(K(this,ls).subarray(0,8))}writeAscii(n){for(let t=0;t<n.length;t++)K(this,nr).setUint8(t%8,n.charCodeAt(t)),t%8===7&&this.write(K(this,ls));n.length%8!==0&&this.write(K(this,ls).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let t=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let e=this.pos,i=n.size??e-t;this.seek(t),this.writeBoxHeader(n,i),this.seek(e)}}writeBoxHeader(n,t){this.writeU32(n.largeSize?1:t),this.writeAscii(n.type),n.largeSize&&this.writeU64(t)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let t=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(t)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let t=this.measureBoxHeader(n);if(n.contents&&(t+=n.contents.byteLength),n.children)for(let e of n.children)e&&(t+=this.measureBox(e));return t}}};ls=new WeakMap;nr=new WeakMap;var So,fs,jr,Wr,Eo,Mc,Ay=class extends Sf{constructor(n){super(),xe(this,Eo),xe(this,So,void 0),xe(this,fs,new ArrayBuffer(2**16)),xe(this,jr,new Uint8Array(K(this,fs))),xe(this,Wr,0),sn(this,So,n)}write(n){Se(this,Eo,Mc).call(this,this.pos+n.byteLength),K(this,jr).set(n,this.pos),this.pos+=n.byteLength,sn(this,Wr,Math.max(K(this,Wr),this.pos))}finalize(){Se(this,Eo,Mc).call(this,this.pos),K(this,So).buffer=K(this,fs).slice(0,Math.max(K(this,Wr),this.pos))}};So=new WeakMap;fs=new WeakMap;jr=new WeakMap;Wr=new WeakMap;Eo=new WeakSet;Mc=function(n){let t=K(this,fs).byteLength;for(;t<n;)t*=2;if(t===K(this,fs).byteLength)return;let e=new ArrayBuffer(t),i=new Uint8Array(e);i.set(K(this,jr),0),sn(this,fs,e),sn(this,jr,i)};var Cy=2**24,Ry=2,Yr,cs,Xr,xi,Rn,Ro,bc,Uc,Ef,Dc,Tf,$r,Po,Nc=class extends Sf{constructor(n){super(),xe(this,Ro),xe(this,Uc),xe(this,Dc),xe(this,$r),xe(this,Yr,void 0),xe(this,cs,[]),xe(this,Xr,void 0),xe(this,xi,void 0),xe(this,Rn,[]),sn(this,Yr,n),sn(this,Xr,n.options?.chunked??!1),sn(this,xi,n.options?.chunkSize??Cy)}write(n){K(this,cs).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(K(this,cs).length===0)return;let n=[],t=[...K(this,cs)].sort((e,i)=>e.start-i.start);n.push({start:t[0].start,size:t[0].data.byteLength});for(let e=1;e<t.length;e++){let i=n[n.length-1],s=t[e];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let e of n){e.data=new Uint8Array(e.size);for(let i of K(this,cs))e.start<=i.start&&i.start<e.start+e.size&&e.data.set(i.data,i.start-e.start);K(this,Xr)?(Se(this,Ro,bc).call(this,e.data,e.start),Se(this,$r,Po).call(this)):K(this,Yr).options.onData?.(e.data,e.start)}K(this,cs).length=0}finalize(){K(this,Xr)&&Se(this,$r,Po).call(this,!0)}};Yr=new WeakMap;cs=new WeakMap;Xr=new WeakMap;xi=new WeakMap;Rn=new WeakMap;Ro=new WeakSet;bc=function(n,t){let e=K(this,Rn).findIndex(a=>a.start<=t&&t<a.start+K(this,xi));e===-1&&(e=Se(this,Dc,Tf).call(this,t));let i=K(this,Rn)[e],s=t-i.start,r=n.subarray(0,Math.min(K(this,xi)-s,n.byteLength));i.data.set(r,s);let o={start:s,end:s+r.byteLength};if(Se(this,Uc,Ef).call(this,i,o),i.written[0].start===0&&i.written[0].end===K(this,xi)&&(i.shouldFlush=!0),K(this,Rn).length>Ry){for(let a=0;a<K(this,Rn).length-1;a++)K(this,Rn)[a].shouldFlush=!0;Se(this,$r,Po).call(this)}r.byteLength<n.byteLength&&Se(this,Ro,bc).call(this,n.subarray(r.byteLength),t+r.byteLength)};Uc=new WeakSet;Ef=function(n,t){let e=0,i=n.written.length-1,s=-1;for(;e<=i;){let r=Math.floor(e+(i-e+1)/2);n.written[r].start<=t.start?(e=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,t),(s===-1||n.written[s].end<t.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Dc=new WeakSet;Tf=function(n){let e={start:Math.floor(n/K(this,xi))*K(this,xi),data:new Uint8Array(K(this,xi)),written:[],shouldFlush:!1};return K(this,Rn).push(e),K(this,Rn).sort((i,s)=>i.start-s.start),K(this,Rn).indexOf(e)};$r=new WeakSet;Po=function(n=!1){for(let t=0;t<K(this,Rn).length;t++){let e=K(this,Rn)[t];if(!(!e.shouldFlush&&!n)){for(let i of e.written)K(this,Yr).options.onData?.(e.data.subarray(i.start,i.end),e.start+i.start);K(this,Rn).splice(t--,1)}}};var Py=class extends Nc{constructor(n){super(new wf({onData:(t,e)=>n.stream.write({type:"write",data:t,position:e}),chunked:!0,chunkSize:n.options?.chunkSize}))}},wc=1e3,Iy=["avc","hevc","vp9","av1"],Ly=["aac","opus"],Uy=2082844800,Dy=["strict","offset","cross-track-offset"],te,le,Io,Cn,ln,nn,ir,sr,Oc,hs,us,Zr,Sc,Af,Ec,Cf,Fc,Rf,Tc,Pf,kc,If,To,Ac,ti,gi,zc,Lf,Jr,Lo,Uo,Bc,ar,Kr,Ao,Cc,Uf=class{constructor(n){if(xe(this,Sc),xe(this,Ec),xe(this,Fc),xe(this,Tc),xe(this,kc),xe(this,To),xe(this,ti),xe(this,zc),xe(this,Jr),xe(this,Uo),xe(this,ar),xe(this,Ao),xe(this,te,void 0),xe(this,le,void 0),xe(this,Io,void 0),xe(this,Cn,void 0),xe(this,ln,null),xe(this,nn,null),xe(this,ir,Math.floor(Date.now()/1e3)+Uy),xe(this,sr,[]),xe(this,Oc,1),xe(this,hs,[]),xe(this,us,[]),xe(this,Zr,!1),Se(this,Sc,Af).call(this,n),n.video=qr(n.video),n.audio=qr(n.audio),n.fastStart=qr(n.fastStart),this.target=n.target,sn(this,te,{firstTimestampBehavior:"strict",...n}),n.target instanceof Lc)sn(this,le,new Ay(n.target));else if(n.target instanceof wf)sn(this,le,new Nc(n.target));else if(n.target instanceof Ty)sn(this,le,new Py(n.target));else throw new Error(`Invalid target: ${n.target}`);Se(this,Tc,Pf).call(this),Se(this,Ec,Cf).call(this)}addVideoChunk(n,t,e,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,e??n.timestamp,n.duration,t,i)}addVideoChunkRaw(n,t,e,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(Se(this,Ao,Cc).call(this),!K(this,te).video)throw new Error("No video track declared.");if(typeof K(this,te).fastStart=="object"&&K(this,ln).samples.length===K(this,te).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${K(this,te).fastStart.expectedVideoChunks}).`);let o=Se(this,To,Ac).call(this,K(this,ln),n,t,e,i,s,r);if(K(this,te).fastStart==="fragmented"&&K(this,nn)){for(;K(this,us).length>0&&K(this,us)[0].decodeTimestamp<=o.decodeTimestamp;){let a=K(this,us).shift();Se(this,ti,gi).call(this,K(this,nn),a)}o.decodeTimestamp<=K(this,nn).lastDecodeTimestamp?Se(this,ti,gi).call(this,K(this,ln),o):K(this,hs).push(o)}else Se(this,ti,gi).call(this,K(this,ln),o)}addAudioChunk(n,t,e){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,e??n.timestamp,n.duration,t)}addAudioChunkRaw(n,t,e,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(Se(this,Ao,Cc).call(this),!K(this,te).audio)throw new Error("No audio track declared.");if(typeof K(this,te).fastStart=="object"&&K(this,nn).samples.length===K(this,te).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${K(this,te).fastStart.expectedAudioChunks}).`);let r=Se(this,To,Ac).call(this,K(this,nn),n,t,e,i,s);if(K(this,te).fastStart==="fragmented"&&K(this,ln)){for(;K(this,hs).length>0&&K(this,hs)[0].decodeTimestamp<=r.decodeTimestamp;){let o=K(this,hs).shift();Se(this,ti,gi).call(this,K(this,ln),o)}r.decodeTimestamp<=K(this,ln).lastDecodeTimestamp?Se(this,ti,gi).call(this,K(this,nn),r):K(this,us).push(r)}else Se(this,ti,gi).call(this,K(this,nn),r)}finalize(){if(K(this,Zr))throw new Error("Cannot finalize a muxer more than once.");if(K(this,te).fastStart==="fragmented"){for(let t of K(this,hs))Se(this,ti,gi).call(this,K(this,ln),t);for(let t of K(this,us))Se(this,ti,gi).call(this,K(this,nn),t);Se(this,Uo,Bc).call(this,!1)}else K(this,ln)&&Se(this,Jr,Lo).call(this,K(this,ln)),K(this,nn)&&Se(this,Jr,Lo).call(this,K(this,nn));let n=[K(this,ln),K(this,nn)].filter(Boolean);if(K(this,te).fastStart==="in-memory"){let t;for(let i=0;i<2;i++){let s=wo(n,K(this,ir)),r=K(this,le).measureBox(s);t=K(this,le).measureBox(K(this,Cn));let o=K(this,le).pos+r+t;for(let a of K(this,sr)){a.offset=o;for(let{data:l}of a.samples)o+=l.byteLength,t+=l.byteLength}if(o<2**32)break;t>=2**32&&(K(this,Cn).largeSize=!0)}let e=wo(n,K(this,ir));K(this,le).writeBox(e),K(this,Cn).size=t,K(this,le).writeBox(K(this,Cn));for(let i of K(this,sr))for(let s of i.samples)K(this,le).write(s.data),s.data=null}else if(K(this,te).fastStart==="fragmented"){let t=K(this,le).pos,e=vy(n);K(this,le).writeBox(e);let i=K(this,le).pos-t;K(this,le).seek(K(this,le).pos-4),K(this,le).writeU32(i)}else{let t=K(this,le).offsets.get(K(this,Cn)),e=K(this,le).pos-t;K(this,Cn).size=e,K(this,Cn).largeSize=e>=2**32,K(this,le).patchBox(K(this,Cn));let i=wo(n,K(this,ir));if(typeof K(this,te).fastStart=="object"){K(this,le).seek(K(this,Io)),K(this,le).writeBox(i);let s=t-K(this,le).pos;K(this,le).writeBox(U1(s))}else K(this,le).writeBox(i)}Se(this,ar,Kr).call(this),K(this,le).finalize(),sn(this,Zr,!0)}};te=new WeakMap;le=new WeakMap;Io=new WeakMap;Cn=new WeakMap;ln=new WeakMap;nn=new WeakMap;ir=new WeakMap;sr=new WeakMap;Oc=new WeakMap;hs=new WeakMap;us=new WeakMap;Zr=new WeakMap;Sc=new WeakSet;Af=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Do))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!Iy.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let t=n.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!Ly.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!Dy.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Ec=new WeakSet;Cf=function(){if(K(this,le).writeBox(L1({holdsAvc:K(this,te).video?.codec==="avc",fragmented:K(this,te).fastStart==="fragmented"})),sn(this,Io,K(this,le).pos),K(this,te).fastStart==="in-memory")sn(this,Cn,_c(!1));else if(K(this,te).fastStart!=="fragmented"){if(typeof K(this,te).fastStart=="object"){let n=Se(this,Fc,Rf).call(this);K(this,le).seek(K(this,le).pos+n)}sn(this,Cn,_c(!0)),K(this,le).writeBox(K(this,Cn))}Se(this,ar,Kr).call(this)};Fc=new WeakSet;Rf=function(){if(typeof K(this,te).fastStart!="object")return;let n=0,t=[K(this,te).fastStart.expectedVideoChunks,K(this,te).fastStart.expectedAudioChunks];for(let e of t)e&&(n+=8*Math.ceil(2/3*e),n+=4*e,n+=12*Math.ceil(2/3*e),n+=4*e,n+=8*e);return n+=4096,n};Tc=new WeakSet;Pf=function(){if(K(this,te).video&&sn(this,ln,{id:1,info:{type:"video",codec:K(this,te).video.codec,width:K(this,te).video.width,height:K(this,te).video.height,rotation:K(this,te).video.rotation??0,decoderConfig:null},timescale:K(this,te).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),K(this,te).audio&&(sn(this,nn,{id:K(this,te).video?2:1,info:{type:"audio",codec:K(this,te).audio.codec,numberOfChannels:K(this,te).audio.numberOfChannels,sampleRate:K(this,te).audio.sampleRate,decoderConfig:null},timescale:K(this,te).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),K(this,te).audio.codec==="aac")){let n=Se(this,kc,If).call(this,2,K(this,te).audio.sampleRate,K(this,te).audio.numberOfChannels);K(this,nn).info.decoderConfig={codec:K(this,te).audio.codec,description:n,numberOfChannels:K(this,te).audio.numberOfChannels,sampleRate:K(this,te).audio.sampleRate}}};kc=new WeakSet;If=function(n,t,e){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),r=e,o="";o+=n.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=t.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let l=new Uint8Array(o.length/8);for(let c=0;c<o.length;c+=8)l[c/8]=parseInt(o.slice(c,c+8),2);return l};To=new WeakSet;Ac=function(n,t,e,i,s,r,o){let a=i/1e6,l=(i-(o??0))/1e6,c=s/1e6,h=Se(this,zc,Lf).call(this,a,l,n);return a=h.presentationTimestamp,l=h.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:l,duration:c,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:ni(c,n.timescale)}};ti=new WeakSet;gi=function(n,t){K(this,te).fastStart!=="fragmented"&&n.samples.push(t);let e=ni(t.presentationTimestamp-t.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=ni(t.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,K(this,te).fastStart!=="fragmented"){let o=Co(n.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let a=Co(n.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===e?a.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else n.lastTimescaleUnits=0,K(this,te).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:ni(t.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));n.lastSample=t;let i=!1;if(!n.currentChunk)i=!0;else{let s=t.presentationTimestamp-n.currentChunk.startTimestamp;if(K(this,te).fastStart==="fragmented"){let r=K(this,ln)??K(this,nn),o=K(this,te).minFragmentDuration??1;n===r&&t.type==="key"&&s>=o&&(i=!0,Se(this,Uo,Bc).call(this))}else i=s>=.5}i&&(n.currentChunk&&Se(this,Jr,Lo).call(this,n),n.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(t)};zc=new WeakSet;Lf=function(n,t,e){let i=K(this,te).firstTimestampBehavior==="strict",s=e.lastDecodeTimestamp===-1;if(i&&s&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(K(this,te).firstTimestampBehavior==="offset"||K(this,te).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let o;K(this,te).firstTimestampBehavior==="offset"?o=e.firstDecodeTimestamp:o=Math.min(K(this,ln)?.firstDecodeTimestamp??1/0,K(this,nn)?.firstDecodeTimestamp??1/0),t-=o,n-=o}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:n,decodeTimestamp:t}};Jr=new WeakSet;Lo=function(n){if(K(this,te).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),K(this,sr).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Co(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),K(this,te).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=K(this,le).pos;for(let t of n.currentChunk.samples)K(this,le).write(t.data),t.data=null;Se(this,ar,Kr).call(this)}};Uo=new WeakSet;Bc=function(n=!0){if(K(this,te).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[K(this,ln),K(this,nn)].filter(a=>a&&a.currentChunk);if(t.length===0)return;let e=R1(this,Oc)._++;if(e===1){let a=wo(t,K(this,ir),!0);K(this,le).writeBox(a)}let i=K(this,le).pos,s=xf(e,t);K(this,le).writeBox(s);{let a=_c(!1),l=0;for(let h of t)for(let d of h.currentChunk.samples)l+=d.size;let c=K(this,le).measureBox(a)+l;c>=2**32&&(a.largeSize=!0,c=K(this,le).measureBox(a)+l),a.size=c,K(this,le).writeBox(a)}for(let a of t){a.currentChunk.offset=K(this,le).pos,a.currentChunk.moofOffset=i;for(let l of a.currentChunk.samples)K(this,le).write(l.data),l.data=null}let r=K(this,le).pos;K(this,le).seek(K(this,le).offsets.get(s));let o=xf(e,t);K(this,le).writeBox(o),K(this,le).seek(r);for(let a of t)a.finalizedChunks.push(a.currentChunk),K(this,sr).push(a.currentChunk),a.currentChunk=null;n&&Se(this,ar,Kr).call(this)};ar=new WeakSet;Kr=function(){K(this,le)instanceof Nc&&K(this,le).flush()};Ao=new WeakSet;Cc=function(){if(K(this,Zr))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};async function Ny(n,t,e){if(!("VideoEncoder"in self))return null;for(let i of["avc1.640033","avc1.64002a","avc1.640028","avc1.4d0028","avc1.42e028","avc1.42001f"])for(let s of["prefer-hardware","no-preference"]){let r={codec:i,width:n,height:t,bitrate:n*t>15e5?9e6:6e6,framerate:e,hardwareAcceleration:s,avc:{format:"avc"}};try{if((await VideoEncoder.isConfigSupported(r)).supported)return r}catch{}}return null}async function Hc(n,t,e,i,s){let o=await Ny(t,e,30),a=n.r.domElement;if(o){let y=new Uf({target:new Lc,video:{codec:"avc",width:t,height:e,frameRate:30},fastStart:"in-memory"}),g=null,p=new VideoEncoder({output:(m,M)=>y.addVideoChunk(m,M),error:m=>{g=m}});return p.configure(o),await n.movie(t,e,30,async m=>{if(g)throw g;let M=new VideoFrame(a,{timestamp:Math.round(m*1e6/30),duration:Math.round(1e6/30)});for(p.encode(M,{keyFrame:m%60===0}),M.close();p.encodeQueueSize>3;)await new Promise(S=>setTimeout(S,4));m%3===0&&await new Promise(S=>setTimeout(S))},i,s)?(await p.flush(),p.close(),y.finalize(),new Blob([y.target.buffer],{type:"video/mp4"})):(p.close(),null)}let l=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"].find(y=>self.MediaRecorder&&MediaRecorder.isTypeSupported(y));if(!l||!a.captureStream)throw new Error("no-video");let c=[],h=a.captureStream(30),d=new MediaRecorder(h,{mimeType:l,videoBitsPerSecond:12e6}),f=new Promise(y=>d.onstop=y);d.ondataavailable=y=>y.data.size&&c.push(y.data);let u=0,v=await n.movie(t,e,30,async y=>{y||(d.start(1e3),u=performance.now());let g=u+y*1e3/30-performance.now();await new Promise(p=>setTimeout(p,Math.max(0,g)))},i,s);return d.stop(),await f,h.getTracks().forEach(y=>y.stop()),v?new Blob(c,{type:l.split(";")[0]}):null}async function Vc(n){let t=new Uint32Array(256).map((l,c)=>{for(let h=0;h<8;h++)c=c&1?3988292384^c>>>1:c>>>1;return c}),e=new TextEncoder,i=[],s=[],r=0;for(let l of n){let c=new Uint8Array(await l.blob.arrayBuffer()),h=e.encode(l.name),d=-1;for(let v of c)d=t[(d^v)&255]^d>>>8;d=(d^-1)>>>0;let f=(v,y)=>{let g=new DataView(new ArrayBuffer(y?46:30)),p=0,b=M=>{g.setUint32(p,M,!0),p+=4},m=M=>{g.setUint16(p,M,!0),p+=2};return b(v),y&&m(20),m(20),m(2048),m(0),m(0),m(23585),b(d),b(c.length),b(c.length),m(h.length),m(0),y&&(m(0),m(0),m(0),b(0),b(r)),new Uint8Array(g.buffer)};s.push(f(33639248,!0),h);let u=f(67324752);i.push(u,h,c),r+=u.length+h.length+c.length}let o=s.reduce((l,c)=>l+c.length,0),a=new DataView(new ArrayBuffer(22));return a.setUint32(0,101010256,!0),a.setUint16(8,n.length,!0),a.setUint16(10,n.length,!0),a.setUint32(12,o,!0),a.setUint32(16,r,!0),new Blob([...i,...s,new Uint8Array(a.buffer)],{type:"application/zip"})}var Et=n=>document.getElementById(n),Jt={plan:Wo(),id:null,sample:!0,dirty3:!1,view:"walk",dxf:null},Df,Be=(n,t=5e3)=>{clearTimeout(Df),Et("note").textContent=n,Et("note").hidden=!n,n&&t&&(Df=setTimeout(()=>Et("note").hidden=!0,t))},na={get(n){try{return localStorage.getItem(n)}catch{return null}},set(n,t){try{localStorage.setItem(n,t)}catch{}}},Ft;try{Ft=new _o(Et("gl"))}catch(n){throw Be("\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05EA\u05D5\u05DE\u05DA \u05D1\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 (WebGL). \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E0\u05E1\u05D5\u05EA \u05D3\u05E4\u05D3\u05E4\u05DF \u05D0\u05D7\u05E8.",0),n}var lr=matchMedia("(pointer:coarse)").matches;Et("joy").hidden=!lr;Ft.onbake=n=>{n?Et("note").textContent.startsWith("\u05DE\u05D7\u05E9\u05D1")&&Be(lr?"\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC, \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E8\u05E6\u05E4\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05DC\u05DB\u05EA.":"\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC, \u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05E8\u05E6\u05E4\u05D4 \u05D0\u05D5 \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05D7\u05E6\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05DC\u05DB\u05EA."):Be("\u05DE\u05D7\u05E9\u05D1 \u05EA\u05D0\u05D5\u05E8\u05D4 \u05D8\u05D1\u05E2\u05D9\u05EA\u2026",0)};Ft.onroom=n=>{Et("room").children[0].textContent=n?.name||"",Et("room").children[1].textContent=n?n.open?"\u05D7\u05DC\u05DC \u05E4\u05EA\u05D5\u05D7":`${n.area.toFixed(1)} \u05DE\u05F4\u05E8`:""};Ft.ontour=n=>{Et("tour").textContent=n?"\u05E2\u05E6\u05D9\u05E8\u05EA \u05D4\u05E1\u05D9\u05D5\u05E8":"\u05E1\u05D9\u05D5\u05E8 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9"};var re=new ua(Et("ed"),()=>{Jt.dirty3=!0,Jt.sample=!1,Vo()},ms),sa=n=>{try{Ft.build(Jt.plan,n),Jt.dirty3=!1,Fy()}catch(t){console.error(t),Be("\u05D1\u05E0\u05D9\u05D9\u05EA \u05D4\u05D3\u05D2\u05DD \u05E0\u05DB\u05E9\u05DC\u05D4. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05F4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u05F4.",8e3)}},gs=(n,t={})=>{Jt.plan=n,Jt.id=t.id||"p"+Date.now().toString(36)+Je(),Jt.sample=!!t.sample,re.under=t.under||null,Et("under").hidden=!re.under,Et("name").value=n.name,re.set(n),ms(null),qc(),n.style&&[...Et("style").options].some(e=>e.value===n.style)&&(Et("style").value=n.style,Ft.style!==n.style&&Ft.setStyle(n.style)),Hf(n),sa(),re.fit(),!t.sample&&!t.loaded&&Vo()};function vi(n){Jt.view=n;for(let e of document.querySelectorAll("[data-v]"))e.setAttribute("aria-pressed",e.dataset.v===n);let t=n==="plan";t&&Be(""),Et("ed").hidden=!t,Et("b2").hidden=Et("insp").hidden=!t,Et("b3").hidden=t,Et("gl").style.visibility=t?"hidden":"",Et("joy").hidden=!lr||n!=="walk",Et("map").hidden=Et("room").hidden=n!=="walk",Et("tour").hidden=n!=="walk",qc(),t?(Ft.path=Ft.tour=null,Ft.ontour(!1),Wc(),re.fit(),ms(re.sel)):(Jt.dirty3&&sa(!0),Ft.setMode(n),Wc(),n==="orbit"&&Ft.orbNew&&Ft.home())}function Wc(){let n=document.querySelector("main").getBoundingClientRect();n.width<2||(Jt.view==="plan"?re.size(n.width,n.height):Ft.size(n.width,n.height))}new ResizeObserver(Wc).observe(document.querySelector("main"));for(let n of document.querySelectorAll("[data-v]"))n.onclick=()=>vi(n.dataset.v);var Gc=performance.now(),Oy=0;(function n(t){requestAnimationFrame(n);let e=Math.min(.06,(t-Gc)/1e3||0);if(Gc=t,Jt.view!=="plan"&&!document.hidden)try{Ft.tick(e)}catch(i){Oy++||console.error(i)}})(Gc);var Hi=Et("gl"),ps=new Map,Fo=0,Oo=0;Hi.onpointerdown=n=>{Hi.setPointerCapture(n.pointerId),ps.set(n.pointerId,[n.clientX,n.clientY]),ps.size===1?Fo=0:Oo=0,Ft.tour&&(Ft.tour=null,Ft.path=null,Ft.ontour(!1))};Hi.onpointermove=n=>{let t=ps.get(n.pointerId);if(!t)return;let e=n.clientX-t[0],i=n.clientY-t[1];if(t[0]=n.clientX,t[1]=n.clientY,Fo+=Math.abs(e)+Math.abs(i),Fo<6)return;let s=Ft.orb;if(ps.size===2){let[r,o]=[...ps.values()],a=Math.hypot(r[0]-o[0],r[1]-o[1]);Oo&&Ft.mode==="orbit"&&(s.d=se(s.d*Oo/a,3,90)),Oo=a,Ft.mode==="orbit"&&Nf(e/2,i/2)}else if(Ft.mode==="orbit")n.buttons===2||n.shiftKey?Nf(e,i):(s.az-=e*.006,s.el=se(s.el+i*.006,.12,1.55));else{let r=lr?.0052:.0036;Ft.yaw+=e*r,Ft.pitch=se(Ft.pitch+i*r,-1.3,1.3)}Ft.dirty=2};var Nf=(n,t)=>{let e=Ft.orb,i=e.d*.0013;e.x-=(Math.cos(e.az)*n+Math.sin(e.az)*t)*i,e.z-=(-Math.sin(e.az)*n+Math.cos(e.az)*t)*i};Hi.onpointerup=Hi.onpointercancel=n=>{if(!ps.delete(n.pointerId)||Fo>=6||ps.size||n.type!=="pointerup")return;let e=Hi.getBoundingClientRect(),i=Ft.pick((n.clientX-e.left)/e.width*2-1,1-(n.clientY-e.top)/e.height*2);if(i){if(Jt.meas)return ky(i.point);Ft.mode==="walk"&&!Ft.goTo(i.point.x,i.point.z)&&Be("\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D2\u05D9\u05E2 \u05DC\u05E9\u05DD. \u05D0\u05D5\u05DC\u05D9 \u05D7\u05E1\u05E8\u05D4 \u05D3\u05DC\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA?")}};Hi.oncontextmenu=n=>n.preventDefault();Hi.addEventListener("wheel",n=>{n.preventDefault(),Ft.mode==="orbit"&&(Ft.orb.d=se(Ft.orb.d*Math.exp(n.deltaY*.001),3,90),Ft.dirty=2)},{passive:!1});var ko={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",KeyD:"r",ArrowLeft:"tl",ArrowRight:"tr",ShiftLeft:"run"};addEventListener("keydown",n=>{if(!(/INPUT|SELECT/.test(n.target.tagName)||document.querySelector("dialog[open]"))){if(Jt.view==="plan"){(n.key==="Delete"||n.key==="Backspace")&&(n.preventDefault(),re.del()),(n.ctrlKey||n.metaKey)&&n.code==="KeyZ"&&(n.preventDefault(),re.undo());return}Jt.view==="walk"&&ko[n.code]&&(Ft.keys[ko[n.code]]=!0,n.preventDefault())}});addEventListener("keyup",n=>{ko[n.code]&&(Ft.keys[ko[n.code]]=!1)});addEventListener("blur",()=>Ft.keys={});var yi=Et("joy"),zf=n=>{let t=yi.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=(n.clientY-t.top)/t.height*2-1,s=Math.max(1,Math.hypot(e,i));e/=s,i/=s,Ft.joy=[e,i],yi.firstChild.style.transform=`translate(${e*34}px,${i*34}px)`};yi.onpointerdown=n=>{yi.setPointerCapture(n.pointerId),zf(n)};yi.onpointermove=n=>yi.hasPointerCapture(n.pointerId)&&zf(n);yi.onpointerup=yi.onpointercancel=()=>{Ft.joy=[0,0],yi.firstChild.style.transform=""};var Bi,On=1,Qr=0,ta=0;function Fy(){let n=Et("map"),t=Ft.Q,e=t.nx*t.c-1.4,i=t.ny*t.c-1.4;On=(innerWidth<700?108:160)/Math.max(e,i),Qr=t.x0+.7,ta=t.y0+.7;let r=Math.ceil(e*On),o=Math.ceil(i*On);n.width=r*2,n.height=o*2,n.style.width=r+"px",n.style.height=o+"px",Bi=document.createElement("canvas"),Bi.width=r*2,Bi.height=o*2;let a=Bi.getContext("2d");a.scale(2,2),a.strokeStyle="#141414";for(let l of Jt.plan.walls){let c=Ue(l),h=0;a.lineWidth=Math.max(1.5,l.t*On);for(let d of[...zn(Jt.plan,l),{a:c.L,b:0}])a.beginPath(),a.moveTo((l.x1+c.ux*h-Qr)*On,(l.y1+c.uy*h-ta)*On),a.lineTo((l.x1+c.ux*d.a-Qr)*On,(l.y1+c.uy*d.a-ta)*On),a.stroke(),h=d.b}}Ft.onframe=()=>{if(Ft.mode==="walk"&&Bi){let n=Et("map").getContext("2d");n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,Bi.width,Bi.height),n.drawImage(Bi,0,0),n.scale(2,2);let t=(Ft.pos[0]-Qr)*On,e=(Ft.pos[1]-ta)*On,i=-Ft.yaw-Math.PI/2;n.fillStyle="#d2351244",n.beginPath(),n.moveTo(t,e),n.arc(t,e,26,i-.55,i+.55),n.fill(),n.fillStyle="#d23512",n.beginPath(),n.arc(t,e,4.5,0,7),n.fill()}Bf()};Et("map").onclick=n=>{Ft.goTo(n.offsetX/On+Qr,n.offsetY/On+ta)||Be("\u05D0\u05D9\u05DF \u05D3\u05E8\u05DA \u05E4\u05E0\u05D5\u05D9\u05D4 \u05DC\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05D6\u05D0\u05EA.")};var Zn=[],qc=()=>{Zn=[],Bf()};function ky(n){Zn.length===2&&(Zn=[]),Zn.push([n.x,n.y,n.z]),Ft.dirty=2,Be(Zn.length===1?"\u05E2\u05DB\u05E9\u05D9\u05D5 \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05E9\u05E0\u05D9\u05D9\u05D4.":`\u05D4\u05DE\u05E8\u05D7\u05E7: ${Math.hypot(...Zn[0].map((t,e)=>t-Zn[1][e])).toFixed(2)} \u05DE\u05F3`,8e3)}function Bf(){let n=Et("meas");if(!Zn.length){n.childNodes.length&&n.replaceChildren();return}let t=n.getBoundingClientRect(),e=Zn.map(i=>Ft.project(i)).map(i=>[(i[0]+1)/2*t.width,(1-i[1])/2*t.height,i[2]]);if(e.some(i=>i[2]>1))return n.replaceChildren();n.innerHTML=e.map(i=>`<circle cx="${i[0]}" cy="${i[1]}" r="6" fill="#d23512" stroke="#fff" stroke-width="2"/>`).join("")+(e[1]?`<line x1="${e[0][0]}" y1="${e[0][1]}" x2="${e[1][0]}" y2="${e[1][1]}" stroke="#d23512" stroke-width="3"/><text x="${(e[0][0]+e[1][0])/2}" y="${(e[0][1]+e[1][1])/2-12}" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" stroke="#141414" stroke-width="5" paint-order="stroke">${Math.hypot(...Zn[0].map((i,s)=>i-Zn[1][s])).toFixed(2)} m</text>`:"")}var Hf=n=>{Ft.lamps=n.env==="street"||Ft.lamps&&!n.env,Et("lamps").setAttribute("aria-pressed",Ft.lamps)},cr=(n,t)=>n.setAttribute("aria-pressed",t);Et("tour").onclick=()=>{Ft.tour?(Ft.tour=Ft.path=null,Ft.ontour(!1)):Ft.startTour()?(Be(""),Ft.ontour(!0)):Be("\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0 \u05DE\u05E1\u05DC\u05D5\u05DC \u05D1\u05D9\u05DF \u05D4\u05D7\u05D3\u05E8\u05D9\u05DD. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05E9\u05D9\u05E9 \u05D3\u05DC\u05EA\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA.")};Et("style").onchange=n=>{Ft.setStyle(n.target.value),na.set("plan3d-style",n.target.value)};Et("lamps").onclick=()=>{Ft.lamps=!Ft.lamps,cr(Et("lamps"),Ft.lamps),Ft.applySun(!1)};Et("furn").onclick=()=>{Ft.furn=!Ft.furn,cr(Et("furn"),Ft.furn),sa(!0)};Et("hour").oninput=n=>{Ft.hour=+n.target.value,Et("hourv").textContent=`${Math.floor(Ft.hour)}:${String(Math.round(Ft.hour%1*60)).padStart(2,"0")}`,Ft.applySun(!0)};Et("season").onchange=n=>{Ft.decl=+n.target.value,Ft.applySun(!0)};Et("measure").onclick=()=>{Jt.meas=!Jt.meas,cr(Et("measure"),Jt.meas),qc(),Ft.dirty=2,Jt.meas&&Be("\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E9\u05EA\u05D9 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D1\u05D7\u05DC\u05DC \u05DB\u05D3\u05D9 \u05DC\u05DE\u05D3\u05D5\u05D3 \u05D1\u05D9\u05E0\u05D9\u05D4\u05DF.")};for(let n of document.querySelectorAll("[data-t]"))n.onclick=()=>{re.tool=n.dataset.t;for(let t of document.querySelectorAll("[data-t]"))cr(t,t===n);Be({sel:"",wall:"\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05DE\u05EA\u05D7\u05D9\u05DC\u05EA \u05D4\u05E7\u05D9\u05E8 \u05D5\u05E2\u05D3 \u05E1\u05D5\u05E4\u05D5.",label:"\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05DE\u05E8\u05DB\u05D6 \u05D4\u05D7\u05D3\u05E8."}[re.tool]??"\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E7\u05D9\u05E8 \u05D1\u05DE\u05E7\u05D5\u05DD \u05D4\u05E8\u05E6\u05D5\u05D9.")};Et("undo").onclick=()=>re.undo();Et("fit").onclick=()=>re.fit();Et("under").onclick=()=>{re.showU=!re.showU,cr(Et("under"),re.showU),re.draw()};Et("name").onchange=()=>{Jt.plan.name=Et("name").value.trim()||"\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8",Jt.sample=!1,Vo()};function ms(n,t){let e=Et("insp");if(t&&e.contains(document.activeElement))return;e.replaceChildren();let i=n&&re.get(),s=(a,l,c,h,d=.01)=>{let f=document.createElement("label"),u=document.createElement("input");u.type="number",u.id=a,u.step=d,u.value=+c.toFixed(3),u.inputMode="decimal",u.onchange=()=>{let v=parseFloat(u.value);Number.isFinite(v)&&h(v)},f.append(l,u),e.append(f)},r=(a,l,c)=>{let h=document.createElement("button");h.textContent=a,h.onclick=l,c!==void 0&&cr(h,c),e.append(h)},o=(a,l,c)=>h=>{re.snap(),i[a]=se(h,l,c),re.changed()};if(!i){s("i-h","\u05D2\u05D5\u05D1\u05D4 \u05EA\u05E7\u05E8\u05D4 (\u05DE\u05F3)",Jt.plan.h,l=>{re.snap(),Jt.plan.h=se(l,2,6),re.changed()}),s("i-n","\u05DB\u05D9\u05D5\u05D5\u05DF \u05E6\u05E4\u05D5\u05DF (\u05DE\u05E2\u05DC\u05D5\u05EA)",Jt.plan.north,l=>{re.snap(),Jt.plan.north=l,re.changed()},5);let a=document.createElement("span");a.textContent="\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E7\u05D9\u05E8, \u05E4\u05EA\u05D7 \u05D0\u05D5 \u05E8\u05D4\u05D9\u05D8 \u05DB\u05D3\u05D9 \u05DC\u05E9\u05E0\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5.",e.append(a);return}if(n.k==="wall"){let a=Ue(i).L;s("i-l","\u05D0\u05D5\u05E8\u05DA (\u05DE\u05F3)",a,l=>l>.1&&re.length(i,l)),s("i-t","\u05E2\u05D5\u05D1\u05D9 (\u05DE\u05F3)",i.t,o("t",.04,1)),r("\u05DB\u05D9\u05D5\u05DC \u05DB\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05E4\u05D9 \u05D4\u05D0\u05D5\u05E8\u05DA",()=>{if(Et("i-c"))return;let c=document.createElement("label"),h=document.createElement("input");h.type="number",h.id="i-c",h.step=.01,c.append("\u05D4\u05D0\u05D5\u05E8\u05DA \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9 (\u05DE\u05F3)",h),e.append(c),h.focus(),h.onchange=()=>{let d=parseFloat(h.value);d>.1&&(re.scale(d/Ue(i).L),ms(n),Be("\u05DB\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D5\u05EA\u05D0\u05DE\u05D4 \u05DC\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4."))},c.scrollIntoView({inline:"nearest"})})}else if(n.k==="op"){let a=document.createElement("select");a.id="i-k",a.setAttribute("aria-label","\u05E1\u05D5\u05D2");for(let[l,c]of[["door","\u05D3\u05DC\u05EA"],["gdoor","\u05D3\u05DC\u05EA \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA"],["window","\u05D7\u05DC\u05D5\u05DF"],["slide","\u05D5\u05D9\u05D8\u05E8\u05D9\u05E0\u05D4"],["open","\u05E4\u05EA\u05D7"]])a.add(new Option(c,l,!1,i.type===l));a.onchange=()=>{re.snap(),i.type=a.value,re.changed(),ms(n)},e.append(a),s("i-w","\u05E8\u05D5\u05D7\u05D1",i.len,o("len",.3,12)),i.type==="window"&&s("i-s","\u05E1\u05E3",i.sill,o("sill",0,3)),s("i-e","\u05D2\u05D5\u05D1\u05D4 \u05E2\u05DC\u05D9\u05D5\u05DF",Math.min(i.head,Jt.plan.h),o("head",.3,9)),(i.type==="door"||i.type==="gdoor")&&(r("\u05D4\u05D9\u05E4\u05D5\u05DA \u05E6\u05D9\u05E8",()=>{re.snap(),i.flip=!i.flip,re.changed()}),r("\u05D4\u05D9\u05E4\u05D5\u05DA \u05DB\u05D9\u05D5\u05D5\u05DF",()=>{re.snap(),i.side=!i.side,re.changed()}))}else if(n.k==="item"){let a=document.createElement("select");a.id="i-f",a.setAttribute("aria-label","\u05E1\u05D5\u05D2 \u05D4\u05E8\u05D4\u05D9\u05D8");let l=re.ibox(re.fp.find(f=>f.src===i)),c=l[2],h=l[3],d={sofa2:"\u05E1\u05E4\u05D4",seat:"\u05DB\u05D9\u05E1\u05D0",table:"\u05E9\u05D5\u05DC\u05D7\u05DF",oval:"\u05E9\u05D5\u05DC\u05D7\u05DF \u05E2\u05D2\u05D5\u05DC",square2:"\u05E9\u05D5\u05DC\u05D7\u05DF \u05E0\u05DE\u05D5\u05DA",desk2:"\u05E9\u05D5\u05DC\u05D7\u05DF \u05E2\u05D1\u05D5\u05D3\u05D4",bed2:"\u05DE\u05D9\u05D8\u05D4",cabinet:"\u05D0\u05E8\u05D5\u05DF \u05DE\u05D3\u05E4\u05D9\u05DD",closet:"\u05D0\u05E8\u05D5\u05DF \u05E1\u05D2\u05D5\u05E8",dresser:"\u05E9\u05D9\u05D3\u05D4",counter:"\u05DE\u05E9\u05D8\u05D7 \u05DE\u05D8\u05D1\u05D7",island2:"\u05D0\u05D9",nightstand:"\u05E9\u05D9\u05D3\u05EA \u05DC\u05D9\u05DC\u05D4",toilet:"\u05D0\u05E1\u05DC\u05D4",basin2:"\u05DB\u05D9\u05D5\u05E8",vanity2:"\u05D0\u05E8\u05D5\u05DF \u05D0\u05DE\u05D1\u05D8\u05D9\u05D4",tub:"\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4",shower2:"\u05DE\u05E7\u05DC\u05D7\u05D5\u05DF",plant2:"\u05E2\u05E6\u05D9\u05E5",panel:"\u05DE\u05E1\u05DA",greenwall:"\u05E7\u05D9\u05E8 \u05D9\u05E8\u05D5\u05E7"};i.k in d||a.add(new Option("\u05DB\u05E4\u05D9 \u05E9\u05E9\u05D5\u05E8\u05D8\u05D8",i.k,!0,!0));for(let f in d)a.add(new Option(d[f],f,!1,f===i.k));a.onchange=()=>{re.snap();let f=a.value;i.k==="raw"&&(i.x+=i.c?.[0]||0,i.y+=i.c?.[1]||0,delete i.p,delete i.c,i.r=90),i.k=f,i.a={plant2:[Math.max(c,h)],toilet:[],bed2:[c,h],cabinet:[c,h,2.6],closet:[c,h,2.35],oval:[c,h,.75],desk2:[c,h,.75],square2:[c,h,.4],table:[c,h,.75],panel:[c,.05,2.4],greenwall:[c,.05,2.4]}[f]||[c,h],i.a=i.a.map(u=>Math.round(u*1e3)/1e3),re.changed(),ms(n)},e.append(a),i.k!=="raw"&&(r("\u05E1\u05D9\u05D1\u05D5\u05D1",()=>{re.snap(),i.r=(i.r+90)%360,re.changed()}),i.a?.length>1&&(s("i-fw","\u05E8\u05D5\u05D7\u05D1",i.a[0],f=>{re.snap(),i.a[0]=se(f,.1,8),re.changed()}),s("i-fd","\u05E2\u05D5\u05DE\u05E7",i.a[1],f=>{re.snap(),i.a[1]=se(f,.03,5),re.changed()})),i.a?.length>2&&s("i-fh","\u05D2\u05D5\u05D1\u05D4",i.a[2],f=>{re.snap(),i.a[2]=se(f,.1,6),re.changed()}))}else{let a=document.createElement("input");a.type="text",a.id="i-m",a.value=i.name,a.maxLength=40,a.setAttribute("aria-label","\u05E9\u05DD \u05D4\u05D7\u05D3\u05E8"),a.setAttribute("list","names"),a.onchange=()=>{re.snap(),i.name=a.value.trim()||"\u05D7\u05D3\u05E8",re.changed()};let l=document.createElement("datalist");l.id="names";for(let c of["\u05E1\u05DC\u05D5\u05DF","\u05DE\u05D8\u05D1\u05D7","\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05DB\u05DC","\u05D7\u05D3\u05E8 \u05D4\u05D5\u05E8\u05D9\u05DD","\u05D7\u05D3\u05E8 \u05D9\u05DC\u05D3\u05D9\u05DD","\u05D7\u05D3\u05E8 \u05E8\u05D7\u05E6\u05D4","\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD","\u05DE\u05DE\u05F4\u05D3","\u05D7\u05D3\u05E8 \u05E2\u05D1\u05D5\u05D3\u05D4","\u05DE\u05E1\u05D3\u05E8\u05D5\u05DF","\u05DE\u05D7\u05E1\u05DF","\u05DE\u05E8\u05E4\u05E1\u05EA"])l.append(new Option(c));e.append(a,l)}r("\u05DE\u05D7\u05D9\u05E7\u05D4",()=>re.del())}for(let n of document.querySelectorAll("dialog"))n.addEventListener("click",t=>{t.target.closest("[data-x]")&&n.close()});Et("open").onclick=()=>Et("dOpen").showModal();Et("file").onchange=n=>{let t=n.target.files[0];n.target.value="",t&&Yc(t)};for(let n of[Et("drop"),document.body])n.addEventListener("dragover",t=>{t.preventDefault(),Et("drop").classList.add("on")}),n.addEventListener("drop",t=>{t.preventDefault(),t.stopPropagation(),Et("drop").classList.remove("on");let e=t.dataTransfer.files[0];e&&Yc(e)});Et("blank").onclick=()=>{Et("dOpen").close();let n=In({name:"\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D7\u05D3\u05E9",walls:[{id:"a",x1:0,y1:0,x2:5,y2:0,t:.2},{id:"b",x1:5,y1:0,x2:5,y2:4,t:.2},{id:"c",x1:5,y1:4,x2:0,y2:4,t:.2},{id:"d",x1:0,y1:4,x2:0,y2:0,t:.2}],ops:[{w:"c",p:1,len:.9,type:"door",head:2.1},{w:"a",p:2.5,len:1.8,type:"window",sill:.9,head:2.2}],labels:[{x:2.5,y:2,name:"\u05E1\u05DC\u05D5\u05DF"}]});gs(n),vi("plan")};async function Yc(n){let t=n.name.replace(/\.[^.]+$/,""),e=n.name.split(".").pop().toLowerCase();Et("dOpen").close();try{if(e==="dwg")return Be("\u05E7\u05D5\u05D1\u05E5 DWG \u05E6\u05E8\u05D9\u05DA \u05DC\u05E9\u05DE\u05D5\u05E8 \u05E7\u05D5\u05D3\u05DD \u05DB\u05BEDXF: \u05D1\u05EA\u05D5\u05DB\u05E0\u05EA \u05D4\u05E9\u05E8\u05D8\u05D5\u05D8 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05F4\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D1\u05E9\u05DD\u05F4 \u05D5\u05D0\u05D6 DXF.",12e3);if(e==="json"){let i=JSON.parse(await n.text());return gs(In(i)),vi("walk")}if(e==="dxf"){Zc("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05E9\u05E8\u05D8\u05D5\u05D8","\u05DE\u05D0\u05EA\u05E8 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E4\u05EA\u05D7\u05D9\u05DD, \u05DE\u05D9\u05D3\u05D5\u05EA \u05D5\u05E8\u05D9\u05D4\u05D5\u05D8."),await zo();let i=new Uint8Array(await n.arrayBuffer());if(new TextDecoder().decode(i.slice(0,22)).startsWith("AutoCAD Binary"))return Be("\u05D6\u05D4 DXF \u05D1\u05D9\u05E0\u05D0\u05E8\u05D9. \u05E6\u05E8\u05D9\u05DA \u05DC\u05E9\u05DE\u05D5\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DB\u05BEDXF \u05E8\u05D2\u05D9\u05DC (ASCII).",12e3);let s=new TextDecoder().decode(i);s.includes("\uFFFD")&&(s=new TextDecoder("windows-1255").decode(i));let r=yc(mf(s),{name:t});return Et("dRun").close(),Gf(r)}if(e==="pdf"||n.type==="application/pdf")return await By(n,t);if(n.type.startsWith("image/"))return Xf(await Hy(n),t);Be("\u05D4\u05E7\u05D5\u05D1\u05E5 \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05E0\u05EA\u05DE\u05DA. \u05D0\u05E4\u05E9\u05E8 DXF, PDF, JPG \u05D0\u05D5 PNG.",8e3)}catch(i){console.error(i),Et("dRun").close(),Be(i.message==="not-dxf"||i.message==="empty-dxf"?"\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05E7\u05D5\u05D1\u05E5 \u05D4\u05BEDXF.":i.message==="no-walls"?"\u05DC\u05D0 \u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 \u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05E9\u05E8\u05D8\u05D5\u05D8 \u05D4\u05D6\u05D4. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D9\u05D9\u05E6\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DE\u05BEAutoCAD \u05DC\u05BEPDF \u05D5\u05DC\u05D4\u05E2\u05DC\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5.":"\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D4\u05D5\u05D0 \u05E4\u05D2\u05D5\u05DD \u05D0\u05D5 \u05DE\u05D5\u05D2\u05DF.",9e3)}}var Vf=location.pathname.replace(/\/?(index\.html)?$/,"/"),zy=Vf,zo=()=>new Promise(n=>setTimeout(n,40));function Gf({plan:n,report:t},e){gs(n,{under:e}),vi("walk"),Ft.spawn();let i=[],s=[],r=t.scale;i.push(r.from==="units"?["\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4","\u05DC\u05E4\u05D9 \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05D4\u05E9\u05E8\u05D8\u05D5\u05D8"+(t.dims?.[0]>=2?`, \u05D5\u05BE${t.dims[0]} \u05DE\u05D9\u05D3\u05D5\u05EA \u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05EA\u05D5\u05D0\u05DE\u05D5\u05EA`:"")]:r.from==="dims"?["\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4",`\u05D7\u05D5\u05E9\u05D1 \u05DE\u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA. ${r.n} \u05DE\u05D4\u05DF \u05EA\u05D5\u05D0\u05DE\u05D5\u05EA \u05DC\u05E9\u05E8\u05D8\u05D5\u05D8`]:r.from==="page"?["\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4","\u05DC\u05E4\u05D9 \u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05D1\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF"]:["\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4","\u05DE\u05E9\u05D5\u05E2\u05E8"]),i.push(["\u05E7\u05D9\u05E8\u05D5\u05EA",`${t.walls}${t.cols?`, \u05D5\u05E2\u05D5\u05D3 ${t.cols} \u05E2\u05DE\u05D5\u05D3\u05D9\u05DD`:""}`],["\u05E4\u05EA\u05D7\u05D9\u05DD",`${n.ops.filter(a=>/door/.test(a.type)).length} \u05D3\u05DC\u05EA\u05D5\u05EA, ${n.ops.filter(a=>a.type==="window"||a.type==="slide").length} \u05D7\u05DC\u05D5\u05E0\u05D5\u05EA \u05D5\u05D6\u05D9\u05D2\u05D5\u05D2\u05D9\u05DD`]),t.beams?.[0]&&i.push(["\u05E7\u05D5\u05E8\u05D5\u05EA",`${t.beams[0]}, \u05D1\u05D2\u05D5\u05D1\u05D4 ${t.beams[1].toFixed(2)} \u05DE\u05F3`]),i.push(["\u05E8\u05D9\u05D4\u05D5\u05D8",t.furn?`${t.furn} \u05E4\u05E8\u05D9\u05D8\u05D9\u05DD \u05D1\u05DE\u05E7\u05D5\u05DD \u05E9\u05D1\u05D5 \u05E9\u05D5\u05E8\u05D8\u05D8\u05D5`:"\u05DC\u05D0 \u05E9\u05D5\u05E8\u05D8\u05D8. \u05D4\u05D5\u05E1\u05E4\u05EA\u05D9 \u05E8\u05D9\u05D4\u05D5\u05D8 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9, \u05D5\u05D0\u05E4\u05E9\u05E8 \u05DC\u05DB\u05D1\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5"]),r.from!=="dims"&&r.from!=="units"&&s.push("\u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05D9\u05D3\u05D5\u05EA \u05DB\u05EA\u05D5\u05D1\u05D5\u05EA. \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05F4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u05F4 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E7\u05D9\u05E8 \u05E9\u05D0\u05D5\u05E8\u05DB\u05D5 \u05D9\u05D3\u05D5\u05E2 \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05F4\u05DB\u05D9\u05D5\u05DC\u05F4."),r.from==="dims"&&r.n<4&&s.push("\u05E0\u05DE\u05E6\u05D0\u05D5 \u05DE\u05E2\u05D8 \u05DE\u05D9\u05D3\u05D5\u05EA \u05DB\u05EA\u05D5\u05D1\u05D5\u05EA. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05D5\u05E8\u05DA \u05E9\u05DC \u05E7\u05D9\u05E8 \u05D0\u05D7\u05D3.");let o=t.notes.find(a=>/^doors/.test(a));o&&+o.split(":")[1]>1&&s.push(`${o.split(":")[1]} \u05D3\u05DC\u05EA\u05D5\u05EA \u05DC\u05D0 \u05E9\u05D5\u05D1\u05E6\u05D5 \u05D1\u05E7\u05D9\u05E8. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D1\u05D5\u05E8 \u05E2\u05DC\u05D9\u05D4\u05DF \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05F4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u05F4.`),t.others&&s.push("\u05D9\u05E9 \u05D1\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05E2\u05D5\u05D3 \u05E9\u05E8\u05D8\u05D5\u05D8. \u05E0\u05D1\u05E0\u05D4 \u05D4\u05D2\u05D3\u05D5\u05DC \u05DE\u05D1\u05D9\u05E0\u05D9\u05D4\u05DD."),t.unk>1&&s.push(`${t.unk} \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05DC\u05D0 \u05D6\u05D5\u05D4\u05D5 \u05D5\u05DC\u05D0 \u05E0\u05D1\u05E0\u05D5.`),t.mode==="single"&&s.push("\u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05E9\u05D5\u05E8\u05D8\u05D8\u05D9\u05DD \u05D1\u05E7\u05D5 \u05D9\u05D7\u05D9\u05D3, \u05DC\u05DB\u05DF \u05D4\u05E2\u05D5\u05D1\u05D9 \u05E0\u05E7\u05D1\u05E2 \u05DC\u05BE15 \u05E1\u05F4\u05DE."),t.rooms||s.push("\u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DC\u05D0 \u05E1\u05D5\u05D2\u05E8\u05D9\u05DD \u05D7\u05D3\u05E8. \u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D7\u05E1\u05E8 \u05E7\u05D9\u05E8 \u05D0\u05D5 \u05E4\u05EA\u05D7."),Et("repL").replaceChildren(...i.flatMap(([a,l])=>{let c=document.createElement("dt"),h=document.createElement("dd");return c.textContent=a,h.textContent=l,[c,h]})),Et("repW").replaceChildren(...s.map(a=>{let l=document.createElement("p");return l.textContent=a,l})),Et("repH").value=+n.h.toFixed(2),Et("repT").textContent=t.h?"\u05D2\u05D5\u05D1\u05D4 \u05D4\u05EA\u05E7\u05E8\u05D4 \u05E0\u05E7\u05E8\u05D0 \u05DE\u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA.":"\u05D2\u05D5\u05D1\u05D4 \u05D4\u05EA\u05E7\u05E8\u05D4 \u05DC\u05D0 \u05DB\u05EA\u05D5\u05D1 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05DE\u05D4 \u05D4\u05D2\u05D5\u05D1\u05D4?",Et("dRep").showModal()}Et("repOk").onclick=()=>{let n=parseFloat(Et("repH").value);if(Et("dRep").close(),n>=2&&n<=8&&Math.abs(n-Jt.plan.h)>.006){let t=Jt.plan.h;Jt.plan.h=n;for(let e of Jt.plan.boxes||[])e.hi>=t-.01&&(e.hi=n);for(let e of Jt.plan.ops)e.type!=="open"&&(e.head=Math.min(e.head,n-.1));sa(!0),Vo()}};var ia=n=>(n||"").replace(/[^\p{L}\p{N} _-]/gu,"").trim()||"plan",or=!1,Wf=()=>window.__t?.size||(lr?[2048,1152]:[2560,1440]);async function $c(n,t){or=!1,Jt.saving=!0,Et("dSave").close(),Et("mkT").textContent=n,Et("mkB").value=0,Et("mkP").textContent="0%",Et("mkGo").hidden=!0,Et("mkStop").textContent="\u05E2\u05E6\u05D9\u05E8\u05D4",Et("mkV").replaceChildren(),Et("dMake").showModal(),Ft.path=Ft.tour=null,Ft.ontour(!1),await zo();let e={mode:Ft.mode,pos:[...Ft.pos],yaw:Ft.yaw,pitch:Ft.pitch,orb:{...Ft.orb}},i=null;try{i=await navigator.wakeLock?.request("screen").catch(()=>null);let s=await t((r,o)=>{if(or)throw"stop";Et("mkB").value=r,Et("mkP").textContent=o||Math.round(r*100)+"%"});if(!s||or){Et("dMake").close();return}Et("mkT").textContent=s.length>1?`${s.length} \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05DE\u05D5\u05DB\u05E0\u05D5\u05EA`:s[0].blob.type.startsWith("video")?"\u05D4\u05E1\u05E8\u05D8\u05D5\u05DF \u05DE\u05D5\u05DB\u05DF":"\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05DE\u05D5\u05DB\u05E0\u05D4",Et("mkB").value=1,Et("mkP").textContent=s[0].blob.type.startsWith("video")?`${(s[0].blob.size/1048576).toFixed(1)} \u05DE\u05D2\u05D4`:"",Et("mkGo").hidden=!1,Et("mkStop").textContent="\u05E1\u05D2\u05D9\u05E8\u05D4",Et("mkGo").onclick=()=>Of(s),Et("mkV").replaceChildren(...s.map(r=>{let o=URL.createObjectURL(r.blob),a=document.createElement(r.blob.type.startsWith("video")?"video":"img");return a.src=o,a.tagName==="VIDEO"?a.controls=a.playsInline=a.muted=a.loop=!0:(a.alt=r.name,a.onclick=()=>Of([r])),a}))}catch(s){Et("dMake").close(),s!=="stop"&&(console.error(s),Be(s.message==="no-video"?"\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05D9\u05D5\u05D3\u05E2 \u05DC\u05D9\u05E6\u05D5\u05E8 \u05E1\u05E8\u05D8\u05D5\u05DF. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05D5\u05EA\u05D5 \u05D0\u05D5 \u05DC\u05E0\u05E1\u05D5\u05EA \u05D1\u05DE\u05D7\u05E9\u05D1.":"\u05D4\u05D9\u05E6\u05D9\u05E8\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1, \u05D5\u05D0\u05DD \u05D6\u05D4 \u05D7\u05D5\u05D6\u05E8, \u05DC\u05E1\u05D2\u05D5\u05E8 \u05DC\u05E9\u05D5\u05E0\u05D9\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05EA.",9e3))}finally{Jt.saving=!1,i?.release?.(),Ft.setMode(e.mode),Ft.pos=e.pos,Ft.yaw=e.yaw,Ft.pitch=e.pitch,Object.assign(Ft.orb,e.orb),Ft.dirty=3}}async function Of(n){try{if(lr&&!window.claude){let t=n.map(e=>new File([e.blob],e.name,{type:e.blob.type}));if(navigator.canShare?.({files:t}))return await navigator.share({files:t})}n.length>1?await Xc.save({filename:ia(Jt.plan.name)+".zip",data:await Vc(n)}):await Xc.save({filename:n[0].name,data:n[0].blob})}catch(t){t?.name!=="AbortError"&&Be("\u05D4\u05E7\u05D5\u05D1\u05E5 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1.")}}Et("mkStop").onclick=()=>{if(or=!0,!Jt.saving){for(let n of Et("mkV").children)URL.revokeObjectURL(n.src);Et("mkV").replaceChildren(),Et("dMake").close()}};Et("dMake").addEventListener("cancel",n=>{Jt.saving&&n.preventDefault()});Et("svOne").onclick=()=>$c("\u05DE\u05E6\u05DC\u05DD \u05D0\u05EA \u05D4\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",async n=>{let[t,e]=Wf();return[{name:ia(Jt.plan.name)+".jpg",blob:await Ft.still(t,e,n)}]});Et("svAll").onclick=()=>$c("\u05DE\u05E6\u05DC\u05DD \u05D0\u05EA \u05DB\u05DC \u05D4\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD",async n=>{let[t,e]=Wf(),i=Ft.shots(),s=[];for(let[r,o]of i.entries()){if(or)return null;Ft.aim(o,t/e),s.push({name:`${ia(Jt.plan.name)} - ${String(r+1).padStart(2,"0")} ${ia(o.name)}.jpg`,blob:await Ft.still(t,e,a=>n((r+a)/i.length,`${o.name} (${r+1} \u05DE\u05EA\u05D5\u05DA ${i.length})`))})}return s});for(let[n,t,e]of[["svWide",1920,1080],["svTall",1080,1920]])Et(n).onclick=()=>$c("\u05DE\u05E6\u05DC\u05DD \u05E1\u05E8\u05D8\u05D5\u05DF \u05E1\u05D9\u05D5\u05E8",async i=>{let s=window.__t?.vsize,r=await Hc(Ft,s?s[t>e?0:1]:t,s?s[t>e?1:0]:e,i,()=>or);return r&&[{name:`\u05E1\u05D9\u05D5\u05E8 ${ia(Jt.plan.name)}.${r.type.includes("webm")?"webm":"mp4"}`,blob:r}]});var Ff=n=>new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.onload=t,i.onerror=e,document.head.append(i)});async function By(n,t){Zc("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA","\u05DE\u05D0\u05EA\u05E8 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E4\u05EA\u05D7\u05D9\u05DD, \u05DE\u05D9\u05D3\u05D5\u05EA \u05D5\u05E8\u05D9\u05D4\u05D5\u05D8."),await zo();let e=zy;window.pdfjsLib||(await Ff(e+"pdf.min.js"),await Ff(e+"pdf.worker.min.js"));let i=await pdfjsLib.getDocument({data:await n.arrayBuffer()}).promise,s=null;for(let o=1;o<=Math.min(8,i.numPages);o++){try{let a=await gf(i,o,pdfjsLib.OPS);if(a.paths.length<20)continue;let l=yc(a,{name:t}),c=l.report.walls+l.report.rooms*4+(l.report.scale.from==="dims"?8:0);(!s||c>s.v)&&(s={v:c,n:o,q:l})}catch(a){a.message!=="no-walls"&&console.warn("page",o,a)}await zo()}let r=async(o,a)=>{let l=await i.getPage(o),c=l.getViewport({scale:1}),h=Math.sqrt(a/(c.width*c.height)),d=l.getViewport({scale:h}),f=document.createElement("canvas");f.width=d.width,f.height=d.height;let u=f.getContext("2d");return u.fillStyle="#fff",u.fillRect(0,0,f.width,f.height),await l.render({canvasContext:u,viewport:d}).promise,[f,h]};if(s&&s.q.report.rooms){let o=s.q.report.map,a=null;if(!o.th)try{let[l,c]=await r(s.n,7e6);a={cv:l,s:o.k/c,x:-o.O[0],y:-o.O[1]}}catch{}return Et("dRun").close(),Gf(s.q,a)}return i.numPages>1&&(Jt.pages=i.numPages),Xf((await r(1,9e6))[0],t)}async function Hy(n){let t=await createImageBitmap(n),e=Math.min(1,Math.sqrt(9e6/(t.width*t.height))),i=document.createElement("canvas");i.width=t.width*e,i.height=t.height*e;let s=i.getContext("2d");return s.fillStyle="#fff",s.fillRect(0,0,i.width,i.height),s.drawImage(t,0,0,i.width,i.height),i}function Vy(n){let t=Math.min(1,700/Math.max(n.width,n.height)),e=document.createElement("canvas");e.width=n.width*t,e.height=n.height*t;let i=e.getContext("2d");i.drawImage(n,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height).data,r=1e9,o=1e9,a=-1,l=-1;for(let y=0;y<e.height;y++)for(let g=0;g<e.width;g++){let p=(y*e.width+g)*4;s[p]+s[p+1]+s[p+2]<600&&(r=Math.min(r,g),a=Math.max(a,g),o=Math.min(o,y),l=Math.max(l,y))}if(a<0)return n;let c=10,h=Math.max(0,(r-c)/t),d=Math.max(0,(o-c)/t),f=Math.min(n.width,(a+c)/t)-h,u=Math.min(n.height,(l+c)/t)-d,v=document.createElement("canvas");return v.width=f,v.height=u,v.getContext("2d").drawImage(n,-h,-d),v}var Bo;function Zc(n,t){Et("runh").textContent=n,Et("runp").textContent=t,Et("dRun").open||Et("dRun").showModal()}Et("stop").onclick=()=>{Bo?.abort(),Et("dRun").close()};Et("dRun").addEventListener("cancel",()=>Bo?.abort());var Gy=(n,t)=>`You are an expert at reading architectural floor plans. Image 1 is a floor plan, ${n} x ${t} pixels. Image 2 is the same picture with a labelled pixel grid every 100 px, to help you read coordinates. Digitise ONE floor (the largest plan if several). All coordinates are pixels of the ${n} x ${t} picture, origin top-left, x right, y down. Precision matters: aim for an error under 3 px.

Reply with only this JSON:
{"walls":[{"x1":0,"y1":0,"x2":0,"y2":0,"t":10}],
"openings":[{"type":"door|window|slide|open","x1":0,"y1":0,"x2":0,"y2":0,"hinge":[0,0],"swing":[0,0]}],
"rooms":[{"name":"","x":0,"y":0}],
"dimensions":[{"x1":0,"y1":0,"x2":0,"y2":0,"meters":0.0}]}

walls: centre lines, t = thickness in px. Every structural and partition wall, exterior and interior. One wall runs straight THROUGH its doors and windows, never cut at an opening. Ends meet the centre lines of the walls they join. Do not include furniture, stairs, dimension lines, text, or the sheet frame. Close every room.
openings: the two ends of the gap on the wall. door = hinged; hinge = hinge point, swing = tip of the open leaf. slide = floor-to-ceiling glazing or a balcony door. window = window. open = passage with no door.
rooms: the name as written on the plan (keep its language; if none, name it in Hebrew by its fixtures) and a point inside the room, clear of walls.
dimensions: only dimension strings printed on the plan whose two end points you can locate exactly. Convert to metres (365 or 3.65 -> 3.65; 3650 -> 3.65). Give up to 8, the longest and clearest. If there are none give [].`;async function Xf(n,t){let e=Vy(n),i=Math.min(1,Math.sqrt(112e4/(e.width*e.height)),1500/Math.max(e.width,e.height)),s=document.createElement("canvas");s.width=Math.round(e.width*i),s.height=Math.round(e.height*i);let r=s.getContext("2d",{willReadFrequently:!0});r.imageSmoothingQuality="high",r.drawImage(e,0,0,s.width,s.height);let o=r.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(s.width*s.height);for(let h=0;h<a.length;h++)a[h]=255-(o[h*4]*.3+o[h*4+1]*.59+o[h*4+2]*.11);Zc("Claude \u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA","\u05DE\u05D0\u05EA\u05E8 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E4\u05EA\u05D7\u05D9\u05DD, \u05D7\u05D3\u05E8\u05D9\u05DD \u05D5\u05DE\u05D9\u05D3\u05D5\u05EA. \u05D6\u05D4 \u05DC\u05D5\u05E7\u05D7 \u05D1\u05E2\u05E8\u05DA \u05D3\u05E7\u05D4 \u05E2\u05D3 \u05E9\u05EA\u05D9\u05D9\u05DD.");let l=h=>({cv:e,s:h*i**1,x:0,y:0}),c="";try{let h=await Xy();if(!h)throw c="\u05D1\u05D0\u05EA\u05E8 \u05D4\u05D6\u05D4 \u05D0\u05D9\u05DF \u05D6\u05D9\u05D4\u05D5\u05D9 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9 \u05E9\u05DC \u05E1\u05E8\u05D9\u05E7\u05D5\u05EA \u05D5\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA.",0;let d=(await h.limits().catch(()=>null))?.images;if(!d)throw c="\u05E7\u05E8\u05D9\u05D0\u05EA \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05D0\u05D9\u05E0\u05D4 \u05D6\u05DE\u05D9\u05E0\u05D4 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05D4\u05D6\u05D4.",0;let f=document.createElement("canvas");f.width=s.width,f.height=s.height;let u=f.getContext("2d");u.drawImage(s,0,0),u.font="700 13px Arial",u.lineWidth=1;for(let[S,C]of[[s.width,1],[s.height,0]])for(let E=0;E<S;E+=100)u.strokeStyle="rgba(255,0,60,.4)",u.beginPath(),C?(u.moveTo(E,0),u.lineTo(E,s.height)):(u.moveTo(0,E),u.lineTo(s.width,E)),u.stroke(),u.fillStyle="#e0002f",C?u.fillText(E,E+2,12):u.fillText(E,2,E+12);let v=S=>new Promise(C=>S.toBlob(C,"image/png")),y=[await v(s),await v(f)].slice(0,d.maxCount||1);Bo=new AbortController;let g=Date.now(),p=setInterval(()=>{Et("runp").textContent=`\u05DE\u05D0\u05EA\u05E8 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E4\u05EA\u05D7\u05D9\u05DD, \u05D7\u05D3\u05E8\u05D9\u05DD \u05D5\u05DE\u05D9\u05D3\u05D5\u05EA. \u05E2\u05D1\u05E8\u05D5 ${Math.round((Date.now()-g)/1e3)} \u05E9\u05E0\u05D9\u05D5\u05EA.`},1e3),b;try{b=await h.json(Gy(s.width,s.height),{images:y,modelTier:"complex",signal:Bo.signal})}finally{clearInterval(p)}let m=Qc(b,{w:s.width,h:s.height,d:a},t),M=m.scale;Et("dRun").close(),gs(m,{under:{cv:e,s:M.sc*i,x:-m.off[0],y:-m.off[1]}}),vi("plan"),Be(`\u05D6\u05D5\u05D4\u05D5 ${m.walls.length} \u05E7\u05D9\u05E8\u05D5\u05EA \u05D5\u05BE${m.ops.length} \u05E4\u05EA\u05D7\u05D9\u05DD. `+(M.from==="dims"&&M.good>=2?`\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 ${M.good} \u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA \u05DC\u05EA\u05DE\u05D5\u05E0\u05D4 \u05E9\u05D1\u05E8\u05E7\u05E2.`:"\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05DE\u05E9\u05D5\u05E2\u05E8: \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E7\u05D9\u05E8 \u05E9\u05D0\u05D5\u05E8\u05DB\u05D5 \u05D9\u05D3\u05D5\u05E2 \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05F4\u05DB\u05D9\u05D5\u05DC \u05DB\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u05F4.")+(Jt.pages?" \u05E0\u05E7\u05E8\u05D0 \u05D4\u05E2\u05DE\u05D5\u05D3 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05D1\u05DC\u05D1\u05D3.":""),16e3),Jt.pages=0}catch(h){if(Et("dRun").close(),h?.code==="cancelled")return;h&&console.error(h),c||={rate_limited:"\u05D4\u05D2\u05E2\u05EA \u05DC\u05DE\u05D2\u05D1\u05DC\u05EA \u05D4\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D1\u05BEClaude \u05DB\u05E8\u05D2\u05E2.",not_granted:"\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05D0\u05D9\u05E9\u05D5\u05E8 \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05BEClaude.",invalid_json:"Claude \u05DC\u05D0 \u05D4\u05E6\u05DC\u05D9\u05D7 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D6\u05D0\u05EA."}[h?.code]||"\u05D4\u05E7\u05E8\u05D9\u05D0\u05D4 \u05D4\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05DC\u05D0 \u05D4\u05E6\u05DC\u05D9\u05D7\u05D4.";let d=12/e.width,f=In({name:t});gs(f,{under:{cv:e,s:d,x:0,y:0}}),vi("plan"),Be(c+" \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DE\u05D5\u05E6\u05D2\u05EA \u05DB\u05E8\u05E7\u05E2 \u05D5\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05E8\u05D8\u05D8 \u05E2\u05DC\u05D9\u05D4 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05D5\u05D0\u05D6 \u05DC\u05DB\u05D9\u05D9\u05DC \u05DC\u05E4\u05D9 \u05D0\u05D5\u05E8\u05DA \u05D9\u05D3\u05D5\u05E2.",16e3)}}var Wy={},Ho=n=>Wy[n]||=Promise.race([window.claude?.use?claude.use(n).catch(()=>null):null,new Promise(t=>setTimeout(t,15e3,null))]),Xy=()=>Ho("sample"),kf;function Vo(){clearTimeout(kf),kf=setTimeout(async()=>{if(Jt.sample)return;let n={name:Jt.plan.name,at:Date.now(),json:JSON.stringify({...Jt.plan,off:void 0,scale:void 0,single:void 0})};{let i={};try{i=JSON.parse(na.get("plan3d-all")||"{}")}catch{}i[Jt.id]=n;let s=Object.keys(i).sort((r,o)=>i[o].at-i[r].at);for(let r of s.slice(40))delete i[r];for(let r=Math.min(40,s.length);r>0;r--)try{localStorage.setItem("plan3d-all",JSON.stringify(i));break}catch{delete i[s[r-1]]}}let t=Jt.id,e=await qf();if(e)try{await e.doc(t).set(n)}catch(i){console.warn("save",i?.code)}},900)}var qy,qf=()=>qy||=(async()=>{let[n,t]=await Promise.all([Ho("db"),Ho("user")]),e=n&&t&&await t.id().catch(()=>null);return e?n.collection("data/users/"+e):null})();Et("projects").onclick=async()=>{let n=Et("list"),t=Et("projp");n.replaceChildren(),t.textContent="\u05D8\u05D5\u05E2\u05DF\u2026",Et("dProj").showModal();let e=(o,a,l)=>{let c=document.createElement("button"),h=document.createElement("b"),d=document.createElement("span");h.textContent=o,d.textContent=a,c.append(h,d),c.onclick=()=>{Et("dProj").close(),l()},n.append(c)},i=(o,a)=>{try{gs(In(JSON.parse(a.json)),{id:o,loaded:!0}),vi("walk")}catch{Be("\u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05E0\u05E4\u05EA\u05D7.")}},s=[],r=await qf();if(r)try{s=(await r.get()).docs.map(o=>[o.id,o.data()]).filter(o=>o[1]?.json),t.textContent=s.length?"\u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD \u05D1\u05D0\u05D5\u05E4\u05DF \u05E4\u05E8\u05D8\u05D9 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05E9\u05DC\u05DA. \u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05E8\u05E7\u05E2 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8\u05EA.":"\u05E2\u05D5\u05D3 \u05D0\u05D9\u05DF \u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD. \u05DB\u05DC \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05DE\u05E2\u05DC\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05EA \u05DB\u05D0\u05DF."}catch{t.textContent="\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D8\u05E2\u05D5\u05DF \u05DB\u05E8\u05D2\u05E2 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD."}else{try{s=Object.entries(JSON.parse(na.get("plan3d-all")||"{}"))}catch{}let o=na.get("plan3d-last");if(o)try{let a=JSON.parse(o);s.some(l=>l[0]===a.id)||s.push([a.id,a])}catch{}t.textContent=s.length?"\u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05E9\u05DC \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4 \u05D1\u05DC\u05D1\u05D3.":"\u05E2\u05D5\u05D3 \u05D0\u05D9\u05DF \u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD. \u05DB\u05DC \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05DE\u05E2\u05DC\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05EA \u05DB\u05D0\u05DF, \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4 \u05D1\u05DC\u05D1\u05D3."}s.sort((o,a)=>a[1].at-o[1].at);for(let[o,a]of s)e(a.name,new Date(a.at).toLocaleDateString("he-IL"),()=>i(o,a));e("\u05D3\u05D9\u05E8\u05D4 \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4","",()=>{gs(Wo(),{sample:!0}),vi("walk")})};var Xc=null;Ho("downloads").then(n=>{if(!n&&self===top&&(n={save:async({filename:i,data:s})=>{let r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=i,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),6e4)}}),!n)return;Et("photo").hidden=Et("json").hidden=!1,Xc=n;let t=async(i,s)=>{try{await n.save({filename:i,data:s})}catch(r){r?.code&&Be("\u05D4\u05E7\u05D5\u05D1\u05E5 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8.")}},e=()=>(Jt.plan.name||"plan").replace(/[^\p{L}\p{N} _-]/gu,"").trim()||"plan";Et("photo").onclick=()=>{Jt.saving||(Et("saveP").textContent="\u05D4\u05DB\u05D5\u05DC \u05E0\u05D5\u05E6\u05E8 \u05DB\u05D0\u05DF \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8. \u05DC\u05D0 \u05DC\u05E1\u05D2\u05D5\u05E8 \u05D0\u05EA \u05D4\u05E2\u05DE\u05D5\u05D3 \u05E2\u05D3 \u05D4\u05E1\u05D5\u05E3.",Et("dSave").showModal())},Et("json").onclick=()=>t(e()+".json",new Blob([JSON.stringify({...Jt.plan,off:void 0,scale:void 0})],{type:"application/json"}))});var No=na.get("plan3d-style");No&&["spec","light","dark","white"].includes(No)&&(Ft.style=No,Et("style").value=No);var ea=location.hash.match(/^#([a-z0-9-]+)\.([\w-]{43})$/);if(ea)try{let n=await(await fetch(`${Vf}p/${ea[1]}.bin`)).arrayBuffer(),t=await crypto.subtle.importKey("raw",Uint8Array.from(atob(ea[2].replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)),"AES-GCM",!1,["decrypt"]);Jt.plan=In(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:n.slice(0,12)},t,n.slice(12))))),Jt.plan.style&&(Ft.style=Jt.plan.style,Et("style").value=Jt.plan.style)}catch(n){console.error(n),Be("\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D0\u05D5 \u05DC\u05D0 \u05DE\u05DC\u05D0.",9e3)}Hf(Jt.plan);Jt.plan.env&&(Jt.id=ea?"link-"+ea[1]:null);Et("name").value=Jt.plan.name;re.set(Jt.plan);vi("walk");sa();ms(null);/^(app\.test|localhost)$/.test(location.hostname)&&(window.__t={S:Jt,st:Ft,ed:re,take:Yc,note:Be,film:Hc,zip:Vc});
