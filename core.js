// Trum Cuoi: the rules. No drawing and no page access here, so sim.js can play it by itself.
const EVO=[['Nhóc quỷ',1],['Lính lác',10],['Kẻ cướp',30],['Chiến binh',60],['Đấu sĩ',100],['Hiệp sĩ quỷ',160],['Kỵ sĩ xương',250],['Sát thủ đêm',400],['Băng quỷ',600],['Tướng quỷ',900],['Long quỷ',1400],['Lôi quỷ',2200],['Quỷ vương',3500],['Ma Vương',0],['Ma Thần',0]];
const PLAYABLE_EVO=3, EVO_MUL=[1,1.5,2.3];
const MOBS={
 ga:{n:'Gà',hp:1,atk:1,cd:1.5,reach:20,rw:1},
 heo:{n:'Heo con',hp:2.4,atk:.9,cd:2,reach:26,rw:1.7},
 cho:{n:'Chó giữ nhà',hp:.9,atk:.7,cd:.8,reach:28,rw:1.3,fast:1},
 bu:{n:'Bù nhìn rơm',hp:2,atk:1.9,cd:2.5,reach:30,rw:1.9,still:1},
 nong:{n:'Nông dân',hp:1.5,atk:1.3,cd:1.7,reach:40,rw:1.8},
 cung:{n:'Cung thủ',hp:.8,atk:1.4,cd:2.2,reach:118,rw:1.9,arrow:1},
 gac:{n:'Lính gác',hp:1.7,atk:1.2,cd:1.6,reach:38,rw:2.2,shield:1},
 vuaga:{n:'Vua Gà',hp:20,atk:3.2,cd:3.4,reach:48,rw:16,boss:1,skill:0},
 bo:{n:'Bò Điên',hp:22,atk:3.5,cd:3.1,reach:50,rw:20,boss:1,skill:1},
 hiepsi:{n:'Hiệp Sĩ Ánh Sáng',hp:18,atk:3.4,cd:3,reach:58,rw:30,boss:1,skill:2}};
// each wave is a crowd: "ga6 heo2" is six hens and two pigs; a boss name comes first
const STAGES=[
 ['ga4','ga6','ga7','ga8 ga2'],
 ['ga7','ga6 heo1','heo3 ga3','ga8 heo3'],
 ['cho5','ga5 cho3','heo3 cho4','cho8 heo3'],
 ['ga10','cho5 ga5','ga9 heo3','vuaga ga6'],
 ['bu2 ga6','cho7 bu2','bu3 heo3 ga4','bu4 ga9'],
 ['nong5','nong5 cho5','nong8 heo2','nong9 cho4'],
 ['heo5 nong4','cho11','nong8 bu3','bo heo4 cho2'],
 ['cung3 nong5','cung4 cho6','bu3 cung5 ga4','nong7 cung6'],
 ['gac5 ga4','gac5 cung4','gac6 nong5','gac7 nong4 cung4'],
 ['gac6 cung5','nong7 gac5','gac8 cung6','hiepsi gac4 cung2']
].map(w=>w.map(t=>t.split(' ').flatMap(p=>{const [,k,n]=p.match(/^([a-z]+)(\d*)$/);return Array(+n||1).fill(k)})));
const CLEAVE=[.4,.5,.6];
const HERO_X=66,FORM_X=80,EDGE=292,LANES=[-20,-7,7,20],CROWD={hp:1.3,ease:.87,atk:.13,rw:.24};
const SKILLS=[
 {n:'Giậm Đất',cd:8,mul:2.5,stun:1.2,d:'Đánh cả hàng, choáng 1 giây'},
 {n:'Cú Húc',cd:12,mul:4,stun:.5,d:'Lao tới, hất văng cả hàng'},
 {n:'Kiếm Ánh Sáng',cd:18,mul:8,stun:0,d:'Chém sáng, trúng tất cả'}];
const UPS={
 atk:{n:'Sức đánh',c:8,g:1.125,v:l=>5+1.6*l+.06*l*l},
 hp:{n:'Máu',c:8,g:1.125,v:l=>60+13*l+.5*l*l},
 reg:{n:'Hồi máu',c:12,g:1.15,v:l=>.6+.35*l+.012*l*l},
 spd:{n:'Tốc đánh',c:40,g:1.3,max:40,v:l=>1+.025*l},
 crit:{n:'Chí mạng',c:50,g:1.28,max:45,v:l=>3+l},
 gold:{n:'Thêm vàng',c:45,g:1.32,max:50,v:l=>5*l}};
const GEAR=[{k:'w',n:'Vũ khí',b:'sức đánh'},{k:'a',n:'Giáp',b:'máu'},{k:'r',n:'Nhẫn',b:'vàng'}];
const RARE=[['Thường',1,60],['Tốt',1.6,26],['Hiếm',2.6,10],['Sử thi',4.2,3.3],['Huyền thoại',7,.7]];
const QUESTS=[
 {t:'Nâng Sức đánh lên 5',p:s=>s.up.atk,m:5,g:40},
 {t:'Qua ải 1-2',p:s=>s.best,m:2,g:60},
 {t:'Nâng Máu lên 5',p:s=>s.up.hp,m:5,g:90},
 {t:'Hạ Vua Gà ở ải 1-4',p:s=>s.best>3?1:0,m:1,g:300},
 {t:'Dùng Giậm Đất 3 lần',p:s=>s.n.sk,m:3,g:250},
 {t:'Lên Lv.10, thành Lính lác',p:s=>s.lv,m:10,g:400},
 {t:'Hóa quỷ 1 lần',p:s=>s.n.rage,m:1,g:500},
 {t:'Đỡ đòn boss 3 lần',p:s=>s.n.guard,m:3,g:700},
 {t:'Hạ Bò Điên ở ải 1-7',p:s=>s.best>6?1:0,m:1,g:2500},
 {t:'Nhặt được 15 món đồ',p:s=>s.n.gear,m:15,g:3000},
 {t:'Lên Lv.30, thành Kẻ cướp',p:s=>s.lv,m:30,g:6000},
 {t:'Hạ Hiệp Sĩ ở ải 1-10',p:s=>s.best>9?1:0,m:1,g:20000}];
const BAL={hp0:16,hpG:2.25,atk0:4,atkG:1.85,gold0:4,goldG:1.55,exp0:5,expG:1.36,need0:28,needG:1.19,bossTime:45,rageTime:10};
const fresh=()=>({v:1,t:0,gold:0,exp:0,lv:1,st:1,best:0,auto:true,push:true,snd:true,up:{atk:0,hp:0,reg:0,spd:0,crit:0,gold:0},gear:{w:null,a:null,r:null},log:[],q:0,rage:0,play:0,won:false,n:{kill:0,sk:0,rage:0,guard:0,gear:0,die:0}});
// fill anything an older save lacks
function loadSave(o){const f=fresh();if(!o||typeof o!=='object'||o.v!==1)return f;for(const k in f){const a=f[k],b=o[k];if(b===undefined)continue;if(a&&typeof a==='object'&&!Array.isArray(a))f[k]={...a,...b};else f[k]=b}f.lv=Math.max(1,f.lv|0);f.best=Math.min(STAGES.length,Math.max(0,f.best|0));f.st=Math.min(STAGES.length,f.best+1,Math.max(1,f.st|0));return f}
class Game{
 constructor(save,rnd=Math.random){this.s=loadSave(save);this.rnd=rnd;this.ev=[];this.cd=[0,0,0];this.form=0;this.enter(this.s.st)}
 emit(k,o){if(this.ev.length<400)this.ev.push({ev:k,...o})}
 // ---- numbers
 evo(){let e=0;for(let i=0;i<PLAYABLE_EVO;i++)if(this.s.lv>=EVO[i][1])e=i;return e}
 mul(){return (1+.05*(this.s.lv-1))*EVO_MUL[this.evo()]}
 g(k){const x=this.s.gear[k];return x?1+x.p/100:1}
 atk(){return UPS.atk.v(this.s.up.atk)*this.mul()*this.g('w')}
 maxhp(){return UPS.hp.v(this.s.up.hp)*this.mul()*this.g('a')}
 reg(){return UPS.reg.v(this.s.up.reg)*this.mul()}
 spd(){return UPS.spd.v(this.s.up.spd)*(this.form>0?1.35:1)}
 crit(){return UPS.crit.v(this.s.up.crit)/100}
 goldMul(){return (1+UPS.gold.v(this.s.up.gold)/100)*this.g('r')}
 need(){return Math.round(BAL.need0*BAL.needG**(this.s.lv-1))}
 cost(k,n=1){const u=UPS[k];let c=0,l=this.s.up[k];for(let i=0;i<n;i++)c+=Math.round(u.c*u.g**(l+i));return c}
 power(){return Math.round(this.atk()*this.spd()*(1+this.crit())*4+this.maxhp()/3+this.reg()*6)}
 mob(k){const s=this.s.st-1,m=MOBS[k];const q=m.boss?{hp:1,atk:1,rw:1}:CROWD;return {hp:BAL.hp0*BAL.hpG**s*m.hp*q.hp*(m.boss?1:CROWD.ease**s),atk:BAL.atk0*BAL.atkG**s*m.atk*q.atk,gold:BAL.gold0*BAL.goldG**s*m.rw*q.rw,exp:BAL.exp0*BAL.expG**s*m.rw*q.rw}}
 // ---- shop
 buy(k,n=1){const u=UPS[k];let b=0;while(b<n&&(!u.max||this.s.up[k]<u.max)){const c=this.cost(k);if(this.s.gold<c)break;this.s.gold-=c;const h=k==='hp'?this.maxhp():0;this.s.up[k]++;if(k==='hp'&&this.hp>0)this.hp+=this.maxhp()-h;b++}return b}
 claim(){const q=QUESTS[this.s.q];if(!q||q.p(this.s)<q.m)return 0;this.s.gold+=q.g;this.s.q++;return q.g}
 // ---- stages
 enter(n){this.s.st=n;this.wave=0;this.hp=this.maxhp();this.state='run';this.runT=.9;this.foes=[];this.shots=[];this.scroll=this.scroll||0;this.anim='run';this.at=0;this.hurtT=0;this.guardT=0;this.guardCd=0;this.timer=0;this.hitDone=true;this.emit('stage',{n})}
 isBossWave(){return MOBS[STAGES[this.s.st-1][this.wave]?.[0]]?.boss}
 spawn(){const w=[...STAGES[this.s.st-1][this.wave]],b=MOBS[w[0]].boss?1:0;for(let i=w.length-1;i>b;i--){const j=b+Math.floor(this.rnd()*(i+1-b));[w[i],w[j]]=[w[j],w[i]]}const off=Math.floor(this.rnd()*4);this.foes=w.map((k,i)=>{const m=this.mob(k),d=MOBS[k],n=i-b,ln=d.boss?-1:(n*3+off)%4;return {k,d,...m,max:m.hp,ln,y:d.boss?2:LANES[ln]+Math.round(this.rnd()*4-2),x:d.boss?EDGE+50:EDGE+Math.floor(n/4)*25+this.rnd()*14+(b?30:0),cd:.3+this.rnd()*1.2,anim:'idle',at:0,stun:0,fl:0,sh:d.shield?1:0,hit:true,id:++Game.ids}});if(this.isBossWave()){this.timer=BAL.bossTime;this.emit('boss',{k:w[0]})}this.state='fight'}
 go(n){if(n<1||n>Math.min(STAGES.length,this.s.best+1))return false;this.s.push=n===this.s.best+1||n===STAGES.length;this.enter(n);return true}
 // ---- player actions
 guard(){if(this.guardCd>0||this.state!=='fight')return false;this.guardT=.5;this.guardCd=.9;this.emit('guardUp',{});return true}
 hasSkill(i){return this.s.best>=[4,7,10][i]}
 skill(i){if(!this.hasSkill(i)||this.cd[i]>0||this.state!=='fight')return false;const t=this.live().filter(f=>f.x<EDGE);if(!t.length)return false;const k=SKILLS[i];this.cd[i]=k.cd;this.s.n.sk++;for(const f of t){this.hit(f,this.atk()*k.mul*(this.form>0?2:1),false,true);f.stun=Math.max(f.stun,f.d.boss?k.stun*.5:k.stun);if(i===1&&!f.d.boss)f.x+=26}this.emit('skill',{i,at:t.map(f=>({x:f.x,y:f.y,b:!!f.d.boss}))});return true}
 transform(){if(this.s.rage<100||this.form>0||this.state!=='fight')return false;this.s.rage=0;this.form=BAL.rageTime;this.s.n.rage++;this.hp=Math.min(this.maxhp(),this.hp+this.maxhp()*.35);this.emit('form',{on:1});return true}
 live(){return this.foes.filter(f=>f.hp>0)}
 addRage(n){if(this.form<=0)this.s.rage=Math.min(100,this.s.rage+n)}
 hit(f,d,crit,big){if(f.hp<=0)return;if(f.sh&&!big){f.sh=0;this.emit('block',{x:f.x,y:f.y});return}f.sh=0;f.hp-=d;f.fl=.12;this.emit('dmg',{x:f.x,y:f.y,k:f.k,d,crit,big});if(f.hp<=0)this.kill(f)}
 kill(f){this.s.n.kill++;const g=f.gold*this.goldMul();this.s.gold+=g;this.emit('kill',{f:{k:f.k,x:f.x,y:f.y,boss:f.d.boss},g});this.exp(f.exp);this.addRage(f.d.boss?0:1.3);if(f.d.boss||this.rnd()<.018)this.drop(f.d.boss?1:0)}
 exp(n){this.s.exp+=n;while(this.s.exp>=this.need()){const e=this.evo(),h=this.maxhp();this.s.exp-=this.need();this.s.lv++;this.hp+=this.maxhp()-h;if(this.evo()>e){this.hp=this.maxhp();this.emit('evo',{e:this.evo()})}else this.emit('lvup',{lv:this.s.lv})}}
 drop(min){let r=this.rnd()*100,i=0;while(i<4&&r>=RARE[i][2]){r-=RARE[i][2];i++}i=Math.max(i,min);const g=GEAR[Math.floor(this.rnd()*3)%3],p=Math.round((8+3*this.s.st)*RARE[i][1]*(.9+.2*this.rnd())),cur=this.s.gear[g.k],up=!cur||p>cur.p,it={k:g.k,r:i,p,st:this.s.st,up};this.s.n.gear++;if(up)this.s.gear[g.k]=it;else{it.g=Math.round(this.mob('ga').gold*(4+6*i));this.s.gold+=it.g}this.s.log=[it,...this.s.log].slice(0,8);this.emit('gear',{it})}
 hurt(d,x){if(this.state!=='fight'&&this.state!=='run')return;this.hp-=d*(this.form>0?.5:1);this.hurtT=.18;this.addRage(1);this.emit('hurt',{d:d*(this.form>0?.5:1)});if(this.hp<=0){this.hp=0;this.lose('chet')}}
 lose(why){this.state='dead';this.deadT=1.6;this.s.n.die++;this.form=0;this.emit('lose',{why,st:this.s.st})}
 win(){const n=this.s.st,first=this.s.best<n;if(first){this.s.best=n;this.emit('clear',{n,first});[4,7,10].forEach((a,i)=>{if(a===n)this.emit('steal',{i})});if(n===STAGES.length){this.s.won=true;this.emit('won',{})}}const nx=this.s.push&&n<STAGES.length?n+1:n;const h=this.hp/this.maxhp(),f=this.form;this.enter(nx);this.hp=this.maxhp()*Math.min(1,h+.35);this.form=f}
 // ---- one step
 step(dt){const s=this.s;s.play+=dt;this.at+=dt;this.hurtT-=dt;this.guardT-=dt;this.guardCd-=dt;for(let i=0;i<3;i++)this.cd[i]=Math.max(0,this.cd[i]-dt);
  if(this.form>0){this.form-=dt;if(this.form<=0)this.emit('form',{on:0})}
  if(this.state==='dead'){this.deadT-=dt;if(this.deadT<=0){const n=s.st;s.push=false;this.enter(Math.max(1,n>s.best?n-1:n>1?n-1:1));if(n===1)s.push=true}return}
  this.hp=Math.min(this.maxhp(),this.hp+this.reg()*dt);
  if(this.state==='run'){this.anim='run';this.scroll+=62*dt;this.runT-=dt;if(this.runT<=0)this.spawn();return}
  const L=this.live(),hx=this.form>0?FORM_X:HERO_X,reach=this.form>0?80:36;
  if(!L.length){this.wave++;if(this.wave>=STAGES[s.st-1].length){this.win();return}this.state='run';this.runT=.8;return}
  if(this.timer>0){this.timer-=dt;if(this.timer<=0){this.lose('gio');return}}
  L.sort((a,b)=>a.x-b.x);const near=L[0],gap=near.x-hx-(near.d.boss?20:0),moving=gap>reach&&this.anim!=='atk';
  if(moving){this.anim='run';this.scroll+=62*dt;for(const f of this.foes)f.x-=62*dt;for(const a of this.shots)a.x-=62*dt}
  // hero swings
  const dur=.95/this.spd();
  if(this.anim==='atk'){if(!this.hitDone&&this.at>=dur*.5){this.hitDone=true;const c=this.rnd()<this.crit(),d=this.atk()*(c?2:1)*(.92+.16*this.rnd())*(this.form>0?3:1);const T=this.form>0?L.filter(f=>f.x-hx<125):L.filter(f=>f.x-hx-(f.d.boss?20:0)<=reach+20);T.forEach((f,i)=>this.hit(f,i<2||this.form>0?d:d*CLEAVE[this.evo()],c));this.addRage(2)}if(this.at>=dur){this.anim='idle';this.at=0}}
  else if(!moving&&this.at>=0){this.anim='atk';this.at=0;this.hitDone=false}
  // foes
  const front={};
  for(const f of L){if(f.hp<=0)continue;f.fl-=dt;f.at+=dt;if(f.stun>0){f.stun-=dt;f.anim='idle';if(!f.d.boss)front[f.ln]=Math.max((front[f.ln]??-99)+14,f.x);continue}
   const want=hx+(f.d.boss?f.d.reach:f.d.arrow?f.d.reach-(f.ln%2)*10:Math.min(f.d.reach,34)-4+(f.ln%2)*5),lim=f.d.boss?want:Math.max(want,(front[f.ln]??-99)+17),wind=f.d.boss?1.05:.42;
   if(f.anim==='atk'){const T=f.d.boss?1.75:.85;if(!f.hit&&f.at>=wind){f.hit=true;if(f.d.arrow)this.shots.push({x:f.x-22,y:f.y,d:f.atk});else if(f.d.boss&&this.guardT>0){this.guardT=0;f.stun=1.7;s.n.guard++;this.addRage(25);this.hit(f,this.atk()*3,true,true);this.emit('guard',{x:f.x})}else{this.hurt(f.atk,f.x);if(f.d.boss)this.emit('slam',{k:f.k})}if(this.state==='dead')return}if(f.at>=T){f.anim='idle';f.at=0;f.cd=f.d.cd-T*.5}}
   else{if(f.x>lim+1&&!f.d.still)f.x=Math.max(lim,f.x-(f.d.fast?82:44)*dt);f.cd-=dt;if(f.cd<=0&&f.x-hx<=(f.d.reach+9)){f.anim='atk';f.at=0;f.hit=false;if(f.d.boss)this.emit('wind',{k:f.k})}}
   if(!f.d.boss)front[f.ln]=f.x}
  for(const a of this.shots){a.x-=150*dt;if(a.x<=hx+6&&!a.z){a.z=1;this.hurt(a.d,a.x);if(this.state==='dead')return}}this.shots=this.shots.filter(a=>!a.z);
  if(s.auto){for(let i=2;i>=0;i--)if(this.hasSkill(i)&&this.cd[i]<=0&&near.x-hx<90&&(L.length>3||this.isBossWave()))this.skill(i);if(s.rage>=100&&(this.isBossWave()||L.length>4))this.transform()}}
 // ---- away from the game
 away(sec){sec=Math.min(sec,8*3600);if(sec<60)return null;const n=Math.max(1,this.s.best),w=STAGES[n-1].flat().filter(k=>!MOBS[k].boss).reduce((a,k)=>a+MOBS[k].rw*CROWD.rw,0),e=.25*sec/28,g=e*w*BAL.gold0*BAL.goldG**(n-1)*this.goldMul(),x=e*w*BAL.exp0*BAL.expG**(n-1);const lv=this.s.lv;this.s.gold+=g;this.exp(x);this.ev=this.ev.filter(v=>v.ev!=='lvup');return {sec,g,lv:this.s.lv-lv}}
}
Game.ids=0;
if(typeof module!=='undefined')module.exports={Game,CROWD,STAGES,MOBS,UPS,EVO,QUESTS,BAL};
