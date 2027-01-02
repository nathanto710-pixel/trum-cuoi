// made by en.py from data.js, do not edit
// Trum Cuoi: everything that is content or a number to tune. Rules are in core.js.
const EVO=[['Little demon',1],['Grunt',10],['Bandit',25],['Warrior',45],['Brawler',70],['Demon Knight',95],['Bone Rider',120],['Night Assassin',145],['Frost Demon',170],['Demon Captain',195],['Dragon Demon',220],['Storm Demon',245],['Demon Lord',270],['Demon King',315,1],['Demon God',365,5]];
const EVO_MUL=[1,2,4,8,16,32,64,128,256,512,1024,2048,4096,12288,49152];
// what every new form brings, all of them stay
const FORMP=['Newborn, has nothing','Each hit strikes 1 more enemy','Every 3rd hit throws a piercing knife','Every 4th hit sends a wave through the pack','Attacks 15% faster','Demon shield: blocks 1 hit every 12 seconds','Dead enemies may turn into ghosts that stab their friends','10% more crit chance','Hits can freeze enemies','30% more damage to bosses','Breathes fire every 8 seconds','Zaps 3 enemies every 2 seconds','Starts each stage with half the rage bar','Slash waves hit twice as hard','Calls a black sun every 12 seconds'];
// hp, atk, seconds between hits, reach, reward; flags explain the trick in the foe book
const MOBS={
 ga:{n:'Chicken',hp:1,atk:1,cd:1.5,reach:20,rw:1,t:'Weak, but comes in flocks'},
 heo:{n:'Piglet',hp:2.3,atk:.9,cd:2,reach:26,rw:1.7,t:'Tanky, charges straight in'},
 cho:{n:'Guard Dog',hp:.9,atk:.7,cd:.8,reach:28,rw:1.3,fast:1,t:'Runs fast, bites nonstop'},
 bu:{n:'Scarecrow',hp:2,atk:1.9,cd:2.5,reach:30,rw:1.9,still:1,t:'Stands still, spins hard'},
 nong:{n:'Farmer',hp:1.5,atk:1.3,cd:1.7,reach:40,rw:1.8,t:'Long fork, pokes from afar'},
 cung:{n:'Archer',hp:.8,atk:1.4,cd:2.2,reach:118,rw:1.9,shot:'arrow',t:'Low HP, shoots from afar'},
 gac:{n:'Guard',hp:1.7,atk:1.2,cd:1.6,reach:38,rw:2.2,shield:1,t:'Shield stops the first hit'},
 slime:{n:'Leaf Slime',hp:1.3,atk:.9,cd:1.6,reach:26,rw:1.1,t:'Jumps on your head'},
 soi:{n:'Gray Wolf',hp:1,atk:.9,cd:.9,reach:30,rw:1.4,fast:1,t:'Hunts in packs, very fast'},
 nam:{n:'Poison Shroom',hp:1.6,atk:1.2,cd:2,reach:44,rw:1.6,poison:1,t:'Toxic spores drain HP'},
 ong:{n:'Giant Bee',hp:.8,atk:1.1,cd:1.2,reach:30,rw:1.5,fast:1,poison:1,t:'Fast flyer, poison sting'},
 tieuphu:{n:'Woodcutter',hp:2,atk:1.8,cd:2.2,reach:38,rw:2.2,t:'Slow axe, heavy pain'},
 doi:{n:'Cave Bat',hp:.8,atk:.9,cd:1,reach:28,rw:1.3,fast:1,leech:1,t:'Bites to heal itself'},
 nhenda:{n:'Rock Spider',hp:1.5,atk:1,cd:1.8,reach:50,rw:1.7,t:'Spits webs from afar'},
 nguoida:{n:'Rock Golem',hp:3.2,atk:1.1,cd:2.2,reach:30,rw:2.2,shield:1,t:'Thick armor, toughest in the cave'},
 thomo:{n:'Miner',hp:1.5,atk:1.5,cd:1.6,reach:36,rw:1.9,t:'Swings a mean pickaxe'},
 boxuong:{n:'Skeleton',hp:1.1,atk:1.2,cd:1.4,reach:34,rw:1.8,revive:1,t:'Gets up once after dying'},
 bocap:{n:'Scorpion',hp:1.5,atk:1.3,cd:1.6,reach:36,rw:1.7,poison:1,t:'Poison tail'},
 ran:{n:'Cobra',hp:1,atk:1.5,cd:1.3,reach:34,rw:1.7,poison:1,t:'Fast bite, heavy poison'},
 xuongrong:{n:'Angry Cactus',hp:2.4,atk:1,cd:2.2,reach:56,rw:2,still:1,thorn:1,t:'Hit it and the spikes hit back'},
 xacuop:{n:'Mummy',hp:2.2,atk:1.1,cd:1.9,reach:46,rw:1.9,t:'Throws bandages from afar'},
 cuop:{n:'Desert Raider',hp:1.4,atk:1.5,cd:1.3,reach:36,rw:2.6,fast:1,steal:1,t:'Each hit steals some gold'},
 giapsat:{n:'Iron Soldier',hp:2.6,atk:1.3,cd:1.7,reach:36,rw:2.3,shield:1,t:'Big shield, thick armor'},
 phapsu:{n:'Mage',hp:.9,atk:2,cd:2.4,reach:112,rw:2.3,shot:'orb',t:'Magic orbs from afar, very painful'},
 quyda:{n:'Gargoyle',hp:2,atk:1.4,cd:1.6,reach:34,rw:2,t:'A statue that can fly'},
 sachma:{n:'Haunted Book',hp:1,atk:1.5,cd:1.7,reach:92,rw:2,shot:'page',t:'Shoots pages'},
 kybinh:{n:'Cavalry',hp:2.2,atk:1.7,cd:1.7,reach:48,rw:2.6,fast:1,t:'Charges with a lance'},
 canhcut:{n:'Penguin',hp:1.1,atk:1,cd:1.3,reach:26,rw:1.5,t:'Waddles in by the dozen'},
 cao:{n:'Snow Fox',hp:1,atk:1.2,cd:.9,reach:30,rw:1.7,fast:1,t:'Darts across the snow'},
 tuyet:{n:'Snowman',hp:2.3,atk:1.4,cd:2.1,reach:100,rw:2,shot:'snowball',t:'Throws snowballs'},
 yeubang:{n:'Ice Imp',hp:1.4,atk:1.7,cd:1.7,reach:40,rw:2.1,t:'Ice spikes circle around it'},
 thosan:{n:'Hunter',hp:1.8,atk:1.6,cd:1.6,reach:42,rw:2.2,t:'Long spear, seasoned'},
 thienthan:{n:'Cherub',hp:1,atk:1.6,cd:1.9,reach:116,rw:2.1,shot:'arrow',t:'Shoots arrows from the sky'},
 linhthien:{n:'Heaven Guard',hp:2.3,atk:1.6,cd:1.5,reach:42,rw:2.4,shield:1,t:'Golden armor, long spear'},
 may:{n:'Angry Cloud',hp:1.6,atk:1.9,cd:1.9,reach:60,rw:2.2,t:'Drops lightning on your head'},
 kylan:{n:'Unicorn',hp:2,atk:1.8,cd:1.5,reach:46,rw:2.6,fast:1,t:'Charges like the wind'},
 mat:{n:'God Eye',hp:1.7,atk:2.2,cd:2.2,reach:108,rw:2.6,shot:'bolt',t:'Light beams from afar'},
 cua:{n:'Rock Crab',hp:2.4,atk:1.5,cd:1.6,reach:34,rw:2.3,shield:1,t:'Hard shell stops the first hit'},
 sua:{n:'Jolt Jelly',hp:1.2,atk:2,cd:2,reach:104,rw:2.3,shot:'bolt',t:'Shocks from afar'},
 canoc:{n:'Pufferfish',hp:1.7,atk:1.7,cd:1.7,reach:36,rw:2.2,thorn:1,poison:1,t:'Puffs up, full of poison spikes'},
 camap:{n:'Shark',hp:2,atk:2,cd:1.1,reach:40,rw:2.7,fast:1,leech:1,t:'Smells blood and rushes in'},
 nguoica:{n:'Merman',hp:2.1,atk:1.8,cd:1.5,reach:44,rw:2.5,t:'Long trident, fights in squads'},
 quylun:{n:'Goblin',hp:1.4,atk:1.9,cd:1.2,reach:42,rw:2.3,steal:1,t:'A distant cousin, never calls'},
 cholua:{n:'Fire Hound',hp:1.5,atk:1.8,cd:.9,reach:32,rw:2.4,fast:1,t:'Back on fire, runs very fast'},
 daulau:{n:'Fire Skull',hp:1.3,atk:2.3,cd:1.9,reach:96,rw:2.5,shot:'fball',t:'Spits fireballs'},
 honma:{n:'Ghost',hp:1.6,atk:1.9,cd:1.5,reach:36,rw:2.5,revive:1,leech:1,t:'Fades out, then back in'},
 quycanh:{n:'Gate Demon',hp:3,atk:2.1,cd:1.7,reach:42,rw:3,shield:1,t:'Once kicked the little demon out'},
 ech:{n:'Poison Frog',hp:1.8,atk:1.9,cd:1.6,reach:56,rw:2.5,poison:1,t:'Long tongue, poisonous'},
 muoi:{n:'Mosquito',hp:1.1,atk:1.7,cd:.8,reach:32,rw:2.4,fast:1,leech:1,t:'The reason nobody sleeps'},
 oc:{n:'Snail',hp:3.4,atk:1.6,cd:2.1,reach:60,rw:2.8,shield:1,poison:1,t:'Slow, tough, slimy'},
 casau:{n:'Crocodile',hp:2.6,atk:2.4,cd:1.5,reach:40,rw:3,t:'Lies still like a log'},
 badong:{n:'Swamp Witch',hp:1.5,atk:2.6,cd:2.1,reach:108,rw:3,shot:'orb',poison:1,t:'Makes great frog soup'},
 banhrang:{n:'Gear Wheel',hp:1.7,atk:2.2,cd:.9,reach:30,rw:2.7,fast:1,thorn:1,t:'Rolls forever, never tired'},
 maybay:{n:'Spy Drone',hp:1.4,atk:2.4,cd:1.8,reach:112,rw:2.8,shot:'bolt',t:'Films you from above'},
 nhenmay:{n:'Robo Spider',hp:2.2,atk:2.1,cd:1.4,reach:48,rw:2.8,revive:1,t:'Puts itself back together'},
 phao:{n:'Auto Cannon',hp:3,atk:3,cd:2.6,reach:116,rw:3.2,shot:'fball',still:1,t:'Stands still and shells you'},
 linhmay:{n:'Robot Soldier',hp:3,atk:2.2,cd:1.5,reach:40,rw:3.1,shield:1,t:'Beep beep, delete target'},
 nguoixanh:{n:'Green Alien',hp:1.7,atk:2.6,cd:1.8,reach:106,rw:3,shot:'bolt',t:'Comes in peace, or so it says'},
 diabay:{n:'Saucer',hp:2,atk:2.3,cd:1.7,reach:34,rw:3,leech:1,t:'Steals cows, and HP too'},
 thienthach:{n:'Meteor',hp:2.6,atk:2.9,cd:1.5,reach:32,rw:3.1,fast:1,t:'Once wiped out the dinosaurs'},
 chovutru:{n:'Space Dog',hp:2,atk:2.4,cd:.8,reach:32,rw:3,fast:1,revive:1,t:'Good boy, if you have a bone'},
 phihanhgia:{n:'Astronaut',hp:3.2,atk:2.4,cd:1.6,reach:46,rw:3.3,shield:1,t:'Plants flags on heads'},
 boloi:{n:'Glitch Bug',hp:2.2,atk:2.5,cd:1,reach:32,rw:3.2,fast:1,poison:1,t:'Not a bug, a feature'},
 contro:{n:'Cursor',hp:1.8,atk:3,cd:1.3,reach:36,rw:3.2,fast:1,t:'Double click, double pain'},
 quangcao:{n:'Pop-up Ad',hp:2.6,atk:2.4,cd:1.6,reach:40,rw:3.3,revive:1,steal:1,t:'Close it and it comes back'},
 thungrac:{n:'Trash Bin',hp:3.8,atk:2.5,cd:2,reach:96,rw:3.4,shot:'page',t:'Throws back what you deleted'},
 quygia:{n:'Fake Demon',hp:2.8,atk:3.1,cd:1.2,reach:36,rw:3.6,leech:1,t:'A glitched copy of yourself'},
 raptor:{n:'Baby Raptor',hp:1.8,atk:2.6,cd:.9,reach:34,rw:3.1,fast:1,t:'Comes in packs, too many bites to count'},
 tricera:{n:'Triceratops',hp:3.6,atk:2.4,cd:1.9,reach:38,rw:3.3,shield:1,t:'Hard head, charges straight'},
 ptera:{n:'Pterosaur',hp:1.9,atk:2.9,cd:1.5,reach:44,rw:3.2,fast:1,t:'Dives, pecks, flies off'},
 tiensu:{n:'Caveman',hp:2.7,atk:2.7,cd:1.5,reach:38,rw:3.3,t:'Wooden club, speaks fluent club'},
 trung:{n:'Running Egg',hp:2.2,atk:2.3,cd:1.1,reach:28,rw:3,revive:1,t:'Not hatched, already running'},
 gung:{n:'Gingerbread',hp:2.2,atk:2.7,cd:1.1,reach:30,rw:3.3,fast:1,t:'Run, run, as fast as you can'},
 keomut:{n:'Lollipop',hp:2.4,atk:2.9,cd:1.6,reach:40,rw:3.3,t:'Spins and slams its head down'},
 gaudeo:{n:'Gummy Bear',hp:4,atk:2.4,cd:1.7,reach:30,rw:3.5,revive:1,t:'Squash it, it puffs back up'},
 kem:{n:'Ice Cream Cone',hp:2,atk:3,cd:1.9,reach:104,rw:3.4,shot:'snowball',t:'Throws freezing scoops'},
 linhkeo:{n:'Candy Guard',hp:3.4,atk:2.8,cd:1.5,reach:42,rw:3.6,shield:1,t:'Guards the Queen'}};
// moves: slam = one ring, combo = three quick rings, charge = a shield to break, weak = spots to tap, adds = calls helpers
const BOSSES={
 vuaga:{n:'Chicken King',hp:1,atk:1,cd:3.2,reach:48,bw:20,mv:['slam','sig','weak'],adds:0,t:'Leaps and stomps, the whole yard shakes'},
 bo:{n:'Mad Bull',hp:1.1,atk:1.1,cd:3,reach:50,bw:20,mv:['slam','sig','charge'],adds:0,t:'Scrapes the dirt, then charges'},
 hiepsi:{n:'Knight of Light',hp:1.05,atk:1.1,cd:2.9,reach:56,bw:20,mv:['slam','sig','combo'],adds:1,t:'Three slashes in a row'},
 gau:{n:'Bear King',hp:1.1,atk:1.25,cd:2.9,reach:58,bw:24,mv:['slam','sig','weak','combo'],adds:0,t:'Stands tall and claws'},
 cay:{n:'Tree God',hp:1.5,atk:1.05,cd:3.1,reach:60,bw:24,mv:['sig','slam','charge'],adds:1,t:'Roots up, break it in time'},
 nhenchua:{n:'Spider Queen',hp:1.15,atk:1.15,cd:2.7,reach:72,bw:36,mv:['slam','sig','weak','combo'],adds:1,t:'Carries her whole nest under her belly'},
 phale:{n:'Crystal Giant',hp:1.6,atk:1.2,cd:3.2,reach:74,bw:38,mv:['charge','sig','slam'],adds:0,t:'Very thick crystal shield'},
 saucat:{n:'Sand Worm',hp:1.2,atk:1.3,cd:2.8,reach:62,bw:28,mv:['slam','sig','weak'],adds:1,t:'Two bites back to back'},
 anubis:{n:'God Anubis',hp:1.45,atk:1.3,cd:2.7,reach:56,bw:20,mv:['combo','sig','slam','weak'],adds:1,t:'Goes mad at low HP'},
 rong:{n:'Red Dragon',hp:1.4,atk:1.35,cd:2.9,reach:76,bw:40,mv:['slam','sig','weak','combo'],adds:0,t:'Breathes in, then breathes fire'},
 vua:{n:'Human King',hp:1.7,atk:1.35,cd:2.5,reach:58,bw:20,mv:['combo','sig','charge','slam'],adds:1,t:'Final boss of mankind'},
 yeti:{n:'Giant Yeti',hp:1.5,atk:1.45,cd:2.9,reach:64,bw:28,mv:['slam','sig','charge','weak'],adds:0,t:'Punches ice up everywhere'},
 mamut:{n:'Mammoth',hp:1.9,atk:1.35,cd:2.9,reach:84,bw:46,mv:['slam','sig','combo','weak'],adds:1,t:'Tusks that sweep away armies'},
 daithiensu:{n:'Archangel',hp:1.6,atk:1.5,cd:2.4,reach:58,bw:20,mv:['combo','sig','weak','charge'],adds:1,t:'Bright sword, never lets you rest'},
 mattroi:{n:'Sun God',hp:2.2,atk:1.5,cd:2.5,reach:62,bw:28,mv:['slam','sig','combo','charge','sig'],adds:1,t:'The last one in the way'},
 bachtuoc:{n:'Giant Octopus',hp:1.8,atk:1.5,cd:2.5,reach:82,bw:42,mv:['slam','sig','combo','weak'],adds:1,t:'Eight arms, good luck blocking'},
 vuabien:{n:'Sea King',hp:2,atk:1.6,cd:2.4,reach:58,bw:20,mv:['charge','sig','slam','combo'],adds:1,t:'Hates it when people fall into his house'},
 chobadau:{n:'Three-Headed Dog',hp:2,atk:1.7,cd:2.3,reach:84,bw:42,mv:['combo','sig','slam','weak'],adds:0,t:'Guards the gate, each head bites its own way'},
 quyvuong:{n:'Old Demon Lord',hp:2.8,atk:1.75,cd:2.1,reach:60,bw:20,mv:['combo','sig','charge','sig','slam','sig'],adds:1,t:'Once laughed at your old club'},
 echtinh:{n:'Frog Fiend',hp:2,atk:1.55,cd:2.8,reach:78,bw:36,mv:['slam','sig','weak','charge'],adds:1,t:'Swallows a demon whole, no chewing'},
 mangxa:{n:'Five-Headed Hydra',hp:2.1,atk:1.6,cd:2.5,reach:82,bw:40,mv:['combo','sig','weak','slam'],adds:0,t:'Five heads, all hungry'},
 comay:{n:'Steam Engine',hp:2.5,atk:1.6,cd:2.8,reach:80,bw:38,mv:['charge','sig','slam','combo'],adds:0,t:'Runs on coal and anger'},
 hoangdemay:{n:'Machine Emperor',hp:2.2,atk:1.75,cd:2.3,reach:60,bw:20,mv:['combo','sig','slam','weak'],adds:1,t:'Thinks 100 moves ahead'},
 mengoai:{n:'Alien Mother',hp:2.3,atk:1.7,cd:2.6,reach:80,bw:38,mv:['slam','sig','weak','charge'],adds:1,t:'Reads your mind'},
 hoden:{n:'Black Hole',hp:2.7,atk:1.8,cd:2.6,reach:70,bw:34,mv:['sig','slam','charge','combo'],adds:0,t:'Eats light, demons for dessert'},
 manxanh:{n:'Blue Screen',hp:2.5,atk:1.85,cd:2.5,reach:80,bw:40,mv:['slam','sig','combo','charge'],adds:1,t:'An error occurred. The error is yo...'},
 nguoiviet:{n:'The Game Maker',hp:3,atk:2,cd:2.2,reach:60,bw:20,mv:['sig','combo','weak','sig','charge','slam'],adds:1,t:'The one who wrote the little demon'},
 trex:{n:'Tyrant Rex',hp:2.7,atk:1.9,cd:2.4,reach:84,bw:42,mv:['slam','sig','combo','weak'],adds:1,t:'Tiny arms, huge feet'},
 nuilua:{n:'Volcano Lord',hp:3,atk:1.95,cd:2.6,reach:78,bw:38,mv:['charge','sig','slam','weak'],adds:0,t:'Erupts when angry'},
 banhkem:{n:'Giant Cake',hp:3.2,atk:1.95,cd:2.6,reach:78,bw:38,mv:['slam','sig','weak','charge'],adds:1,t:'Sweet, and wants to eat you back'},
 nuhoang:{n:'Candy Queen',hp:3.3,atk:2.1,cd:2.1,reach:60,bw:20,mv:['sig','combo','charge','sig','slam','weak'],adds:1,t:'Big smile, bigger punches'},
 bong:{n:'Your own shadow',hp:1.1,atk:1.1,cd:2.6,reach:54,bw:16,mv:['slam','sig','combo'],adds:0,t:'Beat it to take a new form'}};
// a boss special: pain multiplies it, most = the largest share of full health one may take
const SIGT={pain:1.6,most:.9};
// the special blow of every boss, by name; a list means it takes turns
const SIGS={vuaga:'Egg Nest',bo:'Yard Charge',hiepsi:'Seal of Light',gau:'Bear Hug',cay:'Healing Fruit',nhenchua:'Silk Cocoon',phale:'Crystal Vein',saucat:'Into the Sand',anubis:'Soul Scale',rong:'Sea of Fire',vua:'Quick Draw',yeti:'Ice Rain',mamut:'Triple Trample',daithiensu:'Mirage',mattroi:'Sun Memory',bachtuoc:'Black Ink',vuabien:'Rising Tide',chobadau:'Three Jaws',quyvuong:['Slash or Die','Judgement','Three Shadows','Hellfire','Old Ritual'],echtinh:'Swallowed',mangxa:'Five Heads',comay:'Steam Valve',hoangdemay:'Secret Code',mengoai:'Hypnosis',hoden:'Into the Void',manxanh:'Ad Storm',nguoiviet:['Delete File','Release the Bugs','Command Line','Loading','Frozen','Copy, Paste','Number Tweak'],trex:'Stomp',nuilua:'Lava Rain',banhkem:'Cut the Cake',nuhoang:['Candy Cane Dance','Giant Candy Rain','Candy Box','Secret Recipe'],bong:'Duel'};
const REGIONS=[
 {n:'Farm',s:'It starts with a few chickens',e:'fire',m:['ga','heo','cho','bu','nong','cung','gac'],b:{3:'vuaga',6:'bo',10:'hiepsi'}},
 {n:'Old Forest',s:'The whole forest is asleep',e:'poison',m:['slime','soi','nam','ong','tieuphu'],b:{5:'gau',10:'cay'}},
 {n:'Deep Cave',s:'Something rattles in the dark',e:'dark',m:['doi','nhenda','thomo','nguoida','boxuong'],b:{5:'nhenchua',10:'phale'}},
 {n:'Desert',s:'Almost as hot as hell',e:'bolt',m:['bocap','ran','xuongrong','xacuop','cuop'],b:{5:'saucat',10:'anubis'}},
 {n:'Royal Castle',s:'The human king is waiting',e:'fire',m:['giapsat','phapsu','quyda','sachma','kybinh'],b:{5:'rong',10:'vua'}},
 {n:'Snow Mountain',s:'So cold your horns shiver',e:'ice',m:['canhcut','cao','tuyet','yeubang','thosan'],b:{5:'yeti',10:'mamut'}},
 {n:'Heaven',s:'A demon made it to the sky',e:'light',m:['thienthan','linhthien','may','kylan','mat'],b:{5:'daithiensu',10:'mattroi'}},
 {n:'Deep Sea',s:'Thrown from the sky into the sea',e:'ice',m:['cua','sua','canoc','camap','nguoica'],b:{5:'bachtuoc',10:'vuabien'}},
 {n:'Hell',s:'Home, to take back the throne',e:'dark',m:['quylun','cholua','daulau','honma','quycanh'],b:{5:'chobadau',10:'quyvuong'}},
 {n:'Ghost Swamp',s:'Someone is cooking soup',e:'poison',m:['ech','muoi','oc','casau','badong'],b:{5:'echtinh',10:'mangxa'}},
 {n:'Machine City',s:'A whole city without a person',e:'bolt',m:['banhrang','maybay','nhenmay','phao','linhmay'],b:{5:'comay',10:'hoangdemay'}},
 {n:'Space',s:'Here nobody hears a demon scream',e:'light',m:['nguoixanh','diabay','thienthach','chovutru','phihanhgia'],b:{5:'mengoai',10:'hoden'}},
 {n:'Glitch World',s:'Hey, this part is not drawn yet',e:'dark',m:['boloi','contro','quangcao','thungrac','quygia'],b:{5:'manxanh',10:'nguoiviet'}},
 {n:'Dino Island',s:'Game deleted, back 65 million years',e:'poison',m:['raptor','tricera','ptera','tiensu','trung'],b:{5:'trex',10:'nuilua'}},
 {n:'Candy Land',s:'Sweet enough to rot your teeth',e:'ice',m:['gung','keomut','gaudeo','kem','linhkeo'],b:{5:'banhkem',10:'nuhoang'}}];
// some stages have a rule of their own
const MODS=[{n:'Gale',d:'Enemies 50% faster, 60% more gold',sp:1.5,gold:1.6},{n:'Gold Rain',d:'Double gold, tougher enemies',gold:2,hp:1.25},{n:'Giants',d:'Fewer but bigger, 4x loot',hp:2,atk:1.5,cnt:.55,sc:1.35,gold:1.9,drop:4},{n:'Swarm',d:'50% more enemies, but weaker',cnt:1.5,hp:.7},{n:'Dark Souls',d:'Double souls, enemies hit harder',soul:2,atk:1.35},{n:'Blood Moon',d:'Crits hurt 50% more for both sides',cd:1.5,atk:1.4,gold:1.3}];
const modOf=n=>n>10&&[2,4,7,9].includes((n-1)%10+1)?MODS[(n*7+Math.floor(n/10)*3)%MODS.length]:null;
// the boss of the day: sixty seconds, the harder the blows the better the prize
const RAID=['gau','nhenchua','rong','yeti','bachtuoc','mamut','chobadau','phale','mattroi','echtinh','comay','mengoai','manxanh','trex','nuilua','banhkem'],RAIDT=[.1,.25,.5,1,2,4,8,16,32,64];
// the farm is written by hand, the other regions are mixed from their own foes
const FARM=['ga','ga','ga ga heo','ga cho','ga heo cho','ga heo bu','nong cho ga','nong heo cung','nong cho cung gac','gac cung nong gac'].map(x=>x.split(' '));
// how many foes pour in on a stage, and how many may stand on the field together
const COUNT=n=>n<=10?[16,24,28,34,38,42,46,50,56,62][n-1]:Math.round(Math.min(130,60+n*.45)),CAP=26;
// stolen from bosses, in the order they are met
// every skill either SETS a mark on the foes (m) or SETS IT OFF (z); the right pair makes a combo. Some only help the hero
const COMBO={smash:{m:'ice',n:'Ice Break',x:2.6,d:'Smash frozen enemies: 2.6x damage'},fire:{m:'poison',n:'Toxic Blast',x:2.4,d:'Burn poisoned enemies: 2.4x, hits the pack'},bolt:{m:'wet',n:'Conduct',x:2.3,d:'Shock wet enemies: 2.3x and stun'},bite:{m:'bleed',n:'Drain',x:2.2,d:'Bite bleeding enemies: 2.2x, heal 12% HP'},slash:{m:'bind',n:'Execute',x:2.7,d:'Slash bound enemies: 2.7x damage'},light:{m:'curse',n:'Purge',x:2.3,d:'Shine on cursed enemies: 2.3x, faster cooldown'}};
const MARK={ice:'Frozen',poison:'Poisoned',wet:'Wet',bleed:'Bleeding',bind:'Bound',curse:'Cursed'},ZED={smash:'Smash',fire:'Fire',bolt:'Bolt',bite:'Bite',slash:'Slash',light:'Holy'},zOf=m=>Object.keys(COMBO).find(z=>COMBO[z].m===m);
// b = stolen from that boss, at = learned on reaching that stage. Damage is worked out below from waiting time and reach, so none is ever useless
// how long a skill takes before its blow lands, in seconds (the 3D pictures fill this in)
const SKHIT={};
const SKILLS=[
 {n:'Ground Stomp',b:'vuaga',cd:8,z:'smash',stun:1,k:'wave',d:'Hits all, 1 second stun'},
 {n:'Bull Rush',b:'bo',cd:10,z:'smash',stun:.5,push:30,k:'dash',d:'Charge in, knock the pack away'},
 {n:'Sword of Light',b:'hiepsi',cd:13,z:'light',k:'beam',d:'A light pillar hits everyone'},
 {n:'Bear Claw',b:'gau',cd:8,near:6,m:'bleed',k:'claw',d:'Claws the 6 nearest, they bleed'},
 {n:'Root Spike',b:'cay',cd:12,stun:2,m:'bind',k:'root',d:'Roots bind all for 2 seconds'},
 {n:'Web Trap',b:'nhenchua',cd:14,stun:3.2,m:'bind',k:'web',d:'Binds everyone for 3 seconds'},
 {n:'Crystal Spikes',b:'phale',cd:12,z:'slash',k:'crystal',d:'A row of crystals shoots up'},
 {n:'Devour',b:'saucat',cd:14,near:1,heal:.15,z:'bite',k:'bite',d:'Bites 1 enemy, heals 15% HP'},
 {n:'Verdict',b:'anubis',cd:16,exec:.2,z:'light',k:'judge',d:'Anyone under 20% HP dies'},
 {n:'Fire Breath',b:'rong',cd:17,ticks:5,z:'fire',k:'fire',d:'5 waves of fire'},
 {n:'Emperor Blade',b:'vua',cd:18,z:'slash',k:'king',d:'One cut across the battlefield'},
 {n:'Blizzard',b:'yeti',cd:17,ticks:4,stun:.8,m:'ice',k:'snow',d:'4 waves of ice, each one stuns'},
 {n:'Trample',b:'mamut',cd:18,push:40,stun:1,z:'smash',k:'stomp',d:'Mammoths stampede across'},
 {n:'Wings of Light',b:'daithiensu',cd:22,heal:.35,ward:3,z:'light',k:'wings',d:'Heal 35% HP, 3 seconds immortal'},
 {n:'Sunburst',b:'mattroi',cd:26,stun:1.2,z:'fire',k:'sun',d:'Blows up the whole screen'},
 {n:'Octopus Arms',b:'bachtuoc',cd:16,stun:1.2,pull:1,m:'wet',k:'tent',d:'Wraps the pack and pulls it in'},
 {n:'Tsunami',b:'vuabien',cd:19,push:50,stun:.8,m:'wet',k:'tide',d:'Soaks everyone, pushes them away'},
 {n:'Triple Flame',b:'chobadau',cd:19,ticks:3,z:'fire',k:'triple',d:'Three heads spit fire 3 times'},
 {n:'Death Scythe',b:'quyvuong',cd:24,exec:.3,z:'slash',k:'reap',d:'Anyone under 30% HP dies'},
 {n:'Sticky Tongue',b:'echtinh',cd:15,stun:1,pull:1,heal:.1,m:'poison',k:'lick',d:'Licks the pack in, heals 10% HP'},
 {n:'Venom Rain',b:'mangxa',cd:17,ticks:5,m:'poison',k:'venom',d:'5 waves of venom everywhere'},
 {n:'Power Drill',b:'comay',cd:14,near:3,m:'bleed',k:'drill',d:'Drills the 3 nearest'},
 {n:'Saw Mill',b:'hoangdemay',cd:18,ticks:4,push:10,m:'bleed',k:'cogs',d:'Saw blades roll through 4 times'},
 {n:'Brainwash',b:'mengoai',cd:20,stun:3.5,m:'curse',k:'mind',d:'Everyone freezes for 3.5 seconds'},
 {n:'Mini Black Hole',b:'hoden',cd:20,ticks:5,pull:1,m:'curse',k:'hole',d:'Pulls all in, crushes 5 times'},
 {n:'Spam',b:'manxanh',cd:19,stun:1,ward:2,z:'bolt',k:'pops',d:'Windows burst everywhere, 2 seconds immortal'},
 {n:'Delete Forever',b:'nguoiviet',cd:28,exec:.35,z:'bolt',k:'erase',d:'Anyone under 35% HP vanishes'},
 {n:'Roar',b:'trex',cd:20,stun:1.5,buff:[.5,8],k:'roar',d:'Stuns all, +50% attack for 8 seconds'},
 {n:'Eruption',b:'nuilua',cd:20,ticks:4,z:'fire',k:'erupt',d:'Lava rocks fall 4 times'},
 {n:'Ice Cream Party',b:'banhkem',cd:18,heal:.2,stun:1,m:'ice',k:'snow',d:'Cold cream pours down, heals 20% HP'},
 {n:'Sticky Candy',b:'nuhoang',cd:16,stun:2.5,pull:1,m:'bind',k:'web',d:'Glues the pack for 2.5 seconds'},
 {n:'Shuriken',at:1,cd:5,near:4,m:'bleed',k:'shur',d:'Hits 4 enemies, makes them bleed'},
 {n:'Fireball',at:4,cd:7,near:8,z:'fire',k:'ball',d:'Blasts the 8 nearest'},
 {n:'Water Bomb',at:17,cd:9,push:12,m:'wet',k:'splash',d:'Soaks the whole pack'},
 {n:'Lightning',at:18,cd:8,near:6,stun:.6,z:'bolt',k:'zap',d:'Chains through 6 enemies'},
 {n:'Vampire Bite',at:13,cd:8,near:3,heal:.06,z:'bite',k:'bite',d:'Bites 3 enemies, heals 6% HP'},
 {n:'Poison Flask',at:5,cd:9,ticks:3,m:'poison',k:'venom',d:'3 waves of toxic smoke'},
 {n:'Curse',at:24,cd:12,stun:1,m:'curse',k:'mind',d:'Curses all, 1 second stun'},
 {n:'Sword Rain',at:28,cd:14,ticks:4,z:'slash',k:'swords',d:'Swords fall 4 times everywhere'},
 {n:'Ice Spikes',at:11,cd:9,near:8,stun:1,m:'ice',k:'icy',d:'Freezes the 8 nearest'},
 {n:'Mad Blood',at:22,cd:20,sac:.15,buff:[.7,9],k:'mad',d:'Lose 15% HP, +70% attack for 9 seconds'},
 {n:'Wind Dance',at:43,cd:20,haste:[.6,8],k:'wind',d:'60% faster attacks for 8 seconds'},
 {n:'Bone Shield',at:32,cd:20,ward:3.5,k:'bone',d:'No damage for 3.5 seconds'},
 {n:'Demon Bread',at:8,cd:16,heal:.3,k:'eat',d:'Heal 30% HP at once'},
 {n:'Bat Swarm',at:52,cd:16,ticks:5,heal:.02,z:'bite',k:'bats',d:'Bats bite 5 times, 2% HP each'},
 {n:'Meteor',at:74,cd:22,stun:1.5,z:'smash',k:'meteor',d:'One very big rock'},
 {n:'Thunderstorm',at:57,cd:17,ticks:5,z:'bolt',k:'storm',d:'5 waves of lightning everywhere'},
 {n:'Thorn Jail',at:38,cd:13,stun:2.4,near:12,m:'bind',k:'root',d:'Jails the 12 nearest for 2.4 seconds'},
 {n:'Call Rage',at:63,cd:24,rage:45,k:'mad',d:'Gain 45 rage at once'},
 {n:'Holy Ray',at:68,cd:15,ticks:3,z:'light',k:'beam',d:'Light strikes down 3 times'},
 {n:'Gold Trap',at:47,cd:24,loot:[2,8],k:'gold',d:'Triple gold for 8 seconds'}];
const bossOf=b=>{for(let n=1;n<=10*REGIONS.length;n++)if(REGIONS[Math.floor((n-1)/10)].b[(n-1)%10+1]===b)return n;return 1e9};
const SLOT7=[1,4,8,14,25,40],SLOT_AT=[1,4,12,21,33,48];   // stages that open the six skill slots
const UPS={
 atk:{n:'Attack',c:8,g:1.12,v:l=>5*1.055**l*(1+.12*l)},
 hp:{n:'HP',c:8,g:1.12,v:l=>60*1.055**l*(1+.1*l)},
 reg:{n:'Regen',c:14,g:1.135,v:l=>.8*1.055**l*(1+.15*l)},
 spd:{n:'Attack speed',c:60,g:1.32,max:50,v:l=>1+.02*l},
 crit:{n:'Crit chance',c:70,g:1.3,max:60,v:l=>3+l},
 cdmg:{n:'Crit damage',c:90,g:1.24,v:l=>200+8*l},
 gold:{n:'Extra gold',c:60,g:1.34,max:60,v:l=>5*l}};
// weapon kinds: same rarity and level whichever is held, the way of fighting changes. spd x dmg, full = foes hit at full strength, max = foes hit at all, cl = strength on the rest
const WEAPONS=[
 {k:'gay',n:'Dry Stick',at:0,spd:1,dmg:1,full:2,max:7,cl:.5,z:'smash',d:'Balanced, easy to use',w:'Anything',bar:[3,3,3]},
 {k:'dao',n:'Twin Blades',at:7,a7:5,spd:2.3,dmg:.62,full:1,max:3,cl:.5,crit:.12,z:'bite',d:'Fast stabs, many crits, hits few',w:'Bosses',bar:[5,2,1]},
 {k:'riu',n:'Whirl Axe',at:12,spd:.72,dmg:1.3,full:7,max:16,cl:.8,push:12,z:'slash',d:'Spins around, knocks the pack back',w:'Big packs',bar:[2,3,5]},
 {k:'cung',n:'Demon Crossbow',at:22,spd:1.15,dmg:1,range:110,line:1,max:12,cl:1,z:'bolt',d:'Shoots through the line, safer',w:'Staying alive',bar:[3,3,3]},
 {k:'hai',n:'Scythe',at:34,spd:.85,dmg:1.15,reach:16,full:4,max:11,cl:.7,exec:.15,leech:.004,z:'slash',d:'Finishes enemies under 15% HP, steals HP',w:'Tanky enemies',bar:[2,4,4]},
 {k:'bua',n:'Thunder Hammer',at:48,spd:.5,dmg:2.9,full:3,max:14,cl:.45,stun:.7,z:'smash',d:'Very slow, very strong, stuns an area',w:'Bosses, tanky enemies',bar:[1,5,3]},
 {k:'truong',n:'Fire Staff',at:66,spd:.9,dmg:.85,range:110,blast:46,max:14,cl:1,skill:.5,z:'fire',d:'Exploding fireballs, skills hit 50% harder',w:'Skill builds',bar:[2,2,4]},
 {k:'xich',n:'Hell Chain',at:88,spd:.95,dmg:.95,reach:90,full:9,max:18,cl:.7,pull:10,z:'bite',d:'Whips half the screen, pulls enemies in',w:'Big packs',bar:[3,3,5]}];
const WP=Object.fromEntries(WEAPONS.map(w=>[w.k,w])),WM_AT=[100,500,2000,8000,25000,80000,250000],WMV=10,wmLv=n=>WM_AT.filter(x=>(n||0)>=x).length;
const GEAR=[{k:'w',n:'Weapon',b:'atk',t:'attack',f:1},{k:'a',n:'Armor',b:'hp',t:'HP',f:1},{k:'h',n:'Helmet',b:'hp',t:'HP',f:.7},{k:'b',n:'Boots',b:'gold',t:'gold',f:.45},{k:'r',n:'Ring',b:'cdmg',t:'crit damage',f:.6},{k:'n',n:'Necklace',b:'exp',t:'EXP',f:.35}];
const RARE=['Common','Great','Rare','Epic','Legendary','Mythic','Infernal'],RVAL=[10,26,62,145,330,740,1700];
const SOULS=[
 {k:'atk',n:'Warrior Soul',t:'attack',u:'%',v:12,c:6,g:1.17},{k:'hp',n:'Ox Soul',t:'HP',u:'%',v:12,c:6,g:1.17},
 {k:'boss',n:'Boss Hunter Soul',t:'boss damage',u:'%',v:10,c:12,g:1.22},{k:'skill',n:'Wizard Soul',t:'skill damage',u:'%',v:12,c:12,g:1.2},
 {k:'cdmg',n:'Assassin Soul',t:'crit damage',u:'%',v:15,c:14,g:1.21},{k:'gold',n:'Greedy Soul',t:'gold',u:'%',v:10,c:10,g:1.2},
 {k:'exp',n:'Student Soul',t:'EXP',u:'%',v:8,c:10,g:1.22},{k:'rage',n:'Rebel Soul',t:'rage gain',u:'%',v:6,c:16,g:1.35,max:25},
 {k:'guard',n:'Reflex Soul',t:'chance to counter a boss blow',u:'%',v:3,c:25,g:1.45,max:20},{k:'away',n:'Worker Soul',t:'offline gold',u:'%',v:10,c:16,g:1.3,max:30}];
const CORES=[{k:'atk',n:'Mark of Ruin',t:'attack',u:'%',v:25},{k:'hp',n:'Mark of Life',t:'HP',u:'%',v:25},{k:'gold',n:'Mark of Gold',t:'gold',u:'%',v:20},{k:'exp',n:'Mark of Wisdom',t:'EXP',u:'%',v:15},{k:'start',n:'Mark of Time',t:'start stage after rebirth',u:'',v:2,max:20}];
const COSV=20;   // every costume bought also gives this much power for good
const COSTUMES=[
 {n:'Fake Farmer',c:150,b:'gold',v:15,t:'gold'},{n:'Chicken Suit',c:300,b:'exp',v:15,t:'EXP'},{n:'Pirate',c:500,b:'gold',v:30,t:'gold'},{n:'Little Witch',c:700,b:'skill',v:30,t:'skill damage'},
 {n:'Ninja',c:900,b:'cdmg',v:40,t:'crit damage'},{n:'Santa',c:1200,b:'hp',v:40,t:'HP'},{n:'Skeleton Suit',c:1500,b:'boss',v:40,t:'boss damage'},{n:'Demon Prince',c:2500,b:'atk',v:60,t:'attack'},
 {n:'Froggy',c:3000,b:'gold',v:60,t:'gold'},{n:'Chef',m:25,b:'hp',v:50,t:'HP'},{n:'Moon Rabbit',c:4000,b:'exp',v:50,t:'EXP'},{n:'Robot',m:45,b:'skill',v:60,t:'skill damage'},
 {n:'Astronaut',c:5500,b:'boss',v:60,t:'boss damage'},{n:'Red Samurai',m:80,b:'cdmg',v:80,t:'crit damage'},{n:'Code Breaker',c:8000,b:'hp',v:90,t:'HP'},{n:'Fake Angel',m:140,b:'atk',v:100,t:'attack'}];
const DUNGEONS=[
 {k:'gold',n:'Gold Dungeon',i:'i_gold',t:'gold',r:3,w:['cuop16 heo6','cuop14 cho10','cuop20'],d:'Thieves run off with gold, kill them fast'},
 {k:'stone',n:'Stone Dungeon',i:'c_stone',t:'upgrade stones',r:2,w:['nguoida12','nguoida10 nhenda8','nguoida18'],d:'Tough rock enemies, drop stones for gear'},
 {k:'book',n:'Book Dungeon',i:'c_book',t:'skill books',r:4,w:['sachma12','sachma10 phapsu8','phapsu12 sachma8'],d:'A haunted library, drops books for skills'},
 {k:'soul',n:'Soul Dungeon',i:'c_soul',t:'souls',r:2,w:['boxuong14','doi12 boxuong8','boxuong20'],d:'An underground graveyard full of souls'},
 {k:'rune',n:'Element Dungeon',i:'e_fire',t:'element runes',r:5,w:['yeubang12','yeubang8 mat6','mat12 yeubang8'],d:'The forge of the gods, drops runes'},
 {k:'egg',n:'Spirit Nest',i:'c_egg',t:'spirit eggs',r:1,w:['ong12 nam6','ong10 slime10','ong16 nam8'],d:'Bees guard the nest, grab eggs and run'},
 {k:'dice',n:'Goblin Casino',i:'c_dice',t:'dice',r:8,w:['quylun14','quylun12 daulau6','quylun18 daulau4'],d:'These goblins cheat'}];
const cnt=o=>sum({a:0,...o}),top_=(n,t)=>({t,p:s=>s.top,m:n,top:1});
const QUESTS=[
 {t:'Upgrade Attack 5 times',p:s=>s.up.atk,m:5,go:'stat',a:'up:atk'},
 {t:'Upgrade HP 5 times',p:s=>s.up.hp,m:5,go:'stat',a:'up:hp'},
 top_(2,'Clear stage 1-2'),
 {t:'Use Shuriken 2 times',p:s=>s.n.sk,m:2,el:'#sk [data-s="0"]',gem:20},
 {...top_(3,'Beat Chicken King at 1-3'),gem:30,it:{book:12}},
 {t:'Upgrade skill slots 2 times',p:s=>s.n.sup,m:2,go:'skill',a:'sup',gem:20},
 {...top_(6,'Beat Mad Bull at 1-6'),gem:40},
 {t:'Reach Lv.10, take a new form',p:s=>s.form,m:1,go:'evo',a:'trial',gem:50},
 {t:'Equip Twin Blades',p:s=>s.wpn.includes('dao')||cnt(s.wm)>(s.wm.gay||0)?1:0,m:1,go:'wp',a:'wield:dao',gem:20},
 top_(9,'Clear stage 1-9'),
 {t:'Equip 1 passive',p:s=>s.pas.length,m:1,go:'pas',a:'pas:',gem:20},
 {...top_(10,'Beat the Knight at 1-10'),gem:80},
 top_(11,'Clear stage 2-1'),
 {t:'Open a chest once',p:s=>s.n.pull,m:1,go:'chest',a:'open',gem:60},
 {t:'Enhance a weapon 3 times',p:s=>s.n.enh,m:3,go:'wp',a:'enh',gem:20,it:{stone:20}},
 {t:'Use Demon Form once',p:s=>s.n.rage,m:1,el:'#rage',gem:30},
 {...top_(15,'Beat Bear King at 2-5'),gem:80},
 {t:'Recruit 1 minion',p:s=>recruits(s),m:1,go:'pet',gem:40},
 top_(17,'Clear stage 2-7'),
 {t:'Trigger 3 combos',p:s=>s.n.combo,m:3,go:'combo',a:'pair:',gem:40},
 {...top_(20,'Beat Tree God at 2-10'),gem:100},
 {t:'Upgrade Souls 3 times',p:s=>cnt(s.soul),m:3,go:'soul',a:'soul:atk',gem:20},
 top_(23,'Clear stage 3-3'),
 {t:'Spend 5 Potential points',p:s=>cnt(s.pt),m:5,go:'pt',a:'pt:str',gem:20},
 {...top_(25,'Beat Spider Queen at 3-5'),gem:100},
 top_(26,'Clear stage 3-6'),
 {t:'Clear 1 dungeon floor',p:s=>s.n.dun,m:1,go:'dun',a:'dun:',gem:50},
 top_(29,'Clear stage 3-9'),
 {t:'Buy 1 costume',p:s=>s.cos.length,m:1,go:'cos',a:'cos:0',gem:60},
 {...top_(30,'Beat Crystal Giant at 3-10'),gem:120},
 {t:'Counter a boss 3 times',p:s=>s.n.guard,m:3,how:'guard',gem:30},
 top_(32,'Clear stage 4-2'),
 {t:'Reach floor 2 of the Endless Tower',p:s=>s.tower,m:1,go:'tower',a:'climb',gem:60},
 {t:'Merge gear 3 times',p:s=>s.n.merge,m:3,go:'wp',a:'mergeall',gem:60},
 top_(37,'Clear stage 4-7'),
 {t:'Learn 3 talents',p:s=>cnt(s.tree),m:3,go:'tree',a:'node',gem:20},
 {...top_(40,'Beat God Anubis at 4-10'),gem:200},
 top_(41,'Clear stage 5-1'),
 {t:'Hatch 1 spirit',p:s=>Object.keys(s.sp).length,m:1,go:'spirit',a:'hatch:1',gem:50,it:{egg:2}},
 top_(45,'Clear stage 5-5'),
 {t:'Send 1 general to battle',p:s=>s.genOn.length,m:1,go:'gen',a:'setgen',gem:60},
 {...top_(50,'Beat Human King at 5-10'),gem:250},
 {t:'Roll bonus stats once',p:s=>Object.keys(s.opt).length,m:1,go:'opt',a:'roll',gem:50,it:{dice:5}},
 top_(53,'Clear stage 6-3'),
 {t:'Fight the World Boss',p:s=>s.raid.best,m:1,go:'raid',a:'raid',gem:50},
 top_(57,'Clear stage 6-7'),
 {t:'Socket 1 rune in gear',p:s=>Object.keys(s.sock).length,m:1,go:'rune',a:'putr',gem:50,it:{rune:2}},
 {...top_(60,'Beat Mammoth at 6-10'),gem:300},
 {t:'Trigger 50 combos',p:s=>s.n.combo,m:50,go:'combo',gem:80},
 top_(62,'Clear stage 7-2'),
 {t:'Clear 5 Maze rooms',p:s=>s.mzBest,m:5,go:'maze',a:'maze',gem:80},
 top_(67,'Clear stage 7-7'),
 {t:'Beat 1 wanted boss',p:s=>s.n.hunt,m:1,go:'hunt',a:'hunt:0',gem:60},
 {t:'Drink 3 demon potions',p:s=>s.brew,m:3,go:'shop',a:'drink',gem:100},
 {...top_(70,'Beat Sun God at 7-10'),gem:400},
 top_(72,'Clear stage 8-2'),
 {t:'Place 3 seals',p:s=>s.grid.filter(a=>a).length,m:3,go:'seal',a:'fills',gem:80},
 {t:'Rebirth for the first time',p:s=>s.reb,m:1,go:'reb',a:'reb',gem:200},
 {t:'Clear 12 Maze rooms',p:s=>s.mzBest,m:12,go:'maze',a:'maze',gem:120},
 {t:'Get a 3 star general',p:s=>Math.max(0,...Object.values(s.gen).map(genStar)),m:3,go:'gen',gem:150},
 {...top_(80,'Beat Sea King at 8-10'),gem:400},
 {t:'Build Throne level 2',p:s=>s.cas.throne||0,m:2,go:'castle',a:'build:throne',gem:100},
 {t:'Clear 10 Nightmares',p:s=>cnt(s.nm),m:10,go:'castle',a:'night:',gem:200},
 {t:'Beat 20 wanted bosses',p:s=>s.n.hunt,m:20,go:'hunt',gem:250},
 {t:'Clear 20 Maze rooms',p:s=>s.mzBest,m:20,go:'maze',gem:250},
 {...top_(90,'Beat Old Demon Lord at 9-10'),gem:600},
 {t:'Trigger 2000 combos',p:s=>s.n.combo,m:2000,go:'combo',gem:400},
 {...top_(100,'Beat the Hydra at 10-10'),gem:800},
 {...top_(110,'Beat Machine Emperor at 11-10'),gem:800},
 {...top_(120,'Beat Black Hole at 12-10'),gem:800},
 {...top_(130,'Beat The Game Maker at 13-10'),gem:1000},
 {...top_(140,'Beat Volcano Lord at 14-10'),gem:1000},
 {...top_(150,'Beat Candy Queen at 15-10'),gem:2000},
 ...Array.from({length:30},(_,i)=>({...top_(160+i*10,'Clear stage '+((15+i)%15+1)+'-10 '+'★'.repeat(1+Math.floor(i/15))),gem:1000}))];
const QV=8;   // the path was rewritten here: an old save starts at the first quest it has not done
const DAILY=[{k:'kill',t:'Beat 400 enemies',m:400,gem:20},{k:'boss',t:'Beat 8 bosses',m:8,gem:20},{k:'up',t:'Upgrade stats 30 times',m:30,gem:15},{k:'guard',t:'Counter 20 times',m:20,gem:25},{k:'dun',t:'Play dungeons 3 times',m:3,gem:25}];
const ACHIEVE=[
 {k:'kill',t:'Enemies beaten',v:s=>s.n.kill,s:[100,1000,5000,20000,1e5,5e5]},{k:'boss',t:'Bosses beaten',v:s=>s.n.boss,s:[5,25,100,400,1500]},{k:'top',t:'Highest stage',v:s=>s.top,s:[10,20,30,40,50,60,70,80,90,100,110,120,130,140,150,175,200,225,250,275,300,350,400,450]},
 {k:'lv',t:'Level',v:s=>s.lv,s:[10,50,100,150,200,300,400,500]},{k:'combo',t:'Combos',v:s=>s.n.combo,s:[10,100,500,2000,10000]},{k:'wm',t:'Weapon mastery levels',v:s=>Object.values(s.wm).reduce((a,n)=>a+wmLv(n),0),s:[2,6,12,20,35,56]},{k:'guard',t:'Boss blows countered',v:s=>s.n.guard,s:[10,50,200,1000]},{k:'brk',t:'Boss charges broken',v:s=>s.n.brk,s:[5,25,100,400]},
 {k:'hunt',t:'Wanted bosses beaten',v:s=>s.n.hunt,s:[3,15,50,150,400]},{k:'night',t:'Nightmares cleared',v:s=>sum({a:0,...s.nm}),s:[3,10,25,50,90]},{k:'med',t:'Medal stars',v:s=>Object.values(s.med).reduce((a,m)=>a+medN(m),0),s:[5,15,30,50,81]},{k:'tower',t:'Tower floors',v:s=>s.tower,s:[5,15,30,50,80,120]},{k:'elite',t:'Elites beaten',v:s=>s.n.elite,s:[10,100,500,2000]},{k:'pet',t:'Minions recruited',v:s=>recruits(s),s:[3,10,20,37,47,57,67,77]},{k:'pull',t:'Chests opened',v:s=>s.n.pull,s:[5,25,100,400]},{k:'reb',t:'Rebirth',v:s=>s.reb,s:[1,3,5,10,20]},{k:'play',t:'Hours played',v:s=>Math.floor(s.play/3600),s:[1,5,20,60]}];
const LOGIN=[30,40,50,60,80,100,200];
// elements: a gem in each gear slot; the one in the weapon decides what the hero's blows are made of
const ELEM=[{k:'fire',n:'Fire',c:'#ff7a2a',beat:'poison',b:'atk',t:'attack'},{k:'ice',n:'Ice',c:'#7fd8ff',beat:'fire',b:'hp',t:'HP'},{k:'poison',n:'Poison',c:'#a4f05a',beat:'bolt',b:'boss',t:'boss damage'},
 {k:'bolt',n:'Bolt',c:'#ffe45a',beat:'ice',b:'cdmg',t:'crit damage'},{k:'light',n:'Light',c:'#fff3b0',beat:'dark',b:'exp',t:'EXP'},{k:'dark',n:'Dark',c:'#b98aff',beat:'light',b:'skill',t:'skill damage'}];
const LINKS=[{a:'fire',b:'ice',n:'Steam',s:'skill',v:20,t:'skill damage'},{a:'bolt',b:'ice',n:'Superconduct',s:'cdmg',v:30,t:'crit damage'},{a:'fire',b:'poison',n:'Toxic Blast',s:'atk',v:18,t:'attack'},{a:'bolt',b:'poison',n:'Paralyse',s:'boss',v:25,t:'boss damage'},{a:'light',b:'dark',n:'Chaos',s:'all',v:25,t:'attack and HP'}];
const SETS=[[3,15],[5,35],[6,60]],RUNEMAX=12,runeVal=l=>Math.round(8*1.5**(l-1)),COUNTER=1.4,COUNTERED=.85;
const elem=k=>ELEM.find(e=>e.k===k),foeOf=k=>ELEM.find(e=>e.beat===k);
// relics change how a fight goes, they are not just bigger numbers
const RELICS=[
 {n:'Hourglass',d:l=>`Adds ${4*l} seconds to boss fights`},{n:'Vampire Fang',d:l=>`Each hit heals ${(.3*l).toFixed(1)}% HP`},{n:'Golden Egg',d:l=>`${3*l}% of enemies drop 5x gold`},{n:'Phoenix Feather',d:l=>`Revive once per stage with ${20*l}% HP`},
 {n:'Pack Bell',d:l=>`Minions hit harder by ${40*l}%`},{n:'Wind Boots',d:l=>`Run faster by ${12*l}%`},{n:'Hawk Eye',d:l=>`Counter chance against bosses + ${3*l}%`},{n:'Fury Mark',d:l=>`Start stages with ${8*l}% rage`},
 {n:'Old Claw',d:l=>`Full-power hits reach more enemies: ${l} `},{n:'Forbidden Book',d:l=>`Skills recharge faster by ${4*l}%`},{n:'Broken Crown',d:l=>`Counters hit harder by ${25*l}%`},{n:'Dragon Heart',d:l=>`Demon Form lasts longer by ${l} seconds`}];
const RELMAX=5,relCost=l=>[12,20,40,80,150][l];
// ---- points from levels: one a level, spent by hand, the limit grows with the form
const PTS=[{k:'str',n:'Might',i:'i_atk',b:'atk',v:2,t:'attack'},{k:'vit',n:'Vitality',i:'i_hp',b:'hp',v:2,t:'HP'},{k:'hit',n:'Edge',i:'cdmg',b:'cdmg',v:2,t:'crit damage'},{k:'wis',n:'Mind',i:'s2',b:'skill',v:2,t:'skill damage'},{k:'luck',n:'Luck',i:'i_gold',b:'gold',v:2,t:'gold'}],ptCap=f=>15+12*f;
// ---- the memory tree: three branches, every node needs enough points already in its branch
const TREE=[{k:'f',n:'Fury',c:'r5',l:[
  {k:'f1',n:'Burning Anger',m:15,at:0,v:6,d:v=>`+${v}% attack`},{k:'f2',n:'Kill Point',m:10,at:5,v:10,d:v=>`+${v}% crit damage`},{k:'f3',n:'Double Strike',m:5,at:12,v:5,d:v=>`${v}% chance to hit again`},{k:'f4',n:'Magic Power',m:10,at:17,v:8,d:v=>`+${v}% skill damage`},{k:'f5',n:'Cleave',m:3,at:26,v:1,d:v=>`Full hits strike more enemies: ${v} `},{k:'f6',n:'Finisher',m:5,at:32,v:15,d:v=>`+${v}% to bosses under 30% HP`},{k:'f7',n:'BERSERK',m:1,at:42,v:1,d:()=>'+50% attack, -25% HP'}]},
 {k:'l',n:'Undying',c:'r1',l:[
  {k:'l1',n:'Thick Skin',m:15,at:0,v:6,d:v=>`+${v}% HP`},{k:'l2',n:'Rebirth Flesh',m:10,at:5,v:15,d:v=>`+${v}% regen`},{k:'l3',n:'Lifesteal',m:5,at:12,v:2,d:v=>`Each hit heals ${v/10}% HP`},{k:'l4',n:'God Eye',m:5,at:17,v:4,d:v=>`Counter chance against bosses + ${v}%`},{k:'l5',n:'Stubborn',m:5,at:24,v:7,d:v=>`Boss specials hurt less by ${v}%`},{k:'l6',n:'Thorns',m:5,at:30,v:40,d:v=>`When hit, reflect ${v}% attack`},{k:'l7',n:'LAST STAND',m:1,at:38,v:1,d:()=>'Less HP, more damage, up to +80%'}]},
 {k:'g',n:'Greed',c:'r4',l:[
  {k:'g1',n:'Holey Pocket',m:15,at:0,v:8,d:v=>`+${v}% gold`},{k:'g2',n:'Quick Study',m:10,at:5,v:6,d:v=>`+${v}% EXP`},{k:'g3',n:'Good Nose',m:5,at:12,v:20,d:v=>`More loot: ${v}%`},{k:'g4',n:'Smart Sleep',m:5,at:17,v:20,d:v=>`+${v}% offline gold`},{k:'g5',n:'Call Elites',m:5,at:22,v:12,d:v=>`${v}% chance of an extra elite`},{k:'g6',n:'Roll Dice',m:5,at:30,v:10,d:v=>`${v}% double dice and eggs`},{k:'g7',n:'GOLDEN HOUR',m:1,at:38,v:1,d:()=>'Triple gold for 12 seconds each minute'}]}];
const NODE=Object.fromEntries(TREE.flatMap(b=>b.l.map(n=>[n.k,{...n,br:b}])));
// ---- spirits: hatched from eggs, copies raise the stars, three fly along. Each one bends a rule
const SPIRITS=[{k:'burn',n:'Ember',e:'fire',d:z=>`Every 10 seconds burns ${3+z}% of current HP`},{k:'mob',n:'Coal Bug',e:'fire',d:z=>`Skills hurt more by ${15*z}% on normal enemies`},{k:'freeze',n:'Dewdrop',e:'ice',d:z=>`Boss frozen for ${(1.5+.6*z).toFixed(1)} seconds at the start`},{k:'hp',n:'Snowflake',e:'ice',d:z=>`+${10*z}% HP`},
 {k:'exec',n:'Spark',e:'bolt',d:z=>`Enemies under ${6+2*z}% HP die`},{k:'cd',n:'Storm Eye',e:'bolt',d:z=>`Skills recharge faster by ${3*z}%`},{k:'venom',n:'Spore',e:'poison',d:z=>`Hits poison for ${8*z}% attack per second`},{k:'first',n:'Ghost Leaf',e:'poison',d:z=>`First hit takes ${5+2*z}% of enemy HP`},
 {k:'gold2',n:'Firefly',e:'light',d:z=>`${7*z}% chance of double gold`},{k:'exp2',n:'Halo',e:'light',d:z=>`${7*z}% chance of double EXP`},{k:'last',n:'Nightfall',e:'dark',d:z=>`Last 12 seconds of boss fights hurt more by ${15*z}%`},{k:'fresh',n:'Demon Eye',e:'dark',d:z=>`Hurts more by ${8*z}% while enemy is above 70% HP`}];
const SP_AT=[1,3,8,20,50,120,300],SP_W=[5,4,3,4,3,2,3,3,4,4,2,2],spStar=n=>SP_AT.filter(x=>n>=x).length;
// ---- lines rolled on gear with dice; rarer gear holds more of them
const OPT_P=[30,27,22,14,5.5,1.5],OPTS=[{k:'atk',t:'attack',v:[3,5,8,12,18,28]},{k:'hp',t:'HP',v:[3,5,8,12,18,28]},{k:'cdmg',t:'crit chance',v:[5,8,12,18,28,42]},{k:'boss',t:'to bosses',v:[4,7,11,16,24,36]},{k:'skill',t:'skills',v:[4,7,11,16,24,36]},{k:'gold',t:'gold',v:[4,7,11,16,24,36]},{k:'exp',t:'EXP',v:[2,3,5,8,12,18]}],optLines=r=>r<0?0:r<2?1:r<3?2:r<5?3:4;
// ---- a skill changes at these levels
const AWAKE=[[10,'15% faster cooldown'],[25,'1.6x stronger'],[50,'casts twice']],awOf=l=>AWAKE.filter(a=>(l||0)>=a[0]).length;
// ---- generals: bosses that fell join in. Each has an element and a job, shards raise the stars
const ROLE={all:{n:'Sweep',cd:9,i:'s0',d:z=>`Hits all for ${Math.round(GENP(z)*300)}% attack`},one:{n:'Punch',cd:7,i:'i_atk',d:z=>`Hits one enemy for ${Math.round(GENP(z)*800)}% attack`},heal:{n:'Heal',cd:13,i:'i_reg',d:z=>`Heal ${6+2*z}% HP`},stun:{n:'Stun',cd:15,i:'star',d:z=>`Stuns all for ${(1.2+.25*z).toFixed(1)} seconds`},ward:{n:'Shield',cd:20,i:'g_a3',d:z=>`${(1+.3*z).toFixed(1)} seconds without damage`},rage:{n:'Rage',cd:12,i:'i_rage',d:z=>`Adds ${6+3*z} rage`},buff:{n:'Cheer',cd:16,i:'rl2',d:z=>`For 6 seconds gives ${15+5*z}% attack`},gold:{n:'Greed',cd:18,i:'i_gold',d:z=>`Shakes out gold worth ${4+3*z} enemies`}};
const GENP=z=>.5+.3*z;
const GEN={vuaga:['fire','all'],bo:['fire','one'],hiepsi:['fire','ward'],gau:['poison','one'],cay:['poison','heal'],nhenchua:['dark','stun'],rong:['fire','all'],phale:['light','ward'],yeti:['ice','stun'],mamut:['ice','one'],saucat:['bolt','all'],anubis:['dark','buff'],vua:['light','gold'],daithiensu:['light','heal'],mattroi:['light','all'],bachtuoc:['ice','stun'],vuabien:['ice','buff'],chobadau:['fire','one'],quyvuong:['dark','rage'],echtinh:['poison','heal'],mangxa:['poison','all'],comay:['bolt','one'],hoangdemay:['bolt','buff'],mengoai:['light','stun'],hoden:['dark','all'],manxanh:['bolt','ward'],nguoiviet:['dark','rage'],trex:['poison','one'],nuilua:['fire','all'],banhkem:['ice','heal'],nuhoang:['light','buff']};
const GEN_AT=[10,30,80,200,500,1200],genStar=n=>GEN_AT.filter(x=>(n||0)>=x).length;
// ---- the maze: a fresh run each time, a blessing after every room, blood does not come back
const MZ0={atk:1,hp:1,cdmg:1,crit:0,spd:1,cd:1,leech:0,boss:1,cleave:0,ward:0,foe:1,pay:1,eat:0};
const BLESS=[{k:'atk',n:'Sharp Claw',i:'i_atk',d:'+30% attack',f:b=>b.atk*=1.3},{k:'hp',n:'Ox Skin',i:'i_hp',d:'+30% HP',f:b=>b.hp*=1.3},{k:'heal',n:'Bread',i:'i_reg',d:'Heal 45% HP at once',heal:.45},{k:'cdmg',n:'Venomous',i:'cdmg',d:'+12% crit chance, +40% crit damage',f:b=>{b.crit+=.12;b.cdmg*=1.4}},{k:'spd',n:'Swift Feet',i:'i_spd',d:'+18% attack speed',f:b=>b.spd*=1.18},{k:'cd',n:'Mumble',i:'s2',d:'Skills recharge 25% faster',f:b=>b.cd*=.75},{k:'leech',n:'Fangs',i:'rl1',d:'Each hit heals 1% HP',f:b=>b.leech+=.01},{k:'eat',n:'Glutton',i:'c_soul',d:'Each kill heals 2% HP',f:b=>b.eat+=.02},{k:'boss',n:'Boss Hunter',i:'s18',d:'+60% to bosses',f:b=>b.boss*=1.6},{k:'cleave',n:'Wide Swing',i:'s3',d:'Full hits strike 3 more enemies',f:b=>b.cleave+=3},{k:'ward',n:'Silk Cocoon',i:'g_a3',d:'Enter rooms with 4 seconds of no damage',f:b=>b.ward+=4},
 {k:'blood',n:'Blood Deal',i:'rl3',bad:1,d:'+90% attack, lose 30% max HP',f:b=>{b.atk*=1.9;b.hp*=.7}},{k:'greed',n:'Greed',i:'chest',bad:1,d:'60% more rewards, enemies hit 35% harder',f:b=>{b.pay*=1.6;b.foe*=1.35}},{k:'glass',n:'High Stakes',i:'rl2',bad:1,d:'Double crit damage, enemies hit 30% harder',f:b=>{b.cdmg*=2;b.foe*=1.3}}];
const DOORS=[{k:'mob',n:'Normal Room',i:'ga',d:'One pack of enemies'},{k:'elite',n:'Elite Room',i:'rl4',d:'Harder, double rewards'},{k:'rest',n:'Rest Spring',i:'i_reg',d:'Few enemies, heal 30% HP, no reward'}];
// ---- the seal board: 3 by 3. A different neighbour helps, a full line of one kind doubles
const SEALS=[{k:'atk',t:'attack',v:5,c:'r5'},{k:'hp',t:'HP',v:5,c:'r1'},{k:'boss',t:'to bosses',v:4,c:'r4'},{k:'skill',t:'skills',v:4,c:'r2'},{k:'cdmg',t:'crit chance',v:6,c:'r3'},{k:'gold',t:'gold',v:6,c:'r4'}],SEALMAX=9,sealVal=(k,l)=>SEALS.find(q=>q.k===k).v*1.42**(l-1),CELL_AT=[34,34,34,36,40,45,50,58,66],NEAR=[[1,3],[0,2,4],[1,5],[0,4,6],[1,3,5,7],[2,4,8],[3,7],[4,6,8],[5,7]],ROWS=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
// wanted posters: three a day, a boss already beaten comes back with twists. They pay black coins for the night market
const TWIST=[{k:'hp',n:'Thick Skin',d:'HP +60%'},{k:'atk',n:'Sharp Fangs',d:'damage +40%'},{k:'fast',n:'Quick Hands',d:'attacks much faster'},{k:'time',n:'Rush',d:'only 35 seconds'},{k:'dry',n:'Dry Blood',d:'no regen'},{k:'slow',n:'Silence',d:'skills recharge twice as slow'}];
const HUNT=[{n:'Easy',lv:-8,tw:1,m:3,c:'r1'},{n:'Hard',lv:-2,tw:2,m:7,c:'r4'},{n:'Deadly',lv:4,tw:3,m:14,c:'r5'}];
const GOODS=[{k:'key',i:'c_key',t:'Dungeon key',at:0,m:4,n:()=>3},{k:'stone',i:'c_stone',t:'Stone',at:0,m:3,n:t=>Math.round(40*1.035**t)},{k:'book',i:'c_book',t:'Skill book',at:0,m:3,n:t=>Math.round(15*1.025**t)},{k:'gem',i:'c_gem',t:'Diamond',at:0,m:5,n:()=>100},{k:'dust',i:'c_dust',t:'Relic dust',at:0,m:5,n:t=>15+Math.floor(t/3)},{k:'egg',i:'c_egg',t:'Egg',at:0,m:5,n:()=>5},{k:'dice',i:'c_dice',t:'Dice',at:16,m:4,n:()=>15},{k:'rune',i:'e_fire',t:'Lv.3 rune',at:0,m:6,n:()=>1},{k:'gen',i:'c_gen',t:'General shard',at:20,m:7,n:()=>8},{k:'seal',i:'n_atk',t:'Lv.3 seal',at:34,m:7,n:()=>1}];
const brewCost=n=>5+2*n,BREWV=1;
// the demon castle: night stones from Nightmare fights build rooms, rooms work every hour (12 hours at most)
const ROOM=[{k:'throne',n:'Throne',i:'c_throne',max:40,c:l=>3+2*l,v:2},{k:'gold',n:'Gold Vault',i:'i_gold',max:20,c:l=>2+l},{k:'soul',n:'Graveyard',i:'c_soul',max:20,c:l=>2+l,h:(l,t)=>l*12*1.055**t},{k:'stone',n:'Forge',i:'c_stone',max:20,c:l=>2+l,h:(l,t)=>l*3*1.03**t},{k:'book',n:'Library',i:'c_book',max:20,c:l=>2+l,h:(l,t)=>l*1.2*1.02**t},{k:'dust',n:'Relic Workshop',i:'c_dust',max:20,c:l=>3+l,h:l=>l*.8},{k:'gem',n:'Diamond Mine',i:'c_gem',max:20,c:l=>4+2*l,h:l=>l*1.5}],CASH=12;
// Nightmare: all the bosses of a region one after another on a single bar of health, harder every time
const nightLv=(r,t)=>38+3*r+5*t,nightPay=(r,t)=>3+Math.floor(r/2)+2*t;
// the streak: every boss blow turned back adds one, every blow taken removes one, a death takes 3. Never saved. BLK = how often a blow is turned back
const STK={max:10,atk:.05,def:.03,pay:.06},BLK=.45;
// three medals a boss, kept for good: beaten, no trick missed, under 30 seconds
const MEDAL=[{b:1,t:'Beat it'},{b:2,t:'Above half HP'},{b:4,t:'Done in 30 seconds'}],MEDV=2,medN=m=>(m&1)+(m>>1&1)+(m>>2&1);
// when each page of the menu opens (farthest stage reached)
// what opens after which stage: one new thing at a time, a few minutes apart
const OPEN={skill:3,evo:4,gear:6,wp:6,pas:9,chest:11,arm:11,rage:12,book:13,map:13,pet:14,daily:16,ach:16,store:16,combo:17,acc:18,soul:20,pt:23,dun:26,cos:29,tower:32,chal:32,relic:33,tree:37,spirit:41,gen:45,reb:48,core:48,opt:50,raid:53,rune:57,maze:62,hunt:67,shop:67,seal:72,castle:80};
// the older, faster table: a save made under it keeps everything it already had
const OPEN7={skill:1,pet:2,store:3,daily:3,ach:3,gear:4,arm:4,acc:4,book:4,wp:4,soul:6,chest:7,pt:8,dun:9,tower:10,chal:10,relic:10,tree:12,cos:13,spirit:14,opt:16,raid:18,gen:20,rune:22,maze:26,hunt:28,shop:28,reb:30,core:30,seal:34,castle:40,combo:0,evo:0,map:0,rage:0};
// where things used to open: someone who already had a page keeps it
const WAS={soul:3,pt:4,tree:5,relic:10,rune:10,core:30,spirit:13,dun:8,tower:10,raid:12,reb:20,pet:2,chest:3,skill:3,gear:3,arm:3,acc:3,chal:10,cos:3,book:2,store:6,gen:20,maze:24,seal:34,hunt:15,shop:15,castle:40,opt:16,wp:3,daily:0,ach:0};
const TOWER=['vuaga','bo','gau','hiepsi','saucat','nhenchua','cay','yeti','rong','phale','anubis','mamut','vua','daithiensu','mattroi','bachtuoc','vuabien','chobadau','quyvuong','echtinh','mangxa','comay','hoangdemay','mengoai','hoden','manxanh','nguoiviet','trex','nuilua','banhkem','nuhoang'];
const PET_AT=[120,600,3000,12000,50000];   // kills of one kind for each star
const HERO_X=70,EDGE=320,LANES=[-28,-15,-3,10,24,38],RST=10*REGIONS.length;
// hit = seconds of one blow, hpK and atkK = powers of ten of health and blows at stages 1, 11, 21... (found by sim.js, see calib.js)
const CROWD={hp:1,atk:.1,rw:.085,run:130,walk:66};
const BAL={hit:.72,wave:[-.45,-.35,-.25,-.12,.05,-.05,.08,.18,.28,.42],ea:[[1,1],[50,1],[55,1.15],[60,1.27],[65,1.25],[70,1.19],[75,1.11],[80,1.01],[85,0.778],[90,0.583],[95,0.755],[100,0.92],[105,0.928],[110,0.912],[115,0.938],[120,0.926],[125,0.943],[130,0.9]],ez:[[1,0.6],[3,0.38],[6,0.27],[10,0.215],[15,0.15],[20,0.105],[25,0.072],[30,0.05],[38,0.036],[47,0.034],[50,0.042],[55,0.0559],[60,0.0716],[65,0.0485],[70,0.0316],[75,0.0281],[80,0.0241],[85,0.0313],[90,0.0391],[95,0.0725],[100,0.129],[105,0.164],[110,0.199],[115,0.284],[120,0.39],[125,0.636],[130,1]],hpK:[0.362,1.568,2.264,2.889,3.629,4.672,5.454,6.109,6.487,8.159,9.149,11.5,13.77,16.184,19.12,21.754,23.996,25.864,27.999,29.966,31.751,33.297,34.484,35.657,36.887,37.999,39.103,40.198,41.285,42.364,43.435,44.501,45.563,46.62,47.674,48.723,49.768,50.808,51.847,52.883,53.917,54.95,55.98,57.009,58.035,59.06,60.082,61.103],atkK:[-0.387,0.499,0.952,1.356,1.861,2.538,3.115,3.64,4.207,5.468,6.223,8.119,10.131,12.069,14.142,16.183,18.322,19.924,21.697,23.352,24.857,26.155,27.168,28.16,29.216,30.163,31.106,32.043,32.976,33.903,34.826,35.747,36.666,37.584,38.501,39.416,40.33,41.243,42.154,43.065,43.974,44.883,45.79,46.696,47.602,48.506,49.41,50.312],gold0:4.4,goldG:1.47,exp0:6,expG:1.33,need0:22,needG:1.105,bossHp:55,chiefHp:24,bossAtk:3.1,bossTime:60,rageTime:10};
const KN=[1,2,3,5,7,10,13,16,20,25,30,...Array.from({length:60},(_,i)=>40+i*10)];
// between two knots the powers of ten grow in a straight line, past the last one they keep the last slope
const knot=(K,n)=>{let i=0;while(i<K.length-2&&n>KN[i+1])i++;const x=(n-KN[i])/(KN[i+1]-KN[i]);return 10**(K[i]+(K[i+1]-K[i])*x)};
const sum=a=>Object.values(a).reduce((x,y)=>x+y,0),stars=k=>PET_AT.filter(x=>k>=x).length,recruits=s=>Object.values(s.kills).filter(k=>k>=PET_AT[0]).length;

// the guide: what a page gives, then what to do there. Shown the first time a page is opened and in the handbook
// inner skills: nothing to press, they work by themselves. l = level from 1
const cm_=x=>String(x).replace('.','.');
const PAS=[{k:'leech',n:'Lifesteal',i:'s7',at:10,d:l=>`Every blow heals ${cm_((.4+.1*l).toFixed(1))}% HP`},
 {k:'boomc',n:'Corpse Blast',i:'s9',at:14,d:l=>`A slain foe has a ${13+2*l}% chance to explode and hit everyone around it`},
 {k:'fifth',n:'Fifth Blow',i:'s3',at:19,d:l=>`Every 5th blow hits times ${cm_((2.5+.25*l).toFixed(2))}`},
 {k:'frenzy',n:'Bloodthirst',i:'i_spd',at:24,d:l=>`Each kill makes you 3% faster, up to ${3*(7+l)}%`},
 {k:'stone',n:'Stone Skin',i:'g_a3',at:29,d:l=>`Below 40% health, take less damage: ${Math.min(60,25+2*l)}%`},
 {k:'hunter',n:'Boss Hunter',i:'s10',at:35,d:l=>`When a boss is at half health you hit harder by ${18+3*l}%`},
 {k:'quick',n:'Fast Hands',i:'s2',at:41,d:l=>`Each kill cools every skill by ${cm_((.1+.02*l).toFixed(2))} seconds`},
 {k:'thorn',n:'Thorns',i:'s4',at:46,d:l=>`When hit, strike back for ${100+20*l}% attack`},
 {k:'storm',n:'Storm Steps',i:'s18',at:52,d:l=>`Every 5 seconds lightning hits the 2 strongest foes for ${250+40*l}% attack`},
 {k:'shield',n:'Opening Shield',i:'g_r3',at:59,d:l=>`Meeting a boss gives a shield for ${cm_((2+.3*l).toFixed(1))} seconds`},
 {k:'twin',n:'Shadow Twin',i:'cdmg',at:66,d:l=>`${8+l}% of blows are repeated by your shadow`},
 {k:'blood',n:'Hot Blood',i:'i_rage',at:78,d:l=>`Rage fills faster by ${25+5*l}%`}];
const PSLOT=[10,28,60],PASMAX=20,pasCost=l=>Math.round(5*1.28**l);
const TIP={pas:['Nothing to press, they always work',['Press Equip to carry one','3 places, opened along the way','Use books to upgrade']],combo:['Two skills that match explode for double',['The first skill poisons, freezes, bleeds...','The matching second skill sets it off']],stat:['Turn gold into power, do this often',['Tap the gold price to upgrade, hold for more','Enemies die slowly: raise Attack','You die often: raise HP']],
 skill:['Skills fire by themselves when ready',['Touch a skill, then press Use','Levels belong to the Slot: swapping skills loses nothing','Feeling lazy? Tap Auto fill']],
 wp:['Rarity gives damage, type gives fighting style',['Use stones to enhance your weapon','Got 5 of the same? Tap Merge all','Scroll down for types: one for packs, one for bosses']],
 evo:['New form: double power and a new ability',['Train to the needed level','Tap Challenge and beat your shadow']],
 pet:['Beat enough enemies and they join you',['Beat 120 of a kind to recruit it','Tap its picture to bring it along']],
 arm:['Armor and helmet add HP. Boots add gold',['The best piece is worn automatically','Got 5 the same? Tap Merge all']],acc:['Rings and necklaces',['Merge and enhance just like armor']],chal:['Tower, Maze, World Boss, Wanted, Castle',['A red dot means you have tries left']],
 soul:['Spend souls on power you keep forever',['Enemies and bosses drop souls','Raise Warrior Soul first']],
 chest:['Open chests with diamonds to get gear',['10 items each time','Open more to level the chest up for better gear']],
 pt:['Each level gives 1 point to spend',['Might hits harder, Vitality lives longer','Made a mistake? You can reset']],
 dun:['Use keys to get just what you need',['1 key per run, clear it in 60 seconds','Tap Sweep on floors you have beaten','1 key every 20 minutes']],
 tower:['A boss on each floor, free to play',['Climb floors for relic dust','Losing costs nothing, try again any time']],
 relic:['12 relics, each changes one rule',['Get dust in the Tower','Forge the ones that fit your style']],
 tree:['Three branches, not enough points for all',['Each new stage gives 1 talent point','Go deep in one branch: the last talent is very strong']],
 cos:['Each costume gives 20% power forever',['Each one adds its own stat too','Wear any of them, the others still count']],
 spirit:['Spirits fly with you, each has its own magic',['Hatch eggs, repeats add stars','Only the one you carry uses its magic']],
 opt:['Roll dice to add stats to gear',['Lock a good line, then roll again','Rarer gear has more lines']],
 raid:['One boss a day, 3 tries, you cannot lose',['More damage in 60 seconds means more rewards']],
 gen:['Beaten bosses jump in to help',['Pick generals to send to battle','2 generals of the same element are stronger']],
 rune:['Socket runes in gear, the weapon rune sets your element',['Pick a gear slot, tap a rune','Use the element the region fears','Merge 3 of the same into a higher level']],
 maze:['Go room by room, pick a blessing each time',['2 runs a day','You keep the loot even if you fall']],
 hunt:['Old bosses return with special rules',['Beat them for dark coins']],shop:['Spend dark coins',['Demon Potions add power forever','New goods every day']],
 reb:['Start over, but much stronger',['Do it when you are stuck for long','You only lose gold, stages and gold-bought stats']],core:['Spend cores from rebirth',['Each core raises a mark, kept forever']],
 seal:['A 3x3 board, good layouts double the power',['Three of a kind in a line: double','Feeling lazy? Tap Auto fill']],
 castle:['The castle makes goods every hour, even offline',['Play Nightmares for dream stones','Build rooms with them, remember to collect']],
 map:['Pick a stage and region',['Tap a cleared stage to farm it again','Each boss has 3 stars, each star adds 2% power','Losing to a boss still counts: it stays wounded for the next try','Watch for falling stars, demon shrines and stampedes']],daily:['Daily tasks that pay diamonds',['Finish all for a bonus']],ach:['Long-term goals that pay diamonds',['Just play, then come collect']],book:['Creatures you have met',['Each star of a kind adds 4% power']],store:['Everything you own',['Tap one to see where to get it']]};
// small skills come one by one, never two new things on the same stage
const SKAT={32:8,36:17,43:12,39:22,35:27,33:32,34:34,40:36,37:39,38:42,42:44,47:47,41:49,50:51,44:54,46:57,48:63,49:68,45:74};
SKILLS.forEach((s,i)=>{s.at??=bossOf(s.b);s.a7=s.b?s.at:1;if(SKAT[i])s.at=SKAT[i];const t=s.near?s.near<2?2.6:s.near<4?1.7:s.near<7?1.15:.85:.5;s.help=!s.m&&!s.z;s.mul=s.help?0:Math.round(10*t*s.cd*(1+s.at/150)*(s.m?.72:1)*(s.exec||s.ward||s.heal>.1?.8:1)*(s.stun>2?.8:1)/(s.ticks||1))/10;if(s.k==='roar')s.mul=Math.round(4*s.cd)/10});
