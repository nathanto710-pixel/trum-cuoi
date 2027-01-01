// Trum Cuoi: drawing, touch, sound and saving. Content is in data.js, rules in core.js.
{
const $=id=>document.getElementById(id),KEY='trumcuoi.v1',VER='?v=20270101154957',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=n=>{n=Math.floor(n);if(n<1000)return''+n;let i=-1;while(n>=1000){n/=1000;i++}const u=i<4?['K','M','B','T'][i]:String.fromCharCode(97+Math.floor((i-4)/26)%26)+String.fromCharCode(97+(i-4)%26);return(n<10?n.toFixed(2):n<100?n.toFixed(1):Math.floor(n))+u};
const time=s=>{s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s/60)%60;return h?`${h} giờ ${m} phút`:m?`${m} phút`:`${s} giây`};
const src=f=>`art/${f}.png${VER}`;
// box: shrink the drawing to fit, otherwise use the scale s
const icon=(n,s=2,box=0)=>{const m=SPR.ents[n],[x,y]=Object.values(m.a)[0][0],W=SPR.size[m.f][0];if(box)s=Math.min(s,box/m.w,box/m.h);return`<span class="px" style="width:${(m.w*s).toFixed(1)}px;height:${(m.h*s).toFixed(1)}px;background-image:url(${src(m.f)});background-position:${(-x*s).toFixed(2)}px ${(-y*s).toFixed(2)}px;background-size:${W*s}px auto"></span>`};
document.querySelectorAll('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i,+e.dataset.s));
// ---------- saving: this browser first, then the account copy when there is one
let doc=null,cloudOk=false,bootT=0,lastCloud=0;
const readLocal=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}};
const first=readLocal();bootT=first?.t||0;
if(first?.v===1)try{localStorage.setItem(KEY+'.old',JSON.stringify(first))}catch{}
let g=new Game(first);
const save=cloud=>{g.s.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(g.s))}catch{}if(cloud&&doc&&cloudOk){lastCloud=Date.now();doc.set(JSON.parse(JSON.stringify(g.s))).catch(()=>{})}};
const adopt=o=>{g=new Game(o);corpses=[];parts=[];nums=[];skills();goneFor((Date.now()-(o.t||Date.now()))/1000);draw_(true)};
const pull=async()=>{if(!doc)return;try{const s=await doc.get(),o=s.exists?s.data():null;if(s.metadata?.fromCache&&!o)return;if(o&&(o.v===1||o.v===2)&&o.t>bootT&&o.play>g.s.play)adopt(JSON.parse(JSON.stringify(o)));cloudOk=true}catch{}};
(async()=>{try{const c=window.claude;if(!c?.use)return;const[db,user]=await Promise.all([c.use('db'),c.use('user')]);const id=db&&user&&await user.id();if(!id)return;doc=db.doc('data/users/'+id+'/save');await pull()}catch{}})();
// ---------- sound
let ac=null;
const wake=()=>{try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}};
const beep=(f,d=.08,v=.05,type='square',to=f)=>{if(!ac||!g.s.snd||document.hidden)return;const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,to),t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d)};
const tune=(a,gap=.09,v=.05)=>a.forEach((f,i)=>setTimeout(()=>f&&beep(f,.14,v,'square'),i*gap*1000));
// ---------- sheets load when first needed; tinted copies are made once
const sheets={};
const sheet=n=>{let s=sheets[n];if(!s){s=sheets[n]={img:new Image(),ok:false,t:{}};s.img.onload=()=>s.ok=true;s.img.src=src(n)}return s};
const TINT={white:['source-in','#fff'],dark:['source-atop','rgba(34,10,66,.78)'],mad:['source-atop','rgba(255,40,30,.34)']};
const tinted=(s,k)=>{if(!s.t[k]){const c=document.createElement('canvas');c.width=s.img.width;c.height=s.img.height;const x=c.getContext('2d');x.drawImage(s.img,0,0);x.globalCompositeOperation=TINT[k][0];x.fillStyle=TINT[k][1];x.fillRect(0,0,c.width,c.height);s.t[k]=c}return s.t[k]};
const bossSheet=k=>k&&BOSSES[k]&&SPR.ents[k]&&sheet(SPR.ents[k].f);
// ---------- canvas: GY is the line the hero stands on
const GY=158,cv=$('cv'),c=cv.getContext('2d'),V=240,TZ=1.35;
let k=1,vh=200,oy=0,shake=0,T=0,corpses=[],parts=[],nums=[],fx=[],flashT=0,intro=null,lunge=0,hop=[0,0,0];
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);if(!r.width)return;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);k=cv.width/V;vh=cv.height/k;oy=Math.round(vh-38-GY);c.imageSmoothingEnabled=false};
const ro=new ResizeObserver(size);ro.observe(cv);size();
const R=Math.round;
const spr=(n,a,i,x,y,o={})=>{const m=SPR.ents[n];if(!m)return;const s=sheet(m.f);if(!s.ok)return;const f=m.a[a]||m.a.idle||m.a.i,[sx,sy]=f[Math.max(0,i)%f.length],im=o.tint?tinted(s,o.tint):s.img;
 if(o.rot||o.sc||o.al!=null||o.flip){c.save();c.globalAlpha=o.al??1;c.translate(R(x*k),R((y+oy-(o.cy||0))*k));if(o.rot)c.rotate(o.rot);if(o.flip)c.scale(-1,1);const z=k*(o.sc||1);c.drawImage(im,sx,sy,m.w,m.h,-m.ox*z,(-m.oy+(o.cy||0))*z,m.w*z,m.h*z);c.restore()}else c.drawImage(im,sx,sy,m.w,m.h,R((x-m.ox)*k),R((y+oy-m.oy)*k),R(m.w*k),R(m.h*k))};
const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(R(x*k),R((y+oy)*k),Math.ceil(w*k),Math.ceil(h*k))};
const text=(s,x,y,z,col,al='center')=>{z*=TZ;c.font=`${R(z*k)}px VT323, monospace`;c.textAlign=al;c.lineJoin='round';c.lineWidth=Math.max(2,z*k*.2);c.strokeStyle='#170d20';c.strokeText(s,R(x*k),R((y+oy)*k));c.fillStyle=col;c.fillText(s,R(x*k),R((y+oy)*k))};
const ring=(x,y,r,w,col)=>{c.lineWidth=R(w*k);c.strokeStyle=col;c.beginPath();c.arc(R(x*k),R((y+oy)*k),Math.max(.1,r*k),0,7);c.stroke()};
const HX=()=>g.hx||HERO_X;
const reg=()=>g.mode==='dun'?DUNGEONS.find(d=>d.k===g.dk).r:regionOf(g.s.st),theme=()=>{if(g.mode==='trial')return 2;const q=stepOf(g.s.st);return q<=4?0:q<=7?1:2};
const puff=(x,y,n,cols,sp=40)=>{for(let i=0;i<n;i++){const a=Math.random()*6.3,v=sp*(.3+Math.random());parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,t:0,d:.35+Math.random()*.35,z:1+Math.random()*2,c:cols[i%cols.length]})}};
const atkFrame=(at,hit,end)=>at<hit?Math.min(2,Math.floor(at/hit*3)):Math.min(5,3+Math.floor((at-hit)/(end-hit)*3));
const bossEnt=f=>f.k==='bong'?'h'+Math.min(14,g.s.form+1):f.k;
function draw(dt){
 const ri=reg(),th=theme(),s=g.scroll,bs=sheet('bg'+(ri+1)),hero=g.form>0?(g.s.form>=13?'h14':'h13'):g.lookId();
 if($('load')&&bs.ok&&sheet('mobs').ok&&sheet(hero).ok&&sheet('ui').ok)$('load').remove();
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#2a1a3a';c.fillRect(0,0,cv.width,cv.height);
 if(shake>0&&!calm){shake-=dt;c.translate(R((Math.random()-.5)*5*k*Math.min(1,shake*5)),R((Math.random()-.5)*3*k*Math.min(1,shake*5)))}
 if(bs.ok){const B=SPR.bw,[sw,sh,sy]=SPR.strip[ri],tile=(y0,w,h,x,y)=>c.drawImage(bs.img,th*B,y0,w,h,R(x*k),R((y+oy)*k),Math.ceil(w*k)+1,Math.ceil(h*k));
  const up=oy-SPR.top;if(up>0)c.drawImage(bs.img,th*B,0,B,1,0,0,cv.width,Math.ceil(up*k)+1);
  for(let x=-((s*.06)%B);x<V;x+=B)tile(0,B,SPR.fh,x,-SPR.top);for(let x=-((s*.7)%sw);x<V;x+=sw)tile(SPR.fh+SPR.gh,sw,sh,x,sy);for(let x=-(s%B);x<V;x+=B)tile(SPR.fh,B,SPR.gh,x,128)}
 const sh=(x,y,w)=>{c.fillStyle='#00000044';c.fillRect(R((x-w)*k),R((y-1+oy)*k),R(w*2*k),R(2*k));c.fillRect(R((x-w+2)*k),R((y-2+oy)*k),R((w*2-4)*k),R(4*k))};
 const crowd=g.foes.filter(f=>f.hp>0&&f.x<V+80).sort((a,b)=>a.y-b.y);for(const f of crowd)sh(f.x,GY+f.y,f.boss?f.d.chief?17:26:9);sh(HX(),GY,g.form>0?16:11);
 for(const b of corpses){b.t+=dt;if(b.boss){const r=Math.min(1,b.t/.45);if(b.t<1.3||Math.floor(b.t*14)%2)spr(b.k,'idle',0,b.x+r*12,GY+b.ly+r*4,{rot:r*1.5,cy:b.cy*.5,sc:b.sc,tint:b.t<.14?'white':b.dark?'dark':0})}else{b.x+=b.sp*dt;b.y+=(b.vy+=330*dt)*dt;spr(b.k,'idle',0,b.x,Math.min(GY+b.ly,b.y),{rot:b.t*9,cy:14,tint:b.t<.06?'white':0})}}
 corpses=corpses.filter(b=>b.t<(b.boss?2:.7));
 const foe=f=>{const fy=GY+f.y,n=f.boss?bossEnt(f):f.k,o={};if(f.d.chief)o.sc=1.85;if(f.k==='bong'){o.flip=1;o.tint='dark';o.sc=1}let a=f.anim,i;if(a==='atk'){i=atkFrame(f.at,f.boss?f.w:.42,f.boss?f.w+.7:.85);if(f.k==='cung'&&i>2)i=5}else i=Math.floor((T+f.id*.3)*6)%6;if(a==='idle'&&f.sd>0)i=2,a='atk';
  const jit=!calm&&(f.stun>0||f.sd>0)?Math.sin(T*50)*(f.sd>0?1.6:1):0,x=f.x+jit;if(f.boss&&f.mad&&!o.tint&&Math.sin(T*9)>0)o.tint='mad';if(f.boss&&f.vul>0&&!calm)o.al=.72+.28*Math.sin(T*20);spr(n,a,i,x,fy,o);if(f.fl>0)spr(n,a,i,x,fy,{...o,tint:'white',al:.75});
  const ht=f.boss?(f.d.chief?SPR.ents[f.k].oy*1.85:f.k==='bong'?60:Math.min(96,SPR.ents[n].oy)):SPR.ents[f.k].oy;
  if(f.stun>0)for(let q=0;q<3;q++)spr('star','i',0,x+Math.cos(T*6+q*2.1)*(f.boss?18:11),fy-ht+4+Math.sin(T*6+q*2.1)*3,{sc:f.boss?.55:.35});
  if(!f.boss&&f.hp<f.max){rect(x-9,fy-ht-7,18,4,'#170d20');rect(x-8,fy-ht-6,16*Math.max(0,f.hp/f.max),2,'#ee3b48')}
  if(f.sd>0){const r=34+Math.sin(T*12)*2,cy=fy-Math.min(44,ht*.5);ring(x,cy,r+2,5,'#170d20');ring(x,cy,r+2,3,'#7fe9ff');ring(x,cy,r-3,1,'#ffffff')}};
 // helpers stand behind the hero
 g.s.team.slice(0,g.petSlots()).forEach((n,i)=>{hop[i]=Math.max(0,hop[i]-dt);const h=hop[i]>0?Math.sin(hop[i]/.35*3.14):0,px=HX()-(HX()>HERO_X?36:26)-i*17+h*26,py=GY+[-13,12,-2][i];if(!SPR.ents[n])return;sh(px,py,6);spr(n,h>.2?'atk':'idle',h>.2?3:Math.floor((T+i)*7)%6,px,py-h*9,{flip:1,sc:.68})});
 for(const f of crowd)if(f.y<0)foe(f);
 const hx=HX();let a=g.anim,i=0;
 if(g.state==='dead')spr(hero,'idle',0,hx-Math.min(8,(1.5-g.deadT)*20),GY,{rot:-Math.min(1.5,(1.5-g.deadT)*5),cy:6});
 else{if(a==='atk')i=atkFrame(g.at,.475/g.spd(),.95/g.spd());else i=Math.floor(T*(a==='run'?12:6))%6;const gone=lunge>0?Math.sin(lunge/.35*3.14)*80:0;spr(hero,a,i,hx+gone,GY);if(g.hurtT>.09)spr(hero,a,i,hx+gone,GY,{tint:'white',al:.7});
  if(g.guardT>0){c.strokeStyle='#fff';c.lineWidth=R(2*k);c.beginPath();c.arc(R((hx+4)*k),R((GY-18+oy)*k),R(24*k),-1.2,1.2);c.stroke();c.strokeStyle='#7fd0ff';c.beginPath();c.arc(R((hx+2)*k),R((GY-18+oy)*k),R(24*k),-1.1,1.1);c.stroke()}
  if(g.ward>0)ring(hx,GY-24,30+Math.sin(T*8)*1.5,2,'#fff0a0');if(g.poison>0&&Math.random()<.15)parts.push({x:hx-8+Math.random()*16,y:GY-20-Math.random()*16,vx:0,vy:-26,t:0,d:.6,z:2,c:'#a0e85a'})}
 for(const f of crowd)if(f.y>=0)foe(f);
 for(const b of g.shots)spr(b.k||'arrow','i',0,b.x,GY+b.y-19);
 for(const f of fx){f.t+=dt;f.draw(f.t/f.d)}fx=fx.filter(f=>f.t<f.d);
 for(const p of parts){p.t+=dt;if(p.coin){const u=p.t/p.d;if(u<.5){p.vy+=300*dt;p.x+=p.vx*dt;p.y=Math.min(p.gy-5,p.y+p.vy*dt)}else{const w=(u-.5)*2;p.x+=(HX()-p.x)*w*.35;p.y+=(GY-20-p.y)*w*.35}spr(p.coin,'i',p.coin==='coin'?Math.floor(T*14+p.z)%4:0,p.x,p.y,p.coin==='coin'?{}:{sc:p.zz||.8})}else if(p.feather){p.vy+=130*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;spr('feather','i',0,p.x,p.y)}else{p.vy+=160*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;rect(p.x,p.y,p.z,p.z,p.c)}}
 parts=parts.filter(p=>p.t<p.d);
 for(const q of nums){q.t+=dt;const u=q.t/q.d;text(q.s,q.x,q.y-18*(1-(1-u)**2),q.z,q.c)}nums=nums.filter(q=>q.t<q.d);
 if((potT+=dt)>.45&&pot>=1){num('+'+fmt(pot),HX()-6,GY-46,'#ffd23e',10,.8);pot=0;potT=0}
 const b=g.boss();
 if(comboT>0){comboT-=dt;if(combo>=5&&!b)text(combo+' liên tiếp',V-6,GY-88,12,combo>=50?'#ff8a3c':combo>=20?'#ffd23e':'#fff','right')}else combo=0;
 if(b){const by=GY+b.y;
  if(b.anim==='atk'&&!b.hit){const u=b.at/b.w,now=b.w-b.at<.43,r=46-32*u;ring(b.x-6,GY-42,r,now?5:3.5,'#170d20');ring(b.x-6,GY-42,r,now?3:1.8,now?'#fff':'#ff5a4a');text(now?'CHẠM!':b.combo>1?'Liên hoàn!':'Sắp đánh...',b.x-6,GY-38,now?18:12,now?'#fff':'#ffb0a0')}
  if(b.sd>0){const x0=V/2-62,y0=GY+12;rect(x0-2,y0-2,128,14,'#170d20');rect(x0,y0,124,10,'#3a2452');rect(x0,y0,124*b.sd/b.sdMax,10,'#7fe9ff');rect(x0,y0+12,124*b.chT/b.chMax,3,'#ff5a4a');text('CHẠM LIÊN TỤC ĐỂ PHÁ!',V/2,y0-5,13,Math.sin(T*14)>0?'#fff':'#ffe45a')}
  if(b.wk)b.wk.forEach((p,i)=>{if(p.hit)return;const x=b.x+p.x,y=by+p.y,r=9+Math.sin(T*9+i*2)*1.6;ring(x,y,r,5,'#170d20');ring(x,y,r,2.6,'#ffe45a');rect(x-2.5,y-2.5,5,5,'#ff3a5a');rect(x-1.5,y-1.5,2,2,'#fff')})}
 if(intro){intro.t+=dt;const u=intro.t/intro.d,w=Math.min(1,u*6)*(u>.85?(1-u)/.15:1),y=GY-70;c.fillStyle='#170d20e6';c.fillRect(0,R((y-20*w+oy)*k),cv.width,R(44*w*k));if(w>.6){const dx=(1-Math.min(1,u*5))*80;text(intro.n,V/2+dx,y+4,19,'#ffc531');if(intro.s)text(intro.s,V/2-dx,y+17,11,'#fff')}if(u>=1)intro=null}
 if(flashT>0){flashT-=dt;c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(255,255,255,${calm?.2:Math.min(.8,flashT*2.2)})`;c.fillRect(0,0,cv.width,cv.height)}
}
// ---------- what the rules report
let shown=0,ouch=0,ouchT=0,nq=0,pot=0,potT=0,combo=0,comboT=0,lastPing=0,popT=0,told=g.s.n.guard>0;
const num=(s,x,y,c,z=13,d=.75)=>{nums.push({s,x,y,c,z,d,t:0});if(nums.length>26)nums.shift()};
const wait=[],pop=(...a)=>{if(popT>0){if(wait.length<6)wait.push(a)}else show(...a)},next=()=>{popT=0;$('pop').hidden=true;if(wait.length)show(...wait.shift())};
const show=(h,p,img='',sec=2.4,btn='')=>{const e=$('pop');e.innerHTML=`${img}<h2>${h}</h2><p>${p}</p>${btn?`<button class="go" id="ok">${btn}</button>`:''}`;e.hidden=false;e.classList.toggle('full',!!btn);popT=btn?1e9:sec;if(btn)$('ok').onclick=()=>{wake();next()}};
const FX={
 wave(){shake=.4;fx.push({t:0,d:.5,draw:u=>{for(const ly of LANES)for(let i=0;i<13;i++){const x=HX()+10+i*14+ly*.4,h=Math.max(0,Math.sin(Math.min(1,Math.max(0,u*2.4-i*.09))*3.14))*20;rect(x,GY+ly-h,8,h,'#c98a4a');rect(x+2,GY+ly-h,3,h*.6,'#ffe0a0')}}});beep(90,.3,.09,'sawtooth',40)},
 dash(){lunge=.35;shake=.25;fx.push({t:0,d:.35,draw:u=>spr('s1','i',0,HX()+u*170,GY-10,{sc:3,al:1-u*.6})});beep(160,.28,.08,'sawtooth',420)},
 beam(v){flashT=.22;shake=.3;fx.push({t:0,d:.6,draw:u=>{for(const q of v.at){const w=(q.b?30:9)*(1-u);rect(q.x-w/2-2,-120,w+4,120+GY+q.y,'#ffc94a');rect(q.x-w/2,-120,w,120+GY+q.y,'#fffbe0')}}});tune([660,880,1175,1568],.05)},
 claw(v){shake=.25;const q=v.at[0];fx.push({t:0,d:.35,draw:u=>{for(let i=0;i<4;i++)for(let j=0;j<16;j++){if(j/16>u*2)break;rect(q.x-16+i*13-j*1.1,GY-58+j*4.2,3.4*(1-u)+1,5,j%3?'#fff':'#ffb060')}}});beep(900,.16,.06,'sawtooth',180)},
 root(v){shake=.3;fx.push({t:0,d:.9,draw:u=>{const h=Math.min(1,u*4)*(u>.7?(1-u)/.3:1);for(const q of v.at)spr('s4','i',0,q.x,GY+q.y-2,{sc:(q.b?2.4:1.15)*h+.01})}});beep(110,.35,.08,'triangle',60)},
 web(v){fx.push({t:0,d:1.1,draw:u=>{for(const q of v.at)spr('s5','i',0,q.x,GY+q.y-14,{sc:(q.b?2.6:1.05)*Math.min(1,u*5),al:u>.6?(1-u)/.4:.95})}});beep(700,.2,.05,'triangle',300)},
 crystal(v){shake=.35;fx.push({t:0,d:.8,draw:u=>{for(let i=0;i<9;i++){const z=Math.min(1,Math.max(0,u*5-i*.35))*(u>.75?(1-u)*4:1);if(z>0)spr('s6','i',0,HX()+28+i*22,GY+LANES[i%4],{sc:1.7*z,cy:-6})}}});tune([880,1175,1480],.05)},
 bite(v){const q=v.at[0];shake=.3;fx.push({t:0,d:.45,draw:u=>spr('s7','i',0,q.x,GY+q.y-26,{sc:4.4*(1.2-Math.abs(u-.4)),al:1-u*.5,rot:u*2})});beep(70,.3,.1,'sawtooth',140)},
 judge(v){flashT=.15;fx.push({t:0,d:.7,draw:u=>{for(const q of v.at){const y=Math.min(0,-70+u*190);spr('s8','i',0,q.x,GY+q.y-12+y,{sc:q.b?2.6:1.2,al:u>.7?(1-u)/.3:1})}}});tune([330,220,110],.08)},
 fire(){shake=.3;fx.push({t:0,d:2.8,draw:u=>{for(let i=0;i<16;i++){const p=(T*1.6+i/16)%1,x=HX()+16+p*190,w=6+p*26;if(u>.9&&p<(u-.9)*10)continue;rect(x,GY-22-w*.5+Math.sin(T*18+i*2)*w*.35,w*.6,w,['#fff0a0','#ffb02e','#ff6a2a','#d8323a'][Math.min(3,Math.floor(p*4))])}}});beep(140,.8,.06,'sawtooth',90)},
 king(){flashT=.25;shake=.45;fx.push({t:0,d:.45,draw:u=>{for(let i=0;i<30;i++){const a=-1.25+i*.085,x=HX()+Math.cos(a)*150*Math.min(1,u*3),y=GY-10+Math.sin(a)*78;rect(x,y,9*(1-u),7*(1-u),i%3?'#fff3b0':'#ff8a4a')}}});tune([523,784,1046,1568],.05)},
 snow(){fx.push({t:0,d:2.2,draw:u=>{for(let i=0;i<34;i++){const x=(i*53+T*-260)%260,y=((i*37+T*190)%150);rect(V-((x+520)%260)+20,GY-110+y,i%4?2:5,i%4?2:5,i%3?'#fff':'#9fe4ff')}}});beep(1200,.5,.03,'triangle',500)},
 stomp(){shake=.8;fx.push({t:0,d:1,draw:u=>{for(let i=0;i<3;i++)spr('mamut','atk',3+Math.floor(T*9+i)%3,-70+u*420-i*46,GY+LANES[i]+4,{flip:1,sc:.8})}});bossSheet('mamut');beep(60,.9,.1,'sawtooth',45)},
 wings(){flashT=.3;fx.push({t:0,d:1,draw:u=>spr('s13','i',0,HX(),GY-30,{sc:2+u*2,al:1-u})});tune([784,988,1175,1568],.07)},
 sun(){flashT=.5;shake=.9;fx.push({t:0,d:1,draw:u=>{const r=u*190;ring(V*.62,GY-34,r,14*(1-u)+1,'#ffb02e');ring(V*.62,GY-34,r*.8,8*(1-u)+1,'#fff3a0');spr('s14','i',0,V*.62,GY-34,{sc:5*(1-u)+.1,rot:u*3})}});beep(50,1,.12,'sawtooth',30)}};
const on={
 dmg(v){const B=v.boss;if(B||shown<3){num(fmt(Math.max(1,v.d)),v.x+(B?-12+Math.random()*24:shown*5),B?GY-56-(nq=(nq+1)%3)*10:GY+v.y-SPR.ents[v.k].oy*.9-shown*3,v.shield?'#7fe9ff':v.crit?'#ffd23e':'#fff',B?(v.crit?15:12):v.crit?12:9,.5)}if(shown<5)fx.push({t:0,d:.14,draw:u=>spr('star','i',0,v.x-6,GY+v.y-12,{sc:.25+u*.35})});if(!shown)beep(v.crit?300:190,.06,.03,'square',90);shown++;if(v.crit&&B)shake=Math.max(shake,.08)},
 block(v){num('ĐỠ',v.x,GY+v.y-42,'#9fd4ff',9,.5)},revive(v){num('ĐỨNG DẬY!',v.x,GY+v.y-40,'#8df07a',10,.8)},
 kill(v){const f=v.f,B=f.boss;if(B&&f.k!=='bong'&&!f.chief)for(let i=0;i<9;i++)parts.push({coin:['c_gem','c_stone','c_soul','c_book'][i%4],gy:GY+f.y,x:f.x,y:GY-30,vx:(Math.random()-.5)*130,vy:-120-Math.random()*90,t:0,d:1.3+i*.04,z:i,zz:1});
  corpses.push({k:f.k==='bong'?'h'+Math.min(14,g.s.form+1):f.k,dark:f.k==='bong',sc:f.chief?1.85:1,x:f.x,ly:f.y,y:GY+f.y-4,vy:-130-Math.random()*70,sp:70+Math.random()*80,t:0,boss:B,cy:SPR.ents[f.k]?.oy||50});if(corpses.length>24)corpses.shift();puff(f.x,GY+f.y-14,B?26:5,['#fff','#ffe9a0','#cfd6ea'],B?80:45);
  if(f.k==='ga'||f.k==='vuaga')for(let i=0;i<(B?14:2);i++)parts.push({feather:1,x:f.x,y:GY+f.y-16,vx:(Math.random()-.4)*80,vy:-70-Math.random()*60,t:0,d:.9});for(let i=0;i<(B?14:1);i++)parts.push({coin:'coin',gy:GY+f.y,x:f.x,y:GY+f.y-14,vx:(Math.random()-.3)*70,vy:-90-Math.random()*60,t:0,d:.95+i*.03,z:i});if(parts.length>170)parts.splice(0,parts.length-170);pot+=v.g;combo++;comboT=2.2;if(T-lastPing>.05){lastPing=T;beep(480+Math.min(12,combo%13)*40,.06,.025,'square',900)}if(B){shake=.5;flashT=.35;tune([392,523,659,784])}},
 soul(v){if(Math.random()<.5)parts.push({coin:'c_soul',gy:GY+v.y,x:v.x,y:GY+v.y-16,vx:10,vy:-80,t:0,d:1.1,z:0})},
 hurt(v){if(v.soft)return;ouch+=v.d;if(T-ouchT>.3){ouchT=T;num('-'+fmt(Math.max(1,ouch)),HX()-20,GY-32,'#ff7a6a',11);ouch=0;beep(120,.1,.04,'sawtooth',60)}},
 ward(){num('MIỄN',HX(),GY-50,'#fff0a0',11,.5)},
 slam(){shake=.35;fx.push({t:0,d:.35,draw:u=>{for(const d of[-1,1])for(let i=0;i<3;i++)rect(HX()+30+d*u*(26+i*9),GY-8*(1-u),4,8*(1-u),'#ffe9c0')}});beep(80,.25,.08,'sawtooth',35)},
 wind(){beep(240,.3,.03,'triangle',420);if(!told)num('Vòng trắng thì chạm!',V/2,GY+28,'#fff',13,1.5)},
 charge(){shake=.2;tune([196,233,277,330],.1,.04)},boom(){flashT=.4;shake=.8;num('KHÔNG KỊP PHÁ!',V/2,GY-66,'#ff5a4a',17,1.3);beep(45,.7,.12,'sawtooth',25)},
 weakOn(){num('Chạm vào điểm yếu!',V/2,GY+28,'#ffe45a',13,1.6);beep(880,.15,.04,'triangle',1200)},
 weak(v){puff(v.x,GY+v.y,10,['#fff','#ffe45a','#ff3a5a'],80);shake=.15;tune([988-v.n*120,1318-v.n*120],.05)},
 tap(v){puff(v.x-10+Math.random()*20,GY+v.y-30-Math.random()*30,4,['#fff','#7fe9ff'],70);beep(600+Math.random()*200,.04,.03)},
 down(v){flashT=.25;shake=.4;num(v.t==='break'?'PHÁ THẾ!':'GỤC XUỐNG!',V/2,GY-66,'#7fe9ff',23,1.3);puff(v.x,GY-36,24,['#fff','#7fe9ff'],120);tune([659,988,1318,1760],.06)},
 mad(v){shake=.4;num('NỔI ĐIÊN!',V/2,GY-66,'#ff5a4a',20,1.2);tune([220,208,196,185],.08)},adds(){num('Gọi thêm lính!',V/2,GY-62,'#ffb0a0',14,1.2);beep(330,.2,.04)},
 guard(v){told=true;num(v.self?'PHẢN XẠ!':'ĐỠ ĐÚNG LÚC!',V/2,GY-70,'#7fe9ff',20,1.1);flashT=.14;shake=.2;puff(HX()+22,GY-22,16,['#fff','#7fe9ff'],90);tune([880,1320],.06)},
 guardUp(){beep(500,.05,.02,'triangle',700)},pet(v){hop[v.i]=.35},
 skill(v){FX[SKILLS[v.i].k](v);num(SKILLS[v.i].n,V/2,GY-66,'#ffe98a',18,1)},tick(){shake=Math.max(shake,.1)},
 form(v){flashT=.35;puff(HX(),GY-30,26,['#ffc23c','#ff7a2a','#d8323a'],110);if(v.on){shake=.4;num('HÓA QUỶ!',V/2,GY-66,'#ff8a3c',28,1.3);tune([196,262,330,523],.07)}},
 lvup(v){num('Lên Lv.'+v.lv,HX()+4,GY-58,'#8ff0ff',13,1);beep(784,.12,.03,'square',1046)},
 evo(v){flashT=.5;pop('Lên dạng mới!',`Giờ là ${EVO[v.e][0]}. Sức đánh và máu nhân ${(EVO_MUL[v.e]/EVO_MUL[v.e-1]).toFixed(2).replace(/0$/,'')} lần.`,icon('p'+v.e,2.4,150),3.4);tune([392,494,587,784,988],.1)},
 steal(v){pop('Cướp được chiêu!',`${SKILLS[v.i].n}: ${SKILLS[v.i].d.toLowerCase()}.`,icon('s'+v.i,3,80),3);skills()},
 recruit(v){pop('Thu nhận đệ tử!',`${MOBS[v.k].n} giờ đi theo và đánh giúp.`,icon(v.k,2.4,110),2.6);tune([523,659,784],.08)},star(v){num(`${MOBS[v.k].n} lên ${v.z} sao`,V/2,GY-58,'#ffd23e',13,1.4)},
 gear(v){const it=v.it,G=GEAR.find(x=>x.k===it.k);num(`${G.n} ${RARE[it.r]}`,V/2,GY-50,['#fff','#8df07a','#7fd0ff','#e6a0ff','#ffc531','#ff8a80','#ffb0f4'][it.r],13,1.3);parts.push({coin:'chest',gy:GY,x:HX()+70,y:GY-20,vx:0,vy:-90,t:0,d:1.2,z:0,zz:.9});beep(980,.1,.03,'triangle',1400)},
 merge(v){tune([659,784,988,1318],.06)},
 lose(v){const L=v.left>0&&v.left<1?` Boss còn ${Math.ceil(v.left*100)}% máu.`:'';pop(v.why==='gio'?'Hết giờ!':'Gục rồi!',v.mode==='stage'?`Lùi lại cày thêm rồi tự đánh lại.${L}`:`Nâng thêm rồi thử lại.${L}`,'',1.5);tune([330,262,196],.12)},
 clear(v){if(v.boss)num(`+${v.g} ngọc`,V/2,GY-40,'#ff9ad4',14,1.6)},
 won(){pop('Lật đổ cả trời!',`Nhóc quỷ cầm gậy khô ngày nào vừa hạ Thần Mặt Trời sau ${time(g.s.play)}. Thế giới giờ khó hơn, có thêm sao, và vẫn còn nhiều thứ để cày.`,icon('mattroi',1.2,150),0,'Đánh tiếp')},
 dun(v){intro={t:0,d:1.6,n:DUNGEONS.find(d=>d.k===v.k).n,s:`Tầng ${g.s.dun[v.k]+1}, dọn sạch trong 60 giây`}},dunwin(v){const d=DUNGEONS.find(d=>d.k===v.k);pop('Qua tầng '+v.f+'!',`Nhận ${fmt(v.p)} ${d.t}.`,icon(d.i,4,70),2.2);tune([523,659,784,1046],.08)},
 trial(v){intro={t:0,d:1.9,n:'Bóng của chính mình',s:'Hạ nó để thành '+EVO[v.e][0]}},rebirth(v){flashT=.8;pop('Chuyển sinh!',`Nhận ${v.c} ma hạch. Từ giờ mọi sức mạnh nhân thêm 1,4 lần.`,icon('c_core',5,80),0,'Đi lại từ đầu, mạnh hơn');skills()},
 boss(v){if(g.mode!=='trial')intro={t:0,d:v.chief?1.1:1.9,n:v.n,s:v.chief?'':v.t};tune(v.chief?[196,185]:[196,0,185,0,196,233],.11);if(!v.chief)shake=.4},
 stage(v){sheet('bg'+(regionOf(v.n)+1));bossSheet(bossAt(v.n));bossSheet(bossAt(v.n+1));if(stepOf(v.n)===1&&v.n>g.s.best&&v.n>1)intro={t:0,d:2.2,n:`Vùng ${regionOf(v.n)+1}: ${REGIONS[regionOf(v.n)].n}`,s:tourOf(v.n)?'Khó hơn lần trước nhiều':'Vùng đất mới'}}
};
function goneFor(sec){const r=g.away(sec);if(r)pop('Quỷ vẫn cày',`Vắng ${time(r.sec)}: nhặt ${fmt(r.g)} vàng${r.so?`, ${fmt(r.so)} linh hồn`:''}${r.lv?`, lên ${r.lv} level`:''}.`,icon('i_gold',4,70),0,'Nhận')}
// ---------- panel
const A=(act,label,ok,cls='buy')=>`<button class="${cls} ${ok?'':'no'}" data-act="${act}">${label}</button>`;
const cur=(i,n)=>`<span class="cur">${icon(i,1.8,24)}${fmt(n)}</span>`,price=(i,n)=>`${icon(i,1.5,20)}${fmt(n)}`;
const meter=(v,m)=>`<div class="meter"><i style="width:${Math.min(100,v/m*100).toFixed(0)}%"></i></div>`;
const today=()=>{const d=new Date();return`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
let many=1,selSk=-1,selG='w',mapR=null;
const lockRow=(t)=>`<div class="row"><span class="ic">${icon('lock',2.4,30)}</span><div class="tx"><h2>Chưa mở</h2><p>${t}</p></div></div>`;
const V_={
 stat(){const s=g.s,val={atk:fmt(g.atk()),hp:fmt(g.maxhp()),reg:fmt(g.reg())+'/giây',spd:UPS.spd.v(s.up.spd).toFixed(2)+' lần',crit:UPS.crit.v(s.up.crit)+'%',cdmg:Math.round(g.cdmg()*100)+'%',gold:'+'+UPS.gold.v(s.up.gold)+'%'};
  return`<div class="top"><span>Sức mạnh <span style="color:var(--gold)">${fmt(g.power())}</span></span><span class="seg">${[1,10,100].map(n=>`<button data-act="many:${n}" class="${n===many?'on':''}">x${n}</button>`).join('')}</span></div>`+Object.entries(UPS).map(([k,u])=>{const l=s.up[k],mx=u.max&&l>=u.max,n=Math.min(many,u.max?u.max-l:many);return`<div class="row"><span class="ic">${icon(k==='cdmg'?'cdmg':'i_'+k,2.6,34)}</span><div class="tx"><h2>${u.n}${l?' +'+l:''}</h2><p>${val[k]}</p></div>${mx?'<span class="buy no">Tối đa</span>':A('up:'+k,price('i_gold',g.cost(k,n)),s.gold>=g.cost(k))}</div>`}).join('')},
 soul(){const s=g.s;if(s.top<3)return lockRow('Hạ Vua Gà ở ải 1-3 để quái bắt đầu rớt linh hồn');return`<div class="top"><span class="hint">Quái rớt linh hồn. Nâng ở đây là giữ mãi, kể cả khi chuyển sinh.</span>${cur('c_soul',s.soulc)}</div>`+SOULS.map(q=>{const l=s.soul[q.k]||0,mx=q.max&&l>=q.max;return`<div class="row"><span class="ic">${icon({atk:'i_atk',hp:'i_hp',boss:'i_rage',skill:'s2',cdmg:'cdmg',gold:'i_gold',exp:'c_book',rage:'s9',guard:'g_a2',away:'chest'}[q.k],2.4,34)}</span><div class="tx"><h2>${q.n}${l?' '+l:''}</h2><p>+${l*q.v}% ${q.t}, kế tiếp +${(l+1)*q.v}%</p></div>${mx?'<span class="buy no">Tối đa</span>':A('soul:'+q.k,price('c_soul',g.soulCost(q.k)),s.soulc>=g.soulCost(q.k))}</div>`}).join('')},
 core(){const s=g.s;if(!s.reb)return lockRow('Chuyển sinh lần đầu ở mục Phiêu lưu để có ma hạch');return`<div class="top"><span class="hint">Ma hạch từ chuyển sinh. Mỗi viên tăng một ấn.</span>${cur('c_core',s.core)}</div>`+CORES.map(q=>{const l=s.cores[q.k]||0;return`<div class="row"><span class="ic">${icon('c_core',2.6,32)}</span><div class="tx"><h2>${q.n}${l?' '+l:''}</h2><p>${q.k==='start'?`Bắt đầu từ ải thứ ${l*2+1}`:`+${l*q.v}% ${q.t}`}</p></div>${q.max&&l>=q.max?'<span class="buy no">Tối đa</span>':A('core:'+q.k,price('c_core',1),s.core>0)}</div>`}).join('')},
 evo(){const s=g.s,e=s.form,nx=EVO[e+1],ok=g.canTrial();return`<div class="hero"><div class="pic">${icon('p'+e,2,110)}</div><div class="tx"><h2 style="font-size:28px">${EVO[e][0]}</h2><p style="font-size:20px">${nx?(nx[1]?`Dạng kế: ${nx[0]} ở Lv.${nx[1]}`:`Dạng kế: ${nx[0]} sau ${nx[2]} lần chuyển sinh`):'Dạng cao nhất'}</p>${nx?(nx[1]?meter(s.lv,nx[1]):meter(s.reb,nx[2])):''}${nx?`<div style="margin-top:7px">${A('trial','Thử thách',ok,'go')}</div>`:''}</div></div><p class="hint">Đủ level thì đấu với bóng của chính mình. Thắng là lên dạng, mạnh hơn hẳn và chém trúng nhiều quái hơn.</p><div class="grid g3">${EVO.map(([n,l,rb],i)=>`<div class="cell tall ${i===e?'sel':''} ${i>e?'far':''}">${icon('p'+i,1.5,84)}<span style="margin-top:4px">${n}</span><span style="color:var(--gold)">${l?'Lv.'+l:`Chuyển sinh ${rb}`}</span></div>`).join('')}</div>`},
 cos(){const s=g.s;return`<div class="top"><span class="hint">Mua một lần, cộng chỉ số mãi mãi dù có mặc hay không.</span>${cur('c_gem',s.gem)}</div><div class="grid g3">${COSTUMES.map((q,i)=>{const own=s.cos.includes(i),w=s.look===100+i;return`<button class="cell tall ${w?'sel':''}" data-act="cos:${i}">${icon('q'+i,1.7,66)}<span style="margin-top:3px">${q.n}</span><span class="r2" style="font-size:17px">+${q.v}% ${q.t}</span><span style="color:var(--gold)">${w?'Đang mặc':own?'Mặc':icon('c_gem',1.2,15)+' '+q.c}</span></button>`}).join('')}</div><p class="hint">Hoặc mặc lại dạng cũ:</p><div class="grid">${EVO.slice(0,s.form+1).map((q,i)=>{const w=g.lookId()==='h'+i;return`<button class="cell ${w?'sel':''}" style="height:76px" data-act="look:${i}">${icon('p'+i,1.1,64)}</button>`}).join('')}</div>`},
 pet(){const s=g.s;return`<p class="hint">Hạ ${PET_AT[0]} con cùng loại thì nó theo làm đệ tử. Hạ càng nhiều càng lên sao. Mang được ${g.petSlots()} con${g.petSlots()<3?`, lên ${EVO[s.form<3?3:6][0]} mở thêm chỗ`:''}.</p><div class="grid g3">${REGIONS.flatMap(r=>r.m).map(k=>{const n=s.kills[k]||0,z=stars(n),on=s.team.includes(k),nx=PET_AT[z];return`<button class="cell tall ${on?'sel':''} ${z?'':'far'}" data-act="pet:${k}" ${z?'':'disabled'}>${icon(k,1.3,62)}<span style="margin-top:3px">${n?MOBS[k].n:'???'}</span><span style="color:var(--gold)">${z?'★'.repeat(z):`${n}/${PET_AT[0]}`}</span><span style="font-size:17px">${z?on?'Đang đi theo':nx?`${fmt(n)}/${fmt(nx)}`:'Tối đa':''}</span></button>`}).join('')}</div>`},
 gear(){const s=g.s,G=GEAR.find(x=>x.k===selG),b=g.bestOf(selG),c2=g.enhCost(selG);return`<div class="top"><span class="hint">Tự mặc món tốt nhất. 5 món giống nhau ghép lên bậc.</span>${cur('c_stone',s.stone)}</div><div class="grid" style="grid-template-columns:repeat(6,1fr)">${GEAR.map(q=>{const r=g.bestOf(q.k);return`<button class="cell ${q.k===selG?'sel':''} ${g.canMerge(q.k)||r>=0&&s.stone>=g.enhCost(q.k)?'dot':''}" data-act="selg:${q.k}">${r>=0?icon(`g_${q.k}${r}`,2.2,34):icon(`g_${q.k}0`,2.2,34).replace('class="px"','class="px"')}<span class="cnt">${r>=0?'+'+s.glv[q.k]:''}</span></button>`}).join('')}</div>
   <div class="row ${b>=0?'b'+b:''}"><span class="ic">${icon(`g_${selG}${Math.max(0,b)}`,2.6,36)}</span><div class="tx"><h2 class="r${Math.max(0,b)}">${b>=0?`${G.n} ${RARE[b]} +${s.glv[selG]}`:G.n+': chưa có'}</h2><p>${b>=0?`+${fmt(g.gearVal(G,b))}% ${G.t}`:`Tăng ${G.t}. Rớt từ boss hoặc mở rương`}</p></div>${b>=0?A('enh:'+selG,price('c_stone',c2),s.stone>=c2):''}</div>
   <div class="grid" style="grid-template-columns:repeat(7,1fr)">${RARE.map((n,r)=>{const q=s.inv[selG+r],has=q!==undefined;return`<div class="cell b${r} ${has?'':'far'}" style="min-height:52px">${icon(`g_${selG}${r}`,2,32)}<span class="cnt">${q||''}</span></div>`}).join('')}</div>
   <div class="top"><span class="hint">Đã có món nào thì cộng thêm sức mạnh mãi.</span>${A('merge:'+selG,'Ghép hết',g.canMerge(selG),'buy s')}</div>${s.log.length?'<p class="hint">Vừa nhặt: '+s.log.slice(0,5).map(x=>`<span class="r${x.r}">${GEAR.find(q=>q.k===x.k).n} ${RARE[x.r]}</span>`).join(', ')+'</p>':''}`},
 skill(){const s=g.s,o=g.slotsOpen();if(!o)return lockRow('Hạ Vua Gà ở ải 1-3 để cướp chiêu đầu tiên');const i=selSk>=0&&g.owned(selSk)?selSk:s.slots[0],K=SKILLS[i],l=s.sk[i]||0,c2=g.skCost(i);return`<div class="top"><span class="hint">Hạ boss nào cướp chiêu boss đó. Mang được ${o} chiêu${o<4?`, hạ ${SLOT_AT[o]+1} boss để mở ô ${o+1}`:''}.</span>${cur('c_book',s.book)}</div>
   <div class="row sel"><span class="ic">${icon('s'+i,2,36)}</span><div class="tx"><h2>${K.n}${l?' +'+l:''}</h2><p>${K.d}. ${fmt(g.skMul(i)*100)}%${K.ticks?` x${K.ticks}`:''} sức đánh, hồi ${K.cd} giây</p></div>${A('sup:'+i,price('c_book',c2),s.book>=c2,'buy s')}</div>
   <div class="grid g4">${[0,1,2,3].map(q=>`<button class="cell ${q<o?'':'off'}" data-act="slot:${q}" ${q<o?'':'disabled'} style="min-height:66px">${q<o&&g.owned(s.slots[q])?icon('s'+s.slots[q],1.7,38):icon('lock',2,22)}<small>${q<o?(s.slots[q]===i?'Đang mang':'Đặt vào đây'):'Khóa'}</small></button>`).join('')}</div>
   <div class="grid">${SKILLS.map((q,j)=>{const own=g.owned(j);return`<button class="cell ${j===i?'sel':''} ${own?'':'far'}" data-act="selsk:${j}" ${own?'':'disabled'}>${icon('s'+j,1.6,36)}<small>${own?s.sk[j]?'+'+s.sk[j]:'mới':stageName(q.at)}</small></button>`}).join('')}</div>`},
 chest(){const s=g.s,l=g.chestLv(),w=g.chestW(),t=sum(w),nx=6*(l+1)**2;return`<div class="hero"><div class="pic" style="place-items:center">${icon('chest',6,104)}</div><div class="tx"><h2 style="font-size:28px">Rương cấp ${l}</h2><p>Mở càng nhiều rương càng lên cấp, ra đồ xịn hơn.</p>${l<20?meter(s.chest-6*l*l,nx-6*l*l):''}<div style="margin-top:7px;display:flex;gap:6px">${A('open:10',icon('c_gem',1.4,18)+' 100: mở 10',s.gem>=100,'go')}</div></div></div><div class="top"><span>Ngọc đang có</span>${cur('c_gem',s.gem)}</div><div class="grid" style="grid-template-columns:repeat(7,1fr)">${w.map((x,r)=>`<div class="cell b${r}" style="min-height:50px"><small class="r${r}">${RARE[r].replace(' ','<br>')}</small><small>${x?(x/t*100).toFixed(x/t<.01?2:1)+'%':'-'}</small></div>`).join('')}</div><p class="hint">Ngọc đến từ nhiệm vụ, qua ải mới, thành tựu và quà mỗi ngày. Không phải nạp tiền.</p>`},
 map(){const s=g.s,top=s.best+1,t=tourOf(top);if(mapR===null)mapR=regionOf(s.st);const open=r=>t*RST+r*10+1<=top;return`<div class="grid" style="grid-template-columns:repeat(7,1fr)">${REGIONS.map((q,r)=>`<button class="cell ${r===mapR?'on':''}" style="min-height:46px" data-act="reg:${r}" ${open(r)?'':'disabled'}>${r+1}</button>`).join('')}</div><div class="top"><span>Vùng ${mapR+1}: ${REGIONS[mapR].n}${t?' '+'★'.repeat(Math.min(5,t)):''}</span><button class="buy s ${s.retry?'':'no'}" data-act="retry">Tự đánh lại: ${s.retry?'bật':'tắt'}</button></div><div class="grid">${Array.from({length:10},(_,i)=>{const n=t*RST+mapR*10+i+1,B=bossAt(n),ok=n<=top;return`<button data-act="go:${n}" class="cell ${B?'bo':''} ${n===s.st?'on':''}" ${ok?'':'disabled'}>${mapR+1}-${i+1}<small>${!ok?'Khóa':B?'Boss':n<=s.best?'Đã qua':'Mới'}</small></button>`}).join('')}</div><p class="hint">Quái vùng này: ${REGIONS[mapR].m.map(k=>MOBS[k].n).join(', ')}. Boss: ${Object.entries(REGIONS[mapR].b).map(([a,k])=>`${BOSSES[k].n} (${a})`).join(', ')}.</p>`},
 dun(){const s=g.s;if(!g.openDun())return lockRow('Qua ải 1-8 để mở hầm ngục');const nxt=s.key<10?Math.max(0,Math.ceil((12e5-(Date.now()-s.keyT))/6e4)):0;return`<div class="top"><span class="hint">Mỗi lượt tốn 1 chìa, dọn sạch trong 60 giây.${nxt?` Chìa mới sau ${nxt} phút.`:''}</span>${cur('c_key',s.key)}</div>`+DUNGEONS.map(d=>{const f=s.dun[d.k];return`<div class="row"><span class="ic">${icon(d.i,2.8,34)}</span><div class="tx"><h2>${d.n} tầng ${f+1}</h2><p>${d.d}. Thưởng ${fmt(g.dunPay(d.k,f+1))} ${d.t}</p></div><div style="display:grid;gap:4px">${A('dun:'+d.k,'Vào',s.key>0&&g.mode==='stage','buy s')}${f?A('sweep:'+d.k,'Quét',s.key>0,'buy s'):''}</div></div>`}).join('')+'<p class="hint">Quét: lấy lại thưởng tầng đã qua, không cần đánh.</p>'},
 reb(){const s=g.s,c2=g.coresFor();return`<div class="hero"><div class="pic" style="place-items:center">${icon('c_core',8,96)}</div><div class="tx"><h2 style="font-size:28px">Chuyển sinh${s.reb?` lần ${s.reb+1}`:''}</h2><p>${c2?`Nhận ${c2} ma hạch và sức mạnh nhân 1,4 lần mãi mãi`:'Qua ải 3-10 để mở. Càng đi xa càng nhận nhiều ma hạch'}</p>${c2?'':meter(s.best,30)}<div style="margin-top:7px">${A('reb','Chuyển sinh',c2>0,'go red')}</div></div></div><p class="hint">Mất: ải đang đi, vàng, các chỉ số nâng bằng vàng.</p><p class="hint">Giữ: level, dạng quỷ, đồ, chiêu, đệ tử, trang phục, linh hồn, ngọc.</p><p class="hint">Nên làm khi thấy kẹt lâu. Lần sau đi lại đoạn cũ nhanh hơn nhiều.</p>`},
 daily(){const s=g.s;return`<p class="hint">Làm mới mỗi ngày. Xong cả 5 được thêm 60 ngọc và 2 chìa.</p>`+DAILY.map(q=>{const v=Math.min(q.m,s.day.c[q.k]||0),got=s.day.got[q.k];return`<div class="row"><div class="tx"><h2>${q.t}</h2>${meter(v,q.m)}<p>${v}/${q.m}</p></div>${got?'<span class="buy no s">Đã nhận</span>':A('day:'+q.k,price('c_gem',q.gem),v>=q.m,'buy s')}</div>`}).join('')+`<div class="top"><span>Đã chơi ${time(s.play)}</span><button class="buy s no" data-act="reset">Chơi lại từ đầu</button></div>`},
 ach(){const s=g.s;return ACHIEVE.map(a=>{const l=s.ach[a.k]||0,m=a.s[l],v=a.v(s);return`<div class="row"><div class="tx"><h2>${a.t}${m?': '+(a.k==='top'?stageName(m):fmt(m)):''}</h2>${m?meter(v,m):''}<p>${m?(a.k==='top'?'Đang ở '+stageName(Math.max(1,v)):fmt(v)+' / '+fmt(m)):'Xong hết rồi'}</p></div>${m?A('ach:'+a.k,price('c_gem',g.achGem(a)),v>=m,'buy s'):''}</div>`}).join('')},
 book(){const s=g.s;return`<p class="hint">Mỗi sao của một loài cộng 4% sức đánh và máu. Đang được cộng ${g.b.own.toFixed(0)}% từ sưu tầm.</p>`+REGIONS.map((r,i)=>`<p class="top">Vùng ${i+1}: ${r.n}</p>`+r.m.map(k=>{const n=s.kills[k]||0,z=stars(n);return n?`<div class="row"><span class="ic" style="width:48px;height:48px">${icon(k,1.3,48)}</span><div class="tx"><h2>${MOBS[k].n} <span style="color:var(--gold)">${'★'.repeat(z)}</span></h2><p>${MOBS[k].t}. Đã hạ ${fmt(n)}</p>${PET_AT[z]?meter(n,PET_AT[z]):''}</div></div>`:''}).join('')+Object.values(r.b).map(k=>s.top>=SKILLS.find(q=>q.b===k).at?`<div class="row b5"><span class="ic" style="width:60px;height:60px">${icon(k,1,60)}</span><div class="tx"><h2>${BOSSES[k].n}</h2><p>${BOSSES[k].t}</p></div></div>`:'').join('')).join('')}
};
// red dots: something here can be done now
const DOT={stat:()=>false,soul:()=>g.s.top>=3&&SOULS.some(q=>g.s.soulc>=g.soulCost(q.k)*1&&!(q.max&&(g.s.soul[q.k]||0)>=q.max)),core:()=>g.s.core>0,evo:()=>g.canTrial(),cos:()=>COSTUMES.some((q,i)=>!g.s.cos.includes(i)&&g.s.gem>=q.c),pet:()=>g.s.team.length<Math.min(g.petSlots(),recruits(g.s)),gear:()=>GEAR.some(q=>g.canMerge(q.k)||g.bestOf(q.k)>=0&&g.s.stone>=g.enhCost(q.k)),skill:()=>g.s.slots.slice(0,g.slotsOpen()).some(i=>g.owned(i)&&g.s.book>=g.skCost(i)),chest:()=>g.s.gem>=100,map:()=>false,dun:()=>g.openDun()&&g.s.key>=5,reb:()=>false,daily:()=>DAILY.some(q=>!g.s.day.got[q.k]&&(g.s.day.c[q.k]||0)>=q.m),ach:()=>ACHIEVE.some(a=>a.s[g.s.ach[a.k]||0]&&a.v(g.s)>=a.s[g.s.ach[a.k]||0]),book:()=>false};
const TABS=[['up','Nâng cấp',[['stat','Chỉ số'],['soul','Linh hồn'],['core','Ma hạch']]],['me','Nhân vật',[['evo','Tiến hóa'],['cos','Trang phục'],['pet','Đệ tử']]],['bag','Kho đồ',[['gear','Trang bị'],['skill','Chiêu'],['chest','Rương']]],['go','Phiêu lưu',[['map','Bản đồ'],['dun','Hầm ngục'],['reb','Chuyển sinh']]],['todo','Nhiệm vụ',[['daily','Hằng ngày'],['ach','Thành tựu'],['book','Sổ quái']]]];
let tabI=0;const sub=TABS.map(()=>0),html={};
const put=(id,h)=>{if(html[id]!==h){html[id]=h;$(id).innerHTML=h}};
let press=false;
function draw_(force){if(press&&!force)return;const t=TABS[tabI];put('tabs',TABS.map((q,i)=>`<button data-act="tab:${i}" aria-pressed="${i===tabI}" class="${i===tabI?'on':''} ${i!==tabI&&q[2].some(x=>DOT[x[0]]())?'dot':''}">${q[1]}</button>`).join(''));put('subs',t[2].map((q,i)=>`<button data-act="sub:${i}" aria-pressed="${i===sub[tabI]}" class="${i===sub[tabI]?'on':''} ${DOT[q[0]]()?'dot':''}">${q[1]}</button>`).join(''));put('panel',V_[t[2][sub[tabI]][0]]())}
const open_=k=>{TABS.forEach((t,i)=>t[2].forEach((q,j)=>{if(q[0]===k){tabI=i;sub[i]=j}}));$('panel').scrollTop=0;draw_(true)};
const ok=()=>{beep(660,.05,.03,'square',990);return true},bad=()=>{beep(140,.06,.03);return false};
const ACT={
 tab(i){tabI=+i;$('panel').scrollTop=0},sub(i){sub[tabI]=+i;$('panel').scrollTop=0},many(n){many=+n},
 up(k){return g.buy(k,many)?ok():bad()},soul(k){return g.buySoul(k)?ok():bad()},core(k){return g.buyCore(k)?ok():bad()},enh(k){return g.enhance(k)?ok():bad()},sup(i){return g.upSkill(+i)?ok():bad()},
 merge(k){return g.merge(k)?ok():bad()},selg(k){selG=k},selsk(i){selSk=+i},slot(q){const i=selSk>=0&&g.owned(selSk)?selSk:g.s.slots[0];if(g.equip(+q,i)){ok();skills()}},
 trial(){if(g.mode!=='stage')return bad();if(g.trial())ok();else{const q=EVO[g.s.form+1];num(q?q[1]?`Cần Lv.${q[1]}`:`Cần chuyển sinh ${q[2]} lần`:'',V/2,GY-50,'#fff',13,1.2);bad()}},
 cos(i){i=+i;if(g.s.cos.includes(i)){g.wear(g.s.look===100+i?-1:100+i);ok()}else if(g.buyCos(i)){tune([523,659,784,1046],.07);flashT=.3}else bad()},look(i){g.wear(+i);ok()},pet(k){g.team(k);ok()},
 open(){const a=g.open(10);if(!a)return bad();tune([392,494,587,784],.07);const best=Math.max(...a.map(x=>x.r));ask(`<h2>Mở rương</h2><div class="grid">${a.sort((x,y)=>y.r-x.r).map(x=>`<div class="cell b${x.r}" style="min-height:66px">${icon(`g_${x.k}${x.r}`,2.4,38)}<small class="r${x.r}">${x.up?'Mới!':RARE[x.r]}</small></div>`).join('')}</div><div class="bt">${g.s.gem>=100?A('open:10',icon('c_gem',1.4,18)+' 100: mở nữa',true,'go'):''}<button class="go" data-act="close">Xong</button></div>`);if(best>=4)flashT=.4},
 reg(r){mapR=+r},go(n){g.go(+n);ok()},retry(){g.s.retry=!g.s.retry},
 dun(k){if(g.mode!=='stage'||!g.dungeon(k))return bad();ok()},sweep(k){const p=g.sweep(k);if(!p)return bad();const d=DUNGEONS.find(d=>d.k===k);num(`+${fmt(p)} ${d.t}`,V/2,GY-50,'#ffd23e',15,1.4);return ok()},
 reb(){const c2=g.coresFor();if(!c2)return bad();ask(`<h2>Chuyển sinh?</h2><p>Về lại đầu thế giới, mất vàng và các chỉ số nâng bằng vàng. Nhận ${c2} ma hạch, mạnh gấp 1,4 lần mãi mãi.</p><div class="bt"><button class="go red" data-act="reb2">Chuyển sinh</button><button class="go" data-act="close">Để sau</button></div>`)},reb2(){close();g.rebirth();mapR=null;open_('core')},
 day(k){return g.claimDay(k)?tune([784,988,1175],.06):bad()},ach(k){return g.claimAch(k)?tune([784,988,1175],.06):bad()},
 reset(){ask('<h2>Chơi lại từ đầu?</h2><p>Xóa hết tiến trình, không lấy lại được.</p><div class="bt"><button class="go red" data-act="reset2">Xóa, chơi lại</button><button class="go" data-act="close">Thôi</button></div>')},reset2(){close();g=new Game(null);bootT=Date.now();corpses=[];save(true);skills();daily();open_('stat')},
 close(){close()}};
const ask=h=>{$('ask').innerHTML=h;$('ask').hidden=false},close=()=>$('ask').hidden=true;
// one place for every button: a tap acts once, holding repeats the ones that spend
const HOLD=new Set(['up','soul','core','enh','sup']);let hT,hI,held=false;
const stop=()=>{clearTimeout(hT);clearInterval(hI);press=false};
const run=a=>{const[n,v]=a.split(':');const r=ACT[n](v);draw_(true);refresh();return r};
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('[data-act]');held=false;if(!b)return;wake();press=true;const a=b.dataset.act;if(HOLD.has(a.split(':')[0]))hT=setTimeout(()=>{held=true;hI=setInterval(()=>{if(!run(a))stop()},80)},340)});
for(const n of['pointerup','pointercancel'])document.addEventListener(n,()=>{clearTimeout(hT);clearInterval(hI);setTimeout(()=>press=false,60)});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-act]');if(!b||b.disabled)return;if(held){held=false;return}run(b.dataset.act)});
document.addEventListener('contextmenu',e=>{if(e.target.closest?.('button,#view'))e.preventDefault()});
// ---------- fixed bits around the view
function skills(){const o=g.slotsOpen();$('sk').innerHTML=[0,1,2,3].map(i=>{const on=i<o&&g.owned(g.s.slots[i]);return`<button data-s="${i}" aria-label="${on?SKILLS[g.s.slots[i]].n:'Ô chiêu khóa'}">${on?icon('s'+g.s.slots[i],1.6,36):icon('lock',2.2,26)}<span class="cd" style="transform:scaleY(0)"></span><span class="n t"></span></button>`}).join('')+`<button id="rage" aria-label="Hóa quỷ"><span class="fill"></span>${icon('i_rage',1,46)}<span class="n t"></span></button><button id="auto" aria-label="Tự bung chiêu">Auto bật</button>`;
 $('sk').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{wake();const i=+b.dataset.s;if(i>=g.slotsOpen())num(i?`Hạ ${SLOT_AT[i]+1} boss để mở ô này`:'Hạ Vua Gà để cướp chiêu',V/2,GY-64,'#fff',12,1.5);else g.skill(i)});$('rage').onclick=()=>{wake();if(!g.transform()&&g.form<=0&&g.s.rage<100)num('Đánh cho đầy nộ đã',V/2,GY-64,'#fff',13,1.2)};$('auto').onclick=()=>{g.s.auto=!g.s.auto;refresh()}}
const set=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v};
function refresh(){const s=g.s,mh=g.maxhp();set($('nm'),g.form>0?EVO[s.form>=13?14:13][0]:EVO[s.form][0]);set($('lv'),'Lv.'+s.lv);set($('hp').lastChild,fmt(Math.max(0,Math.ceil(g.hp)))+' / '+fmt(mh));$('hp').firstChild.style.transform=`scaleX(${Math.max(0,Math.min(1,g.hp/mh))})`;$('xp').firstChild.style.transform=`scaleX(${Math.min(1,s.exp/g.need())})`;set($('gold'),fmt(s.gold));set($('gem'),fmt(s.gem));
 set($('stn'),g.mode==='dun'?DUNGEONS.find(d=>d.k===g.dk).n:g.mode==='trial'?'Thử thách':'Ải '+stageName(s.st));const ph=g.waves.map((x,i)=>`<i class="${i<=g.wave?'on':''} ${i===g.waves.length-1&&g.mode!=='dun'?'bo':''}"></i>`).join('');put('pips',ph);
 const b=g.boss(),tm=b||g.mode==='dun';$('boss').hidden=!tm||popT>0;if(tm){const e=$('boss').children;e[0].hidden=!b;if(b){e[0].firstChild.style.transform=`scaleX(${b.hp/b.max})`;set(e[0].lastChild,b.d.n)}e[1].firstChild.style.transform=`scaleX(${Math.max(0,g.timer/BAL.bossTime)})`}
 const nx=s.best+1,ag=g.mode==='stage'&&!s.push&&s.st<nx&&g.state!=='dead';$('again').hidden=!ag||popT>0;if(ag)set($('again'),`Đánh ải ${stageName(nx)}${s.retry&&g.back>0?` (${Math.ceil(g.back)})`:''}`);
 document.querySelectorAll('#sk [data-s]').forEach((e,i)=>{const d=g.cd[i],q=SKILLS[s.slots[i]];e.querySelector('.cd').style.transform=`scaleY(${q?Math.min(1,d/q.cd):0})`;set(e.querySelector('.t'),d>0?''+Math.ceil(d):'')});
 const r=$('rage'),f=g.form>0?g.form/BAL.rageTime:s.rage/100;r.querySelector('.fill').style.transform=`scaleY(${f})`;r.classList.toggle('full',s.rage>=100||g.form>0);set(r.querySelector('.t'),g.form>0?''+Math.ceil(g.form):'');$('auto').classList.toggle('on',s.auto);$('auto').setAttribute('aria-pressed',s.auto);set($('auto'),s.auto?'Auto bật':'Auto tắt');
 const q=QUESTS[s.q],Q=$('quest');Q.hidden=!q;if(q){const v=Math.min(q.m,q.p(s)),d=v>=q.m,h=d?'Xong! Nhận':q.p(s)>=0&&q.p.toString().includes('top')?`đang ${stageName(Math.max(1,s.top))}`:`${v}/${q.m}`;Q.classList.toggle('done',d);set(Q.firstElementChild,q.t);const hh=`${h} ${q.gem?icon('c_gem',1.3,17)+q.gem:icon('i_gold',1.3,17)+fmt(q.g)}`;if(Q._h!==hh){Q._h=hh;Q.lastElementChild.innerHTML=hh}}
 $('sw').style.display=s.snd?'':'none'}
// ---------- input
$('view').addEventListener('pointerdown',e=>{if(e.target.closest('button')||popT>1e8)return;wake();const r=cv.getBoundingClientRect();g.tap((e.clientX-r.left)/r.width*V,(e.clientY-r.top)/r.height*vh-oy-GY)});
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();wake();const b=g.boss(),j=b?.wk?b.wk.find(p=>!p.hit):0;j?g.tap(b.x+j.x,b.y+j.y):g.tap(-999,0)}});
$('again').onclick=()=>{wake();g.back=0;g.go(g.s.best+1);refresh()};
$('quest').onclick=()=>{wake();const q=QUESTS[g.s.q];if(g.claim()){tune([784,988,1175],.06);refresh()}else if(q)open_(({up:'stat',evo:'evo',soul:'soul',pet:'pet',chest:'chest',dun:'dun',gear:'gear',skill:'skill',cos:'cos',reb:'reb'})[q.go]||'map')};
$('snd').onclick=()=>{g.s.snd=!g.s.snd;wake();refresh()};
function daily(){const d=today();if(g.newDay(d)){const n=g.s.login.n,x=g.loginGift(d);if(x&&g.s.play>30)pop('Quà ngày '+(n%7+1),`Nhận ${x} ngọc và 2 chìa hầm ngục. Mai vào lại nhận tiếp.`,icon('c_gem',5,70),0,'Nhận')}g.tick(Date.now())}
// ---------- loop
let last=performance.now(),acc=0,ui=0,pu=0,sv=0,hid=0;
function play(dt){const stopped=!$('ask').hidden||popT>1e8;if(!stopped){acc+=dt;while(acc>=1/60){g.step(1/60);acc-=1/60}}T+=dt;lunge-=dt;shown=0;for(const v of g.ev)on[v.ev]?.(v);g.ev.length=0;
 if(popT>0){popT-=dt;if(popT<=0)next()}draw(dt);if((ui+=dt)>.1){ui=0;refresh()}if((pu+=dt)>.3){pu=0;draw_()}if((sv+=dt)>4){sv=0;daily();save(Date.now()-lastCloud>20000)}}
function frame(now){requestAnimationFrame(frame);const dt=Math.max(0,Math.min(.25,(now-last)/1000));last=now;if(!document.hidden)play(dt)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();save(true)}else{last=performance.now();const h=hid;bootT=g.s.t;if(h)goneFor((Date.now()-h)/1000);hid=0;pull()}});
addEventListener('pagehide',()=>save(true));
skills();draw_(true);daily();if(first?.v===1)pop('Thế giới lớn hơn rồi!','Giờ có 7 vùng, 37 loại quái, 15 boss biết ra chiêu. Thêm đồ, đệ tử, trang phục, hầm ngục và chuyển sinh. Tiến trình cũ vẫn giữ.',icon('p13',2,150),0,'Vào xem');if(first?.t)goneFor((Date.now()-first.t)/1000);refresh();requestAnimationFrame(frame);
window.trum={get g(){return g},play,open_,ACT};
}
