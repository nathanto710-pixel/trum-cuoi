// Trum Cuoi: drawing, touch, sound and saving. The rules live in core.js.
{
const $=id=>document.getElementById(id),KEY='trumcuoi.v1',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=n=>{n=Math.floor(n);if(n<1000)return ''+n;const u=['K','M','B','T'];let i=-1;while(n>=1000&&i<3){n/=1000;i++}return (n<10?n.toFixed(2):n<100?n.toFixed(1):Math.floor(n))+u[i]};
const time=s=>{s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s/60)%60;return h?`${h} giờ ${m} phút`:m?`${m} phút`:`${s} giây`};
const icon=(n,s=2)=>{const m=SPR.ents[n],[x,y]=Object.values(m.a)[0][0];return `<span class="px" style="width:${m.w*s}px;height:${m.h*s}px;background-position:${-x*s}px ${-y*s}px;background-size:${1024*s}px auto"></span>`};
document.querySelectorAll('.px[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i,+e.dataset.s));
// ---------- saving: this browser first, then the account copy when there is one
let doc=null,cloudOk=false,bootT=0,lastCloud=0;
const readLocal=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}};
const first=readLocal();bootT=first?.t||0;
let g=new Game(first);
const save=cloud=>{g.s.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(g.s))}catch{}if(cloud&&doc&&cloudOk){lastCloud=Date.now();doc.set(JSON.parse(JSON.stringify(g.s))).catch(()=>{})}};
const adopt=o=>{g=new Game(o);corpses=[];parts=[];nums=[];skills();goneFor((Date.now()-(o.t||Date.now()))/1000);tab(cur)};
const pull=async()=>{if(!doc)return;try{const s=await doc.get(),o=s.exists?s.data():null;if(s.metadata?.fromCache&&!o)return;if(o&&o.v===1&&o.t>bootT&&o.play>g.s.play)adopt(JSON.parse(JSON.stringify(o)));cloudOk=true}catch{}};
(async()=>{try{const c=window.claude;if(!c?.use)return;const [db,user]=await Promise.all([c.use('db'),c.use('user')]);const id=db&&user&&await user.id();if(!id)return;doc=db.doc('data/users/'+id+'/save');await pull()}catch{}})();
// ---------- sound
let ac=null;
const wake=()=>{try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}};
const beep=(f,d=.08,v=.05,type='square',to=f)=>{if(!ac||!g.s.snd||document.hidden)return;const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,to),t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d)};
const tune=(a,gap=.09)=>a.forEach((f,i)=>setTimeout(()=>beep(f,.14,.05,'square'),i*gap*1000));
// ---------- canvas: GY is the line the hero stands on
const GY=158;
const cv=$('cv'),c=cv.getContext('2d'),V=240,TZ=1.35,atlas=new Image(),bg=new Image(),white=document.createElement('canvas');
let k=1,vh=140,oy=0,ready=0,shake=0,T=0,corpses=[],parts=[],nums=[],fx=[],flashT=0;
atlas.onload=()=>{white.width=atlas.width;white.height=atlas.height;const w=white.getContext('2d');w.drawImage(atlas,0,0);w.globalCompositeOperation='source-in';w.fillStyle='#fff';w.fillRect(0,0,white.width,white.height);ready++};bg.onload=()=>ready++;
atlas.src='atlas.png?v=20270101152941';bg.src='bg.png?v=20270101152941';
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);if(!r.width)return;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);k=cv.width/V;vh=cv.height/k;oy=Math.round(vh-38-GY);c.imageSmoothingEnabled=false};
const ro=new ResizeObserver(size);ro.observe(cv);size();
const R=Math.round;
const spr=(n,a,i,x,y,o={})=>{const m=SPR.ents[n],f=(m.a[a]||m.a.idle),[sx,sy]=f[Math.max(0,i)%f.length],src=o.white?white:atlas;if(o.rot||o.sc||o.al!=null){c.save();c.globalAlpha=o.al??1;c.translate(R(x*k),R((y+oy-(o.cy||0))*k));if(o.rot)c.rotate(o.rot);const z=k*(o.sc||1);c.drawImage(src,sx,sy,m.w,m.h,-m.ox*z,(-m.oy+(o.cy||0))*z,m.w*z,m.h*z);c.restore()}else c.drawImage(src,sx,sy,m.w,m.h,R((x-m.ox)*k),R((y+oy-m.oy)*k),R(m.w*k),R(m.h*k))};
const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(R(x*k),R((y+oy)*k),Math.ceil(w*k),Math.ceil(h*k))};
const text=(s,x,y,z,col)=>{z*=TZ;c.font=`${R(z*k)}px VT323, monospace`;c.textAlign='center';c.lineJoin='round';c.lineWidth=Math.max(2,z*k*.2);c.strokeStyle='#170d20';c.strokeText(s,R(x*k),R((y+oy)*k));c.fillStyle=col;c.fillText(s,R(x*k),R((y+oy)*k))};
const SKY=['#4f86d9','#5d6e9d','#2946af'],DIRT=['#7a4f35','#864737','#383049'];
const theme=()=>g.s.st<=4?0:g.s.st<=7?1:2;
const HX=()=>g.form>0?FORM_X:HERO_X;
const puff=(x,y,n,cols,sp=40)=>{for(let i=0;i<n;i++){const a=Math.random()*6.3,v=sp*(.3+Math.random());parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,t:0,d:.35+Math.random()*.35,z:1+Math.random()*2,c:cols[i%cols.length]})}};
const atkFrame=(at,hit,end)=>at<hit?Math.min(2,Math.floor(at/hit*3)):Math.min(5,3+Math.floor((at-hit)/(end-hit)*3));
function draw(dt){
 if(ready<2)return;const th=theme(),s=g.scroll;c.setTransform(1,0,0,1,0,0);c.fillStyle=SKY[th];c.fillRect(0,0,cv.width,cv.height);
 if(shake>0&&!calm){shake-=dt;c.translate(R((Math.random()-.5)*5*k*Math.min(1,shake*5)),R((Math.random()-.5)*3*k*Math.min(1,shake*5)))}
 const B=SPR.bw,tile=(sy,w,h,x,y)=>c.drawImage(bg,th*B,sy,w,h,R(x*k),R((y+oy)*k),Math.ceil(w*k)+1,Math.ceil(h*k));
 const far=(s*.06)%B;for(let x=-far;x<V;x+=B)tile(0,B,SPR.fh,x,-SPR.top);
 for(let x=-((s*.7)%26);x<V;x+=26)tile(SPR.fh+SPR.gh,26,17,x,113);
 for(let x=-(s%B);x<V;x+=B)tile(SPR.fh,B,SPR.gh,x,128);
 const sh=(x,y,w)=>{c.fillStyle='#00000044';c.fillRect(R((x-w)*k),R((y-1+oy)*k),R(w*2*k),R(2*k));c.fillRect(R((x-w+2)*k),R((y-2+oy)*k),R((w*2-4)*k),R(4*k))};
 const crowd=g.foes.filter(f=>f.hp>0&&f.x<V+70).sort((a,b)=>a.y-b.y);for(const f of crowd)sh(f.x,GY+f.y,f.d.boss?24:9);sh(HX(),GY,g.form>0?16:11);
 // the dead fly off
 for(const b of corpses){b.t+=dt;if(b.boss){const r=Math.min(1,b.t/.45);if(b.t<1.3||Math.floor(b.t*14)%2)spr(b.k,'idle',0,b.x+r*12,GY+b.ly+r*4,{rot:r*1.5,cy:b.cy*.55,white:b.t<.12})}else{b.x+=b.sp*dt;b.y+=(b.vy+=330*dt)*dt;spr(b.k,'idle',0,b.x,Math.min(GY+b.ly,b.y),{rot:b.t*9,cy:14,white:b.t<.06})}}
 corpses=corpses.filter(b=>b.t<(b.boss?2:.75));
 const foe=f=>{const fy=GY+f.y;let a=f.anim,i;if(a==='atk'){i=atkFrame(f.at,f.d.boss?1.05:.42,f.d.boss?1.75:.85);if(f.k==='cung'&&i>2)i=5}else i=Math.floor((T+f.id*.3)*6)%6;const jit=f.stun>0&&!calm?Math.sin(T*50):0;spr(f.k,a,i,f.x+jit,fy,{});if(f.fl>0)spr(f.k,a,i,f.x+jit,fy,{white:1,al:.8});
  if(f.stun>0)for(let q=0;q<3;q++)spr('star','i',0,f.x+Math.cos(T*6+q*2.1)*11,fy-(f.d.boss?78:34)+Math.sin(T*6+q*2.1)*3,{sc:.35});
  if(!f.d.boss&&f.hp<f.max){const h=SPR.ents[f.k].oy+4;rect(f.x-9,fy-h-3,18,4,'#170d20');rect(f.x-8,fy-h-2,16*Math.max(0,f.hp/f.max),2,'#ee3b48')}};
 for(const f of crowd)if(f.y<0)foe(f);
 // hero
 const e=g.evo(),n=g.form>0?'hk':'h'+e,hx=HX();let a=g.anim,i=0;
 if(g.state==='dead'){spr(n,'idle',0,hx-Math.min(8,(1.6-g.deadT)*20),GY,{rot:-Math.min(1.5,(1.6-g.deadT)*5),cy:6})}
 else{if(a==='atk')i=atkFrame(g.at,.475/g.spd(),.95/g.spd());else i=Math.floor(T*(a==='run'?12:6))%6;if(g.hurtT>0&&n==='h0'&&a!=='atk'){a='hurt';i=0}const gone=lunge>0?Math.sin(lunge/.35*3.14)*80:0;spr(n,a,i,hx+gone,GY,{});if(g.hurtT>.09)spr(n,a,i,hx+gone,GY,{white:1,al:.7});
  if(g.guardT>0){c.strokeStyle='#fff';c.lineWidth=R(2*k);c.beginPath();c.arc(R((hx+4)*k),R((GY-18+oy)*k),R(24*k),-1.2,1.2);c.stroke();c.strokeStyle='#7fd0ff';c.beginPath();c.arc(R((hx+2)*k),R((GY-18+oy)*k),R(24*k),-1.1,1.1);c.stroke()}}
 for(const f of crowd)if(f.y>=0)foe(f);
 for(const b of g.shots)spr('arrow','i',0,b.x,GY+b.y-19);
 for(const f of fx){f.t+=dt;f.draw(f.t/f.d)}fx=fx.filter(f=>f.t<f.d);
 for(const p of parts){p.t+=dt;if(p.coin){const u=p.t/p.d;if(u<.5){p.vy+=300*dt;p.x+=p.vx*dt;p.y=Math.min(p.gy-5,p.y+p.vy*dt)}else{const w=(u-.5)*2;p.x+=(HX()-p.x)*w*.35;p.y+=(GY-20-p.y)*w*.35}spr('coin','i',Math.floor(T*14+p.z)%4,p.x,p.y)}else if(p.feather){p.vy+=130*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;spr('feather','i',0,p.x,p.y)}else{p.vy+=160*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;rect(p.x,p.y,p.z,p.z,p.c)}}
 parts=parts.filter(p=>p.t<p.d);
 for(const q of nums){q.t+=dt;const u=q.t/q.d;text(q.s,q.x,q.y-18*(1-(1-u)**2),q.z,q.c)}nums=nums.filter(q=>q.t<q.d);
 if((potT+=dt)>.45&&pot>=1){num('+'+fmt(pot),HX()-6,GY-46,'#ffd23e',10,.8);pot=0;potT=0}
 if(comboT>0){comboT-=dt;if(combo>=5)text(combo+' liên tiếp',V-46,GY-95,12,combo>=50?'#ff8a3c':combo>=20?'#ffd23e':'#fff')}else combo=0;
 // boss wind-up: a ring that closes, tap when it turns white
 const b=g.foes.find(f=>f.d.boss&&f.hp>0);if(b&&b.anim==='atk'&&!b.hit){const u=b.at/1.05,now=b.at>.55,r=46-32*u;c.lineWidth=R((now?4:2.5)*k);c.strokeStyle='#170d20';c.beginPath();c.arc(R((b.x-6)*k),R((GY-42+oy)*k),r*k,0,7);c.stroke();c.lineWidth=R((now?2.5:1.5)*k);c.strokeStyle=now?'#fff':'#ff5a4a';c.stroke();text(now?'CHẠM!':'Sắp đánh...',b.x-6,GY-38,now?18:12,now?'#fff':'#ffb0a0')}
 if(flashT>0){flashT-=dt;c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(255,255,255,${calm?.2:Math.min(.85,flashT*2.4)})`;c.fillRect(0,0,cv.width,cv.height)}
}
// ---------- what the rules report
let shown=0,ouch=0,ouchT=0,nq=0,pot=0,potT=0,combo=0,comboT=0,lastPing=0,lunge=0,popT=0,toldGuard=g.s.n.guard>0;
const num=(s,x,y,c,z=13,d=.75)=>{nums.push({s,x,y,c,z,d,t:0});if(nums.length>26)nums.shift()};
const wait=[],pop=(...a)=>{if(popT>0){if(wait.length<4)wait.push(a)}else show(...a)},next=()=>{popT=0;$('pop').hidden=true;if(wait.length)show(...wait.shift())};
const show=(h,p,img='',sec=2.6,btn='')=>{const e=$('pop');e.innerHTML=`${img}<h2>${h}</h2><p>${p}</p>${btn?`<button class="go" id="ok">${btn}</button>`:''}`;e.hidden=false;e.style.position=btn?'fixed':'';e.style.zIndex=btn?5:'';popT=btn?1e9:sec;if(btn)$('ok').onclick=next};
const on={
 // a crowd gets a few readable numbers per blow, not one on every head
 dmg(v){const boss=MOBS[v.k].boss;if(boss||shown<3){num(fmt(Math.max(1,v.d)),v.x+(boss?-10+Math.random()*20:shown*5),boss?GY-58-(nq=(nq+1)%3)*10:GY+v.y-SPR.ents[v.k].oy*.9-shown*3,v.crit?'#ffd23e':'#fff',boss?(v.crit?15:12):v.crit?12:9,.5)}if(shown<5)fx.push({t:0,d:.14,draw:u=>spr('star','i',0,v.x-6,GY+v.y-12,{sc:.25+u*.35})});if(!shown)beep(v.crit?300:190,.06,.03,'square',90);shown++;if(v.crit&&boss)shake=Math.max(shake,.1)},
 block(v){num('ĐỠ',v.x,GY+v.y-42,'#9fd4ff',9,.5);beep(700,.06,.03,'triangle')},
 kill(v){const f=v.f,B=f.boss;corpses.push({k:f.k,x:f.x,ly:f.y,y:GY+f.y-4,vy:-130-Math.random()*70,sp:70+Math.random()*80,t:0,boss:B,cy:SPR.ents[f.k].oy});puff(f.x,GY+f.y-14,B?26:5,['#fff','#ffe9a0','#cfd6ea'],B?80:45);if(f.k==='ga'||f.k==='vuaga')for(let i=0;i<(B?14:2);i++)parts.push({feather:1,x:f.x,y:GY+f.y-16,vx:(Math.random()-.4)*80,vy:-70-Math.random()*60,t:0,d:.9});for(let i=0;i<(B?14:1);i++)parts.push({coin:1,gy:GY+f.y,x:f.x,y:GY+f.y-14,vx:(Math.random()-.3)*70,vy:-90-Math.random()*60,t:0,d:.95+i*.03,z:i});if(parts.length>170)parts.splice(0,parts.length-170);pot+=v.g;combo++;comboT=2.2;if(T-lastPing>.05){lastPing=T;beep(480+Math.min(12,combo%13)*40,.06,.025,'square',900)}if(B){shake=.5;flashT=.35;tune([392,523,659,784])}},
 hurt(v){ouch+=v.d;if(T-ouchT>.3){ouchT=T;num('-'+fmt(Math.max(1,ouch)),HX()-20,GY-32,'#ff7a6a',11);ouch=0;beep(120,.1,.04,'sawtooth',60)}},
 slam(v){shake=.35;fx.push({t:0,d:.35,draw:u=>{for(const d of[-1,1])for(let i=0;i<3;i++)rect(HX()+30+d*u*(26+i*9),GY-8*(1-u),4,8*(1-u),'#ffe9c0')}});beep(80,.25,.08,'sawtooth',35)},
 wind(){beep(240,.3,.03,'triangle',420);if(!toldGuard)num('Vòng trắng thì chạm!',V/2,GY+28,'#fff',13,1.5)},
 guard(v){toldGuard=true;num('ĐỠ ĐÚNG LÚC!',V/2,GY-70,'#7fe9ff',21,1.1);flashT=.16;shake=.2;puff(HX()+22,GY-22,16,['#fff','#7fe9ff'],90);tune([880,1320],.06)},
 guardUp(){beep(500,.05,.02,'triangle',700)},
 skill(v){if(v.i===0){shake=.4;fx.push({t:0,d:.5,draw:u=>{for(const ly of LANES)for(let i=0;i<13;i++){const x=HX()+10+i*14+ly*.4,h=Math.max(0,Math.sin(Math.min(1,Math.max(0,u*2.4-i*.09))*3.14))*20;rect(x,GY+ly-h,8,h,'#c98a4a');rect(x+2,GY+ly-h,3,h*.6,'#ffe0a0')}}});beep(90,.3,.09,'sawtooth',40)}
  if(v.i===1){lunge=.35;shake=.25;fx.push({t:0,d:.35,draw:u=>spr('s1','i',0,HX()+u*170,GY-10,{sc:3,al:1-u*.6})});beep(160,.28,.08,'sawtooth',420)}
  if(v.i===2){flashT=.28;shake=.35;fx.push({t:0,d:.6,draw:u=>{for(const q of v.at){const w=(q.b?30:9)*(1-u);rect(q.x-w/2-2,-120,w+4,120+GY+q.y,'#ffc94a');rect(q.x-w/2,-120,w,120+GY+q.y,'#fffbe0')}}});tune([660,880,1175,1568],.05)}num(SKILLS[v.i].n,V/2,GY-66,'#ffe98a',20,1)},
 form(v){flashT=.35;puff(FORM_X,GY-30,26,['#ffc23c','#ff7a2a','#d8323a'],110);if(v.on){shake=.4;num('HÓA QUỶ!',V/2,GY-66,'#ff8a3c',28,1.3);tune([196,262,330,523],.07)}},
 lvup(v){num('Lên Lv.'+v.lv,HX()+4,GY-58,'#8ff0ff',16,1.1);tune([523,784],.07)},
 evo(v){flashT=.4;pop('Lớn lên rồi!',`Giờ là ${EVO[v.e][0]}. Sức đánh và máu tăng ${v.e===1?50:53}%.`,icon('p'+v.e,2.5),3.2);tune([392,494,587,784,988],.1);if(cur==='evo')tab('evo')},
 steal(v){pop('Cướp được chiêu!',`${SKILLS[v.i].n}: ${SKILLS[v.i].d.toLowerCase()}.`,icon('s'+v.i,3),3.2);skills()},
 gear(v){const it=v.it,G=GEAR.find(x=>x.k===it.k);num(`${RARE[it.r][0]} ${G.n}`,V/2,GY-50,['#fff','#8df07a','#7fd0ff','#e6a0ff','#ffc531'][it.r],16,1.3);beep(980,.1,.03,'triangle',1400);if(cur==='gear')tab('gear')},
 lose(v){pop(v.why==='gio'?'Hết giờ!':'Gục rồi!',v.why==='gio'?'Boss còn trụ được. Nâng thêm Sức đánh rồi quay lại.':'Lùi lại cày thêm vàng, nâng cấp rồi quay lại.','',1.7);tune([330,262,196],.12)},
 clear(v){if(cur==='map')tab('map')},
 won(){setTimeout(()=>{pop('Xong vùng 1!',`Hạ Hiệp Sĩ Ánh Sáng sau ${time(g.s.play)} chơi, gục ${g.s.n.die} lần. Bản thử dừng ở đây, nhưng vẫn cày tiếp được.`,icon('hiepsi',1),0,'Cày tiếp')},3400)},
 stage(){},boss(v){tune([196,185,196],.13)}
};
function goneFor(sec){const r=g.away(sec);if(r)pop('Quỷ vẫn cày',`Vắng ${time(r.sec)}: nhặt được ${fmt(r.g)} vàng${r.lv?`, lên ${r.lv} level`:''}.`,icon('i_gold',4),0,'Nhận')}
// ---------- panel
let cur='up',many=1,cells={};
const set=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v};
const val={atk:()=>fmt(g.atk()),hp:()=>fmt(g.maxhp()),reg:()=>g.reg()<100?g.reg().toFixed(1)+'/giây':fmt(g.reg())+'/giây',spd:()=>UPS.spd.v(g.s.up.spd).toFixed(2)+' lần',crit:()=>UPS.crit.v(g.s.up.crit)+'%',gold:()=>'+'+UPS.gold.v(g.s.up.gold)+'%'};
function tab(t){cur=t;document.querySelectorAll('#tabs button').forEach(b=>{b.classList.toggle('on',b.dataset.t===t);b.setAttribute('aria-pressed',b.dataset.t===t)});const p=$('panel');cells={};
 if(t==='up'){p.innerHTML=`<div class="top"><span>Sức mạnh <b id="pw" style="font-weight:400;color:var(--gold)"></b></span><span class="seg">${[1,10].map(n=>`<button data-m="${n}" class="${n===many?'on':''}">x${n}</button>`).join('')}</span></div>`+Object.entries(UPS).map(([k,u])=>`<div class="row"><span class="ic">${icon('i_'+k,3)}</span><div class="tx"><h2>${u.n} <span data-l="${k}"></span></h2><p data-v="${k}"></p></div><button class="buy" data-b="${k}" aria-label="Nâng ${u.n}"><span class="c">${icon('i_gold',1.6)}</span><span data-c="${k}"></span></button></div>`).join('');
  for(const k in UPS)cells[k]={l:p.querySelector(`[data-l=${k}]`),v:p.querySelector(`[data-v=${k}]`),c:p.querySelector(`[data-c=${k}]`),b:p.querySelector(`[data-b=${k}]`)};
  p.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{many=+b.dataset.m;tab('up')});p.querySelectorAll('.buy').forEach(hold)}
 if(t==='map'){p.innerHTML=`<div class="top"><span>Vùng 1: Trang Trại</span></div><div class="grid">${STAGES.map((w,i)=>{const n=i+1,B=MOBS[w.at(-1)[0]].boss,open=n<=g.s.best+1;return `<button data-go="${n}" class="${B?'bo':''} ${n===g.s.st?'on':''}" ${open?'':'disabled'}>1-${n}<small>${!open?'Khóa':B?'Boss':n<=g.s.best?'Đã qua':'Mới'}</small></button>`}).join('')}</div><p style="padding:4px">Ải đã qua thì cày lại được để lấy vàng và đồ.</p><div class="top"><span>Đã chơi ${time(g.s.play)}</span><button class="go" id="reset">Chơi lại từ đầu</button></div>`;p.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{g.go(+b.dataset.go);tab('map')});$('reset').onclick=()=>$('ask').hidden=false}
 if(t==='gear'){const ic={w:'i_atk',a:'i_arm',r:'i_ring'};p.innerHTML=GEAR.map(G=>{const x=g.s.gear[G.k];return `<div class="row"><span class="ic">${icon(ic[G.k],2.4)}</span><div class="tx"><h2 class="r${x?x.r:0}">${x?`${G.n} ${RARE[x.r][0]}`:G.n+': chưa có'}</h2><p>${x?`+${x.p}% ${G.b}, nhặt ở ải 1-${x.st}`:'Đánh quái có thể rớt, boss chắc chắn rớt'}</p></div></div>`}).join('')+`<div class="top"><span>Vừa nhặt (tự mặc món tốt hơn, món thừa đổi ra vàng)</span></div>`+(g.s.log.map(x=>{const G=GEAR.find(q=>q.k===x.k);return `<div class="top"><span class="r${x.r}">${G.n} ${RARE[x.r][0]} +${x.p}%</span><span>${x.up?'Đã mặc':'+'+fmt(x.g)+' vàng'}</span></div>`}).join('')||'<p style="padding:4px">Chưa nhặt được gì.</p>')}
 if(t==='evo'){const e=g.evo();p.innerHTML=`<div class="top"><span>Bản thử mở 3 dạng đầu, 12 dạng sau còn khóa</span></div><div class="evo">${EVO.map(([n,l],i)=>{const m=SPR.ents['p'+i],z=Math.min(2,78/m.h,100/m.w);return `<div class="${i===e?'me':''} ${i>e?'far':''}">${icon('p'+i,z)}<span style="margin-top:6px">${n}</span><span style="color:var(--gold)">${l?'Lv.'+l:i===13?'Chuyển sinh 1':'Chuyển sinh 10'}</span></div>`}).join('')}</div>`}
 refresh()}
function hold(b){let a,c2;const buy=()=>{if(g.buy(b.dataset.b,many)){beep(660,.05,.03,'square',990);refresh();return true}beep(140,.06,.03);return false},stop=()=>{clearTimeout(a);clearInterval(c2)};
 b.onpointerdown=e=>{wake();stop();buy();a=setTimeout(()=>{c2=setInterval(()=>{if(!buy())stop()},90)},350)};b.onpointerup=b.onpointercancel=b.onpointerleave=stop;b.onclick=e=>{if(e.detail===0)buy()};b.oncontextmenu=e=>e.preventDefault()}
function skills(){$('sk').innerHTML=SKILLS.map((s,i)=>{const h=g.hasSkill(i);return `<button data-s="${i}" class="${h?'':'lock'}" aria-label="${s.n}">${icon('s'+i,2)}${h?'':`<span class="lb">Ải 1-${[4,7,10][i]}</span>`}<span class="cd" style="transform:scaleY(0)"></span><span class="n t"></span></button>`}).join('')+`<button id="rage" aria-label="Hóa quỷ"><span class="fill"></span>${icon('i_rage',1.1)}<span class="n t"></span></button><button id="auto" aria-label="Tự bung chiêu">Auto bật</button>`;
 $('sk').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{wake();if(!g.hasSkill(+b.dataset.s))num(`Hạ boss 1-${[4,7,10][b.dataset.s]} để cướp chiêu này`,V/2,GY-64,'#fff',12,1.5);else g.skill(+b.dataset.s)});$('rage').onclick=()=>{wake();if(!g.transform()&&g.form<=0&&g.s.rage<100)num('Đánh cho đầy nộ đã',V/2,GY-64,'#fff',14,1.2)};$('auto').onclick=()=>{g.s.auto=!g.s.auto;refresh()}}
function refresh(){const s=g.s,mh=g.maxhp();set($('nm'),g.form>0?'Ma Vương':EVO[g.evo()][0]);set($('lv'),'Lv.'+s.lv);set($('hp').lastChild,fmt(Math.max(0,Math.ceil(g.hp)))+' / '+fmt(mh));$('hp').firstChild.style.transform=`scaleX(${Math.max(0,g.hp/mh)})`;$('xp').firstChild.style.transform=`scaleX(${Math.min(1,s.exp/g.need())})`;set($('gold'),fmt(s.gold));set($('stn'),'Ải 1-'+s.st);
 const w=STAGES[s.st-1],ph=w.map((x,i)=>`<i class="${i<=g.wave?'on':''} ${MOBS[x[0]].boss?'bo':''}"></i>`).join('');if($('pips')._h!==ph)$('pips').innerHTML=$('pips')._h=ph;
 const b=g.foes.find(f=>f.d.boss&&f.hp>0);$('boss').hidden=!b||popT>0;if(b){const e=$('boss').children;e[0].firstChild.style.transform=`scaleX(${b.hp/b.max})`;set(e[0].lastChild,b.d.n);e[1].firstChild.style.transform=`scaleX(${Math.max(0,g.timer/BAL.bossTime)})`}
 const nx=Math.min(STAGES.length,s.best+1),ag=!s.push&&s.st<nx&&g.state!=='dead';$('again').hidden=!ag||popT>0;if(ag)set($('again'),'Đánh ải 1-'+nx);
 document.querySelectorAll('#sk [data-s]').forEach((e,i)=>{const d=g.cd[i];e.querySelector('.cd').style.transform=`scaleY(${d/SKILLS[i].cd})`;set(e.querySelector('.t'),d>0?''+Math.ceil(d):'')});
 const r=$('rage'),f=g.form>0?g.form/BAL.rageTime:s.rage/100;r.querySelector('.fill').style.transform=`scaleY(${f})`;r.classList.toggle('full',s.rage>=100||g.form>0);set(r.querySelector('.t'),g.form>0?''+Math.ceil(g.form):'');$('auto').classList.toggle('on',s.auto);$('auto').setAttribute('aria-pressed',s.auto);set($('auto'),s.auto?'Auto bật':'Auto tắt');
 const q=QUESTS[s.q],Q=$('quest');Q.hidden=!q;if(q){const p=Math.min(q.m,q.p(s)),d=p>=q.m,h=d?'Xong! Chạm nhận':`${p}/${q.m}`;Q.classList.toggle('done',d);set(Q.firstElementChild,q.t);if(Q._h!==h+q.g){Q._h=h+q.g;Q.lastElementChild.innerHTML=`${h} ${icon('i_gold',1.5)}${fmt(q.g)}`}}
 $('sw').style.display=s.snd?'':'none';
 if(cur==='up'&&cells.atk){set($('pw'),fmt(g.power()));for(const k2 in UPS){const u=UPS[k2],l=s.up[k2],x=cells[k2],mx=u.max&&l>=u.max,cost=g.cost(k2,mx?1:Math.min(many,u.max?u.max-l:many));set(x.l,l?'+'+l:'');set(x.v,val[k2]());set(x.c,mx?'Tối đa':fmt(cost));x.b.firstElementChild.hidden=!!mx;x.b.classList.toggle('no',mx||s.gold<g.cost(k2))}}}
// ---------- input
$('view').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;wake();g.guard()});
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();wake();g.guard()}});
$('again').onclick=()=>{wake();g.go(Math.min(STAGES.length,g.s.best+1));refresh()};
$('quest').onclick=()=>{wake();if(g.claim()){tune([784,988,1175],.06);refresh()}};
$('snd').onclick=()=>{g.s.snd=!g.s.snd;wake();refresh()};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)tab(b.dataset.t)};
$('no').onclick=()=>$('ask').hidden=true;$('yes').onclick=()=>{$('ask').hidden=true;const p=g.s.play;g=new Game(null);g.s.play=p*0;bootT=Date.now();corpses=[];save(true);skills();tab('up')};
// ---------- loop
let last=performance.now(),acc=0,ui=0,sv=0,hid=0;
function play(dt){{const stop=!$('ask').hidden||popT>1e8;if(!stop){acc+=dt;while(acc>=1/60){g.step(1/60);acc-=1/60}}T+=dt;lunge-=dt;shown=0;for(const v of g.ev)on[v.ev]?.(v);g.ev.length=0;
  if(popT>0){popT-=dt;if(popT<=0)next()}draw(dt);if((ui+=dt)>.1){ui=0;refresh()}if((sv+=dt)>4){sv=0;save(Date.now()-lastCloud>20000)}}}
function frame(now){requestAnimationFrame(frame);const dt=Math.max(0,Math.min(.25,(now-last)/1000));last=now;if(!document.hidden)play(dt)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();save(true)}else{last=performance.now();const h=hid;bootT=g.s.t;if(h)goneFor((Date.now()-h)/1000);hid=0;pull()}});
addEventListener('pagehide',()=>save(true));
skills();tab('up');if(first?.t)goneFor((Date.now()-first.t)/1000);requestAnimationFrame(frame);
window.trum={get g(){return g},play};
}
