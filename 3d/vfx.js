// Glowing shapes drawn by the graphics chip: blades of air, cuts, rings, beams, sparks, flames, fog. One draw call per layer.
const VFX=(()=>{
const T3=THREE,MAX=900,H=new Map(),lin=h=>{let c=H.get(h);if(!c){const k=new T3.Color(h);H.set(h,c=[k.r,k.g,k.b])}return c};
const FR=`precision highp float;varying vec2 p;varying vec2 uvq;varying vec4 vB;varying vec4 vC;varying vec2 vD;varying vec3 c0;varying vec3 c1;varying vec3 c2;uniform float uT;
float h(vec2 i){i=mod(i,289.);return fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 x){return n(x)*.55+n(x*2.1+7.)*.3+n(x*4.3+3.)*.15;}
// thin licking threads instead of round blobs
float rd(vec2 x){return 1.-abs(2.*n(x)-1.);}
float lick(vec2 q){float a=n(q*.8+11.)-.5;q+=vec2(a*.5,a*1.3);return rd(q)*.55+rd(q*vec2(1.9,2.3)+5.)*.3+rd(q*vec2(3.7,4.9)+2.)*.15;}
vec3 burn_(float h,vec3 a,vec3 b,vec3 c){vec3 k=mix(c*.55,c*1.5,smoothstep(.0,.16,h));k=mix(k,b*1.9,smoothstep(.13,.36,h));return mix(k,a*1.9,smoothstep(.5,.85,h));}
void main(){int ty=int(vC.x+.5);float sd=vC.y,al=min(vC.z,4.),u=vB.w;vec3 col=vec3(0.);float dk=0.;
 if(ty==0){ // crescent: a razor edge outside, torn streaks behind it
  vec2 q=vec2(p.x,p.y/vC.w);float L=length(q),dir=sign(vB.y-vB.x),sp=abs(vB.y-vB.x),t=mod((atan(q.y,q.x)-vB.x)*dir,6.2831853)/sp;if(t>1.)discard;
  float hd=min(1.,u*3.);hd=1.-(1.-hd)*(1.-hd);float tl=max(0.,(u-.22)/.78);tl=1.-(1.-tl)*(1.-tl);float s=(t-tl)/max(.02,hd-tl);if(s<0.||s>1.)discard;
  float pr=pow(sin(3.14159*pow(s,1.5)),.75),k=((L-vD.y)/vB.z+pr)/(1.16*pr+.001);if(k<0.||k>1.)discard;
  float st=n(vec2(t*sp*1.6+sd,k*11.+sd))*.55+n(vec2(t*sp*4.+sd*3.,k*27.))*.45,di=smoothstep(u*.95-.25,u*.95+.12,st*.62+k*.42);
  float ed=smoothstep(1.,.93,k),co=smoothstep(.72,.95,k)*ed*smoothstep(0.,.25,s),bd=k*k*ed*di;
  col=c2*bd*k*1.1*(.3+1.*st)+c1*pow(k,4.5)*ed*(.35+1.1*st)*2.4+c0*pow(co,2.5)*(3.2-2.*u);col*=.75+.5*s;dk=bd*k*.75*(1.-u*.6);
 }else if(ty==1){ // straight cut
  vec2 q=p/vec2(vD.y,vB.z);float w=pow(max(0.,1.-q.x*q.x),.8);float k=abs(q.y)/max(.001,w);if(k>1.)discard;float st=n(vec2(q.x*5.+sd,q.y*9.+sd));
  col=c2*pow(1.-k,2.2)*1.3+c1*pow(1.-k,3.5)*2.2*(.5+.7*st)+c0*smoothstep(.17,.03,k)*3.2;dk=pow(1.-k,2.)*.7;
 }else if(ty==2){ // ring on the ground or in the air
  vec2 q=vec2(p.x,p.y/vC.w);float L=length(q),a=atan(q.y,q.x),k=(L-vD.y)/max(.5,vB.z);float st=fb(vec2(a*3.+sd,L*.06-uT*1.5));
  float o=smoothstep(1.3,.0,k)*step(0.,k)+smoothstep(-3.4,0.,k)*step(k,0.)*(.25+.75*st);float li=exp(-k*k*5.);
  col=c2*o*o*.8+c1*li*1.5*(.55+.8*st)+c0*exp(-k*k*26.)*2.4;dk=o*o*.25;
 }else if(ty==3){ // beam
  float x=p.x/vB.z,k=abs(x);float st=fb(vec2(x*3.+sd,p.y*.035+uT*6.)),e=smoothstep(1.,.0,k+.35*(st-.5));float cap=smoothstep(-1.,-.55,uvq.y);
  col=(c2*e*.7+c1*pow(e,2.5)*1.5*(.5+st)+c0*smoothstep(.34,.08,k)*2.6)*cap;dk=e*.3*cap;
 }else if(ty==4){ // impact: spikes of light
  float L=length(uvq),a=atan(uvq.y,uvq.x);float sp=pow(n(vec2(a*5.2+sd*9.,sd)),3.4)*1.9+.1;float r=sp*(1.-pow(1.-min(1.,u*3.),2.));float in_=u*u*1.1;float k=smoothstep(r,r*.45,L)*smoothstep(in_*.6,in_*.6+.12,L+.06);
  col=(c1*k*k*2.+c0*smoothstep(r*.55,0.,L)*2.6*(1.-u))*(1.-u);dk=k*.35*(1.-u);
 }else if(ty==5){float L=length(uvq);float g=max(0.,1.-L);col=c1*(g*g*.9+pow(g,7.)*1.6);
 }else if(ty==6){ // spark
  float k=abs(uvq.y),x=uvq.x*.5+.5;col=(c1*(1.-k)*1.6+c0*smoothstep(.6,0.,k)*2.6)*x*smoothstep(1.,.86,x);
 }else if(ty==7){ // flame: separate tongues that climb, split and tear off. base at the bottom
  float y=uvq.y*.5+.5,x=uvq.x+(n(vec2(y*2.2-uT*2.2,sd))-.5)*.75*y;
  float top=.3+.75*n(vec2(x*2.3+sd*7.,uT*1.7+sd))*(1.-x*x*.75);float f=lick(vec2(x*2.6+sd*3.,y*1.5-uT*2.7));
  float h=(top-y)*1.25+(f-.55)*1.15-pow(abs(x),3.)*.75-(1.-al)*.6-uvq.x*uvq.x*max(0.,.3-y)*4.;h*=smoothstep(.0,.07,y)*smoothstep(1.,.85,y)*smoothstep(1.,.8,abs(uvq.x));
  float k=smoothstep(.02,.09,h);col=burn_(h,c0,c1,c2)*k;dk=k*.8;al=1.;
 }else if(ty==8){ // drifting fog, darkens or lightens towards c1
  float L=length(uvq);float f=fb(p*.022+vec2(uT*.05+sd,sd));float k=smoothstep(1.,.1,L)*smoothstep(.25,.8,f);col=c1*k;dk=k;
 }else if(ty==9){ // soft light lying on the ground / shaft
  float L=length(uvq);col=c1*pow(max(0.,1.-L),1.6);
 }else if(ty==11){ // one torn lick of fire, stretched along its flight
  float x=uvq.x*.5+.5;float f=lick(vec2(x*1.7+sd*5.-uT*2.,uvq.y*1.5+sd));float w=sqrt(max(0.,x))*pow(max(0.,1.-x),.45)*1.25;
  float h=(w-abs(uvq.y))*1.1+(f-.55)*.9-u*.95;float k=smoothstep(.02,.1,h);col=burn_(h*1.1,c0,c1,c2)*k;dk=k*.7;
 }else if(ty==12){ // a roaring jet of fire from a mouth; vB.x = how far the front has come
  float x=uvq.x*.5+.5,w=mix(.07,.8,pow(x,.8));float a=n(vec2(x*3.-uT*3.4,sd))-.5;float yy=(uvq.y+a*.5*x)/w;
  float f=lick(vec2(x*4.2-uT*4.6,yy*1.25+sd));float h=(1.-abs(yy))*.95+(f-.55)*1.5*(.35+x)-x*.42-(1.-al)*1.3;h=min(h,(vB.x-x)*3.+(f-.5)*.9);h*=smoothstep(1.,.88,x);
  float k=smoothstep(.02,.1,h);col=burn_(h,c0,c1,c2)*k;dk=k*.85;al=1.;
 }else if(ty==10){ // torn smoke: normal paint, eaten away with age
  float L=length(uvq);float f=fb(uvq*1.7+sd*7.+u);float f2=lick(uvq*1.3+sd*9.);float k=smoothstep(u*.7+.35,u*.7+.75,f*.55+f2*.45+.6*(1.-L))*smoothstep(1.,.6,L)*.8;col=mix(c2,c1,smoothstep(.2,-.6,uvq.y+f*.5-.3))*k*.9;dk=k*.9;}
 col*=.6;float pk=max(col.r,max(col.g,col.b));col*=min(1.,1.5/max(pk,.001));gl_FragColor=vec4(col*al,clamp(dk*al,0.,1.));}`;
const layer=world=>{const g=new T3.InstancedBufferGeometry();g.setAttribute('position',new T3.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);const A={};for(const[k,s]of[['iA',4],['iB',4],['iC',4],['iD',4],['k0',3],['k1',3],['k2',3]]){const a=new T3.InstancedBufferAttribute(new Float32Array(MAX*s),s);a.setUsage(T3.DynamicDrawUsage);g.setAttribute(k,a);A[k]=a}
 const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,depthTest:world,side:2,forceSinglePass:true,blending:T3.CustomBlending,blendSrc:T3.OneFactor,blendDst:T3.OneMinusSrcAlphaFactor,uniforms:{uT:{value:0},uV:{value:new T3.Vector2(290,247)},uY:{value:0}},
  vertexShader:`attribute vec4 iA;attribute vec4 iB;attribute vec4 iC;attribute vec4 iD;attribute vec3 k0;attribute vec3 k1;attribute vec3 k2;varying vec2 p;varying vec2 uvq;varying vec4 vB;varying vec4 vC;varying vec2 vD;varying vec3 c0;varying vec3 c1;varying vec3 c2;uniform vec2 uV;uniform float uY;
void main(){uvq=position.xy;p=position.xy*iA.zw;vB=iB;vC=iC;vD=iD.xy;c0=k0;c1=k1;c2=k2;float s=sin(iD.x),c=cos(iD.x);vec2 o=vec2(p.x*c-p.y*s,p.x*s+p.y*c);
${world?'vec4 v=viewMatrix*vec4(iA.x,iA.y,iD.z,1.);v.xy+=o;gl_Position=projectionMatrix*v;':'vec2 q=iA.xy+o;gl_Position=vec4(q.x/uV.x*2.-1.,1.-(q.y+uY)/uV.y*2.,0.,1.);'}}`,fragmentShader:FR});
 const o=new T3.Mesh(g,m);o.frustumCulled=false;let i=0;
 const add=(ty,x,y,hx,hy,C,o={})=>{if(i>=MAX)return;const j=i*4,c=i*3,a0=lin(C[0]),a1=lin(C[1]),a2=lin(C[2]);A.iA.array.set([x,y,hx,hy],j);A.iB.array.set([o.a||0,o.b||0,o.w||1,o.u||0],j);A.iC.array.set([ty,o.s||0,o.al??1,o.sq||1],j);A.iD.array.set([o.rot||0,o.r||0,o.z||0,0],j);A.k0.array.set(a0,c);A.k1.array.set(a1,c);A.k2.array.set(a2,c);i++};
 return{mesh:o,add,flush(t,vh,oy){for(const k in A){A[k].needsUpdate=true;A[k].updateRange.count=Math.max(1,i*A[k].itemSize)}g.instanceCount=i;o.visible=i>0;m.uniforms.uT.value=t%600;m.uniforms.uV.value.set(290,vh);m.uniforms.uY.value=oy;i=0}}};
// ---------- the lens: bloom, grade, punch
const QV='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const post=()=>{const s=new T3.Scene(),cam=new T3.OrthographicCamera(-1,1,1,-1,0,1),q=new T3.Mesh(new T3.PlaneGeometry(2,2));q.frustumCulled=false;s.add(q);let main,mips=[],W=0,Hh=0;
 const M=(f,u)=>new T3.ShaderMaterial({vertexShader:QV,fragmentShader:'precision highp float;varying vec2 v;'+f,uniforms:u,depthTest:false,depthWrite:false});
 const pre=M(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);vec3 a=texture2D(t,v+o*px).rgb;if(!(a.r+a.g+a.b<1e4))a=vec3(0.);a=min(a,vec3(9.));float b=max(a.r,max(a.g,a.b));c+=a*max(0.,b-1.)/max(b,1e-4)/(1.+b*.25);}gl_FragColor=vec4(c*.25,1.);}`,{t:{value:null},px:{value:new T3.Vector2()}});
 const dn=M(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;gl_FragColor=vec4(c/8.,1.);}`,{t:{value:null},px:{value:new T3.Vector2()}});
 const up=M(`uniform sampler2D t;uniform vec2 px;uniform float g;void main(){vec3 c=texture2D(t,v+vec2(px.x*2.,0.)).rgb+texture2D(t,v-vec2(px.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,px.y*2.)).rgb+texture2D(t,v-vec2(0.,px.y*2.)).rgb+2.*(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(c/12.*g,1.);}`,{t:{value:null},px:{value:new T3.Vector2()},g:{value:1}});up.blending=T3.AdditiveBlending;up.transparent=true;
 const out=M(`uniform sampler2D t;uniform sampler2D b;uniform sampler2D f;uniform float hasF,uB,uE,uK,uZ,uI,uD,uT,uS,uC;uniform vec3 lo,hi;uniform vec2 ce;
vec3 tm(vec3 c){float p=max(c.r,max(c.g,c.b));float q=p<.6?p:.6+.4*(1.-exp(-(p-.6)/.4*.72));c*=q/max(p,1e-4);return mix(c,vec3(q),smoothstep(4.,18.,p)*.55);}
void main(){vec2 w=(v-ce)*(1.-uZ)+ce,d=(w-ce);vec3 c;if(uK>.002){vec2 o=d*uK*.011;c=vec3(texture2D(t,w+o).r,texture2D(t,w).g,texture2D(t,w-o).b);}else c=texture2D(t,w).rgb;
 vec3 bl=texture2D(b,w).rgb;
 c=c*(1.-uD)+bl*uB;c*=uE;float l=dot(c,vec3(.2126,.7152,.0722));c*=mix(lo,hi,smoothstep(0.,.55,l));
 vec2 vg=(v-.5)*vec2(1.,.86);c*=1.-smoothstep(.42,.95,length(vg))*.32;
 c=tm(c);l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,uS));c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),uC);
 if(uI>.01){float y=dot(c,vec3(.3,.59,.11));float e=smoothstep(.4,.55,y);c=mix(c,mix(vec3(.02,0.,.03),vec3(1.,.16,.12)*(.55+.45*e)+vec3(.0,.84,.86)*smoothstep(.72,.9,y),e),uI);}
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+uT)*43758.5)-.5)*.018;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},f:{value:null},hasF:{value:0},uB:{value:.9},uE:{value:1},uK:{value:0},uZ:{value:0},uI:{value:0},uD:{value:0},uT:{value:0},uS:{value:1.15},uC:{value:.62},lo:{value:new T3.Color(1,1,1)},hi:{value:new T3.Color(1,1,1)},ce:{value:new T3.Vector2(.45,.35)}});
 const run=(gl,m,to,clear)=>{q.material=m;gl.setRenderTarget(to);if(clear)gl.clear();gl.render(s,cam)};
 return{out:out.uniforms,size(gl,w,h,n,ms){main?.dispose();mips.forEach(m=>m.dispose());W=w;Hh=h;main=new T3.WebGLRenderTarget(w,h,{type:T3.HalfFloatType,samples:ms,depthBuffer:true});mips=[];let a=w,b=h;for(let i=0;i<n;i++){a=Math.max(4,a>>1);b=Math.max(4,b>>1);if(!i&&w>700){a>>=1;b>>=1}mips.push(new T3.WebGLRenderTarget(a,b,{type:T3.HalfFloatType,depthBuffer:false}))}},
  draw(gl,scene,camera,over){const ac=gl.autoClear;gl.autoClear=false;gl.setRenderTarget(main);gl.clear();gl.render(scene,camera);if(over)gl.render(over,cam);
   pre.uniforms.t.value=main.texture;pre.uniforms.px.value.set(1/W,1/Hh);run(gl,pre,mips[0]);for(let i=1;i<mips.length;i++){dn.uniforms.t.value=mips[i-1].texture;dn.uniforms.px.value.set(1/mips[i-1].width,1/mips[i-1].height);run(gl,dn,mips[i])}
   for(let i=mips.length-1;i>0;i--){up.uniforms.t.value=mips[i].texture;up.uniforms.px.value.set(.5/mips[i].width,.5/mips[i].height);up.uniforms.g.value=.85;run(gl,up,mips[i-1])}
   out.uniforms.t.value=main.texture;out.uniforms.b.value=mips[0].texture;run(gl,out,null);gl.autoClear=ac}}};
return{layer,post,lin}})();
