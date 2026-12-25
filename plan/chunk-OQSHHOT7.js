import{Cd as f,Fd as u,Hd as g,Nd as w,Vb as d,Zd as h,be as p,pg as C,ze as S}from"./chunk-ICF7LLQO.js";var t,c,i,r;function b(e,m=1/0,a=null){c||(c=new w(2,2,1,1)),i||(i=new u({uniforms:{blitTexture:new C(e)},vertexShader:`
			varying vec2 vUv;
			void main(){
				vUv = uv;
				gl_Position = vec4(position.xy * 1.0,0.,.999999);
			}`,fragmentShader:`
			uniform sampler2D blitTexture; 
			varying vec2 vUv;

			void main(){ 
				gl_FragColor = vec4(vUv.xy, 0, 1);
				
				#ifdef IS_SRGB
				gl_FragColor = LinearTosRGB( texture2D( blitTexture, vUv) );
				#else
				gl_FragColor = texture2D( blitTexture, vUv);
				#endif
			}`})),i.uniforms.blitTexture.value=e,i.defines.IS_SRGB=e.colorSpace==d,i.needsUpdate=!0,r||(r=new f(c,i),r.frustrumCulled=!1);let T=new g,v=new p;v.add(r),a===null&&(a=t=new h({antialias:!1}));let o=Math.min(e.image.width,m),s=Math.min(e.image.height,m);a.setSize(o,s),a.clear(),a.render(v,T);let l=document.createElement("canvas"),_=l.getContext("2d");l.width=o,l.height=s,_.drawImage(a.domElement,0,0,o,s);let n=new S(l);return n.minFilter=e.minFilter,n.magFilter=e.magFilter,n.wrapS=e.wrapS,n.wrapT=e.wrapT,n.name=e.name,t&&(t.forceContextLoss(),t.dispose(),t=null),n}export{b as a};
