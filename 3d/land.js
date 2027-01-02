// The living ground. One sheet of forces lies over the whole field: feet, blades, blasts and bodies press on it,
// and grass, trees, cloth, snow, sand and light read it back. Pictures only, nothing here touches the rules.
const LF=(()=>{
const T3=THREE,W=512,NX=128,NZ=66,Z0=-210,ZL=330,CX=W/NX,CZ=ZL/NZ,N=NX*NZ,PX=512,PZ=160;
// push x, push z and their speeds; how far pressed down; heat (+ fire, - frost)
const px=new Float32Array(N),pz=new Float32Array(N),vx=new Float32Array(N),vz=new Float32Array(N),cr=new Float32Array(N),ht=new Float32Array(N),row=new Uint8Array(NZ);
const D=new Uint8Array(N*4).fill(128),P=new Uint8Array(PX*PZ);for(let i=2;i<N*4;i+=4)D[i]=0;
const tex=(d,w,h,f)=>{const t=new T3.DataTexture(d,w,h,f,T3.UnsignedByteType);t.wrapS=T3.RepeatWrapping;t.wrapT=T3.ClampToEdgeWrapping;t.magFilter=t.minFilter=T3.LinearFilter;t.generateMipmaps=false;t.unpackAlignment=1;t.needsUpdate=true;return t};
const tF=tex(D,NX,NZ,T3.RGBAFormat),tP=tex(P,PX,PZ,T3.RedFormat);
const U={tF:{value:tF},tP:{value:tP},uFS:{value:0},uW:{value:0},uWd:{value:new T3.Vector2(1,.2)},uCl:{value:0}};
let scr=0,last=null,T=0,reg=-1,grass=null,gm=null,bits=null,low=false,pDirty=true,pRow=0,K=null;
const WV=[],SPOT=[],BT=[];
const mod=(a,n)=>((a%n)+n)%n,cl=(x,a,b)=>x<a?a:x>b?b:x;
// what the ground of each land is made of: grass [clumps, height, width, tip, root, glow], deep = how far feet sink, bit = what flies up, dust
const fire_=1;const KIND=[
 {g:[1500,8.5,1.15,'#8f9a4a','#3c4424'],deep:.45,bit:'#7f8a40',dust:'#8a7058',burn:1},
 {g:[1700,10,1.15,'#4f9a86','#173a34'],deep:.4,bit:'#4f9a86',dust:'#5f6e68',burn:1},
 {g:[420,6,.9,'#8a5ae0','#241c40','#a060ff'],deep:.2,bit:'#9a70e0',dust:'#6a6080'},
 {g:[330,8,.8,'#d8b468','#7a5428'],deep:.85,bit:'#d0a060',dust:'#c89a62',burn:1},
 {g:[620,6.5,1,'#7e8a5a','#2c3024'],deep:.12,bit:'#8a8a94',dust:'#7a7680',burn:1},
 {g:[360,8,.85,'#dcecf8','#6c86a8'],deep:1,bit:'#e8f2fa',dust:'#dbe7f2'},
 {g:[620,8,.9,'#ffe6b0','#8a7ab0','#ffd890'],deep:.3,bit:'#ffe9c0',dust:'#e8dcf0'},
 {g:[1050,15,1.5,'#3ac0a0','#0e4448','#1ae0c0'],deep:.7,bit:'#8ae8e0',dust:'#6aa0a0',slow:1},
 {g:[560,8,.95,'#6a2a1c','#160a0a','#ff4a10'],deep:.4,bit:'#4a2a26',dust:'#5a3a34',burn:1},
 {g:[1700,12,1.15,'#8aa048','#26341c'],deep:.8,bit:'#8aa048',dust:'#5c6448',burn:1},
 {g:[200,5,.8,'#8a7a5a','#2a2a2c'],deep:.08,bit:'#ffc070',dust:'#6c6a6c'},
 {g:[360,8,.8,'#a89aff','#3a3060','#8a7aff'],deep:.9,bit:'#b8b0d8',dust:'#a49ac0'},
 {g:[900,8,.62,'#3affe0','#1a1040','#3affe0'],deep:.1,bit:'#3affe0',dust:'#5a4a90'},
 {g:[1900,12,1.35,'#8ab84a','#274018'],deep:.45,bit:'#8ab84a',dust:'#8a7250',burn:1},
 {g:[1100,7.5,1.2,'#ffb8d8','#a04a7c'],deep:.7,bit:'#ffd0e4',dust:'#f0c8dc'}];
// presses on the sheet: x z on the ground, r reach, (fx,fz) a shove, rad outwards, sw round and round, c pressed down, h heat
const add=(x,z,r,fx,fz,rad=0,sw=0,c=0,h=0)=>{const i0=Math.floor((x-r+scr)/CX),i1=Math.ceil((x+r+scr)/CX),j0=Math.max(0,Math.floor((z-r-Z0)/CZ)),j1=Math.min(NZ-1,Math.ceil((z+r-Z0)/CZ));if(x<-W/2+8||x>W/2-8||i1-i0>NX)return;
 for(let j=j0;j<=j1;j++){const dz=Z0+(j+.5)*CZ-z;row[j]=255;for(let i=i0;i<=i1;i++){const dx=(i+.5)*CX-scr-x,d=Math.sqrt(dx*dx+dz*dz);if(d>=r)continue;const w=(1-d/r)*(1.6-.6*d/r),k=j*NX+mod(i,NX),q=d>.5?1/d:0;
  vx[k]+=(fx+(dx*rad-dz*sw)*q)*w;vz[k]+=(fz+(dz*rad+dx*sw)*q)*w;if(c&&cr[k]<c*w*1.4)cr[k]=Math.min(1,c*w*1.4);if(h){const v=ht[k]+h*w;ht[k]=cl(v,-1,1)}}}};
// a front that runs outwards from a blow and lays everything flat as it passes
const wave=(x,z,r,p,h=0)=>{if(WV.length>11)WV.shift();WV.push({x:x+scr,z,r,p,h,t:0,d:.16+r/420})};
// a hollow in the ground: footprints, scars, craters
const print=(x,z,rx,rz,a,d)=>{const X=x+scr,c=Math.cos(a),s=Math.sin(a),R=Math.max(rx,rz)*1.15,q=PZ/ZL,j0=Math.max(0,Math.floor((z-R-Z0)*q)),j1=Math.min(PZ-1,Math.ceil((z+R-Z0)*q)),i0=Math.floor(X-R),i1=Math.ceil(X+R);if(Math.abs(x)>W/2-10)return;pDirty=true;
 for(let j=j0;j<=j1;j++){const dz=(j+.5)/q+Z0-z;for(let i=i0;i<=i1;i++){const dx=i+.5-X,u=(dx*c+dz*s)/rx,v=(dz*c-dx*s)/rz,e=u*u+v*v;if(e>=1)continue;const k=j*PX+mod(i,PX),n=255*d*Math.min(1,(1-e)*2.2);if(P[k]<n)P[k]=n}}};
// loose bits: cut blades, leaves, splinters of light
let GV=1;const chip=(x,y,z,n,o={})=>{for(let i=0;i<(low?n*.5:n);i++){if(BT.length>=110)BT.shift();const a=Math.random()*6.28,s=(o.s||60)*(.4+Math.random());BT.push({x:x+scr+(Math.random()-.5)*(o.w||16),y:y+Math.random()*(o.h||6),z:z+(Math.random()-.5)*(o.w||16)*.6,a:Math.cos(a)*s+(o.fx||0),b:(o.up||70)*(.5+Math.random()*.8),c:Math.sin(a)*s*.6+(o.fz||0),t:0,d:(o.d||1)*(.7+Math.random()*.7),r:(o.r||1)*(.7+Math.random()*.7),k:o.c||K?.bit||'#8a8a60',q:Math.random()*9,l:o.leaf||0})}};
const spot=(x,z,s=8,gen=0)=>{if(!K?.burn||SPOT.length>(low?5:11))return;SPOT.push({x:x+scr,z,s,t:0,d:1.1+Math.random()*1.3,gen,q:Math.random()*9,n:0})};
const clear=()=>{for(const a of[px,pz,vx,vz,cr,ht])a.fill(0);P.fill(0);pDirty=true;row.fill(255);WV.length=SPOT.length=BT.length=0};
// ---------- the grass: one clump of blades, drawn many hundred times; the graphics chip bends every blade by the sheet
const clump=()=>{const p=[],a=[],ix=[];const B=6;for(let b=0;b<B;b++){const an=b*2.4+.4,r=b?.25+.5*((b*.37)%1):0,ox=Math.cos(an)*r,oz=Math.sin(an)*r,h=.62+.38*((b*.61+.3)%1),ln=.16+.3*((b*.83)%1),n=p.length/3;for(let i=0;i<3;i++){const v=i/3;for(const s of[-1,1]){p.push(ox+s*.1*(1-v*.55),v*h,oz);a.push(ox,oz,v,Math.cos(an)*ln)}}p.push(ox,h,oz);a.push(ox,oz,1,Math.cos(an)*ln);ix.push(n,n+1,n+2,n+1,n+3,n+2,n+2,n+3,n+4,n+3,n+5,n+4,n+4,n+5,n+6)}return[p,a,ix]};
const MAXG=1900;const seeded=i=>{const x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x)};
const cloud=`uniform float uCl;float cld(vec2 p){float k=.0122718,a=sin(p.x*k*2.+uW*.16+sin(p.y*.022+uW*.05)*1.4),b=sin(p.x*k*5.-uW*.23+p.y*.031),c=sin(p.x*k*9.+uW*.3-p.y*.05);return 1.+uCl*(.22-smoothstep(-.2,.7,a*.55+b*.35+c*.2));}`;
const bend=`uniform sampler2D tF;uniform float uFS;uniform float uW;uniform vec2 uWd;
vec2 lfv(vec3 p){return vec2((p.x+uFS)/${W}.,(p.z-(${Z0}.))/${ZL}.);}
vec2 gust(vec2 p){float a=sin(uW*1.1-p.x*.021+p.y*.013),b=sin(uW*2.3-p.x*.052-p.y*.04);return uWd*(.35+.45*a*a*a+.25*b)+vec2(.05,.03)*sin(uW*5.1+p.x*.31+p.y*.2);}
`;
const mkGrass=()=>{const[p,a,ix]=clump(),g=new T3.InstancedBufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('normal',new T3.Float32BufferAttribute(p.map((_,i)=>i%3===1?1:0),3));g.setAttribute('bl',new T3.Float32BufferAttribute(a,4));g.setIndex(ix);const I=new Float32Array(MAXG*4);
 // tall and thick behind the road, tall again right in front, a few thin ones on the road itself
 for(let i=0;i<MAXG;i++){const r=seeded(i+.5),s=seeded(i+77.3),b=i%20;let z,k;if(b<11){z=-58-r*r*125;k=.8+s*.55}else if(b<18){z=60+r*48;k=.95+s*.6}else{z=-50+r*104;k=.34+s*.25}I[i*4]=seeded(i*1.7+9.1)*W;I[i*4+1]=z;I[i*4+2]=k;I[i*4+3]=seeded(i*3.3+2)}
 g.setAttribute('iA',new T3.InstancedBufferAttribute(I,4));g.instanceCount=0;
 gm=new T3.MeshStandardMaterial({roughness:.85,metalness:0,envMapIntensity:.25,side:T3.DoubleSide});gm.userData.u={...U,uH:{value:8},uB:{value:1},cT:{value:new T3.Color()},cR:{value:new T3.Color()},cG:{value:new T3.Color()},uG:{value:0},uSl:{value:1}};
 gm.onBeforeCompile=s=>{Object.assign(s.uniforms,gm.userData.u);s.vertexShader='attribute vec4 bl;attribute vec4 iA;uniform float uH;uniform float uB;uniform float uSl;varying vec4 vG;varying vec2 vH;varying float vC;\n'+bend+cloud+'\n'+s.vertexShader.replace('#include <begin_vertex>',`float gx=mod(iA.x-uFS+${W*.75}.,${W}.)-${W/2}.;vec3 root=vec3(gx,0.,iA.y);vec4 F=texture2D(tF,lfv(root));vec2 ps=(F.rg-.502)*2.*1.25;float heat=(F.a-.502)*2.,chr=smoothstep(.06,.3,heat),v=bl.z;
 float H=uH*iA.z*(1.-.72*F.b)*(1.-.62*chr),an=iA.w*6.283,ca=cos(an),sa=sin(an);vec2 b0=mat2(ca,sa,-sa,ca)*vec2(bl.x,bl.y)*uH*.42*iA.z;vec2 bd=gust(vec2(root.x+uFS,root.z))*uSl*(1.-.6*F.b)+ps+mat2(ca,sa,-sa,ca)*vec2(bl.w,0.)+vec2(F.b*.5*sin(an*3.),0.);bd=clamp(bd,-1.35,1.35);
 float L=length(bd),q=v*v*(1.4-.4*v);vec3 transformed=vec3(root.x+b0.x+(position.x-bl.x)*uB*3.4*iA.z+bd.x*H*q,position.y*H*(1.-.42*min(1.,L*L*.55)*v),root.z+b0.y+bd.y*H*q*.8);transformed.y*=step(.01,iA.z);vG=vec4(v,iA.w,chr,smoothstep(.34,.95,heat));vH=vec2(smoothstep(.05,.6,-heat),min(1.,length(ps)*1.3));vC=cld(vec2(root.x+uFS,root.z));`);
  s.fragmentShader='varying vec4 vG;varying vec2 vH;varying float vC;uniform vec3 cT;uniform vec3 cR;uniform vec3 cG;uniform float uG;\n'+s.fragmentShader.replace('#include <color_fragment>',`vec3 gc=mix(cR,cT*(.45+.8*vG.y),vG.x*vG.x*(.4+.6*vG.x));gc=mix(gc,vec3(.012,.009,.008),vG.z*.93);gc=mix(gc,vec3(.42,.58,.72),vH.x*(.35+.6*vG.x));diffuseColor.rgb*=gc*vC;`).replace('#include <normal_fragment_begin>','vec3 normal=normalize((viewMatrix*vec4(0.,1.,.25,0.)).xyz);vec3 geometryNormal=normal;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=cG*uG*vG.x*vG.x*(.10+1.25*vH.y)*(1.-vG.z)+vec3(1.,.30,.05)*vG.w*(.35+vG.x)*1.3;')};gm.customProgramCacheKey=()=>'grass';
 grass=new T3.Mesh(g,gm);grass.frustumCulled=false;grass.receiveShadow=true;R3.scene.add(grass);
 const q=new T3.BufferGeometry();q.setAttribute('position',new T3.Float32BufferAttribute([-.35,0,0,.35,0,0,-.22,2.2,0,.22,2.2,0,0,3.6,.3],3));q.setAttribute('normal',new T3.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));q.setIndex([0,1,2,1,3,2,2,3,4]);bits=new T3.InstancedMesh(q,new T3.MeshStandardMaterial({roughness:.9,side:T3.DoubleSide,envMapIntensity:.4}),110);bits.frustumCulled=false;bits.setColorAt(0,new T3.Color());bits.count=0;R3.scene.add(bits)};
const look=(r,tint)=>{K=KIND[r%15];reg=r;GV=r%15===11?.35:r%15===7?.3:1;U.uCl.value=[.5,.5,0,.42,.4,.46,.5,.2,.34,.5,.34,0,0,.5,.42][r%15];clear();if(!grass)mkGrass();const u=gm.userData.u,g=K.g,c=(h,k)=>new T3.Color(tint?tint(h):h).multiplyScalar(k);u.uH.value=g[1]*1.15;u.uB.value=g[2];u.cT.value.copy(c(g[3],.27));u.cR.value.copy(c(g[4],.20));u.uG.value=g[5]?1:0;if(g[5])u.cG.value.set(g[5]).multiplyScalar(.5);u.uSl.value=K.slow?1.5:1;grass.geometry.instanceCount=Math.round(Math.min(MAXG,g[0])*(low?.5:1))};
const m4=new T3.Matrix4(),q_=new T3.Quaternion(),e_=new T3.Euler(),v_=new T3.Vector3(),s_=new T3.Vector3(),col=new T3.Color();
const step=(t,dt,sc,lo)=>{T=t;dt=Math.min(dt,.05);if(lo!==low){low=lo;if(grass&&K)grass.geometry.instanceCount=Math.round(Math.min(MAXG,K.g[0])*(low?.5:1))}
 // land that has just come into view starts untouched
 if(last===null||Math.abs(sc-last)>W*.8)clear();else if(sc!==last){const a=Math.floor((last+W/2)/CX),b=Math.floor((sc+W/2)/CX);for(let i=a+1;i<=b;i++){const c=mod(i,NX);for(let j=0;j<NZ;j++){const k=j*NX+c;px[k]=pz[k]=vx[k]=vz[k]=cr[k]=ht[k]=0}}const a2=Math.floor(last+W/2),b2=Math.floor(sc+W/2);for(let i=a2+1;i<=b2;i++){const c=mod(i,PX);for(let j=0;j<PZ;j++)P[j*PX+c]=0}if(b2>a2)pDirty=true}
 last=scr=sc;
 for(let i=WV.length-1;i>=0;i--){const w=WV[i],u0=w.t/w.d;w.t+=dt;const u=Math.min(1,w.t/w.d),R=w.r*(1-(1-u)**2),n=Math.max(4,Math.round(R/7)),k=w.p*(1-u*.75)*dt*60;if(u0<.05)add(w.x-scr,w.z,w.r*.45,0,0,9*w.p,0,Math.min(1,.55*w.p),w.h);for(let j=0;j<n;j++){const a=j/n*6.283+i;add(w.x-scr+Math.cos(a)*R,w.z+Math.sin(a)*R*.8,11+R*.13,Math.cos(a)*1.5*k,Math.sin(a)*1.5*k,0,0,.22*w.p*(1-u))}if(u>=1)WV.splice(i,1)}
 const KS=(K?.slow?38:95)*dt,KD=Math.exp(-(K?.slow?2.6:5.2)*dt),C=Math.exp(-dt*.30),H=Math.exp(-dt*.5);
 const ld_=reg%15,HW=ld_===7||ld_===9?H**7:ld_===5||ld_===6?H**2.5:H; // water and snow put a fire out fast
 for(let j=0;j<NZ;j++){if(!row[j])continue;let live=0;for(let k=j*NX,e=k+NX;k<e;k++){let a=px[k],b=pz[k],c=vx[k],d=vz[k];if(a||b||c||d){c=(c-a*KS)*KD;d=(d-b*KS)*KD;a+=c*dt;b+=d*dt;if(a>1)a=1,c=0;else if(a<-1)a=-1,c=0;if(b>1)b=1,d=0;else if(b<-1)b=-1,d=0;if(Math.abs(a)+Math.abs(b)+(Math.abs(c)+Math.abs(d))*.05<.004)a=b=c=d=0;else live=1;px[k]=a;pz[k]=b;vx[k]=c;vz[k]=d}if(cr[k]){cr[k]*=C;if(cr[k]<.01)cr[k]=0;else live=1}if(ht[k]){ht[k]*=ht[k]>0?HW:H;if(Math.abs(ht[k])<.012)ht[k]=0;else live=1}const o=k*4;D[o]=128+a*127;D[o+1]=128+b*127;D[o+2]=cr[k]*255;D[o+3]=128+ht[k]*127}row[j]=live?255:row[j]>1?1:0}
 tF.needsUpdate=true;for(let n=0;n<5;n++){const j=pRow=(pRow+1)%PZ;for(let k=j*PX,e=k+PX;k<e;k++)if(P[k]){P[k]=P[k]>1?P[k]-(P[k]>90?2:1):0;pDirty=true}}if(pDirty){tP.needsUpdate=true;pDirty=false}
 U.uFS.value=mod(scr,W);U.uW.value=T%6283;
 for(let i=SPOT.length-1;i>=0;i--){const s=SPOT[i],x=s.x-scr;s.t+=dt;if(s.t>s.d||Math.abs(x)>230){SPOT.splice(i,1);continue}const a=Math.min(1,s.t*6,(s.d-s.t)*3);add(x,s.z,9,0,0,0,0,0,1.6*dt*a);FX3.film('flame',x,s.z+1,s.s*.55,s.s*(.5+.5*a),T*1.4+s.q,{raw:1,sm:.35,dz:4,al:a});if(s.gen<2&&!s.n&&s.t>.45){s.n=1;if(Math.random()<.6)spot(x+(Math.random()*.8+.2)*16,cl(s.z+(Math.random()-.5)*18,-120,100),s.s*.85,s.gen+1)}}
 if(bits){for(let i=BT.length-1;i>=0;i--)if((BT[i].t+=dt)>BT[i].d)BT.splice(i,1);BT.forEach((p,i)=>{const f=Math.exp(-(p.l?2.6:1.2)*dt);p.b=(p.b-(p.l?70:230)*GV*dt)*(p.l?f:1);p.a=p.a*f+(p.l?Math.sin(p.t*5+p.q)*50*dt:0);p.c*=f;p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;if(p.y<.3){p.y=.3;p.b=0;p.a*=.8;p.c*=.8}else p.rt=(p.rt||0)+dt;e_.set(p.q+(p.rt||0)*8,p.q*2,(p.rt||0)*6+p.q);m4.compose(v_.set(p.x-scr,p.y,p.z),q_.setFromEuler(e_),s_.setScalar(p.r*Math.min(1,(p.d-p.t)*4)));bits.setMatrixAt(i,m4);bits.setColorAt(i,col.set(p.k).multiplyScalar(.7))});bits.count=BT.length;bits.visible=BT.length>0;if(BT.length){bits.instanceMatrix.needsUpdate=true;bits.instanceColor.needsUpdate=true}}};
// reads the sheet at a place: [push x, push z, pressed, heat]
const at=(x,z)=>{const k=cl(Math.floor((z-Z0)/CZ),0,NZ-1)*NX+mod(Math.floor((x+scr)/CX),NX);return[px[k],pz[k],cr[k],ht[k]]};
const stir=(x,z)=>{const a=at(x,z);return Math.abs(a[0])+Math.abs(a[1])};
return{stir,add,wave,print,chip,spot,look,step,at,clear,U,bend,cloud,KIND,get k(){return K},W,Z0,ZL,get scr(){return scr}}})();
// every effect of every skill presses on the sheet by its shape and its colour, so nothing in the sky ever leaves the land untouched
(()=>{const F=FX3,EL=new Map(Object.entries(F.PAL).map(([k,v])=>[v,k])),HT={fire:1,lava:1.1,gold:.25,light:.15,bolt:.35,ice:-1,water:-.06,blood:.1},G=(x,y)=>R3.g2w(x,y,v),v=new THREE.Vector3();let n=0;const ok=()=>n++<70,dt=1/60,wrap=(k,f)=>{const o=F[k];F[k]=(...a)=>{o(...a);f(...a)}};
 const RAD={ring:1.6,shock:1.8,nova:1.3,burst:1.3,splat:1,cross:1.2,grasp:.8,thorn:.7,boom:1.6,cream:1.2,pillar:1,claw:1};
 wrap('film',(nm,x,y,h,s,u,o={})=>{if(o.raw||h-s*.8>16||(o.al??1)<.25||s<9||!ok())return;const e=EL.get(o.p||F.PAL.fire),q=HT[e]||0,p=G(x,y);if(RAD[nm]&&u<.55)LF.add(p.x,p.z,s*1.05,0,0,RAD[nm]*(1-u),0,.12,q*.10);else if(nm==='flame'||nm==='jet')LF.add(p.x,p.z,s*.75,0,0,.25,0,0,q*.045);else if(nm==='slash')LF.add(p.x,p.z,s,1.1*(1-u),0,.3)});
 wrap('tube',(x,y,h,r0,r1,H,P,o={})=>{if(h>20||(o.al??1)<.2||!ok())return;const p=G(x,y),r=Math.max(r0,r1)*1.5+8,q=HT[EL.get(P)]||0;if((o.md||0)===0)LF.add(p.x,p.z,r,0,0,-.35,2.1,.05,q*.04);else if(o.md===4)LF.add(p.x,p.z,r,1.4,0,.4,0,.2);else LF.add(p.x,p.z,r,0,0,.9,0,0,q*.04)});
 wrap('ball',(x,y,h,R,P,o={})=>{if(h-R>14||(o.al??1)<.2||!ok())return;const p=G(x,y);LF.add(p.x,p.z,R*1.5+8,0,0,o.md===3?-1.4:.8,o.md===3?1.2:0,0,(HT[EL.get(P)]||0)*.05)});
 const fl=F.flush;F.flush=t=>{n=0;fl(t)}})();
