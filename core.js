// Trum Cuoi: the rules. No drawing and no page access here, so sim.js can play it by itself.
const fresh=()=>({v:2,t:0,gold:0,exp:0,lv:1,form:0,st:1,best:0,top:0,auto:true,push:true,retry:true,snd:true,mus:true,up:{atk:0,hp:0,reg:0,spd:0,crit:0,cdmg:0,gold:0},
 soulc:0,stone:0,book:0,gem:0,core:0,key:5,keyT:0,
 inv:{},glv:{w:0,a:0,h:0,b:0,r:0,n:0},chest:0,log:[],sk:[],slots:[0,1,2,3],soul:{},cores:{},kills:{},team:[],cos:[],look:-1,dun:{gold:0,stone:0,book:0,soul:0,rune:0,egg:0,dice:0},reb:0,pt:{},tree:{},sp:{},spOn:[],egg:0,dice:0,opt:{},qv:QV,gen:{},genOn:[],seal:{},grid:[0,0,0,0,0,0,0,0,0],mzT:{d:'',n:0},mzBest:0,med:{},hunt:{d:'',l:[],got:[]},mk:0,mkt:{d:'',l:[],got:[],r:0},brew:0,ngt:0,cas:{},casT:0,nm:{},rune:{},sock:{},dust:0,relic:[],tower:0,raid:{d:'',n:0,best:0},seen:{},fast:false,
 q:0,day:{d:'',c:{},got:{}},login:{d:'',n:0},ach:{},rage:0,play:0,won:false,n:{kill:0,sk:0,rage:0,guard:0,gear:0,die:0,boss:0,brk:0,pull:0,dun:0,enh:0,merge:0,sup:0,weak:0,elite:0,thief:0,sig:0,hunt:0}});
// old saves load too: version 1 kept one best item per slot and had ten stages
function loadSave(o){const f=fresh();if(!o||typeof o!=='object'||!(o.v===1||o.v===2))return f;const keep=f.v;
 for(const k in f){const a=f[k],b=o[k];if(b===undefined||b===null||k==='log'&&o.v===1)continue;if(a&&typeof a==='object'&&!Array.isArray(a))f[k]={...a,...b};else f[k]=b}f.v=keep;
 if(o.v===1){f.top=f.best;f.form=f.lv>=25?2:f.lv>=10?1:0;f.q=0;for(const k of['w','a','r']){const g=o.gear?.[k];if(g)f.inv[k+g.r]=1}}
 {const v=o.qv||1;if(v<QV){let n=f.q,i=0;for(;i<QUESTS.length&&(n>0||(QUESTS[i].nu||1)>v);i++)if((QUESTS[i].nu||1)<=v)n--;f.q=i;f.qv=QV}}
 if(!o.gen&&f.top>=OPEN.gen)for(const k in GEN)if(bossStage(k)<=f.top)f.gen[k]=10;
 if(!o.med)for(let n=1;n<=Math.min(RST,f.top);n++){const B=bossAt(n);if(B)f.med[B]=1}
 f.lv=Math.max(1,f.lv|0);f.best=Math.max(0,f.best|0);f.top=Math.max(f.top|0,f.best);f.st=Math.min(f.best+1,Math.max(1,f.st|0));f.slots=f.slots.slice(0,4);return f}
const regionOf=n=>Math.floor((n-1)/10)%REGIONS.length,tourOf=n=>Math.floor((n-1)/RST),stepOf=n=>(n-1)%10+1;
const stageName=n=>`${regionOf(n)+1}-${stepOf(n)}`+(tourOf(n)?' '+'★'.repeat(Math.min(5,tourOf(n))):'');
const bossAt=n=>REGIONS[regionOf(n)].b[stepOf(n)];
const bossStage=BOSSKEY=>{for(let n=1;n<=RST;n++)if(bossAt(n)===BOSSKEY)return n;return 1e9};
SKILLS.forEach(s=>s.at=bossStage(s.b));
const grow=(G,n)=>{let p=1;for(let i=1;i<n;i++)p*=i<10?G[0]:i<30?G[1]:i<50?G[2]:i<72?G[3]:G[4];return p};
const easeAt=n=>CROWD.ease[0]**Math.min(n-1,19)*CROWD.ease[1]**Math.max(0,Math.min(n-20,20))*CROWD.ease[2]**Math.max(0,n-40);
const parse=t=>t.split(' ').flatMap(p=>{const[,k,n]=p.match(/^([a-z]+)(\d*)$/);return Array(+n||1).fill(k)});
const mix=(n,i)=>{const R=REGIONS[regionOf(n)].m,k=stepOf(n),pool=R.slice(0,Math.min(R.length,2+Math.ceil(k/3))),size=6+Math.floor(k/2)+i*2;const a=pool[(k*3+i*2)%pool.length],b=pool[(k+i+1)%pool.length],c=pool[(k*2+i*3+2)%pool.length];return[...Array(Math.ceil(size*.5)).fill(a),...Array(Math.ceil(size*.3)).fill(b),...Array(Math.floor(size*.2)).fill(c)]};
const wavesOf=n=>{const w=n<=10?FARM[n-1].map(parse):[0,1,2].map(i=>mix(n,i));return[w[0],w[1],w[0],w[2],w[1],w[2]]},ELITE=[3,5];
class Game{
 constructor(save,rnd=Math.random){this.s=loadSave(save);this.rnd=rnd;this.ev=[];this.cd=[0,0,0,0];this.form=0;this.scroll=0;this.petT=[0,0,0];this.genT=[4,6,8];this.bufT=0;this.mb=MZ0;this.stale();this.enter(this.s.st)}
 emit(k,o){if(this.ev.length<500)this.ev.push({ev:k,...o})}
 stale(){this.c=null}
 // ---- every bonus in one place, worked out again only when something changes
 get b(){if(this.c)return this.c;const s=this.s,a={atk:0,hp:0,gold:0,exp:0,cdmg:0,boss:0,skill:0,rage:0,guard:0,away:0};
  const p={atk:1,hp:1,gold:1,exp:1,cdmg:1,boss:1,skill:1,away:1};for(const q of PTS)p[q.b]*=1+q.v*(s.pt[q.k]||0)/100;const T=k=>this.node(k);p.atk*=(1+T('f1')/100)*(T('f7')?1.5:1);p.hp*=(1+T('l1')/100)*(T('f7')?.75:1);p.cdmg*=1+T('f2')/100;p.skill*=1+T('f4')/100;p.gold*=1+T('g1')/100;p.exp*=1+T('g2')/100;p.away*=1+T('g4')/100;p.hp*=1+.1*this.sp('hp');
  {const o={};for(const k in s.opt)for(const l of s.opt[k])if(l)o[l[0]]=(o[l[0]]||0)+OPTS.find(x=>x.k===l[0]).v[l[1]];for(const k in o)p[k]*=1+o[k]/100;this.optSum=o}
  {const S=this.seals();for(const k in S)p[k]*=1+S[k]/100;const F=this.squad();p.atk*=1+F.atk/100;p.hp*=1+F.hp/100}for(const q of SOULS)a[q.k]+=q.v*(s.soul[q.k]||0);for(const i of s.cos)a[COSTUMES[i].b]+=COSTUMES[i].v;
  const R=this.runes();for(const q of R.list)a[q.e.b]+=runeVal(q.l);for(const q of R.links)if(q.s==='all'){a.atk+=q.x;a.hp+=q.x}else a[q.s]+=q.x;
  let own=0;for(const G of GEAR){const r=this.bestOf(G.k);if(r>=0)a[G.b]+=this.gearVal(G,r);for(let q=0;q<7;q++)if(s.inv[G.k+q]!==undefined)own+=RVAL[q]*.06}
  for(const k in s.kills)own+=stars(s.kills[k])*4;s.sk.forEach(l=>own+=(l||0)*2);own+=s.form*5;for(const i in s.sp)own+=3*spStar(s.sp[i]);for(const k in s.gen)own+=5*genStar(s.gen[k]);for(const k in s.med)own+=MEDV*medN(s.med[k]);own+=BREWV*s.brew+ROOM[0].v*(s.cas.throne||0);a.atk+=own;a.hp+=own;
  const c={};for(const k in a)c[k]=1+a[k]/100;for(const k of['atk','hp','gold','exp'])c[k]*=1+(CORES.find(q=>q.k===k).v*(s.cores[k]||0))/100;
  const base=(1+.05*(s.lv-1))*EVO_MUL[s.form]*1.4**Math.min(s.reb,60);const set=1+R.set/100;c.atk*=base*set;c.hp*=base*set;for(const k in p)c[k]*=p[k];c.el=R.main;c.reg=c.hp*(1+T('l2')/100);c.guard=Math.min(.6,a.guard/100);c.own=own;return this.c=c}
 // gems now in the gear, the pairs they make and the bonus for many of one kind
 runes(){const s=this.s,list=[],lv={},cn={};for(const G of GEAR){const id=s.sock[G.k];if(!id)continue;const[,k,l]=id.match(/^([a-z]+)(\d+)$/),e=elem(k);list.push({g:G.k,e,l:+l});lv[k]=Math.max(lv[k]||0,+l);cn[k]=(cn[k]||0)+1}
  const links=LINKS.filter(q=>lv[q.a]&&lv[q.b]).map(q=>({...q,x:Math.round(q.v*(1+.5*(Math.min(lv[q.a],lv[q.b])-1)))}));const most=Math.max(0,...Object.values(cn)),S=SETS.filter(q=>most>=q[0]).pop();return{list,links,set:S?S[1]:0,most,main:list.find(q=>q.g==='w')?.e.k||null}}
 // ---- points, tree, spirits, gear lines
 ptLeft(){return this.s.lv-1-sum({z:0,...this.s.pt})}
 addPt(k,n=1){const c=ptCap(this.s.form),v=Math.min(n,this.ptLeft(),c-(this.s.pt[k]||0));if(v<1)return false;this.s.pt[k]=(this.s.pt[k]||0)+v;this.keepHp();return true}
 keepHp(){const h=this.hp/this.maxhp();this.stale();this.hp=this.maxhp()*h}
 resetPt(){if(this.s.gem<50||!sum({z:0,...this.s.pt}))return false;this.s.gem-=50;this.s.pt={};this.keepHp();return true}
 mem(){const t=this.s.top;let n=t;for(let i=1;i<=t;i++)if(bossAt(i))n+=2;return n-sum({z:0,...this.s.tree})}
 node(k){return(this.s.tree[k]||0)*NODE[k].v}
 inBranch(b){return sum({z:0,...Object.fromEntries(b.l.map(n=>[n.k,this.s.tree[n.k]||0]))})}
 canNode(k){const n=NODE[k];return this.s.top>=OPEN.tree&&(this.s.tree[k]||0)<n.m&&this.inBranch(n.br)>=n.at&&this.mem()>0}
 upNode(k){if(!this.canNode(k))return false;this.s.tree[k]=(this.s.tree[k]||0)+1;this.keepHp();return true}
 resetTree(){if(this.s.gem<100||!sum({z:0,...this.s.tree}))return false;this.s.gem-=100;this.s.tree={};this.keepHp();return true}
 // stars of a spirit that is flying along now, 0 when it is not
 sp(k){const s=this.s;for(const i of s.spOn)if(SPIRITS[i].k===k)return spStar(s.sp[i]||0);return 0}
 spSlots(){return this.s.top>=40?3:this.s.top>=25?2:1}
 hatch(n=1){if(this.s.egg<n||this.s.top<OPEN.spirit)return null;this.s.egg-=n;const a=[];for(let i=0;i<n;i++){const j=this.roll(SP_W),o=spStar(this.s.sp[j]||0);this.s.sp[j]=(this.s.sp[j]||0)+1;a.push({i:j,nu:!o,up:spStar(this.s.sp[j])>o});if(!o&&this.s.spOn.length<this.spSlots())this.s.spOn.push(j)}this.keepHp();return a}
 wearSp(i){const s=this.s,j=s.spOn.indexOf(i);if(j>=0)s.spOn.splice(j,1);else{if(!s.sp[i])return false;s.spOn.push(i);while(s.spOn.length>this.spSlots())s.spOn.shift()}this.keepHp();return true}
 lines(g){return optLines(this.bestOf(g))}
 rollCost(g){const l=this.s.opt[g]||[];return 2**l.filter(x=>x&&x[2]).length}
 rollOpt(g){const n=this.lines(g),s=this.s,c=this.rollCost(g),l=s.opt[g]||[];if(!n||s.dice<c||l.filter(x=>x&&x[2]).length>=n)return false;s.dice-=c;s.opt[g]=Array.from({length:n},(_,i)=>l[i]&&l[i][2]?l[i]:[OPTS[Math.floor(this.rnd()*OPTS.length)%OPTS.length].k,this.roll(OPT_P),0]);this.keepHp();return true}
 lockOpt(g,i){const l=this.s.opt[g]?.[i];if(!l)return false;l[2]=l[2]?0:1;return true}
 // ---- generals
 genSlots(){const t=this.s.top;return t<OPEN.gen?0:t>=70?3:t>=42?2:1}
 // two or three of one element hit harder, three different jobs last longer
 squad(){const L=this.s.genOn.slice(0,this.genSlots()).map(k=>GEN[k]),n={};for(const g of L)n[g[0]]=(n[g[0]]||0)+1;const m=Math.max(0,...Object.values(n));return{atk:m>2?35:m>1?15:0,hp:new Set(L.map(g=>g[1])).size>2?25:0}}
 addGen(k,n){const s=this.s;if(!GEN[k]||s.top<OPEN.gen)return;const a=genStar(s.gen[k]);s.gen[k]=(s.gen[k]||0)+n;const z=genStar(s.gen[k]);if(z>a){if(!a&&s.genOn.length<this.genSlots())s.genOn.push(k);this.keepHp();this.emit('genup',{k,z,nu:!a})}}
 setGen(k){const s=this.s,i=s.genOn.indexOf(k);if(i>=0)s.genOn.splice(i,1);else{if(!genStar(s.gen[k])||!this.genSlots())return false;s.genOn.push(k);while(s.genOn.length>this.genSlots())s.genOn.shift()}this.keepHp();return true}
 // a boss met before, for shards handed out at random
 anyGen(){const L=Object.keys(GEN).filter(k=>bossStage(k)<=this.s.top);return L[Math.floor(this.rnd()*L.length)%L.length]}
 castGen(k,i){const[e,r]=GEN[k],z=genStar(this.s.gen[k]),R=ROLE[r],T=this.live().filter(f=>f.x<EDGE&&!f.hide).sort((a,b)=>a.x-b.x);if(!T.length)return;this.genT[i]=R.cd*(1-.03*z);const f=this.foeEl(),x=this.atk()*GENP(z)*(f&&elem(e).beat===f?1.5:1),mh=this.maxhp();this.emit('gen',{k,r,i,at:T.slice(0,8).map(f=>({x:f.x,y:f.y}))});
  if(r==='all')for(const f of T)this.hit(f,x*3,false,true);else if(r==='one')this.hit(T.find(f=>f.boss||f.el)||T[0],x*8,false,true);else if(r==='heal')this.hp=Math.min(mh,this.hp+mh*(.06+.02*z)*(this.mode==='maze'?.25:1));else if(r==='stun')for(const f of T)f.stun=Math.max(f.stun,(1.2+.25*z)*(f.boss?.3:1));else if(r==='ward')this.ward=Math.max(this.ward,1+.3*z);else if(r==='rage')this.addRage(6+3*z);else if(r==='buff'){this.bufT=6;this.bufV=.15+.05*z}else if(r==='gold'){const g=this.scale(this.lvl).gold*CROWD.rw*2*(4+3*z)*this.b.gold;this.s.gold+=g;this.emit('caught2',{g})}}
 // ---- the seal board
 cells(){return CELL_AT.filter(x=>this.s.top>=x).length}
 cellX(i,G=this.s.grid){const a=G[i];if(!a)return 0;let x=1;for(const j of NEAR[i])if(G[j]&&G[j].slice(0,-1)!==a.slice(0,-1))x+=.15;for(const L of ROWS)if(L.includes(i)&&L.every(j=>G[j]&&G[j].slice(0,-1)===a.slice(0,-1)))x*=2;return x}
 seals(G=this.s.grid){const o={};G.forEach((a,i)=>{if(a){const k=a.slice(0,-1);o[k]=(o[k]||0)+sealVal(k,+a.slice(-1))*this.cellX(i,G)}});return o}
 addSeal(k,l=1,n=1){const id=k+l;this.s.seal[id]=(this.s.seal[id]||0)+n}
 setSeal(i,id){const s=this.s;if(i>=this.cells()||id&&!(s.seal[id]>0))return false;if(s.grid[i])this.addSeal(s.grid[i].slice(0,-1),+s.grid[i].slice(-1));if(id)s.seal[id]--;s.grid[i]=id||0;this.keepHp();return true}
 mergeSeals(){const s=this.s;let n=0;for(let l=1;l<SEALMAX;l++)for(const q of SEALS){const id=q.k+l;let g=s.grid.indexOf(id);while(g>=0&&(s.seal[id]||0)>=2){s.seal[id]-=2;s.grid[g]=q.k+(l+1);n++;g=s.grid.indexOf(id)}while((s.seal[id]||0)>=3){s.seal[id]-=3;this.addSeal(q.k,l+1);n++}}if(n)this.keepHp();return n}
 canSeal(){const s=this.s;return Object.entries(s.seal).some(([id,n])=>+id.slice(-1)<SEALMAX&&(n>=3||n===2&&s.grid.includes(id)))}
 // tries many swaps and keeps the strongest board
 fillSeals(){const s=this.s,N=this.cells(),W={atk:1,hp:.8,boss:.8,skill:.5,cdmg:.6,gold:.35},val=G=>{const o=this.seals(G);let x=0;for(const k in o)x+=Math.log(1+o[k]/100)*W[k];return x};for(let i=0;i<9;i++)if(s.grid[i])this.setSeal(i,0);const P=Object.entries(s.seal).flatMap(([id,n])=>Array(Math.min(9,n)).fill(id)).sort((a,b)=>sealVal(b.slice(0,-1),+b.slice(-1))-sealVal(a.slice(0,-1),+a.slice(-1))).slice(0,24);if(!P.length)return false;let G=[...P];while(G.length<Math.max(9,P.length))G.push(0);const cut=A=>[...A.slice(0,N),...Array(9-N).fill(0)];let best=val(cut(G));for(let t=0;t<900;t++){const a=Math.floor(this.rnd()*N),b=Math.floor(this.rnd()*G.length);if(a===b||G[a]===G[b])continue;[G[a],G[b]]=[G[b],G[a]];const v=val(cut(G));if(v>=best)best=v;else[G[a],G[b]]=[G[b],G[a]]}cut(G).forEach((id,i)=>{if(id)this.setSeal(i,id)});return true}
 // ---- the maze
 openMaze(){return this.s.top>=OPEN.maze}
 mazeLeft(d){return this.s.mzT.d===d?Math.max(0,2-this.s.mzT.n):2}
 maze(d){const s=this.s;if(!this.openMaze()||this.mazeLeft(d)<1||this.mode!=='stage')return false;if(s.mzT.d!==d)s.mzT={d,n:0};s.mzT.n++;this.mb={...MZ0};this.mz={r:0,got:{},bl:[],door:'mob',pick:null};this.hp=this.maxhp();this.mode='maze';this.mazeRoom();return true}
 mazeRoom(){const z=this.mz,h=Math.max(.01,Math.min(1,this.hp/this.maxhp())),r=++z.r,ri=(r*3+this.s.top)%(tourOf(this.s.top)?REGIONS.length:regionOf(this.s.top)+1),R=REGIONS[ri].m,n=5+Math.min(7,Math.floor(r/2));z.boss=r%5===0;z.reg=ri;this.mode='maze';this.lvl=Math.max(10,Math.round(this.s.top*.6))+Math.round(r*1.5);const w=i=>Array.from({length:n},(_,j)=>R[(i+j*(j%3?1:2)+r)%R.length]);this.begin(z.boss?[[this.anyGen()]]:z.door==='rest'?[w(0).slice(0,4)]:[w(0),w(1)]);this.hp=this.maxhp()*h;this.ward=this.mb.ward;this.emit('room',{r,boss:z.boss,door:z.door})}
 mazeWin(){const z=this.mz,s=this.s,m=(z.door==='elite'?2:z.door==='rest'&&!z.boss?0:1)*this.mb.pay,add=(k,n)=>{n=Math.max(0,Math.round(n));if(n)z.got[k]=(z.got[k]||0)+n;return n};if(m){const k=this.anyGen(),n=add('gen',(2+z.r/4)*(z.boss?3:1)*m);this.addGen(k,n)}
  if(s.top>=OPEN.seal){const n=add('seal',(z.boss?3:this.rnd()<.45?1:0)*m);for(let i=0;i<n;i++)this.addSeal(SEALS[Math.floor(this.rnd()*6)%6].k)}s.dust+=add('c_dust',(z.boss?4:1)*m);s.egg+=add('c_egg',z.boss?2*m:0);if(z.r>s.mzBest){s.mzBest=z.r;s.gem+=add('c_gem',10)}
  if(z.door==='rest')this.hp=Math.min(this.maxhp(),this.hp+this.maxhp()*.3);this.day('dun');const L=BLESS.map((_,i)=>i),p=[];while(p.length<3)p.push(L.splice(Math.floor(this.rnd()*L.length),1)[0]);z.pick=p;z.ask='bless';this.state='pick';this.anim='idle';this.foes=[];this.shots=[];this.dots=[];this.emit('roomwin',{r:z.r})}
 mazePick(i){const z=this.mz;if(this.state!=='pick'||!z)return false;if(z.ask==='bless'){const b=BLESS[z.pick[i]];if(!b)return false;const h=this.hp/this.maxhp();z.bl.push(z.pick[i]);b.f?.(this.mb);this.hp=this.maxhp()*Math.min(1,h+(b.heal||0));if((z.r+1)%5===0){z.door='mob';this.mazeRoom()}else z.ask='door'}else{if(!DOORS[i])return false;z.door=DOORS[i].k;this.mazeRoom()}return true}
 mazeEnd(){const z=this.mz;if(!z)return false;const r=this.state==='pick'?z.r:z.r-1;this.mz=null;this.mb=MZ0;this.emit('mazeend',{r,got:z.got});this.enter(this.s.st);return true}
 addRune(k,l=1,n=1){const id=k+l;this.s.rune[id]=(this.s.rune[id]||0)+n}
 put(g,id){const s=this.s;if(id&&!(s.rune[id]>0))return false;if(s.sock[g])s.rune[s.sock[g]]=(s.rune[s.sock[g]]||0)+1;if(id){s.rune[id]--;s.sock[g]=id}else delete s.sock[g];this.stale();return true}
 // three alike make one of the next level; a gem in the gear counts as one of the three
 canRune(){const s=this.s;return Object.entries(s.rune).some(([id,n])=>+id.match(/\d+/)[0]<RUNEMAX&&(n>=3||n===2&&Object.values(s.sock).includes(id)))}
 mergeRunes(){const s=this.s;let n=0;for(let l=1;l<RUNEMAX;l++)for(const e of ELEM){const id=e.k+l,up=e.k+(l+1);for(const g in s.sock)if(s.sock[g]===id&&(s.rune[id]||0)>=2){s.rune[id]-=2;s.sock[g]=up;n++}while((s.rune[id]||0)>=3){s.rune[id]-=3;s.rune[up]=(s.rune[up]||0)+1;n++}}if(n){this.stale();this.emit('merge',{n})}return n}
 // blows are stronger against the element they beat, weaker against the one that beats them
 foeEl(){return this.mode==='raid'?null:this.mode==='night'?REGIONS[this.nr].e:this.mode==='hunt'?GEN[this.hk.k]?.[0]:this.mode==='dun'?'dark':this.mode==='tower'?ELEM[(this.floor-1)%6].k:this.mode==='maze'?ELEM[(this.mz.r+1)%6].k:this.mode==='trial'?null:REGIONS[regionOf(this.lvl)].e}
 counter(){const a=this.b.el,f=this.foeEl();if(!a||!f)return 1;return elem(a).beat===f?COUNTER:elem(f).beat===a?COUNTERED:1}
 rel(i){return this.s.relic[i]||0}
 upRelic(i){const l=this.rel(i);if(l>=RELMAX||this.s.dust<relCost(l))return false;this.s.dust-=relCost(l);while(this.s.relic.length<12)this.s.relic.push(0);this.s.relic[i]=l+1;return true}
 // the tower: one boss a floor, no key needed
 openTower(){return this.s.top>=10}
 towerPay(f){return{gem:10+5*(f%5===0),dust:3+Math.floor(f/4)+(f%5===0?6:0),dice:this.s.top>=16?2+(f%5===0?4:0):0}}
 climb(){if(!this.openTower())return false;const f=this.floor=this.s.tower+1;this.mode='tower';this.lvl=8+Math.round(f*1.5);this.begin([[TOWER[(f-1)%TOWER.length]]]);this.emit('tower',{f});return true}
 // wanted posters and the night market, both new each day
 openHunt(){return this.s.top>=OPEN.hunt}
 tw(k){return this.mode==='hunt'&&this.hk.t.includes(k)}
 pickN(a,n){a=[...a];const r=[];while(r.length<n&&a.length)r.push(a.splice(Math.floor(this.rnd()*a.length),1)[0]);return r}
 hunts(d){const s=this.s;if(s.hunt.d!==d||!s.hunt.l.length){const K=this.pickN(Object.keys(BOSSES).filter(k=>GEN[k]&&s.med[k]),3);s.hunt={d,got:[],l:K.map((k,i)=>({k,lv:Math.max(8,s.top+HUNT[i].lv),t:this.pickN(TWIST.map(q=>q.k),HUNT[i].tw)}))}}return s.hunt}
 goHunt(i,d){if(!this.openHunt()||this.mode!=='stage')return false;const H=this.hunts(d),q=H.l[i];if(!q||H.got.includes(i))return false;this.mode='hunt';this.hk={...q,i};this.lvl=q.lv;this.begin([[q.k]]);this.emit('hunt',{k:q.k,i,t:q.t});return true}
 goodsOf(){return GOODS.map((q,i)=>i).filter(i=>this.s.top>=GOODS[i].at)}
 market(d){const s=this.s;if(s.mkt.d!==d||!s.mkt.l.length)s.mkt={d,r:0,got:[],l:this.pickN(this.goodsOf(),6)};return s.mkt}
 restock(d){const M=this.market(d),p=this.stockCost(d);if(!this.openHunt()||this.s.gem<p)return false;this.s.gem-=p;this.s.mkt={d,r:M.r+1,got:[],l:this.pickN(this.goodsOf(),6)};return true}
 stockCost(d){return 50*2**Math.min(6,this.market(d).r)}
 buyGood(j,d){const s=this.s,M=this.market(d),q=GOODS[M.l[j]];if(!this.openHunt()||!q||M.got.includes(j)||s.mk<q.m||q.k==='key'&&s.key>=20)return null;s.mk-=q.m;M.got.push(j);const n=q.n(s.top);let id=null;
  if(q.k==='key')s.key=Math.min(20,s.key+n);else if(q.k==='rune'){id=ELEM[Math.floor(this.rnd()*6)%6].k;this.addRune(id,3)}else if(q.k==='seal'){id=SEALS[Math.floor(this.rnd()*6)%6].k;this.addSeal(id,3)}else if(q.k==='gen'){id=this.pickN(Object.keys(GEN).filter(k=>s.med[k]),1)[0];this.addGen(id,n)}else s[q.k]+=n;return{k:q.k,n,id}}
 drink(){const s=this.s,p=brewCost(s.brew);if(!this.openHunt()||s.mk<p)return false;s.mk-=p;s.brew++;this.keepHp();return true}
 // the castle and its nightmares
 openCastle(){return this.s.top>=OPEN.castle}
 goldHour(){const n=Math.max(1,this.s.best),w=wavesOf(n).flat();return .35*90*(sum(w.map(k=>MOBS[k].rw*CROWD.rw))+4)*this.scale(n).gold*this.b.gold}
 roomHour(q){const l=this.s.cas[q.k]||0;return q.k==='gold'?this.goldHour()*.1*l:q.h?q.h(l,this.s.top):0}
 casHours(now){const s=this.s;if(!s.casT||s.casT>now)s.casT=now;return Math.min(CASH,(now-s.casT)/36e5)}
 collect(now){const s=this.s,h=this.casHours(now),o={};if(!this.openCastle())return null;for(const q of ROOM){const n=Math.floor(this.roomHour(q)*h);if(n<1)continue;o[q.k]=n;if(q.k==='soul')s.soulc+=n;else s[q.k]+=n}if(!Object.keys(o).length)return null;s.casT=now;return o}
 build(k,now){const q=ROOM.find(q=>q.k===k),s=this.s,l=s.cas[k]||0;if(!q||!this.openCastle()||l>=q.max||s.ngt<q.c(l))return false;this.collect(now);this.casHours(now);s.ngt-=q.c(l);s.cas[k]=l+1;this.keepHp();return true}
 nightOk(r){return this.openCastle()&&r>=0&&r<REGIONS.length&&this.s.top>=(r+1)*10}
 night(r){if(!this.nightOk(r)||this.mode!=='stage')return false;const t=this.s.nm[r]||0;this.mode='night';this.nr=r;this.lvl=nightLv(r,t);this.begin(Object.values(REGIONS[r].b).map(k=>[k]));this.emit('night',{r,t});return true}
 // the boss of the day
 openRaid(){return this.s.top>=12}
 raidOf(d){const n=d.split('-').reduce((a,x)=>a*31+ +x,7);return RAID[n%RAID.length]}
 raidLeft(d){return this.s.raid.d===d?Math.max(0,3-this.s.raid.n):3}
 raidPay(t){return t<1?{gem:3,dust:1,rune:0,stone:5}:{gem:6*t,dust:2*t,rune:Math.ceil(t/2),stone:10*t}}
 raid(d){if(!this.openRaid()||this.raidLeft(d)<1)return false;const s=this.s;if(s.raid.d!==d)s.raid={d,n:0,best:0};s.raid.n++;this.mode='raid';this.lvl=s.top;this.total=0;this.begin([[this.raidOf(d)]]);this.emit('raid',{k:this.raidOf(d)});return true}
 raidTier(){const z=this.scale(this.s.top).hp*BAL.bossHp;return RAIDT.filter(x=>this.total>=x*z).length}
 raidEnd(){const t=this.raidTier(),p=this.raidPay(t),s=this.s;s.gem+=p.gem;s.dust+=p.dust;s.stone+=p.stone;for(let i=0;i<p.rune;i++)this.addRune(ELEM[Math.floor(this.rnd()*6)%6].k);s.raid.best=Math.max(s.raid.best,t);if(t)this.addGen(this.waves[0][0],3*t);if(s.top>=OPEN.seal)for(let i=0;i<Math.ceil(t/3);i++)this.addSeal(SEALS[Math.floor(this.rnd()*6)%6].k);this.day('boss');this.emit('raidend',{t,p,d:this.total});this.enter(s.st)}
 gearVal(G,r){return Math.round(RVAL[r]*G.f*(1+.1*this.s.glv[G.k]))}
 bestOf(k){for(let r=6;r>=0;r--)if(this.s.inv[k+r]>0)return r;return -1}
 atk(){return UPS.atk.v(this.s.up.atk)*this.b.atk*(this.form>0?3:1)*(this.cm||1)*this.mb.atk*(1+STK.atk*(this.stk||0))*(this.bufT>0?1+this.bufV:1)}
 maxhp(){return UPS.hp.v(this.s.up.hp)*this.b.hp*this.mb.hp}
 reg(){return UPS.reg.v(this.s.up.reg)*this.b.reg*(this.mode==='maze'?.12:this.tw('dry')?0:1)}
 spd(){return UPS.spd.v(this.s.up.spd)*(this.form>0?1.35:1)*this.mb.spd}
 crit(){return UPS.crit.v(this.s.up.crit)/100+this.mb.crit}
 cdmg(){return UPS.cdmg.v(this.s.up.cdmg)/100*this.b.cdmg*this.mb.cdmg}
 need(){const l=this.s.lv;return Math.round(BAL.need0*BAL.needG**(l-1)*(1+.12*(l-1)))}
 cost(k,n=1){const u=UPS[k];let c=0,l=this.s.up[k];for(let i=0;i<n;i++)c+=Math.round(u.c*u.g**(l+i));return c}
 power(){const f=this.form,m=this.cm;this.form=0;this.cm=1;const p=this.atk()*this.spd()*(1+this.crit()*(this.cdmg()-1))*4+this.maxhp()/3+this.reg()*4;this.form=f;this.cm=m;return p}
 scale(n){return{hp:BAL.hp0*grow(BAL.hpG,n),atk:BAL.atk0*grow(BAL.atkG,n),gold:BAL.gold0*BAL.goldG**(n-1),exp:BAL.exp0*BAL.expG**(n-1)}}
 mob(k,n=this.lvl){const z=this.scale(n),m=MOBS[k];const e=Math.max(0,1-(n-1)/6),M=this.mod||{};return{hp:z.hp*m.hp*CROWD.hp*easeAt(n)*(1-.45*e)*(M.hp||1)*(this.mode==='maze'&&this.mz.door==='elite'?1.9:1),atk:z.atk*m.atk*CROWD.atk*CROWD.soft**Math.max(0,Math.min(50,n-15))*(M.atk||1)*this.mb.foe*(this.mode==='maze'&&this.mz.door==='elite'?1.4:1),gold:z.gold*m.rw*CROWD.rw*(1+2.6*e)*(M.gold||1),exp:z.exp*m.rw*CROWD.rw}}
 day(k,n=1){const c=this.s.day.c;c[k]=(c[k]||0)+n}
 // ---- shops
 buy(k,n=1){const u=UPS[k];let b=0;while(b<n&&(!u.max||this.s.up[k]<u.max)){const c=this.cost(k);if(this.s.gold<c)break;this.s.gold-=c;const h=this.maxhp();this.s.up[k]++;if(k==='hp'&&this.hp>0)this.hp+=this.maxhp()-h;b++}if(b)this.day('up',b);return b}
 soulCost(k){const q=SOULS.find(q=>q.k===k);return Math.round(q.c*q.g**(this.s.soul[k]||0))}
 buySoul(k){const q=SOULS.find(q=>q.k===k),c=this.soulCost(k),l=this.s.soul[k]||0;if(this.s.soulc<c||q.max&&l>=q.max)return false;this.s.soulc-=c;this.s.soul[k]=l+1;this.stale();return true}
 enhCost(k){return Math.round(4*1.16**this.s.glv[k])}
 enhance(k){const c=this.enhCost(k);if(this.s.stone<c||this.bestOf(k)<0)return false;this.s.stone-=c;this.s.glv[k]++;this.s.n.enh++;this.stale();return true}
 canMerge(k){for(let r=0;r<6;r++)if((this.s.inv[k+r]||0)>(r===this.bestOf(k)?5:4))return true;return false}
 merge(k){let n=0;for(let r=0;r<6;r++){const id=k+r;while((this.s.inv[id]||0)>=(r===this.bestOf(k)?6:5)){this.s.inv[id]-=5;this.s.inv[k+(r+1)]=(this.s.inv[k+(r+1)]||0)+1;n++}}if(n){this.s.n.merge+=n;this.stale();this.emit('merge',{n})}return n}
 roll(w){let x=this.rnd()*sum(w),i=0;while(i<w.length-1&&(x-=w[i])>=0)i++;return i}
 chestLv(){return Math.min(20,Math.floor(Math.sqrt(this.s.chest/6)))}
 chestW(l=this.chestLv()){const m=Math.min(6,1+Math.floor(l/3.3));return RARE.map((_,r)=>r>m?0:Math.max(.02,100*.34**Math.abs(r-l*.22)*(r>l*.22?.55**(r-l*.22):1)))}
 addGear(k,r,quiet){const id=k+r,nu=this.s.inv[id]===undefined,up=r>this.bestOf(k);this.s.inv[id]=(this.s.inv[id]||0)+1;this.s.n.gear++;const it={k,r,up,nu};if(!quiet){this.s.log=[it,...this.s.log].slice(0,10);this.emit('gear',{it})}if(up||nu)this.stale();return it}
 open(n=10){const c=n*10;if(this.s.gem<c)return null;this.s.gem-=c;this.s.n.pull+=n/10;const a=[];for(let i=0;i<n;i++){const w=this.chestW();this.s.chest++;a.push(this.addGear(GEAR[Math.floor(this.rnd()*6)%6].k,this.roll(w),true))}return a}
 drop(boss){const R=Math.min(6,1+regionOf(this.lvl)*.75+tourOf(this.lvl)*2),w=RARE.map((_,r)=>r>R?0:100*(boss?.5:.3)**Math.abs(r-(boss?R*.5:R*.25)));this.addGear(GEAR[Math.floor(this.rnd()*6)%6].k,this.roll(w))}
 buyCos(i){const q=COSTUMES[i];if(this.s.cos.includes(i)||(q.m?this.s.mk<q.m:this.s.gem<q.c))return false;if(q.m)this.s.mk-=q.m;else this.s.gem-=q.c;this.s.cos.push(i);this.s.look=100+i;this.stale();return true}
 wear(v){this.s.look=v}
 lookId(){const s=this.s;return s.look>=100&&s.cos.includes(s.look-100)?'k'+(s.look-100):'h'+(s.look>=0&&s.look<=s.form?s.look:s.form)}
 // skills: owned once their boss has fallen
 owned(i){return this.s.top>=SKILLS[i].at}
 slotsOpen(){const n=SKILLS.filter(s=>this.s.top>=s.at).length;return SLOT_AT.filter(a=>n>a).length}
 skCost(i){return Math.round(3*1.25**(this.s.sk[i]||0))}
 upSkill(i){const c=this.skCost(i);if(!this.owned(i)||this.s.book<c)return false;this.s.book-=c;this.s.sk[i]=(this.s.sk[i]||0)+1;this.s.n.sup++;this.stale();return true}
 equip(slot,i){if(!this.owned(i)||slot>=this.slotsOpen())return false;const o=this.s.slots.indexOf(i);if(o>=0)this.s.slots[o]=this.s.slots[slot];this.s.slots[slot]=i;this.cd[slot]=Math.max(this.cd[slot],3);return true}
 skMul(i){return SKILLS[i].mul*(1+.12*(this.s.sk[i]||0))*(awOf(this.s.sk[i])>1?1.6:1)*this.b.skill}
 // helpers that follow the hero
 petSlots(){return this.s.form>=6?3:this.s.form>=3?2:1}
 team(k){const s=this.s,i=s.team.indexOf(k);if(i>=0){s.team.splice(i,1);return}if(stars(s.kills[k]||0)<1)return;s.team.push(k);while(s.team.length>this.petSlots())s.team.shift()}
 petAtk(k){return this.atk()*(1+.4*this.rel(4))*(.1+.06*stars(this.s.kills[k]||0))*(1+.12*MOBS[k].rw)}
 // dungeons and keys
 tick(now){const s=this.s;if(!s.keyT||s.keyT>now)s.keyT=now;const d=Math.floor((now-s.keyT)/12e5);if(d>0){if(s.key<10)s.key=Math.min(10,s.key+d);s.keyT+=d*12e5}}
 newDay(d){const s=this.s;if(s.day.d!==d)s.day={d,c:{},got:{}};return s.login.d!==d}
 loginGift(d){const s=this.s;if(s.login.d===d)return 0;const g=LOGIN[s.login.n%7];s.login={d,n:s.login.n+1};s.gem+=g;s.key=Math.min(20,s.key+2);return g}
 claimDay(k){const q=DAILY.find(q=>q.k===k),y=this.s.day;if(y.got[k]||(y.c[k]||0)<q.m)return 0;y.got[k]=1;this.s.gem+=q.gem;if(DAILY.every(q=>y.got[q.k])&&!y.got.all){y.got.all=1;this.s.gem+=60;this.s.key=Math.min(20,this.s.key+2);return q.gem+60}return q.gem}
 achGem(a){const l=this.s.ach[a.k]||0;return 20+l*15}
 claimAch(k){const a=ACHIEVE.find(a=>a.k===k),l=this.s.ach[k]||0;if(l>=a.s.length||a.v(this.s)<a.s[l])return 0;const g=this.achGem(a);this.s.ach[k]=l+1;this.s.gem+=g;return g}
 claim(){const q=QUESTS[this.s.q];if(!q||q.p(this.s)<q.m)return null;this.s.gold+=q.g;this.s.gem+=q.gem||0;this.s.q++;return q}
 dunLvl(k,f){return 7+Math.round(f*2.6)}
 dunPay(k,f){return k==='gold'?this.scale(Math.max(this.dunLvl(k,f),this.s.best)).gold*70*this.b.gold:k==='stone'?Math.round(14*1.17**f):k==='book'?Math.round(7*1.15**f):k==='rune'?4+Math.floor(f/3):k==='egg'?2+Math.floor(f/4):k==='dice'?4+Math.floor(f/2):Math.round(30*1.19**f)}
 pay(k,n){if(k==='gold')this.s.gold+=n;else if(k==='soul')this.s.soulc+=n;else if(k==='rune'){for(let i=0;i<n;i++)this.addRune(ELEM[Math.floor(this.rnd()*6)%6].k)}else this.s[k]+=n}
 openDun(){return this.s.top>=8}
 dungeon(k){if(this.s.key<1||!this.openDun())return false;this.s.key--;this.mode='dun';this.dk=k;this.lvl=this.dunLvl(k,this.s.dun[k]+1);this.begin(DUNGEONS.find(d=>d.k===k).w.map(parse));this.timer=60;this.emit('dun',{k});return true}
 sweep(k){const f=this.s.dun[k];if(this.s.key<1||f<1)return 0;this.s.key--;const p=this.dunPay(k,f);this.pay(k,p);this.day('dun');this.s.n.dun++;return p}
 canTrial(){const e=this.s.form+1,q=EVO[e];return !!q&&this.s.lv>=q[1]&&this.s.reb>=(q[2]||0)}
 trial(){if(!this.canTrial())return false;this.mode='trial';this.lvl=Math.max(3,Math.min(this.s.top,Math.round(EVO[this.s.form+1][1]/3.9+1)));this.begin([['bong']]);this.emit('trial',{e:this.s.form+1});return true}
 // start again stronger
 coresFor(n=this.s.best){return n<30?0:Math.floor(3*((n-20)/10)**1.7)}
 rebirth(){const c=this.coresFor();if(!c)return 0;const s=this.s;s.core+=c;s.reb++;for(const k in s.up)s.up[k]=0;s.best=Math.min(s.best-10,2*(s.cores.start||0));s.gold=100+this.scale(s.best+1).gold*900;this.back=0;this.fails=0;s.rage=0;this.form=0;s.push=true;this.stale();this.mode='stage';this.enter(s.best+1);this.emit('rebirth',{c});return c}
 buyCore(k){const q=CORES.find(q=>q.k===k),l=this.s.cores[k]||0;if(this.s.core<1||q.max&&l>=q.max)return false;this.s.core--;this.s.cores[k]=l+1;this.stale();return true}
 // ---- stages
 enter(n){this.mode='stage';this.s.st=n;this.lvl=n;this.begin([...wavesOf(n),[bossAt(n)||'chief']]);this.emit('stage',{n})}
 begin(w){this.bound=this.holding=false;this.waves=w;this.mod=this.mode==='stage'?modOf(this.lvl):null;this.wave=0;this.cm=this.counter();this.saved=false;if(this.rel(7)&&this.mode!=='dun')this.s.rage=Math.max(this.s.rage,8*this.rel(7));this.hp=this.maxhp();this.state='run';this.runT=.8;this.foes=[];this.shots=[];this.anim='run';this.at=0;this.hurtT=this.guardT=this.guardCd=this.timer=this.ward=this.poison=0;this.dots=[];this.hitDone=true;this.late=0}
 opened(k){return k==='reb'||k==='core'?this.s.top>=OPEN[k]||this.s.reb>0:!OPEN[k]||this.s.top>=OPEN[k]}
 isBossWave(){const k=this.waves[this.wave]?.[0];return k==='chief'||!!BOSSES[k]}
 rf(f){return this.mod?.sp||1}
 foe(k,i,ln,x,o={}){const m=this.mob(k),d=MOBS[k];return{k,d,...m,max:m.hp,ln,y:LANES[ln]+Math.round(this.rnd()*4-2),x,cd:.3+this.rnd()*1.2,anim:'idle',at:0,stun:0,fl:0,sh:d.shield?1:0,hit:true,id:++Game.ids,...o}}
 spawn(){let w=[...this.waves[this.wave]];this.state='fight';this.waveT=0;if(this.isBossWave())return this.spawnBoss(w[0]);const cn=this.mod?.cnt;if(cn<1)w=w.filter((_,i)=>i%2===0);else if(cn>1)w=w.concat(w.filter((_,i)=>i%2));for(let i=w.length-1;i>0;i--){const j=Math.floor(this.rnd()*(i+1));[w[i],w[j]]=[w[j],w[i]]}const off=Math.floor(this.rnd()*4);this.foes=w.map((k,i)=>this.foe(k,i,(i*3+off)%4,EDGE+Math.floor(i/4)*25+this.rnd()*14));
  if(this.mode==='stage'){if(ELITE.includes(this.wave)){const k=w[0],m=this.mob(k);this.foes.push(this.foe(k,0,1,EDGE+20,{el:1,hp:m.hp*6,max:m.hp*6,atk:m.atk*2.2,gold:m.gold*7,exp:m.exp*6,sh:0}));if(this.rnd()<this.node('g5')/100)this.foes.push(this.foe(k,1,2,EDGE+46,{el:1,hp:m.hp*6,max:m.hp*6,atk:m.atk*2.2,gold:m.gold*7,exp:m.exp*6,sh:0}))}
   if(this.s.top>=4&&this.rnd()<.035){const m=this.mob('cuop');this.foes.push(this.foe('cuop',0,2,EDGE+10,{thief:1,left:8,hp:m.hp*7,max:m.hp*7,atk:0,gold:m.gold*45,exp:m.exp*4}));this.emit('thief',{})}}}
 spawnBoss(k){const z=this.scale(this.lvl);let d,n,key=k;
  if(k==='chief'){const R=REGIONS[regionOf(this.lvl)].m,m=MOBS[R[(stepOf(this.lvl)*2+1)%Math.min(R.length,2+Math.ceil(stepOf(this.lvl)/3))]];key=R[(stepOf(this.lvl)*2+1)%Math.min(R.length,2+Math.ceil(stepOf(this.lvl)/3))];d={n:'Đầu đàn '+m.n,hp:BAL.chiefHp/BAL.bossHp,atk:.7,cd:3,reach:46,bw:14,mv:stepOf(this.lvl)%2?['slam']:['slam','weak'],adds:0,chief:1}}
  else d=BOSSES[k];n=k==='bong'?.9:1;
  const up=Math.max(0,Math.min(60,this.lvl-15)),hp=z.hp*BAL.bossHp*d.hp*n*BAL.upHp**up,f={k:key,d:{...d,boss:1},hp,max:hp,atk:z.atk*BAL.bossAtk*d.atk*BAL.upAtk**up*this.mb.foe,gold:z.gold*(d.chief?5:14),exp:z.exp*(d.chief?4:12),x:EDGE+50,y:2,ln:-1,cd:1.6,anim:'idle',at:0,stun:0,fl:0,sh:0,hit:true,mi:0,vul:0,id:++Game.ids,boss:1};
  {const z=this.sp('freeze');if(z&&!d.chief)f.stun=1.5+.6*z}this.foes=[f];if(this.tw('hp'))f.hp=f.max*=1.6;if(this.tw('atk'))f.atk*=1.4;if(this.tw('fast'))f.d.cd*=.65;this.timer=this.tmax=(this.tw('time')?35:BAL.bossTime)+4*this.rel(0);this.emit('boss',{k:key,n:d.n,chief:d.chief,t:d.t})}
 go(n){if(n<1||n>this.s.best+1)return false;this.s.push=n===this.s.best+1;this.enter(n);return true}
 // ---- player actions
 streak(n){const a=this.stk||0;this.stk=Math.max(0,Math.min(STK.max,a+n));if(this.stk===STK.max&&a<STK.max)this.emit('stkmax',{})}
 guard(){if(this.guardCd>0||this.state!=='fight')return false;this.guardT=(.45+.05*this.rel(6)+this.node('l4')/100)*(this.s.fast?1.7:1);this.guardCd=this.guardT+.1;this.emit('guardUp',{});return true}
 // a tap means what the boss asks for: hit a spot, break the shield, or block
 tap(x,y){const b=this.boss();this.holding=true;if(b&&this.state==='fight'){if(b.sg)return this.sigTap(b,x,y);if(b.wk){let j=-1,q=26;b.wk.forEach((p,i)=>{const d=Math.hypot(b.x+p.x-x,b.y+p.y-y);if(!p.hit&&d<q){q=d;j=i}});if(j>=0)return this.weak(b,j)}if(b.sd>0){this.hitShield(b,this.atk()*(this.s.fast?.9:.5));this.emit('tap',{x:b.x,y:b.y});return 'tap'}}return this.guard()?'guard':''}
 weak(b,j){b.wk[j].hit=1;this.s.n.weak++;this.emit('weak',{x:b.x+b.wk[j].x,y:b.y+b.wk[j].y,n:b.wk.filter(p=>!p.hit).length});this.hit(b,this.atk()*3.5*(1+.25*this.rel(10)),true,true);if(b.hp>0&&b.wk.every(p=>p.hit)){b.wk=null;b.stun=Math.max(b.stun,2.4);b.vul=2.4;this.emit('down',{x:b.x,t:'weak'});this.addRage(20)}return 'weak'}
 release(){this.holding=false;const b=this.boss();if(b?.sg?.k==='release'&&b.sg.p>0)this.sigLet(b)}
 // ---- the tricks. Places are on screen: x from the left, y up from the fighting line
 startSig(f){const id=f.k==='bong'?'bong':Object.keys(BOSSES).find(k=>k===f.k);let q=SIGS[id];if(!q)return;if(q.k==='mix')q=MIXED[q.of[(f.mix=(f.mix??-1)+1)%q.of.length]];const nth=f.su||0;f.su=nth+1;const g={...q,t:0,ok:0,bad:0,rate:Math.min(SIGT.cap,SIGT.lim[q.rise?'rise':q.fall?'fall':q.k]||9,SIGT.base+SIGT.reg*Math.min(12,Math.floor((this.lvl-1)/10))+SIGT.nth*Math.min(3,nth)+(f.mad?SIGT.mad:0)),first:!this.s.seen[id+q.k]},R=(a,b)=>a+this.rnd()*(b-a),hx=this.hx||HERO_X;this.s.seen[id+q.k]=1;
  if(g.k==='objs'){if(g.fall||g.rise)g.num+=2*Math.min(2,nth);else if(g.miss==='hatch')g.num+=Math.min(1,nth);g.o=[];for(let i=0;i<g.num;i++){const o={t:-(g.gap||0)*i,life:g.life+(g.gap||g.all?0:i*.25)};if(g.bind){const a=i/g.num*6.28+.5;o.x=hx+Math.cos(a)*25;o.y=-26+Math.sin(a)*24}else if(g.fall){o.x=hx-30+((i*37)%70);o.y0=-88;o.y1=-8;o.y=o.y0}else if(g.rise){o.x=28+((i*67+20)%165);o.y=-4-((i*29)%34)}else if(g.sp==='x_fruit'){o.x=f.x-34+i*22;o.y=-62+((i*3)%2)*22}else{o.x=hx+34+i*30;o.y=-2+((i*2)%3)*9-8}g.o.push(o)}if(g.bind)this.bound=true}
  if(g.k==='pick'){g.T=g.swap?6.2:4.2;g.c=[];for(let i=0;i<g.num;i++)g.c.push({x:hx+34+i*46,y:g.swap?-34:-6,s:i});g.right=Math.floor(this.rnd()*g.num);g.sw=g.swap?3:0;g.ready=g.swap?2.6:.7;f.hide=true}
  if(g.k==='order'){g.o=[];const at=[[-4,-60],[40,-22],[-34,-24],[46,-72],[4,-96]];for(let i=0;i<g.num;i++)g.o.push({x:hx+78+at[i][0]+R(-4,4),y:at[i][1]+R(-4,4)});for(let i=g.num-1;i>0;i--){const j=Math.floor(this.rnd()*(i+1));[g.o[i],g.o[j]]=[g.o[j],g.o[i]]}g.ready=g.mem?.5+g.num*.55:.5;g.T=g.ready+(g.mem?g.num*1.25:4)+(g.num>4?.8:0);g.i=0}
  if(g.k==='bar'){g.T=9;g.z=.5;g.w=.17;g.v=.85}
  if(g.k==='release'){g.T=9;g.p=0;g.z=.62;g.w=.13}
  if(g.k==='hold'){g.up=0;g.down=0;g.tick=0}
  if(g.k==='duel'){g.sig=R(1.3,3.1);g.T=g.sig+Math.max(SIGT.duel,g.win-.05*nth)*g.rate}
  if(g.k==='rush'){g.left=g.num;g.ph='out';g.home=f.x;g.hits=0}
  if(g.k==='beat'){g.o=[];for(let i=0;i<g.num;i++)g.o.push({h:g.hs?(i*3+f.mi)%g.hs:[1,0,2,1,2,0,1,2][(i*3+f.mi)%8],at:1+i*.62});g.T=1+g.num*.62+.4}
  f.sg=g;f.anim='idle';f.at=0;this.guardT=0;this.emit('sig',{id,k:g.k,n:g.n,first:g.first})}
 // won or lost: winning knocks the boss down, losing hurts by how much was missed
 sigEnd(f,win,part=1){if(!win)f.miss=1;const g=f.sg;if(!g)return;f.sg=null;f.hide=false;this.bound=false;f.cd=f.d.cd*.7;if(g.k==='rush')f.x=Math.max(g.home,f.x>g.home+40?g.home:f.x);
  if(win){this.s.n.sig++;this.streak(2);f.stun=3;f.vul=3;this.addRage(25);this.emit('down',{x:f.x,t:'sig'});this.hit(f,this.atk()*7*(1+.25*this.rel(10)),true,true)}
  else{this.streak(-STK.miss);this.emit('sigbad',{k:f.k});if(part>0){this.sigPain(g,f.atk*2.1*part*(f.mad?1.2:1),f.x);this.emit('slam',{k:f.k})}}}
 sigPain(g,d,x){const room=Math.max(0,SIGT.most*this.maxhp()-(g.took||0));d=Math.min(d*SIGT.pain*(1-this.node('l5')/100),room/(this.form>0?.5:1));g.took=(g.took||0)+d*(this.form>0?.5:1);this.hurt(d,x)}
 sigHurt(f,z){this.sigPain(f.sg,f.atk*z,f.x);this.emit('slam',{k:f.k})}
 sigTap(f,x,y){const g=f.sg,near=(o,r)=>Math.hypot(o.x-x,o.y-y)<r,hx=this.hx||HERO_X;
  if(g.k==='objs'){let b=null,q=27;for(const o of g.o){const d=Math.hypot(o.x-x,o.y-y);if(!o.z&&o.t>=0&&d<q){q=d;b=o}}if(b){b.z=1;g.ok++;this.emit('sigok',{x:b.x,y:b.y})}return 'sig'}
  if(g.k==='mash'){g.ok++;this.emit('sigok',{x:hx-8+this.rnd()*16,y:-20-this.rnd()*20,small:1});if(g.ok>=g.need)this.sigEnd(f,true);return 'sig'}
  if(g.k==='pick'){if(g.t<g.ready)return '';const i=g.c.findIndex(o=>near(o,27));if(i>=0){if(g.c[i].s===g.right)this.sigEnd(f,true);else this.sigEnd(f,false)}return 'sig'}
  if(g.k==='order'){if(g.t<g.ready)return '';const i=g.o.findIndex((o,j)=>j>=g.i&&near(o,22));if(i<0)return 'sig';if(i===g.i){g.i++;this.emit('sigok',{x:g.o[i].x,y:g.o[i].y});if(g.i>=g.num)this.sigEnd(f,true)}else this.sigEnd(f,false);return 'sig'}
  if(g.k==='bar'){if(g.t<.45)return 'sig';const p=this.sigBar(g);if(Math.abs(p-g.z)<=g.w){g.ok++;this.emit('sigok',{x:120,y:-50});g.w*=.78;g.v*=1.18;g.z=.2+this.rnd()*.6;if(g.ok>=g.need)this.sigEnd(f,true)}else{g.bad++;this.emit('sigbad',{k:f.k});if(g.bad>=2)this.sigEnd(f,false)}return 'sig'}
  if(g.k==='duel'){if(g.t<.6)return 'sig';if(g.t<g.sig)this.sigEnd(f,false);else{this.emit('fastest',{ms:Math.round((g.t-g.sig)*1000)});this.sigEnd(f,true)}return 'sig'}
  if(g.k==='rush'){if(g.ph==='in'){const gap=f.x-hx-f.d.bw;if(gap<74&&gap>-16){g.hits++;g.left--;this.emit('guard',{x:f.x});this.hit(f,this.atk()*2,true,true);if(f.hp<=0)return 'sig';if(g.left<=0)this.sigEnd(f,g.hits===g.num,1-g.hits/g.num);else g.ph='out'}}return 'sig'}
  if(g.k==='beat'){const o=g.o.find(o=>!o.z&&Math.abs(o.at-g.t)<.34);if(o){const p=this.sigHead(f,o.h);if(near(p,30)){o.z=1;g.ok++;this.emit('sigok',p)}}return 'sig'}
  return 'sig'}
 sigLet(f){const g=f.sg;if(Math.abs(g.p-g.z)<=g.w){g.ok++;this.emit('sigok',{x:120,y:-50});g.w*=.8;g.z=.45+this.rnd()*.4;g.p=0;if(g.ok>=g.need)this.sigEnd(f,true)}else{g.p=0;g.bad++;this.emit('sigbad',{k:f.k});if(g.bad>=2)this.sigEnd(f,false)}}
 sigBar(g){return .5+.5*Math.sin(g.t*g.v*3.4)}
 sigHead(f,h){return f.k==='mangxa'?[{x:f.x-44,y:-24},{x:f.x-34,y:-54},{x:f.x-18,y:-84},{x:f.x+4,y:-100},{x:f.x+32,y:-90}][h]:[{x:f.x-36,y:-44},{x:f.x-24,y:-72},{x:f.x+12,y:-90}][h]}
 sigStep(f,dt){const g=f.sg,hx=this.hx||HERO_X;dt*=g.rate;g.t+=dt;
  // the reflex soul can answer a trick by itself, once per trick
  if(!g.self&&g.t>1.2){g.self=1;if(this.rnd()<this.b.guard*.6){this.emit('guard',{x:f.x,self:1});return this.sigEnd(f,true)}}
  if(g.k==='objs'){for(const o of g.o){if(o.z)continue;o.t+=dt;if(o.t<0)continue;if(g.fall)o.y=o.y0+(o.y1-o.y0)*Math.min(1,o.t/o.life)**1.6;if(g.miss==='heal')f.hp=Math.min(f.max,f.hp+f.max*SIGT.heal*dt);
     if(o.t>=o.life){o.z=2;g.bad++;if(g.miss==='hatch'){for(let i=0;i<SIGT.hatch;i++)this.foes.push(this.foe('ga',0,Math.floor(this.rnd()*4)%4,o.x+i*12+20));this.emit('hatch',{x:o.x,y:o.y})}else if(g.miss==='hit'&&!g.all)this.sigHurt(f,.55);if(this.state!=='fight')return}}
   if(f.sg&&g.o.every(o=>o.z))this.sigEnd(f,g.bad===0||g.num>5&&g.bad===1,(g.miss==='hit'?g.all?1:0:.7)*g.bad/g.num);return}
  if(g.k==='mash'){if(g.t>=g.T)this.sigEnd(f,false,1-.5*g.ok/g.need);return}
  if(g.k==='pick'){if(g.swap&&g.t<g.ready){const n=Math.floor((g.t-.7)/.6);if(n>=0&&n<3&&n!==g.sn){g.sn=n;const a=n%3,b=(n+1+Math.floor(this.rnd()*2))%3;const A=g.c[a],B=g.c[b];if(A!==B){[A.tx,B.tx]=[B.x0??B.x,A.x0??A.x];A.x0=A.tx;B.x0=B.tx}}for(const o of g.c)if(o.tx!==undefined)o.x+=(o.tx-o.x)*Math.min(1,dt*9)}if(g.t>=g.T)this.sigEnd(f,false);return}
  if(g.k==='order'||g.k==='bar'||g.k==='duel'){if(g.t>=g.T)this.sigEnd(f,false);return}
  if(g.k==='release'){if(this.holding){g.p+=dt*(.5+.12*g.ok);if(g.p>=1)this.sigLet(f)}if(f.sg&&g.t>=g.T)this.sigEnd(f,false);return}
  if(g.k==='hold'){if(g.t<.8)return;if(this.holding)g.up+=dt;else{g.down+=dt;g.tick+=dt;if(g.tick>.45){g.tick=0;this.sigHurt(f,.5);if(this.state!=='fight')return}}if(g.t>=g.T+.8)this.sigEnd(f,g.up>=g.T*.72,0);return}
  if(g.k==='rush'){if(g.ph==='out'){f.x+=230*dt;if(f.x>EDGE+50){g.ph='wait';g.wt=.5+this.rnd()*.7;this.emit('wind',{k:f.k,rush:1})}}else if(g.ph==='wait'){g.wt-=dt;if(g.wt<=0)g.ph='in'}else{f.x-=g.v*(1+.14*(g.num-g.left))*dt;if(f.x-hx-f.d.bw<-18){g.left--;this.sigHurt(f,g.num>1?.8:1.6);if(this.state!=='fight')return;if(g.left<=0)this.sigEnd(f,false,0);else g.ph='out'}}return}
  if(g.k==='beat'){for(const o of g.o)if(!o.z&&g.t>o.at+.34){o.z=2;g.bad++;this.sigHurt(f,.4);if(this.state!=='fight')return}if(g.t>=g.T)this.sigEnd(f,g.ok>=g.num-2,0)}}
 boss(){return this.foes.find(f=>f.boss&&f.hp>0)}
 skill(slot){const i=this.s.slots[slot];if(slot>=this.slotsOpen()||i===undefined||!this.owned(i)||this.cd[slot]>0||this.state!=='fight')return false;if(this.bound)return false;let t=this.live().filter(f=>f.x<EDGE&&!f.hide);if(!t.length)return false;const k=SKILLS[i];t.sort((a,b)=>a.x-b.x);if(k.near)t=t.slice(0,k.near);this.cd[slot]=k.cd*(1-.04*this.rel(9))*(1-.03*this.sp('cd'))*(awOf(this.s.sk[i])>0?.85:1)*this.mb.cd*(this.tw('slow')?2:1);this.s.n.sk++;
  this.emit('skill',{i,at:t.map(f=>({x:f.x,y:f.y,b:!!f.boss}))});if(k.heal)this.hp=Math.min(this.maxhp(),this.hp+this.maxhp()*k.heal);if(k.ward)this.ward=k.ward;
  const strike=()=>{for(const f of k.near?t.filter(f=>f.hp>0):this.live().filter(f=>f.x<EDGE&&!f.hide)){if(k.exec&&!f.boss&&f.hp<f.max*k.exec)f.hp=0.01;this.hit(f,this.atk()*this.skMul(i)*(f.boss?1:1+.15*this.sp('mob')),false,true);if(f.hp>0){if(k.stun)f.stun=Math.max(f.stun,f.boss?k.stun*.35:k.stun);if(k.push&&!f.boss)f.x+=k.push;if(k.pull&&!f.boss)f.x=Math.min(f.x,(this.hx||HERO_X)+34+this.rnd()*26)}}};
  strike();const tw=awOf(this.s.sk[i])>2;if(k.ticks||tw)this.dots.push({n:(k.ticks||1)*(tw?2:1)-1,t:.55,fn:strike,i});return true}
 transform(){if(this.s.rage<100||this.form>0||this.state!=='fight')return false;this.s.rage=0;this.form=BAL.rageTime+this.rel(11);this.s.n.rage++;this.hp=Math.min(this.maxhp(),this.hp+this.maxhp()*.35);this.emit('form',{on:1});return true}
 live(){return this.foes.filter(f=>f.hp>0)}
 addRage(n){if(this.form<=0)this.s.rage=Math.min(100,this.s.rage+n*this.b.rage)}
 hitShield(b,d){b.sd-=d;b.fl=.1;if(b.sd<=0){b.sd=0;b.chT=0;b.stun=3.2;b.vul=3.2;this.s.n.brk++;this.addRage(20);this.emit('down',{x:b.x,t:'break'})}}
 hit(f,d,crit,big){if(f.hp<=0||f.hide)return;if(f.hp>f.max*.7)d*=1+.08*this.sp('fresh');if(f.boss){if(this.timer<12&&this.timer>0)d*=1+.15*this.sp('last');if(f.hp<f.max*.3)d*=1+this.node('f6')/100}else if(!f.ft){f.ft=1;const z=this.sp('first');if(z)d+=f.max*(.05+.02*z)*(f.el?.4:1)}if(this.node('l7'))d*=1+.8*(1-Math.max(0,this.hp)/this.maxhp());{const z=this.sp('venom');if(z&&!big)f.ven=[3,this.atk()*.08*z]}if(f.sh&&!big){f.sh=0;this.emit('block',{x:f.x,y:f.y});return}f.sh=0;if(f.boss){d*=this.b.boss*this.mb.boss*(f.vul>0?1.5:1);if(f.sd>0){this.emit('dmg',{x:f.x,y:f.y,k:f.k,boss:1,d,shield:1});return this.hitShield(f,d)}}if(this.mode==='raid'&&f.boss)this.total+=d;else f.hp-=d;f.fl=.12;this.emit('dmg',{x:f.x,y:f.y,k:f.k,boss:f.boss,d,crit,big});if(f.hp>0&&!f.boss&&!f.el&&f.hp<f.max*(.06+.02*this.sp('exec'))*(this.sp('exec')?1:0))f.hp=0;if(f.d.thorn&&!big)this.hurt(this.maxhp()*.004,f.x,1);if(f.hp<=0)this.kill(f)}
 kill(f){const s=this.s;if(f.d.revive&&!f.rv){f.rv=1;f.hp=f.max*.5;f.stun=.8;this.emit('revive',{x:f.x,y:f.y});return}
  s.n.kill++;this.day('kill');if(this.mb.eat)this.hp=Math.min(this.maxhp(),this.hp+this.maxhp()*this.mb.eat);const lucky=!f.boss&&this.rnd()<.03*this.rel(2),g=f.gold*(1+STK.pay*(this.stk||0))*this.b.gold*(lucky?5:1)*(!f.boss&&this.rnd()<.07*this.sp('gold2')?2:1)*(this.node('g7')&&s.play%60<12?3:1);s.gold+=g;if(lucky)this.emit('egg',{x:f.x,y:f.y});if(f.thief){s.n.thief++;s.gem+=3;this.emit('caught',{x:f.x,g})}
  if(s.top>=10&&this.mode==='stage'&&(f.boss||f.el||this.rnd()<.004)){const n=f.boss?(f.d.chief?1:3):1;if(!f.el||this.rnd()<.5){const e=REGIONS[regionOf(this.lvl)].e;this.addRune(e,1,n);this.emit('rune',{e,n,x:f.x,y:f.y})}}if(this.mode==='stage'&&(f.el||f.boss)){const two=this.rnd()<this.node('g6')/100?2:1,B=f.boss&&!f.d.chief;if(s.top>=OPEN.spirit&&(B||this.rnd()<.22)){s.egg+=two;this.emit('find',{i:'c_egg',x:f.x,y:f.y})}if(s.top>=16&&(B||this.rnd()<.3)){s.dice+=two*(B?2:1);this.emit('find',{i:'c_dice',x:f.x,y:f.y})}}if(f.el){s.n.elite++;if(s.top>=6)s.stone+=Math.round(2*1.03**this.lvl)}
  this.emit('kill',{f:{k:f.k,x:f.x,y:f.y,boss:f.boss,chief:f.d.chief},g});this.exp(f.exp*this.b.exp*(this.rnd()<.07*this.sp('exp2')?2:1));this.addRage(f.boss?0:1.2);
  if(!f.boss){const a=stars(s.kills[f.k]||0),q=s.kills[f.k]=(s.kills[f.k]||0)+1,z=stars(q);if(z>a){this.stale();this.emit(a?'star':'recruit',{k:f.k,z});if(!a&&s.team.length<this.petSlots())s.team.push(f.k)}if(s.top>=3&&this.rnd()<.16)this.souls(Math.max(1,Math.round(1.055**this.lvl*(this.mod?.soul||1))),f);if(this.rnd()<.006*(this.mod?.drop||1)*(1+this.node('g3')/100))this.drop()}
  else if(this.mode==='stage'){s.n.boss++;if(!f.d.chief){const o=s.med[f.k]||0,m=o|1|(f.su&&!f.miss?2:0)|(this.tmax-this.timer<30?4:0);if(m!==o){s.med[f.k]=m;const n=medN(m)-medN(o);s.gem+=10*n;this.stale();this.emit('medal',{k:f.k,m,n})}this.addGen(f.k,s.gen[f.k]?1:10);if(s.top>=OPEN.seal&&this.rnd()<.5)this.addSeal(SEALS[Math.floor(this.rnd()*6)%6].k)}this.day('boss');if(s.top>=3)this.souls(Math.round((f.d.chief?4:12)*1.055**this.lvl),f);if(!f.d.chief||this.rnd()<.3)this.drop(1);if(s.top>=6)s.stone+=Math.round((f.d.chief?1:4)*1.03**this.lvl);if(!f.d.chief&&s.top>=6)s.book+=Math.round(2*1.02**this.lvl);for(const o of this.foes)if(!o.boss&&o.hp>0){o.hp=0;this.emit('kill',{f:{k:o.k,x:o.x,y:o.y},g:0})}}}
 souls(n,f){this.s.soulc+=n;this.emit('soul',{n,x:f.x,y:f.y})}
 exp(n){const s=this.s;n*=1+STK.pay*(this.stk||0);s.exp+=n;let u=0;while(s.exp>=this.need()&&u<500){s.exp-=this.need();s.lv++;u++}if(u){const h=this.hp/this.maxhp();this.stale();this.hp=this.maxhp()*h;this.emit('lvup',{lv:s.lv})}}
 hurt(d,x,soft){if(this.state!=='fight'&&this.state!=='run')return;if(this.ward>0){if(!soft)this.emit('ward',{});return}d*=(this.form>0?.5:1)*(1-STK.def*(this.stk||0));if(this.waveT>75&&!(this.timer>0))d*=1.07**Math.min(150,this.waveT-75);this.hp-=d;if(!soft){this.hurtT=.18;this.addRage(.8)}this.emit('hurt',{d,soft});if(!soft&&this.node('l6')&&!this.thorning){this.thorning=1;const t=this.live().sort((a,b)=>a.x-b.x)[0];if(t&&t.x<EDGE)this.hit(t,this.atk()*this.node('l6')/100,false,true);this.thorning=0}if(this.hp<=0){if(this.rel(3)&&!this.saved){this.saved=true;this.hp=this.maxhp()*.2*this.rel(3);this.ward=1.5;this.emit('phoenix',{});return}this.hp=0;this.lose('chet')}}
 lose(why){this.streak(-STK.miss);if(this.mode==='raid')return this.raidEnd();if(this.mode==='maze'){this.s.n.die++;this.form=0;this.poison=0;return this.mazeEnd()}this.state='dead';this.deadT=1.5;this.s.n.die++;this.form=0;this.poison=0;this.emit('lose',{why,mode:this.mode,left:this.boss()?this.boss().hp/this.boss().max:0})}
 win(){const s=this.s;if(this.mode==='maze')return this.mazeWin();if(this.mode==='dun'){const k=this.dk,f=++s.dun[k],p=this.dunPay(k,f);this.pay(k,p);this.day('dun');s.n.dun++;this.emit('dunwin',{k,f,p});return this.enter(s.st)}
  if(this.mode==='tower'){const p=this.towerPay(this.floor);s.tower=this.floor;s.gem+=p.gem;s.dust+=p.dust;s.dice+=p.dice;this.addGen(this.waves[0][0],3);this.emit('towerwin',{f:this.floor,...p});return this.enter(s.st)}
  if(this.mode==='hunt'){const q=this.hk,m=HUNT[q.i].m,n=2*(q.i+1);if(!s.hunt.got.includes(q.i))s.hunt.got.push(q.i);s.mk+=m;s.n.hunt++;this.addGen(q.k,n);this.emit('huntwin',{k:q.k,m,n});return this.enter(s.st)}
  if(this.mode==='night'){const r=this.nr,t=s.nm[r]||0,n=nightPay(r,t);s.nm[r]=t+1;s.ngt+=n;this.emit('nightwin',{r,t:t+1,n});return this.enter(s.st)}
  if(this.mode==='trial'){s.form++;this.stale();this.emit('evo',{e:s.form});return this.enter(s.st)}
  const n=s.st,first=s.best<n,rec=s.top<n;if(first){s.best=n;if(rec){s.top=n;const g=bossAt(n)?30:6;s.gem+=g;this.emit('clear',{n,g,boss:bossAt(n)});SKILLS.forEach((k,i)=>{if(k.at===n){const o=this.slotsOpen();for(let q=0;q<o;q++)if(!this.owned(s.slots[q])||s.slots[q]===undefined)s.slots[q]=i;if(!s.slots.slice(0,o).includes(i)&&s.slots.slice(0,o).length<o)s.slots.push(i);this.emit('steal',{i})}});if(n===RST){s.won=true;this.emit('won',{})}}}
  const h=this.hp/this.maxhp(),f=this.form;this.fails=first?0:this.fails;this.enter(s.push?n+1:n);this.hp=this.maxhp()*Math.min(1,h+.4);this.form=f}
 // ---- one step
 step(dt){if(this.state==='pick'){this.anim='idle';return}if(this.bufT>0)this.bufT-=dt;if(this.bound&&!this.live().some(f=>f.sg))this.bound=false;const s=this.s;this.run=72*(1+.12*this.rel(5));s.play+=dt;this.at+=dt;this.hurtT-=dt;this.guardT-=dt;this.guardCd-=dt;this.ward-=dt;for(let i=0;i<4;i++)this.cd[i]=Math.max(0,this.cd[i]-dt);
  if(this.form>0){this.form-=dt;if(this.form<=0)this.emit('form',{on:0})}
  if(this.state==='dead'){this.deadT-=dt;if(this.deadT<=0){const n=s.st;if(this.mode!=='stage')return this.enter(n);this.fails=(this.fails||0)+1;s.push=false;this.back=Math.min(900,40*1.45**this.fails);this.want=this.power();this.target=Math.max(n,this.back>0&&this.target>n?this.target:n);this.enter(Math.max(1,n-1));if(n===1)s.push=true}return}
  if(!s.push&&s.retry&&this.mode==='stage'&&this.back>0){this.back-=dt;if(this.back<=0||this.power()>this.want*1.35){this.back=0;this.go(Math.min(s.best+1,this.target||s.best+1));s.push=true;return}}
  if(this.state==='fight'&&!(this.timer>0)){const a=this.waveT;this.waveT+=dt;if(a<75&&this.waveT>=75)this.emit('angry',{})}
  const mh=this.maxhp();this.hp=Math.min(mh,this.hp+this.reg()*dt);if(this.poison>0){this.poison-=dt;this.hp=Math.max(mh*.02,this.hp-mh*.008*dt)}
  for(const q of this.dots){q.t-=dt;if(q.t<=0&&q.n>0){q.n--;q.t=.55;q.fn();this.emit('tick',{i:q.i})}}this.dots=this.dots.filter(q=>q.n>0);
  if(this.state==='run'){this.anim='run';this.scroll+=this.run*dt;this.runT-=dt;if(this.runT<=0)this.spawn();return}
  const L=this.live(),big=this.form>0||s.form>=5&&this.lookId()[0]==='h'&&+this.lookId().slice(1)>=5,hx=HERO_X+(this.form>0?12:big?6:0),reach=this.form>0?80:big?44:36;this.hx=hx;
  if(!L.length){this.wave++;if(this.wave>=this.waves.length){this.win();return}this.state='run';this.runT=.55;return}
  if(this.timer>0){this.timer-=dt;if(this.mode==='raid'){const b=this.boss();if(b)b.hp=b.max*Math.max(.01,this.timer/this.tmax)}if(this.timer<=0){if(this.mode==='raid')return this.raidEnd();this.lose('gio');return}}
  L.sort((a,b)=>a.x-b.x);const near=L[0],bw=f=>f.boss?f.d.bw:0,gap=Math.min(...L.slice(0,3).map(f=>f.x-hx-bw(f))),sg=near.sg||L.find(f=>f.sg)?.sg,still=this.bound||L.every(f=>f.hide)||sg?.k==='rush'&&L.length<2,moving=gap>reach&&this.anim!=='atk'&&!still&&!sg;
  if(moving){this.anim='run';this.scroll+=this.run*dt;for(const f of this.foes)f.x-=this.run*dt;for(const a of this.shots)a.x-=this.run*dt}
  const dur=.95/this.spd();
  if(this.anim==='atk'){if(!this.hitDone&&this.at>=dur*.5){this.hitDone=true;const c=this.rnd()<this.crit(),d=this.atk()*(c?this.cdmg()*(this.mod?.cd||1):1)*(.92+.16*this.rnd());const T=this.form>0?L.filter(f=>f.x-hx<135):L.filter(f=>f.x-hx-bw(f)<=reach+20);T.forEach((f,i)=>this.hit(f,i<2+this.rel(8)+this.node('f5')+this.mb.cleave||this.form>0||f.boss?d:d*CLEAVE[s.form],c));if(T.length&&this.rnd()<this.node('f3')/100){this.emit('twice',{});T.slice(0,3).forEach(f=>this.hit(f,d,c))}if(T.length)this.hp=Math.min(mh,this.hp+mh*((.003*this.rel(1)+this.node('l3')/1000)*(this.mode==='maze'?.3:1)+this.mb.leech));this.addRage(1.6)}if(this.at>=dur){this.anim='idle';this.at=0}}
  else if(still)this.anim='idle';
  else if(!moving&&gap<=reach&&this.at>=0){this.anim='atk';this.at=0;this.hitDone=false}
  s.team.forEach((k,i)=>{this.petT[i]=(this.petT[i]||0)+dt;if(i<this.petSlots()&&this.petT[i]>1.25+i*.2&&gap<reach+50){this.petT[i]=0;const t=L.filter(f=>f.hp>0).slice(0,2);for(const f of t)this.hit(f,this.petAtk(k),false,true);if(t.length)this.emit('pet',{i,k,x:t[0].x,y:t[0].y})}});
  s.genOn.forEach((k,i)=>{if(i>=this.genSlots())return;this.genT[i]-=dt;if(this.genT[i]<=0&&!still&&gap<reach+60)this.castGen(k,i)});if(this.state!=='fight')return;
  const front={};
  {const z=this.sp('burn');if(z){this.burnT=(this.burnT||0)+dt;if(this.burnT>10){this.burnT=0;this.emit('burn',{});for(const f of L)if(!f.hide&&!f.sd){const w=(.03+.01*z)*(f.boss?.5:1)*f.hp;if(this.mode==='raid'&&f.boss)this.total+=this.atk()*10*z;else f.hp-=w;f.fl=.12}}}}
  for(const f of L){if(f.hp<=0)continue;if(f.ven&&!f.hide){f.ven[0]-=dt;if(this.mode==='raid'&&f.boss)this.total+=f.ven[1]*dt;else if(!f.sd)f.hp-=f.ven[1]*dt;if(f.ven[0]<=0)f.ven=null;if(f.hp<=0){this.kill(f);if(f.hp<=0)continue}}f.fl-=dt;f.at+=dt;f.vul-=dt;if(f.sg){this.sigStep(f,dt);if(this.state!=='fight')return;continue}if(f.stun>0){f.stun-=dt;f.anim='idle';if(!f.boss)front[f.ln]=Math.max((front[f.ln]??-99)+14,f.x);continue}
   if(f.boss){this.bossStep(f,dt,hx);if(this.state!=='fight')return;continue}
   if(f.thief){f.left-=dt;if(f.left>0)f.x=Math.max(Math.min(f.x,hx+34+(f.ln%2)*5),f.x-70*dt);else{f.x+=150*dt;if(f.x>EDGE+30){f.hp=0;this.emit('fled',{})}}continue}
   const want=hx+(f.d.shot?f.d.reach-(f.ln%2)*10:Math.min(f.d.reach,34)-4+(f.ln%2)*5),lim=Math.max(want,(front[f.ln]??-99)+17);
   if(f.anim==='atk'){if(!f.hit&&f.at>=.42){f.hit=true;if(f.d.shot)this.shots.push({x:f.x-22,y:f.y,d:f.atk,k:f.d.shot});else{this.hurt(f.atk,f.x);if(f.d.poison)this.poison=4;if(f.d.leech)f.hp=Math.min(f.max,f.hp+f.max*.12*.75**(f.lc=(f.lc||0)+1));if(f.d.steal)s.gold=Math.max(0,s.gold-f.gold*2)}if(this.state==='dead')return}if(f.at>=.85){f.anim='idle';f.at=0;f.cd=f.d.cd-.42}}
   else{if(f.x>lim+1&&!f.d.still)f.x=Math.max(lim,f.x-(f.d.fast?86:48)*(this.mod?.sp||1)*dt);f.cd-=dt*(this.mod?.sp||1);if(f.cd<=0&&f.x-hx<=f.d.reach+9){f.anim='atk';f.at=0;f.hit=false}}
   front[f.ln]=f.x}
  for(const a of this.shots){a.x-=150*dt;if(a.x<=hx+6&&!a.z){a.z=1;this.hurt(a.d,a.x);if(this.state==='dead')return}}this.shots=this.shots.filter(a=>!a.z);
  if(s.auto){const B=this.isBossWave();if(near.x-hx<100&&(L.length>3||B))for(let i=3;i>=0;i--)if(this.cd[i]<=0)this.skill(i);if(s.rage>=100&&(B||L.length>5))this.transform()}}
 bossStep(f,dt,hx){const d=f.d,want=hx+d.reach,mad=f.hp<f.max*.3;if(mad&&!f.mad){f.mad=1;this.emit('mad',{x:f.x})}
  if(d.adds&&!f.add&&f.hp<f.max*.6){f.add=1;const R=REGIONS[regionOf(this.lvl)].m;for(let i=0;i<6;i++)this.foes.push(this.foe(R[(i+stepOf(this.lvl))%Math.min(R.length,3)],i,i%4,EDGE+Math.floor(i/4)*25+this.rnd()*10));this.emit('adds',{})}
  if(f.wk){f.wkT-=dt;if(f.wkT<=0)f.wk=null}
  if(f.sd>0){f.chT-=dt;if(f.chT<=0){f.sd=0;this.emit('boom',{k:f.k});this.hurt(f.atk*(this.guardT>0?1.2:2.6),f.x);this.emit('slam',{k:f.k});f.cd=d.cd}return}
  if(f.anim==='atk'){if(!f.hit&&f.at>=f.w){f.hit=true;const c=f.combo>0;let ok=this.guardT>0;const self=!ok&&this.rnd()<this.b.guard;if(ok||self){this.guardT=0;this.guardCd=0;f.ok=(f.ok||0)+1;if(ok){this.s.n.guard++;this.day('guard');this.streak(1)}this.addRage(c?10:22);this.hit(f,this.atk()*(c?1.5:3)*(1+.25*this.rel(10)),true,true);this.emit('guard',{x:f.x,self});if(f.hp>0&&(!c||f.combo===1&&f.ok>=3)){f.stun=1.8;f.vul=1.8;f.anim='idle';f.combo=0;f.cd=d.cd}}else{this.streak(c?-1:-STK.miss);this.hurt(f.atk*(c?.5:1)*(f.mad?1.25:1),f.x);this.emit('slam',{k:f.k})}if(this.state==='dead')return}
   if(f.at>=f.w+(f.combo>1?.12:.7)){if(f.combo>1){f.combo--;f.at=0;f.hit=false;f.w=.62;this.emit('wind',{k:f.k})}else{f.combo=0;f.anim='idle';f.at=0;f.cd=d.cd*(f.mad?.6:1)*.8}}return}
  if(f.x>want+1)f.x=Math.max(want,f.x-34*dt);if(!f.wk)f.cd-=dt;
  if(f.cd<=0&&f.x-hx<=d.reach+8){const m=d.mv[f.mi++%d.mv.length];
   if(m==='slam'||m==='combo'){f.anim='atk';f.at=0;f.hit=false;f.ok=0;f.combo=m==='combo'?3:0;f.w=m==='combo'?.95:1.1;this.emit('wind',{k:f.k,m})}
   if(m==='sig')this.startSig(f);
   if(m==='charge'){f.sd=f.sdMax=f.max*.085;f.chT=f.chMax=5;this.emit('charge',{k:f.k})}
   if(m==='weak'){f.wk=[0,1,2].map(i=>({x:-22+i*20+Math.round(this.rnd()*10-5),y:-22-((i*2+f.mi)%3)*22-Math.round(this.rnd()*6)}));f.wkT=4.5;f.cd=1;this.emit('weakOn',{})}}}
 // ---- away from the game
 awayMax(){return 10*3600}
 away(sec){sec=Math.min(sec,this.awayMax());if(sec<60)return null;const s=this.s,n=Math.max(1,s.best),w=wavesOf(n).flat(),rw=sum(w.map(k=>MOBS[k].rw*CROWD.rw))+4,e=.35*sec/40,z=this.scale(n),g=e*rw*z.gold*this.b.gold*(1+(this.b.away-1)),x=e*rw*z.exp*this.b.exp*.6,so=s.top>=3?Math.round(e*w.length*.16*1.055**n):0;const lv=s.lv;s.gold+=g;s.soulc+=so;const k=w[0];for(const k of new Set(w))s.kills[k]=(s.kills[k]||0)+Math.round(e*w.filter(q=>q===k).length*.5);this.exp(x);this.stale();this.ev=this.ev.filter(v=>v.ev!=='lvup');return{sec,g,so,lv:s.lv-lv}}
}
Game.ids=0;
if(typeof module!=='undefined')module.exports={Game};
