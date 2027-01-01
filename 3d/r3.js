// The 3D stage: loads the sculpted models, lights them, moves their bones. Knows nothing about the rules.
const R3=(()=>{
const T3=THREE,F=461,PITCH=.295,cp=Math.cos(PITCH),sp=Math.sin(PITCH),HC=61.5*cp+F*sp,ZC=F*cp-61.5*sp,V=290;
T3.ColorManagement.enabled=true;
let post,key,back,over,gl,scene,cam,meta=null,sun,hemi,pl,W=0,H=0,vh=247,lite=false,now=0,ready=false;const packs={},geos={},insts=new Map(),pools={},LOADS=[];
const lin=h=>new T3.Color(h);
// a place on the old flat screen (x, lane) -> the spot on the ground seen there
const g2w=(x,y,o=new T3.Vector3())=>{const sx=x-145,sy=-61.5-y,Y=sy*cp-F*sp,Z=-sy*sp-F*cp,t=-HC/Y;return o.set(sx*t,0,ZC+Z*t)};
const shared={uRim:{value:new T3.Color('#ffe2b8')},uSky:{value:new T3.Color('#bfe2ff')}};
const mat=(o={})=>{const m=new T3.MeshStandardMaterial({roughness:.6,metalness:0,envMapIntensity:.3,...o});m.userData.u={uFl:{value:0},uTn:{value:0},uGl:{value:1.5},uEd:{value:1},uSt:{value:1.22},uFc:{value:new T3.Color('#ffffff')},...shared};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData.u);
  s.vertexShader='attribute vec4 aC;attribute vec4 aM;varying vec4 vC;varying vec4 vM;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvC=aC;vM=aM;');
  s.fragmentShader='varying vec4 vC;varying vec4 vM;uniform float uFl;uniform float uTn;uniform float uGl;uniform vec3 uFc;uniform vec3 uRim;uniform vec3 uSky;uniform float uEd;uniform float uSt;\n'+s.fragmentShader
   .replace('#include <color_fragment>','vec3 cc=pow(vC.rgb,vec3(2.35));cc=max(vec3(0.),mix(vec3(dot(cc,vec3(.3,.59,.11))),cc,uSt));diffuseColor.rgb*=cc;')
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=vC.a;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vM.x;')
   .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=cc*vM.y*uGl;')
   .replace('#include <output_fragment>',`{float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.),fr=smoothstep(.45,.95,1.-nv);vec3 wn=inverseTransformDirection(normal,viewMatrix);float sd=max(0.,-wn.x*.75+wn.y*.45+.1);outgoingLight+=(cc*.8+.12)*fr*(uRim*sd*.75+uSky*max(0.,wn.x*.8)*.3)*uEd;outgoingLight*=mix(1.,.55,smoothstep(.55,.0,nv)*(1.-min(1.,sd*1.6)));if(!(outgoingLight.r+outgoingLight.g+outgoingLight.b<1e3))outgoingLight=cc*.08;}
    outgoingLight=mix(outgoingLight,uFc*mix(1.,dot(outgoingLight,vec3(.4,.5,.3))*1.9+.1,uTn),uFl);\n#include <output_fragment>`)};
 m.customProgramCacheKey=()=>'clay';return m};
const load=async k=>{if(packs[k])return packs[k];return packs[k]=(async()=>{const b=await(await fetch('m/'+k+'.bin'+(R3.ver||''))).arrayBuffer();for(const[n,q]of Object.entries(meta[k])){const g=new T3.BufferGeometry(),A=(a,s,nr)=>new T3.BufferAttribute(a,s,nr);
  const P=new Int16Array(b,q.p,q.n*4),p=new Float32Array(q.n*3);for(let i=0;i<q.n;i++)for(let j=0;j<3;j++)p[i*3+j]=P[i*4+j]*q.s;const N=new Int8Array(b,q.N,q.n*4),nn=new Int8Array(q.n*4);nn.set(N);
  g.setAttribute('position',A(p,3));const nf=new Float32Array(q.n*3);for(let i=0;i<q.n;i++)for(let j=0;j<3;j++)nf[i*3+j]=N[i*4+j]/127;g.setAttribute('normal',A(nf,3));
  g.setAttribute('aC',A(new Uint8Array(b,q.c,q.n*4),4,true));g.setAttribute('aM',A(new Uint8Array(b,q.m,q.n*4),4,true));g.setAttribute('skinIndex',A(new Uint8Array(b,q.i,q.n*4),4));g.setAttribute('skinWeight',A(new Uint8Array(b,q.w,q.n*4),4,true));g.setIndex(A(new Uint16Array(b,q.f,q.k),1));
  g.boundingSphere=new T3.Sphere(new T3.Vector3(0,40,0),200);let sg=null;if(q.sk){sg=new T3.BufferGeometry();for(const a of['position','normal','skinIndex','skinWeight'])sg.setAttribute(a,g.attributes[a]);sg.setIndex(A(new Uint16Array(b,q.sf,q.sk),1));sg.boundingSphere=g.boundingSphere}geos[n]={g,q,sg}}ready=true;for(const f of LOADS)f(k)})()};
const packOf=n=>/^h\d+$/.test(n)?n:n==='_'?null:Object.keys(meta||{}).find(k=>meta[k][n]);
const has=n=>{if(geos[n])return true;const p=meta&&packOf(n);if(p)load(p);return false};
const SHM=new T3.MeshBasicMaterial({colorWrite:false,depthWrite:false});
// a dark ink line around the big ones
const INKM=new T3.MeshBasicMaterial({color:'#050208',side:T3.BackSide,fog:false});INKM.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\ntransformed+=normalize(objectNormal)*.34;')};
// motions: every skeleton has its own set of clips, turned into how far each bone moves from its rest
let CB=null;const clip=(q,n)=>meta._[q.a.s].c[n];
const motion=(q,by)=>{const o={L:[]};if(q.a){const S=meta._[q.a.s];o.n=S.n;o.B=S.n.map(n=>by[n]);o.q=new Float32Array(S.n.length*4);o.h=[0,0,0];o.hip=by.pelvis||by.hips;const h=q.b.find(b=>b[0]==='pelvis'||b[0]==='hips');o.hy=h?h[3]:0;const has=new Set(S.n);o.free=q.b.map(b=>b[0]).filter(n=>!has.has(n))}else o.free=q.b.map(b=>b[0]);return o};
// adds a moment of a clip to the pose: u 0..1 through it, w how much of it
const samp=(e,n,u,w,loop)=>{const o=e.mo,c=clip(e.q,n);if(!c||!CB||w<=0)return;const N=o.B.length,st=N*4+3,F=c[1]-1;if(loop)u-=Math.floor(u);u=Math.max(0,Math.min(.9999,u))*F;const i=u|0,f=u-i,a=c[3]+i*st,b=a+st,Q=o.q;
 for(let k=0;k<N;k++){const j=k*4,A=a+j,B=b+j;let x=CB[A]+(CB[B]-CB[A])*f,y=CB[A+1]+(CB[B+1]-CB[A+1])*f,z=CB[A+2]+(CB[B+2]-CB[A+2])*f,v=CB[A+3]+(CB[B+3]-CB[A+3])*f;const l=1/Math.sqrt(x*x+y*y+z*z+v*v||1);x*=l;y*=l;z*=l;v*=l;if(w<1){const d=Q[j]*x+Q[j+1]*y+Q[j+2]*z+Q[j+3]*v<0?-w:w,m=1-w;x=Q[j]*m+x*d;y=Q[j+1]*m+y*d;z=Q[j+2]*m+z*d;v=Q[j+3]*m+v*d;const r=1/Math.sqrt(x*x+y*y+z*z+v*v||1);x*=r;y*=r;z*=r;v*=r}Q[j]=x;Q[j+1]=y;Q[j+2]=z;Q[j+3]=v}
 for(let k=0;k<3;k++){const A=a+N*4+k,h=(CB[A]+(CB[A+st]-CB[A])*f)/8192;o.h[k]=w<1?o.h[k]*(1-w)+h*w:h}};
const apply=e=>{const o=e.mo,Q=o.q;if(!o.B)return;o.B.forEach((b,k)=>b&&b.quaternion.set(Q[k*4],Q[k*4+1],Q[k*4+2],Q[k*4+3]));if(o.hip){const r=o.hip.userData.r;o.hip.position.set(r.x+o.h[0]*o.hy,r.y+o.h[1]*o.hy,r.z+o.h[2]*o.hy)}};
// one living copy of a model
const make=n=>{const{g,q}=geos[n],bs=[],by={};q.b.forEach((b,i)=>{const o=new T3.Bone(),p=b[1]>=0?q.b[b[1]]:null;o.position.set(b[2]-(p?p[2]:0),b[3]-(p?p[3]:0),b[4]-(p?p[4]:0));o.userData.r=o.position.clone();if(p)bs[b[1]].add(o);bs.push(o);by[b[0]]=o});
 const inv=q.b.map(b=>new T3.Matrix4().makeTranslation(-b[2],-b[3],-b[4])),m=new T3.SkinnedMesh(g,mat({skinning:undefined})),grp=new T3.Group();q.b.forEach((b,i)=>{if(b[1]<0)m.add(bs[i])});m.bind(new T3.Skeleton(bs,inv),new T3.Matrix4());m.frustumCulled=false;m.receiveShadow=true;const body=new T3.Group();body.add(m);let sd=m;if(geos[n].sg){sd=new T3.SkinnedMesh(geos[n].sg,SHM);sd.bind(m.skeleton,new T3.Matrix4());sd.frustumCulled=false;body.add(sd)}sd.castShadow=true;if(!q.g&&q.b.length>1){const k=new T3.SkinnedMesh(g,INKM);k.bind(m.skeleton,new T3.Matrix4());k.frustumCulled=false;body.add(k)}grp.add(body);if(q.g)m.material.userData.u.uSt.value=.94;return{n,q,grp,body,m,sd,b:by,mo:motion(q,by),u:m.material.userData.u,h:q.hi[1],seen:0}};
const stat=n=>{const m=new T3.Mesh(geos[n].g,mat());m.castShadow=true;return m};
const take=(key,n)=>{let e=insts.get(key);if(e&&e.n!==n){drop(key);e=null}if(!e){e=(pools[n]||=[]).pop()||make(n);scene.add(e.grp);e.grp.visible=true;e.st={};insts.set(key,e)}e.seen=now;return e};
const drop=key=>{const e=insts.get(key);if(!e)return;scene.remove(e.grp);if(e.held){e.b.handR?.remove(e.held);e.held=null;e.hk=null}pools[e.n].push(e);insts.delete(key)};
const init=async cv=>{gl=new T3.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});gl.outputEncoding=T3.LinearEncoding;gl.toneMapping=T3.NoToneMapping;gl.info.autoReset=false;gl.shadowMap.enabled=true;gl.shadowMap.type=T3.PCFSoftShadowMap;
 scene=new T3.Scene();cam=new T3.PerspectiveCamera();cam.matrixAutoUpdate=true;cam.position.set(0,HC,ZC);cam.rotation.x=-PITCH;scene.add(cam);
 // soft studio light for reflections
 const es=new T3.Scene(),pm=new T3.PMREMGenerator(gl),bl=(c,i,x,y,z,w,h)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({color:lin(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
 const dome=new T3.Mesh(new T3.SphereGeometry(50,24,16),new T3.ShaderMaterial({side:1,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=normalize(p).y;gl_FragColor=vec4(mix(vec3(.34,.3,.3),mix(vec3(.9,.86,.8),vec3(.45,.68,1.),smoothstep(0.,.8,h)),smoothstep(-.25,.1,h)),1.);}'}));es.add(dome);bl('#fff2dc',9,-18,24,14,14,10);bl('#dcecff',3,24,10,10,8,16);scene.environment=pm.fromScene(es,.03).texture;
 hemi=new T3.HemisphereLight('#6a78c0','#3a2020',.4);scene.add(hemi);key=new T3.DirectionalLight('#aab4ff',1);key.position.set(-90,150,210);scene.add(key);sun=new T3.DirectionalLight('#ff8a4a',3);sun.position.set(-150,230,-170);sun.target.position.set(0,0,0);scene.add(sun,sun.target);sun.castShadow=true;const sc=sun.shadow;sc.mapSize.set(1280,1280);sc.camera.left=-215;sc.camera.right=215;sc.camera.top=170;sc.camera.bottom=-150;sc.camera.near=40;sc.camera.far=640;sc.bias=-.0006;sc.normalBias=.9;sc.radius=3;
 pl=new T3.PointLight('#ffb060',0,190,1.4);scene.add(pl);
 post=VFX.post();back=VFX.layer(true);back.mesh.renderOrder=5;scene.add(back.mesh);over=new T3.Scene();const r=await fetch('models.json'+(R3.ver||''));meta=await r.json();CB=new Int16Array(await(await fetch('m/clips.bin'+(R3.ver||''))).arrayBuffer());await Promise.all([load('props'),load('land'),load('arms')]);return true};
const size=(w,h,d,lo=62)=>{const B=61.5+lo;W=w;H=h;gl.setPixelRatio(d);gl.setSize(w,h,false);post.size(gl,Math.round(w*d),Math.round(h*d),d<1.3?4:5,d<1.3?2:4);vh=h/w*V;const n=20,s=n/F;cam.projectionMatrix.makePerspective(-145*s,145*s,(vh-B)*s,-B*s,n,1900);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()};
const sweep=()=>{for(const[k,e]of insts)if(e.seen!==now)drop(k)};
return{clip,samp,apply,T3,load,has,make,stat,take,drop,init,size,sweep,g2w,mat,geos,insts,LOADS,get scene(){return scene},get cam(){return cam},get gl(){return gl},get meta(){return meta},get pl(){return pl},get sun(){return sun},get hemi(){return hemi},get key(){return key},get post(){return post},get back(){return back},get over(){return over},draw(){gl.info.reset();post.draw(gl,scene,cam,over)},shared,get vh(){return vh},tick(){now++},F,HC,ZC,V,cp,sp,lin}})();
