// Effects that live in the world itself: simulated fire and smoke, blades of air, tornadoes, domes, seals on the ground, lightning, things that grow or fall.
// Everything is asked for again on every frame (like a drawing); what is not asked for disappears.
const FX3=(()=>{
const T3=THREE,lin=VFX.lin,W=new T3.Vector3(),tmp=new T3.Vector3(),eu=new T3.Euler();let on=false,now=0,lowQ=false;
const NOISE=`float h_(vec2 i){i=mod(i,289.);return fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453);}
float n_(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h_(i),h_(i+vec2(1,0)),f.x),mix(h_(i+vec2(0,1)),h_(i+vec2(1,1)),f.x),f.y);}
float fb_(vec2 x){return n_(x)*.55+n_(x*2.1+7.)*.3+n_(x*4.3+3.)*.15;}
float rd_(vec2 x){return 1.-abs(2.*n_(x)-1.);}
vec3 cap_(vec3 c,float m){c=max(c,vec3(0.));if(!(c.r+c.g+c.b<1e3))return vec3(0.);float p=max(c.r,max(c.g,c.b));return c*min(1.,m/max(p,.001));}`;
const BL={transparent:true,depthWrite:false,side:2,blending:T3.CustomBlending,blendSrc:T3.OneFactor,blendDst:T3.OneMinusSrcAlphaFactor};
// a place on the flat battlefield, h above the ground. sx follows the land when it scrolls
const at=(x,y,h=0,o=W)=>{R3.g2w(x+api.sx,y,o);o.y=h;return o};
// ---------- films: name, columns, rows, width over height, loops, where the picture is held
const SHEETS={boom:[6,6,1,0,-.78],flame:[6,6,1,1,-.92],jet:[6,6,2,1,0],puff:[6,6,1,0,-.72],ring:[6,6,2,0,-.1],burst:[6,6,1,0,0],pillar:[6,6,.5,0,-.96],claw:[6,6,1,0,0],slash:[6,6,1,0,0],cross:[6,6,1,0,0],nova:[6,6,1,0,0],shock:[6,6,1,0,0],splat:[6,6,1,0,-.82],fang:[6,6,1,0,0],howl:[6,6,1,0,0],thorn:[6,6,1,0,-.96],web:[6,6,1,0,0],drill:[6,6,1,1,0],pop:[6,6,1,0,0],arm:[6,6,1,0,-.94],ghost:[6,6,1,0,0],drake:[6,6,1,0,0],paw:[6,6,1,0,0],foot:[6,6,1,0,0],maw:[6,6,1,0,0],grasp:[6,6,1,0,0],blade:[6,6,1,0,0],bones:[6,6,1,0,0],bread:[6,6,1,0,0],erase:[6,6,1,0,0],saw:[6,6,1,1,0],cream:[6,6,1,0,-.72],brew:[6,6,1,1,0]},films={};
const MAXF=70,filmOf=n=>{const s=SHEETS[n],g=new T3.InstancedBufferGeometry();g.setAttribute('position',new T3.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);const A={};
 for(const[k,z]of[['iP',4],['iS',4],['iO',4],['k0',3],['k1',3],['k2',3],['k3',3]]){const a=new T3.InstancedBufferAttribute(new Float32Array(MAXF*z),z);a.setUsage(T3.DynamicDrawUsage);g.setAttribute(k,a);A[k]=a}
 const tex=new T3.TextureLoader().load('fx/'+n+'.webp'+(R3.ver||''));tex.generateMipmaps=false;tex.minFilter=T3.LinearFilter;tex.wrapS=tex.wrapT=T3.ClampToEdgeWrapping;
 const m=new T3.ShaderMaterial({...BL,uniforms:{t:{value:tex},N:{value:new T3.Vector3(s[0],s[1],s[0]*s[1])},L:{value:s[3]}},vertexShader:`attribute vec4 iP;attribute vec4 iS;attribute vec4 iO;attribute vec3 k0;attribute vec3 k1;attribute vec3 k2;attribute vec3 k3;varying vec2 u;varying vec4 S;varying vec4 O;varying vec3 a;varying vec3 b;varying vec3 c;varying vec3 d;
void main(){u=position.xy*.5+.5;if(iO.z<0.)u.x=1.-u.x;S=iS;O=iO;a=k0;b=k1;c=k2;d=k3;vec2 p=(position.xy-vec2(${s[4]?'0.,'+s[4].toFixed(2):'0.,0.'}))*iS.xy;float s=sin(iP.w),q=cos(iP.w);vec4 v=viewMatrix*vec4(iP.xyz,1.);v.xy+=vec2(p.x*q-p.y*s,p.x*s+p.y*q);v.z+=iO.w;gl_Position=projectionMatrix*v;}`,
 fragmentShader:`precision highp float;uniform sampler2D t;uniform vec3 N;uniform float L;varying vec2 u;varying vec4 S;varying vec4 O;varying vec3 a;varying vec3 b;varying vec3 c;varying vec3 d;
vec3 cell(float i){float x=mod(i,N.x),y=floor(i/N.x);vec2 q=clamp(u,.006,.994);return texture2D(t,vec2((x+q.x)/N.x,1.-(y+1.-q.y)/N.y)).rgb;}
void main(){float f=S.z*(L>.5?N.z:N.z-1.),i=floor(f),j=L>.5?mod(i+1.,N.z):min(i+1.,N.z-1.);i=L>.5?mod(i,N.z):i;vec3 q=mix(cell(i),cell(j),fract(f));
 float h=pow(q.r,1.45)*O.y,l=pow(q.g,1.35),s=q.b*O.x;
 vec3 col=c*smoothstep(.02,.34,h)*.95;col=mix(col,b*1.25,smoothstep(.24,.72,h));col=mix(col,a*1.35,smoothstep(.74,1.2,h));
 float k=smoothstep(.02,.34,h);col=col*k+d*l*O.x*1.25;float al=clamp(max(s,k*.82),0.,1.);
 vec2 e=smoothstep(vec2(0.),vec2(.05),u)*smoothstep(vec2(0.),vec2(.05),1.-u);float w=e.x*e.y*S.w*${s[4]?`smoothstep(${(s[4]*.5+.475).toFixed(3)},${(s[4]*.5+.6).toFixed(3)},u.y)`:'1.'};gl_FragColor=vec4(col*w,al*w);}`});
 const o=new T3.Mesh(g,m);o.frustumCulled=false;o.renderOrder=6;o.visible=false;R3.scene.add(o);return films[n]={A,g,o,i:0,tex,u:0,off:1}};
// films go to the graphics chip before they are needed, one at a time, and the ones nobody has used for a while give their memory back
let wantQ=[],wantT=0;const want=L=>{for(const n of L)if(SHEETS[n]){if(films[n]&&!films[n].off)films[n].u=now;else if(!wantQ.includes(n))wantQ.push(n)}};
const care=()=>{if(now<wantT&&wantT-now<2)return;wantT=now+.25;const n=wantQ.shift();if(n){const F=films[n]||filmOf(n);if(!F.tex.image)wantQ.push(n);else if(F.off){F.u=now;F.off=0;R3.gl.initTexture(F.tex)}return}const L=Object.values(films);if(L.filter(F=>!F.off).length>(R3.lite?10:17))for(const F of L)if(!F.off&&!F.i&&now-F.u>40){F.tex.dispose();F.off=1;break}};
// n film, x y lane h up, size = half height, u 0..1 through it. o: p palette, sm smoke amount, heat, rot, flip, al, sw width factor, dz towards the eye
const film=(n,x,y,h,size,u,o={})=>{if(!on)return;const F=films[n]||filmOf(n),s=SHEETS[n];if(F.i>=MAXF)return;F.u=now;F.off=0;const i=F.i++,j=i*4,c=i*3,P=o.p||PAL.fire,A=F.A,w=o.raw?W.set(x,h,y):at(x,y,h);
 A.iP.array.set([w.x,w.y,w.z,o.rot||0],j);A.iS.array.set([size*s[2]*(o.sw||1),size,s[3]?((u%1)+1)%1:Math.max(0,Math.min(1,u)),o.al??1],j);A.iO.array.set([o.sm??1,o.heat??1,o.flip?-1:1,o.dz??10],j);A.k0.array.set(lin(P[0]),c);A.k1.array.set(lin(P[1]),c);A.k2.array.set(lin(P[2]),c);A.k3.array.set(lin(P[3]),c)};
// ---------- shapes of light. Each kind has its own little program; copies are kept and used again
const pool={},used={};const get=(k,mk)=>{const P=pool[k]||=[],i=used[k]=(used[k]||0)+1;let m=P[i-1];if(!m){m=mk();m.frustumCulled=false;R3.scene.add(m);P.push(m)}m.visible=true;return m};
const U=()=>({c0:{value:new T3.Vector3()},c1:{value:new T3.Vector3()},c2:{value:new T3.Vector3()},q:{value:new T3.Vector4()},r:{value:new T3.Vector4()},al:{value:1},uT:{value:0},sd:{value:0},md:{value:0}});
const HEAD='precision highp float;uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec4 q;uniform vec4 r;uniform float al;uniform float uT;uniform float sd;uniform float md;varying vec2 u;varying vec3 nn;varying vec3 vv;\n'+NOISE;
const paint=(m,P,al,sd,o)=>{const k=m.material.uniforms;k.c0.value.set(...lin(P[0]));k.c1.value.set(...lin(P[1]));k.c2.value.set(...lin(P[2]));k.al.value=al;k.sd.value=sd||0;k.uT.value=now%600;k.md.value=o||0;return k};
const strip=(a,b)=>{const g=new T3.PlaneGeometry(1,1,a,b),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+.5,p.getY(i)+.5,0);return g};let G1,G2,GS,GP;
// a blade of air: runs from angle a0 to a1 on a flat or tilted circle. u its age
const ARC=`uniform vec4 q;uniform vec4 r;varying vec2 u;varying vec3 nn;varying vec3 vv;void main(){u=position.xy;float a=mix(q.x,q.y,mix(r.x,r.y,u.x));float th=pow(max(0.,sin(3.14159*pow(u.x,1.35))),.8);float R=q.z-q.w*(1.-u.y)*th;vec3 p=vec3(cos(a)*R,sin(a)*R,r.z*th*(u.y-.5)*q.w);nn=vec3(0.,0.,1.);vv=vec3(0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const arc=(x,y,h,R,a0,a1,w,u,P,o={})=>{if(!on||u<0||u>=1)return;const m=get('arc',()=>{const m=new T3.Mesh(G1||=strip(56,5),new T3.ShaderMaterial({...BL,uniforms:U(),vertexShader:ARC,fragmentShader:HEAD+`
void main(){float s=clamp(u.x,.001,.999),k=clamp(u.y,.001,.999),age=r.w;float st=n_(vec2(s*5.+sd,k*9.+sd))*.5+n_(vec2(s*15.+sd*3.,k*23.))*.5;
 float di=smoothstep(age*1.05-.3,age*1.05+.12,st*.6+k*.35+s*.15);float ed=smoothstep(1.,.9,k),end=smoothstep(0.,.3,s)*smoothstep(1.,.97,s);
 float body=pow(k,1.7)*di*end*ed,line=smoothstep(.74,.93,k)*ed*end;
 vec3 c=c2*body*(.5+1.1*st)*1.25+c1*pow(k,4.)*(.3+1.1*st)*di*end*ed*1.9+c0*pow(line,2.2)*(2.6-2.2*age);
 gl_FragColor=vec4(cap_(c,2.2)*al,min(1.,body*.85+line*.5)*(1.-age*.5)*al);}`}));m.renderOrder=7;return m});
 const k=paint(m,P,o.al??1,o.sd||R*.37+a0*3);let hd=Math.min(1,u*(o.v||3.2));hd=1-(1-hd)**2;let tl=Math.max(0,(u-.2)/.8);tl=1-(1-tl)**2;k.q.value.set(a0,a1,R,w);k.r.value.set(tl,Math.max(tl+.001,hd),o.bend||0,u);
 m.position.copy(at(x,y,h));m.rotation.set(o.rx||0,o.ry||0,o.rz||0,'YXZ');m.scale.set(1,1,1)};
// a round wall of light: modes 0 tornado, 1 pillar, 2 aura of flame tongues, 3 cone of pressure, 4 wall of water
const VT=`uniform vec4 q;uniform vec4 r;uniform float uT;uniform float md;varying vec2 u;varying vec3 nn;varying vec3 vv;void main(){u=position.xy;float a=u.x*6.28318*r.z+r.w,v=u.y;float R=mix(q.x,q.y,pow(v,md<.5?1.6:1.));if(md<.5)R*=1.+.12*sin(v*9.-uT*7.);vec3 p=vec3(cos(a)*R,v*q.z,sin(a)*R);if(md<.5)p.xz+=vec2(sin(v*4.+uT*5.),cos(v*4.+uT*5.))*q.y*.14*v;nn=normalize((modelViewMatrix*vec4(cos(a),(q.x-q.y)/max(1.,q.z),sin(a),0.)).xyz);vec4 w=modelViewMatrix*vec4(p,1.);vv=normalize(-w.xyz);gl_Position=projectionMatrix*w;}`;
const tube=(x,y,h,r0,r1,H,P,o={})=>{if(!on||(o.al??1)<=0)return;const m=get('tube',()=>{const m=new T3.Mesh(G2||=strip(40,10),new T3.ShaderMaterial({...BL,uniforms:U(),vertexShader:VT,fragmentShader:HEAD+`
void main(){float v=clamp(u.y,.001,.999),a=clamp(u.x,0.,1.),f=clamp(1.-abs(dot(nn,vv)),.001,1.),e;vec3 c;float k;
 if(md<.5){float s=rd_(vec2(a*5.+v*2.6-uT*q.w,v*5.-uT*.6+sd))*.6+rd_(vec2(a*11.+v*4.-uT*q.w*1.7,v*9.+sd))*.4;k=smoothstep(.5,.86,s)*smoothstep(0.,.1,v)*smoothstep(1.,.55,v);c=c2*k*.9+c1*pow(k,2.)*1.1+c0*pow(k,5.)*1.2+c2*.16*smoothstep(1.,.2,v);k=k*.6+.1*smoothstep(1.,.2,v);}
 else if(md<1.5){float s=n_(vec2(a*16.+sd,v*1.6-uT*3.))*.6+n_(vec2(a*37.,v*3.-uT*5.))*.4;e=pow(1.-v,1.2)*smoothstep(0.,.02,v);k=(pow(f,2.2)*1.1+.16+.6*pow(s,3.))*e;c=c2*k*1.2+c1*pow(f,3.5)*e*1.6+c0*pow(s,6.)*e*3.;k*=.5;}
 else if(md<2.5){float s=rd_(vec2(a*7.+sd,v*1.7-uT*2.3))*.6+rd_(vec2(a*15.,v*3.-uT*3.7))*.4;float t=smoothstep(.0,.4,s*1.1-v*.95-.12);k=t*smoothstep(0.,.28,v)*(.35+.65*f);c=c2*k*.9+c1*pow(k,2.)*.9*(1.-v)+c0*pow(k,5.)*(1.-v)*1.2;k*=.6;}
 else if(md<3.5){float s=n_(vec2(a*14.+sd,v*4.-uT*9.));k=smoothstep(0.,.25,v)*smoothstep(1.,.8,v)*(.25+.9*pow(s,2.5))*(.35+f);c=c2*k*1.1+c1*pow(k,2.)*1.3+c0*pow(k,4.)*1.5;k*=.45;}
 else{float s=fb_(vec2(a*16.+sd,v*5.+uT*3.2)),g=rd_(vec2(a*26.,v*7.+uT*5.));float fo=smoothstep(.55,.95,v+.35*(s-.5));k=smoothstep(0.,.04,v);c=mix(c2*(.55+.5*s),c1*.8,smoothstep(.15,.75,v+.3*(s-.5)))+c1*pow(g,5.)*.45;c=mix(c,c0*(.75+.4*s),fo*.9);k*=smoothstep(1.,.93,v+.1*s)*.93*smoothstep(0.,.08,a)*smoothstep(1.,.92,a);c*=k;}
 gl_FragColor=vec4(cap_(c,2.2)*al,min(1.,k)*al);}`}));m.renderOrder=6;return m});
 const k=paint(m,P,o.al??1,o.sd||0,o.md||0);k.q.value.set(r0,r1,H,o.v||1.2);k.r.value.set(0,0,o.part||1,o.a0||0);m.position.copy(at(x,y,h));m.rotation.set(o.rx||0,o.ry||0,o.rz||0,'YXZ');m.scale.setScalar(1)};
// a ball of light: modes 0 shield, 1 blast shell that tears open, 2 sun, 3 hole that swallows light, 4 drop of water or slime
const VS='varying vec2 u;varying vec3 nn;varying vec3 vv;varying vec3 pp;void main(){u=uv;pp=position;nn=normalize(normalMatrix*normal);vec4 w=modelViewMatrix*vec4(position,1.);vv=normalize(-w.xyz);gl_Position=projectionMatrix*w;}';
const ball=(x,y,h,R,P,o={})=>{if(!on||R<=0||(o.al??1)<=0)return;const m=get('ball',()=>{const m=new T3.Mesh(GS||=new T3.SphereGeometry(1,32,20),new T3.ShaderMaterial({...BL,uniforms:U(),vertexShader:VS,fragmentShader:HEAD+`varying vec3 pp;
void main(){float f=clamp(1.-abs(dot(nn,vv)),.001,1.);vec3 c;float k;vec2 s=vec2(atan(pp.z,pp.x)*1.5,pp.y*3.);
 if(md<.5){vec2 g=s*vec2(2.6,2.4);g.x+=step(1.,mod(g.y,2.))*.5;vec2 e=abs(fract(g)-.5);float hx=smoothstep(.4,.5,max(e.x,e.y)),w=.5+.5*sin(pp.y*5.-uT*4.);k=pow(f,2.6)+hx*(.12+.4*pow(w,6.))*(.3+f);c=c2*k*1.1+c1*pow(f,4.)*1.3+c0*pow(f,9.)*1.6;k*=.5;}
 else if(md<1.5){float n=fb_(s*2.+sd);float d=smoothstep(q.x-.12,q.x+.12,n);k=(pow(f,1.8)+.1)*d;c=c2*k*1.2+c1*pow(f,3.)*d*1.5+c0*pow(f,7.)*d*2.;k*=.4;}
 else if(md<2.5){float n=rd_(s*2.+uT*.7)*.6+rd_(s*4.6-uT*1.1)*.4;c=mix(c1*1.5,c0*1.9,smoothstep(.45,.9,n));c=mix(c,c2*1.3,smoothstep(.45,.95,f));k=1.;}
 else if(md<3.5){c=c1*pow(f,7.)*2.2+c2*pow(f,3.)*.9;k=1.;}
 else{float n=fb_(s*2.4+uT*1.6+sd);vec3 l=normalize(vec3(-.5,.8,.5));float sp=pow(max(0.,dot(reflect(-l,nn),vv)),26.);c=mix(c2,c1,smoothstep(.2,.9,n*.7+f*.6))*.75+c0*(sp*1.6+pow(f,4.)*.5);k=.88;}
 gl_FragColor=vec4(cap_(c,2.4)*al,min(1.,k)*al);}`}));m.renderOrder=6;return m});
 const k=paint(m,P,o.al??1,o.sd||0,o.md||0);k.q.value.set(o.u||0,0,0,0);m.position.copy(at(x,y,h));m.rotation.set(o.rx||0,o.ry??now*.4,o.rz||0);m.scale.set(R*(o.wx||1),R*(o.wy||1),R*(o.wx||1))};
// a mark lying on the ground (or hanging in the air with rx): 0 running ring, 1 seal, 2 glowing cracks, 3 frost, 4 burn, 5 pool, 6 soft light, 7 long scar, 8 web, 9 whirl, 10 warning
const mark=(x,y,R,md,P,o={})=>{if(!on||R<=0||(o.al??1)<=0)return;const m=get('mark',()=>{const m=new T3.Mesh(GP||=new T3.PlaneGeometry(2,2),new T3.ShaderMaterial({...BL,uniforms:U(),polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:'varying vec2 u;varying vec3 nn;varying vec3 vv;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);nn=vv=vec3(0.);}',fragmentShader:HEAD+`
vec2 vor(vec2 x){vec2 i=floor(x),f=fract(x);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec2 g=vec2(float(z),float(y)),o=vec2(h_(i+g),h_(i+g+41.)),d=g+o-f;float l=dot(d,d);if(l<a){b=a;a=l;}else if(l<b)b=l;}return vec2(sqrt(a),sqrt(b));}
float ln(float d,float w){return smoothstep(w,0.,abs(d));}
void main(){float L=length(u),a=atan(u.y,u.x),age=q.x;vec3 c=vec3(0.);float k=0.;if(L>1.&&md!=7.)discard;
 if(md<.5){float R=.16+.8*(1.-pow(1.-age,2.2)),s=fb_(vec2(a*4.+sd,L*5.-age*3.)),d=(L-R)/(.06+.2*(1.-age));float b=smoothstep(1.,0.,d)*step(0.,d)+smoothstep(-3.2,0.,d)*step(d,0.)*s*1.15;float e=exp(-d*d*9.);k=b*(1.-age);c=c2*k*.9+c1*e*(.5+.8*s)*(1.-age)*1.4+c0*pow(e,4.)*(1.-age)*1.7;k*=.5;}
 else if(md<1.5){float t=uT*.5;float g=ln(L-.94,.018)+ln(L-.88,.01)+ln(L-.6,.014)+ln(L-.28,.012);vec2 p=mat2(cos(t),-sin(t),sin(t),cos(t))*u;for(int i=0;i<2;i++){float o=float(i)*1.0472;float m=-9.;for(int j=0;j<3;j++){float b=o+float(j)*2.0944;m=max(m,dot(p,vec2(cos(b),sin(b))));}g+=ln(m-.3,.012)*step(L,.61);}
  float w=(a-t*1.4)/6.28318*28.;vec2 cl=vec2(fract(w),(L-.64)/.2);if(cl.y>0.&&cl.y<1.){vec2 z=floor(cl*vec2(3.,4.));g+=step(.5,h_(z+floor(w)*7.))*step(.16,cl.x)*step(cl.x,.84)*.75;}
  float r1=smoothstep(age-.02,age+.06,L);float on_=1.-r1;k=g*on_;float ha=exp(-L*L*1.6)*.16*on_;c=c1*k*1.1+c0*k*k*.5+c2*(k*.5+ha*1.6);k=min(1.,k*.5+ha);}
 else if(md<2.5){vec2 v=vor(u*3.2+sd),w=vor(u*7.+sd*2.);float e=(v.y-v.x),f=(w.y-w.x);float m=smoothstep(1.,.25,L+.3*(n_(u*4.+sd)-.5));float cr=(smoothstep(.13*m,.0,e)+.55*smoothstep(.1*m,.0,f)*smoothstep(.7,.2,L))*m*step(L,age*2.2);float ht=1.-smoothstep(.15,1.,age);c=(c2*1.1*cr+c1*pow(cr,2.)*1.6+c0*pow(cr,5.)*1.4)*ht;k=cr*(.85-.25*ht)*smoothstep(1.,.75,age);c+=c2*m*.13*ht;}
 else if(md<3.5){vec2 v=vor(u*4.+sd);float s=fb_(u*5.+sd),m=smoothstep(age*1.15,age*1.15-.25,L+.35*(s-.5));float e=smoothstep(.16,0.,v.y-v.x);k=m*(.5+.4*s);c=c1*k*.55+c0*(e*.5+pow(s,4.)*1.2)*m+c2*k*.2;}
 else if(md<4.5){float s=fb_(u*3.+sd),m=smoothstep(1.,.35,L+.5*(s-.5));k=m*.72*(1.-smoothstep(.6,1.,age));vec2 v=vor(u*5.+sd);float e=smoothstep(.12,0.,v.y-v.x)*m*(1.-smoothstep(0.,.6,age));c=c2*e*.9+c1*e*e*1.1+vec3(.012,.008,.008)*k;}
 else if(md<5.5){float s=fb_(vec2(a*2.+sd,uT*.3));float m=smoothstep(.95,.86,L+.22*(s-.5));vec2 v=vor(u*5.+vec2(0.,uT*.25));float b=smoothstep(.34,.3,v.x)*smoothstep(.2,.3,v.x);float e=smoothstep(.6,.95,L+.22*(s-.5))*m;c=(c2*(.5+.35*fb_(u*4.+uT*.4))+c1*(e*.7+b*.55)+c0*pow(e,4.)*.5)*m;k=m*.86;}
 else if(md<6.5){k=pow(1.-L,2.);c=c1*k*.9+c2*k*.5;k*=.12;}
 else if(md<7.5){float w=pow(max(0.,1.-u.x*u.x),.7),y=abs(u.y)/max(.001,w),s=n_(vec2(u.x*9.+sd,u.y*3.));float cr=smoothstep(1.,.35,y+.5*(s-.5))*step(u.x,age*5.-1.),ht=1.-smoothstep(.2,1.,age);c=(c2*cr+c1*pow(cr,2.)*smoothstep(.7,.1,y)*1.5+c0*smoothstep(.28,.04,y)*w*cr*1.7)*ht;k=cr*.8*smoothstep(1.,.7,age);}
 else if(md<8.5){float w=a/6.28318*12.,f=abs(fract(w)-.5)*2.;float sag=.06*(1.-f*f)*1.;float rr=(L+sag)*6.5;float g=smoothstep(.94,1.,f)*1.+smoothstep(.1,.02,abs(fract(rr)-.5))*.85;float m=step(L,age)*smoothstep(1.,.8,L);k=min(1.,g)*m;c=c1*k*.9+c0*k*k*.35;k*=.85;}
 else if(md<9.5){float s=rd_(vec2(a*1.9+6./(L+.25)-uT*q.y,L*3.+sd))*.6+rd_(vec2(a*3.8+9./(L+.3)-uT*q.y*1.3,L*7.))*.4;float m=smoothstep(.1,.3,L)*smoothstep(1.,.55,L);k=smoothstep(.42,.85,s)*m;c=c2*(k+.25*m)*1.1+c1*pow(k,2.)*1.4*(1.2-L)+c0*pow(k,4.)*smoothstep(.6,.2,L)*2.2;k=min(1.,k*.6+m*.35);}
 else{float e=ln(L-.95,.05)+ln(L-age*.95,.05);k=e*.9+smoothstep(age*.95,age*.95-.3,L)*.22;c=c1*k*.9+c2*k*.4;k*=.45;}
 gl_FragColor=vec4(cap_(c,2.2)*al,min(1.,k)*al);}`}));m.renderOrder=3;return m});
 const k=paint(m,P,o.al??1,o.sd||0,md);k.q.value.set(o.u??1,o.v||2,0,0);const p=at(x,y,o.h??.5);m.position.copy(p);m.rotation.set(o.rx??-Math.PI/2,o.ry||0,o.rz||0,o.rx===undefined?'XYZ':'YXZ');m.scale.set(R,R*(o.sq||1),1)};
// ---------- threads: lightning, trails, tongues, chains. All written into one buffer
const MV=5200;let rb,rp,ra,rc,rd,re_,rn=0;const fw=new T3.Vector3(),dv=new T3.Vector3(),sv=new T3.Vector3();
const ribInit=()=>{const g=new T3.BufferGeometry(),A=(n,z)=>{const a=new T3.BufferAttribute(new Float32Array(MV*z),z);a.setUsage(T3.DynamicDrawUsage);g.setAttribute(n,a);return a};rp=A('position',3);ra=A('uvw',4);rc=A('k0',3);rd=A('k1',3);re_=A('k2',3);
 rb=new T3.Mesh(g,new T3.ShaderMaterial({...BL,uniforms:{uT:{value:0}},vertexShader:'attribute vec4 uvw;attribute vec3 k0;attribute vec3 k1;attribute vec3 k2;varying vec4 w;varying vec3 a;varying vec3 b;varying vec3 c;void main(){w=uvw;a=k0;b=k1;c=k2;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'precision highp float;uniform float uT;varying vec4 w;varying vec3 a;varying vec3 b;varying vec3 c;'+NOISE+`
void main(){float k=clamp(abs(w.x),0.,1.),ty=floor(w.z);vec3 o;float l;
 if(ty<.5){float g=pow(1.-k,2.2);o=c*g*.9+b*pow(1.-k,5.)*1.6+a*smoothstep(.2,.06,k)*3.;l=g*.45;}
 else if(ty<1.5){float s=rd_(vec2(w.y*.06-uT*3.,w.x*1.6))*.6+.4;float g=smoothstep(1.,.2,k+.5*(1.-s));o=c*g*1.1+b*pow(g,2.5)*s*1.5+a*pow(g,7.)*1.5;l=g*.5;}
 else if(ty<2.5){float n=sqrt(max(0.,1.-k*k)),s=.5+.5*sin(w.y*.55);vec3 N=vec3(0.);float li=.35+.65*clamp(n*.7-w.x*.5,0.,1.);o=mix(c,b,li*(.75+.25*s));o+=a*pow(clamp(n*.9-w.x*.45,0.,1.),16.)*.8;l=smoothstep(1.,.9,k);o*=l;}
 else{float g=smoothstep(1.,.75,k);o=mix(b,a,.3)*g*.85;l=g*.8;}
 gl_FragColor=vec4(cap_(o,2.6)*w.w,l*w.w);}`}));rb.frustumCulled=false;rb.renderOrder=7;R3.scene.add(rb)};
// pts [[x,y lane,h],...] , width a number or a function of 0..1, ty 0 light 1 energy 2 flesh 3 thread
const rib=(pts,w,P,o={})=>{if(!on||pts.length<2)return;if(!rb)ribInit();const n=pts.length;if(rn+(n-1)*6>MV)return;const V=pts.map(p=>p.isVector3?p:at(p[0],p[1],p[2],new T3.Vector3())),c0=lin(P[0]),c1=lin(P[1]),c2=lin(P[2]),al=o.al??1,ty=(o.ty||0);let len=0;const L=[],S=[],two=n===2;
 if(two){const m=V[0].clone().lerp(V[1],.3),k=V[0].clone().lerp(V[1],.7);V.splice(1,0,m,k);return rib(V,w,P,o)}
 for(let i=0;i<n;i++){dv.subVectors(V[Math.min(n-1,i+1)],V[Math.max(0,i-1)]);fw.subVectors(V[i],R3.cam.position);sv.crossVectors(dv,fw).normalize();const z=i/(n-1),q=typeof w==='function'?w(z):ty>1?w:w*Math.max(.02,Math.sin(Math.min(1,z*1.02+.01)*3.1416))**.6;S.push(sv.clone().multiplyScalar(q));if(i)len+=V[i].distanceTo(V[i-1]);L.push(len)}
 const put=(i,s)=>{const j=rn*3,v=V[i],e=S[i];rp.array[j]=v.x+e.x*s;rp.array[j+1]=v.y+e.y*s;rp.array[j+2]=v.z+e.z*s;const k=rn*4;ra.array[k]=s;ra.array[k+1]=L[i];ra.array[k+2]=ty+.25;ra.array[k+3]=al*(o.fade?o.fade(i/(n-1)):1);rc.array.set(c0,j);rd.array.set(c1,j);re_.array.set(c2,j);rn++};
 for(let i=0;i<n-1;i++){put(i,-1);put(i,1);put(i+1,1);put(i,-1);put(i+1,1);put(i+1,-1)}};
// a broken line of lightning between two places; it jumps to a new shape about 20 times a second
const bolt=(p,q,w,P,o={})=>{if(!on)return;const A=at(...p,new T3.Vector3()),B=at(...q,new T3.Vector3()),D=A.distanceTo(B),n=Math.max(4,Math.min(16,Math.round(D/9))),s=Math.floor(now*22)+(o.sd||0)*7.3,rr=i=>{const v=Math.sin(s*91.7+i*57.3)*43758.5;return v-Math.floor(v)-.5},V=[];for(let i=0;i<=n;i++){const u=i/n,v=A.clone().lerp(B,u),j=Math.sin(u*3.14)**.5*D*(o.j||.13);v.x+=rr(i)*j;v.y+=rr(i+31)*j;v.z+=rr(i+67)*j*.5;V.push(v)}
 rib(V,w*2.6,P,{al:(o.al??1)*.55,ty:0});rib(V,u=>w*(1-.35*u),P,{al:o.al??1,ty:0});if(o.fork!==0)for(let f=0;f<(o.fork||2);f++){const i=1+Math.floor((rr(f+90)+.5)*(n-2)),d=V[i].clone(),m=[d];for(let j=1;j<5;j++)m.push(d.clone().add(new T3.Vector3((rr(f*9+j)*1.2+(f%2?.5:-.5))*D*.07*j,-D*.045*j+rr(f*5+j+3)*D*.05,rr(j+f)*6)));rib(m,u=>.45+w*.5*(1-u),P,{al:(o.al??1)*.8})}};
// ---------- solid things: n model, scale, turns. tint colours them, gl makes them shine
const things={};const tint=(m,c,gl,st)=>{const u=m.material.userData.u;if(m.ck!==c+gl){m.ck=c+gl;m.material.color.copy(R3.lin(c||'#ffffff'));if(c)m.material.color.multiplyScalar(1.5);m.material.emissive.copy(R3.lin(c||'#000000')).multiplyScalar(c?(gl||0)*.3:0);u.uGl.value=1+(gl||0);u.uSt.value=c?.35:1.1}};
const thing=(n,x,y,h,k,o={})=>{if(!on||k<=.001)return;if(!R3.geos[n]){R3.has(n);return}const m=get('o_'+n,()=>{const m=R3.stat(n);m.castShadow=!lowQ;return m});tint(m,o.c,o.gl);m.position.copy(at(x,y,h));m.rotation.set(o.rx||0,o.ry||0,o.rz||0,o.or||'YXZ');m.scale.set(k*(o.wx||1),k*(o.wy||1),k*(o.wz||o.wx||1))};
const flush=t=>{now=t;care();for(const k in pool){const P=pool[k],n=used[k]||0;for(let i=n;i<P.length;i++)P[i].visible=false;used[k]=0}for(const n in films){const F=films[n];F.o.visible=F.i>0;if(F.i||F.g.instanceCount){for(const k in F.A){F.A[k].needsUpdate=true;F.A[k].updateRange.count=Math.max(1,F.i*F.A[k].itemSize)}}F.g.instanceCount=F.i;F.i=0}
 if(rb){rb.visible=rn>0;rb.geometry.setDrawRange(0,rn);for(const a of[rp,ra,rc,rd,re_]){a.updateRange.count=Math.max(1,rn*a.itemSize);a.needsUpdate=true}rb.material.uniforms.uT.value=t%600;rn=0}};
// palettes: white-hot middle, body, far edge, smoke
const PAL={fire:['#ffe9a0','#ff7a14','#b81a02','#6a4e48'],lava:['#fff0a8','#ff5a0a','#8a0a00','#3a2622'],ice:['#f4fdff','#58c4ff','#1450d8','#b8dcf0'],bolt:['#ffffff','#a8b4ff','#5a3af0','#4a4668'],gold:['#fffbe0','#ffc23a','#c06a08','#c8a878'],light:['#fff8e0','#ffd870','#c8780e','#c8b088'],poison:['#f4ffb0','#86e01e','#1e7a14','#4a7a34'],dark:['#f4d8ff','#a03aff','#3a0a8a','#3c2450'],blood:['#ffd8c0','#ff2a1c','#7a0408','#6a2028'],water:['#f0feff','#3ab0ee','#0a4aa8','#9accde'],dust:['#fff0d0','#d8a868','#6a4428','#8a7460'],steel:['#ffffff','#8ab4ff','#2a4ac0','#8890a8'],wind:['#ffffff','#a8f0d0','#2a9a88','#b8ccc4'],pink:['#fff0fa','#ff6ac0','#a81a78','#d898b8'],heal:['#f4ffd8','#6ae05a','#1a8a4a','#8ab888'],shadow:['#c8a8e8','#4a1a78','#12041e','#1c1224']};
const api={sx:0,at,film,arc,tube,ball,mark,rib,bolt,thing,flush,want,films,PAL,init(){on=true;/* the sheets of the first minutes come first, the rest one after another once the game is open, so they never hold up the start */const A=Object.keys(SHEETS),F=['slash','burst','nova','flame','splat','puff','ring','cross','boom'];const go=L=>{const n=L.shift();if(!n)return;const t=(films[n]||filmOf(n)).tex,t0=Date.now(),w=()=>t.image?.complete||Date.now()-t0>9000?go(L):setTimeout(w,40);w()};const st=()=>document.getElementById('load')?setTimeout(st,60):go([...F,...A.filter(n=>!F.includes(n))]);st()},set low(v){lowQ=v},get ok(){return on}};return api})();
