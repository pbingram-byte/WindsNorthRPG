(function(){
'use strict';
const BG={
  wanderer:{name:'Wanderer',desc:'Balanced drifter',gear:['p_heal'],gold:0,stats:{},skills:{survival:1}},
  hunter:{name:'Hunter',desc:'Tracking, bows and fieldcraft',gear:['lbow','dagger','cloak'],gold:10,stats:{dx:1},skills:{hunting:3,survival:2}},
  smith:{name:'Locksmith-Engineer',desc:'Locks, engineering, acid and unconventional entry',gear:['whammer','gaunt','s_ident'],gold:5,stats:{st:1},skills:{crafting:3}},
  scholar:{name:'Runic Scholar',desc:'Spell creation and lore',gear:['gstaff','book','s_ident'],gold:0,stats:{iq:1},skills:{spellcraft:3,lore:2}},
  guard:{name:'Stablehand Rider',desc:'Horses, bluff and mounted ambition',gear:['buckler','helm','boots'],gold:5,stats:{co:1},skills:{swords:2}},
  fisher:{name:'Fisher',desc:'Water lore, nets and spear traditions',gear:['boots','p_heal','spear'],gold:15,stats:{co:1},skills:{fishing:3,cooking:1}},
  merchant:{name:'Caravan Scout',desc:'Trade, speed and a pack pony',gear:['lpack'],gold:100,stats:{dx:1},skills:{trade:3},mount:'pony'},
  hermit:{name:'Winter Hermit',desc:'Cold-hardened wilderness mystic',gear:['cloak','p_mana'],gold:0,stats:{iq:1},skills:{survival:3,healing:1}}
};
const S={version:1,background:'wanderer',skills:{},skillXp:{},materials:{wood:0,ore:0,hide:0,herb:0,fish:0,meat:0,essence:0},
 hunger:100,warmth:100,energy:100,season:0,day:1,mount:null,villages:[],books:[],chronicle:[],craftedSpells:[],ecology:{deer:70,wolves:25,boar:35,rabbits:80,fish:100,bandits:20},lastBiome:'plain',backgroundApplied:false};
const seasons=['Spring','Summer','Autumn','Winter'];
function A(){return window.RealmGame}
function H(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function seeded(n){let x=n>>>0;return()=>((x=Math.imul(x^x>>>15,1|x)+0x6D2B79F5|0),(x^x>>>14)>>>0)/4294967296}
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function ensure(){for(const k of ['survival','hunting','fishing','crafting','spellcraft','lore','cooking','trade','swords']){S.skills[k]??=0;S.skillXp[k]??=0}}
function train(k,n=1){ensure();S.skillXp[k]+=n;const need=10+S.skills[k]*12;if(S.skillXp[k]>=need){S.skillXp[k]-=need;S.skills[k]++;A().log(k[0].toUpperCase()+k.slice(1)+' improves to '+S.skills[k]+'.','gold')}}
function addMat(k,n){S.materials[k]=(S.materials[k]||0)+n}
function spend(cost){for(const k in cost)if((S.materials[k]||0)<cost[k])return false;for(const k in cost)S.materials[k]-=cost[k];return true}
function genWorldContent(){const a=A();if(!a||!a.G)return;const R=seeded(hash(a.G.seed+'living'));const culture=window.RealmCreation?.S?.culture||'kern';const sets={kern:{first:['Seba','Mercer','York','Viavec','Harion'],subjects:['The Breaking of Viavec','Ceramic Marks and Royal Debt','Roads of Kern','Church and Crown','Herbs of York']},jiavan:{first:['Azir','Nahara','Qadim','Muvan','Sitin'],subjects:['The Schools of Jiavan','Amberseed Cultivation','Honor Bargains','Glass and Silver','Medicines of the Desert']},grivmore:{first:['Goran','Vandrig','Phemera','Krakus','Argile'],subjects:['Clans and Totems','The Old Elemental Gods','Salt Roads of Grivmore','Songs of Phemera','Winter Furs and Fieldcraft']},drow:{first:['Altan','Mire','Root','Vel','Damar'],subjects:['The Great Spirit','Bog Iron and Spell-Blades','Root Bridges','Spirit and Void','Drow Enclave Debates']},morlakh:{first:['Nya','Stone','Vanstreim','Deep','Meiloch'],subjects:['Life Beneath Stone','The Vanstreim Cycle','Meilochian Threats','Communal Exchange','Earth-Shaman Apprenticeship']},halffolk:{first:['Willow','Crossroad','Outrider','Pod','Sivin'],subjects:['Outrider Oaths','Road Markets','Horse Lines of the Realm','Preserved Foods','Songs of the Traveling Pods']}}[culture];const last=['ford','haven','wick','mere','stead','hollow','bridge','watch','dale','brook'];const industries=['Fishing','Mining','Hunting','Farming','Lumber','Trade','Herbalism','Alchemy','Horse Breeding'];const problems=['locust venom','a failed harvest','bandit tolls','a disputed shrine','missing hunters','a broken bridge','faction pressure','a caravan delay'];if(!S.villages.length)for(let i=0;i<9;i++){const name=sets.first[Math.floor(R()*sets.first.length)]+last[Math.floor(R()*last.length)];S.villages.push({name,pop:35+Math.floor(R()*210),industry:industries[Math.floor(R()*industries.length)],problem:problems[Math.floor(R()*problems.length)],prosperity:35+Math.floor(R()*55),known:false,culture});}if(!S.books.length){for(let i=0;i<32;i++){const sub=sets.subjects[Math.floor(R()*sets.subjects.length)],author=sets.first[Math.floor(R()*sets.first.length)];S.books.push({title:sub+(i?': Volume '+(i+1):''),author,text:bookText(sub,author,R),read:false,culture});}}}
function bookText(sub,author,R){const starts=['In the elder years','Beyond the northern road','The old hunters teach','No rune is without a price','When the moon rests on black water'];const mids=['wolves followed the herds and villages followed the rivers','a forgotten gate opened only under winter stars','iron remembered every hand that shaped it','the wise carried fire before they carried gold','monsters multiplied where roads and watchfires failed'];const ends=['Thus preparation defeats strength.','The margin names a place omitted from every map.','A patient traveler may still find its remains.','This truth is disputed by every comfortable scholar.'];return `${starts[Math.floor(R()*starts.length)]}, ${mids[Math.floor(R()*mids.length)]}. ${ends[Math.floor(R()*ends.length)]}\n\n— ${author}, ${sub}`}


function applyBackground(){ensure();const a=A(),p=a?.G?.p;if(!p||S.backgroundApplied)return;const b=BG[S.background]||BG.wanderer;S.backgroundApplied=true;p.background=b.name;p.gold+=b.gold||0;for(const k in b.stats)p[k]+=b.stats[k];for(const k in b.skills)S.skills[k]=Math.max(S.skills[k]||0,b.skills[k]);for(const key of b.gear){if(!a.ITEMS[key])continue;const it=a.makeItem(key);it.kn=true;p.inv.push(it)}if(b.mount||S.background==='guard')S.mount={type:b.mount||'pony',name:'Brindle',stamina:100,loyalty:55,capacity:60,active:false};a.recalcMax(p);p.hp=p.hpMax;p.mp=p.mpMax;genWorldContent();S.chronicle.push('Day 1: '+p.name+' began a journey as '+b.name.toLowerCase()+' of '+(p.culture||'the Realm')+'.');}
function onTurn(){const a=A(),g=a?.G,p=g?.p;if(!p)return;ensure();const map=a.getMap(p.mapId);if(map.kind==='world'){const group=a.biomeGroup(a.mget(map,p.x,p.y));S.lastBiome=group;S.energy=Math.max(0,S.energy-(S.mount?.active?.2:.08));S.hunger=Math.max(0,S.hunger-.035);let cold=(seasons[S.season]==='Winter'||group==='cold')?.09:0;if(p.eq.cloak)cold*=.4;S.warmth=Math.max(0,Math.min(100,S.warmth-cold+.015));if(Math.random()<.025)train('survival',1)}if(S.hunger<=0&&g.turn%8===0){p.hp--;a.log('Hunger weakens you.','bad')}if(S.warmth<=0&&g.turn%6===0){p.hp--;a.log('Exposure weakens you.','bad')}if(g.turn%240===0){S.day++;if(S.day%12===0)S.season=(S.season+1)%4;simulateEcology();S.chronicle.push('Day '+S.day+': '+ecologySummary())}}
function beforeTurn(){}
function simulateEcology(){const e=S.ecology;e.deer=Math.max(5,Math.min(150,e.deer+Math.round((70-e.wolves)*.03-e.wolves*.08)));e.rabbits=Math.max(10,Math.min(180,e.rabbits+5-e.wolves*.04));e.wolves=Math.max(3,Math.min(80,e.wolves+Math.round((e.deer-55)*.025)));e.boar=Math.max(5,Math.min(100,e.boar+Math.round(Math.random()*6-3)));e.fish=Math.max(10,Math.min(180,e.fish+Math.round(Math.random()*10-3)));e.bandits=Math.max(2,Math.min(80,e.bandits+Math.round(Math.random()*6-2)));for(const v of S.villages){v.prosperity=Math.max(5,Math.min(100,v.prosperity+Math.round(Math.random()*8-4)-(e.bandits>45?2:0)));v.pop=Math.max(12,v.pop+Math.round((v.prosperity-45)/25))}}
function ecologySummary(){const e=S.ecology;return e.wolves>45?'Wolf packs spread through the forests.':e.deer>110?'Deer herds are damaging village crops.':e.bandits>45?'Banditry is closing northern roads.':'The wild balance shifts quietly.'}
function serialize(){return JSON.parse(JSON.stringify(S))}
function load(d){if(d)Object.assign(S,d);S.backgroundApplied=true;ensure();for(const x of S.craftedSpells||[])if(x?.id&&x?.def&&A())A().SPELLS[x.id]=x.def;setTimeout(genWorldContent,0)}
function card(title,html){const d=document.createElement('div');d.className='up-card';d.innerHTML='<h3>'+title+'</h3>'+html;return d}
function openHub(){const a=A();genWorldContent();a.openPanel('Living World');const b=a.pBody;b.innerHTML='';const grid=document.createElement('div');grid.className='up-grid';
 [['⚒ Craft & Enchant',openCraft],['✦ Spellcraft',()=>window.RealmAdvanced?.openMythic()],['🐎 Mounts',openMounts],['🎣 Fish & Hunt',openGather],['🔥 Camp & Survival',openCamp],['🏘 Villages',openVillages],['📚 Books',openBooks],['🐺 Ecology',openEcology],['◈ Skills',openSkills],['🖼 Arsenal',openArsenal],['📜 Chronicle',openChronicle]].forEach(([t,f])=>grid.appendChild(a.btnRow(t,f)));b.appendChild(grid);b.appendChild(card('World Time',`Day ${S.day} · ${seasons[S.season]}<br>Hunger ${Math.round(S.hunger)} · Warmth ${Math.round(S.warmth)} · Energy ${Math.round(S.energy)}`))}
function materialsText(){return Object.entries(S.materials).map(([k,v])=>`${k}: <b>${v}</b>`).join(' · ')}
function openCraft(){const a=A();a.openPanel('Crafting & Enchantment');a.pBody.appendChild(card('Materials',materialsText()));const recipes=[['Travel rations',{meat:2,fish:1},()=>{S.hunger=Math.min(100,S.hunger+45)}],['Fur lining',{hide:3},()=>{S.warmth=Math.min(100,S.warmth+35)}],['Healing potion',{herb:3},()=>a.G.p.inv.push(a.makeItem('p_heal'))],['Mana potion',{herb:2,essence:1},()=>a.G.p.inv.push(a.makeItem('p_mana'))],['Repair and reinforce armor',{ore:3,hide:1},()=>{const it=a.G.p.eq.body;if(it){it.ux=it.ux||{};it.ux.def=(it.ux.def||0)+1;it.kn=true}}]];
 for(const [name,cost,fn] of recipes){const row=card(name,Object.entries(cost).map(([k,v])=>v+' '+k).join(', '));row.appendChild(a.btnRow('Craft',()=>{if(!spend(cost)){a.log('You lack the required materials.','dim');return}fn();train('crafting',3);a.log(name+' completed.','good');openCraft()},'primary'));a.pBody.appendChild(row)}
 const gear=[];for(const s in a.G.p.eq)if(a.G.p.eq[s])gear.push(a.G.p.eq[s]);for(const it of a.G.p.inv)if(['weapon','armor'].includes(a.ITEMS[it.key]?.kind))gear.push(it);if(gear.length){a.pBody.appendChild(card('Enchant an item','Costs 2 essence and 2 ore. Adds a permanent procedural enchantment.'));for(const it of gear.slice(0,12)){const r=itemRow(it);r.appendChild(a.btnRow('Enchant',()=>enchant(it)));a.pBody.appendChild(r)}}}
function enchant(it){const a=A();if(!spend({essence:2,ore:2})){a.log('Enchantment requires 2 essence and 2 ore.','dim');return}const opts=[['Ember',{'dmg':2}],['Frost',{'def':1,'res':1}],['Storm',{'atk':2}],['Bear',{'st':1,'def':1}],['Fox',{'dx':2}]],q=opts[Math.floor(Math.random()*opts.length)];it.ux=Object.assign(it.ux||{},q[1]);it.uname=(q[0]+'-runed '+a.ITEMS[it.key].name);it.kn=true;train('crafting',5);a.log(it.uname+' has been enchanted.','gold');openCraft()}
function openGather(){const a=A();a.openPanel('Fishing & Hunting');a.pBody.appendChild(card('Region',`Biome: ${S.lastBiome} · Season: ${seasons[S.season]}<br>Wildlife: deer ${S.ecology.deer}, wolves ${S.ecology.wolves}, fish ${S.ecology.fish}`));a.pBody.appendChild(a.btnRow('🎣 Fish for a while',()=>{if(a.getMap(a.G.p.mapId).kind!=='world'){a.log('You need open water and sky.','dim');return}const n=1+Math.floor(Math.random()*(2+(S.skills.fishing||0)/2));addMat('fish',n);S.ecology.fish=Math.max(5,S.ecology.fish-n);train('fishing',3);S.hunger=Math.max(0,S.hunger-2);a.log(`You catch ${n} fish.`,'good');a.afterPlayerAct(false);openGather()},'primary'));a.pBody.appendChild(a.btnRow('🏹 Track and hunt',()=>{const roll=Math.random()+.08*(S.skills.hunting||0);if(roll>.45){const n=1+Math.floor(Math.random()*3);addMat('meat',n);addMat('hide',Math.max(1,n-1));S.ecology.deer=Math.max(5,S.ecology.deer-n);train('hunting',3);a.log('The hunt yields meat and hide.','good')}else a.log('The trail goes cold.','dim');a.afterPlayerAct(false);openGather()}));a.pBody.appendChild(a.btnRow('🌿 Forage herbs and wood',()=>{addMat('herb',1+Math.floor(Math.random()*2));addMat('wood',1+Math.floor(Math.random()*3));if(Math.random()<.25)addMat('essence',1);train('survival',2);a.afterPlayerAct(false);openGather()}))}
function openCamp(){const a=A();a.openPanel('Wilderness Camp');a.pBody.appendChild(card('Condition',`Hunger ${Math.round(S.hunger)} · Warmth ${Math.round(S.warmth)} · Energy ${Math.round(S.energy)}`));a.pBody.appendChild(a.btnRow('🔥 Make camp (2 wood)',()=>{if(!spend({wood:2})){a.log('You need 2 wood.','dim');return}S.warmth=100;S.energy=100;S.hunger=Math.max(0,S.hunger-5);a.G.p.hp=Math.min(a.G.p.hpMax,a.G.p.hp+8+(S.skills.survival||0));a.G.p.mp=Math.min(a.G.p.mpMax,a.G.p.mp+6);train('survival',3);a.log('You rest beside a guarded fire.','good');for(let i=0;i<5;i++)a.afterPlayerAct(false);openCamp()},'primary'));a.pBody.appendChild(a.btnRow('🍲 Eat provisions',()=>{if(S.materials.meat>0){S.materials.meat--;S.hunger=Math.min(100,S.hunger+35)}else if(S.materials.fish>0){S.materials.fish--;S.hunger=Math.min(100,S.hunger+28)}else{a.log('You carry no food.','dim');return}train('cooking',2);openCamp()}))}
function openMounts(){const a=A();a.openPanel('Mounts');if(!S.mount){a.pBody.appendChild(card('No mount','Buy a pony for 90g or tame an elk with Hunting 3.'));a.pBody.appendChild(a.btnRow('Buy pack pony — 90g',()=>{if(a.G.p.gold<90)return a.log('Not enough gold.','dim');a.G.p.gold-=90;S.mount={type:'pony',name:'Brindle',stamina:100,loyalty:50,capacity:60,active:true};openMounts()},'primary'));if((S.skills.hunting||0)>=3)a.pBody.appendChild(a.btnRow('Tame a northern elk',()=>{S.mount={type:'elk',name:'Rimehorn',stamina:100,loyalty:40,capacity:35,active:true};openMounts()}));return}a.pBody.appendChild(card(S.mount.name,`${S.mount.type} · stamina ${Math.round(S.mount.stamina)} · loyalty ${S.mount.loyalty}<br>${S.mount.active?'Currently ridden':'Following/resting'}`));a.pBody.appendChild(a.btnRow(S.mount.active?'Dismount':'Ride',()=>{S.mount.active=!S.mount.active;openMounts()},'primary'));a.pBody.appendChild(a.btnRow('Feed mount (1 food)',()=>{if(S.materials.meat){S.materials.meat--}else if(S.materials.fish){S.materials.fish--}else return a.log('No suitable food.','dim');S.mount.stamina=100;S.mount.loyalty=Math.min(100,S.mount.loyalty+5);openMounts()}))}
function openVillages(){const a=A();a.openPanel('Procedural Villages');for(const v of S.villages){const d=card(v.name,`Population ${v.pop} · ${v.industry}<br>Prosperity ${v.prosperity}/100<br>Current concern: ${v.problem}`);d.appendChild(a.btnRow(v.known?'Known settlement':'Record rumor',()=>{v.known=true;S.chronicle.push(`Day ${S.day}: Heard of ${v.name}, a ${v.industry.toLowerCase()} settlement.`);openVillages()}));a.pBody.appendChild(d)}}
function openBooks(){const a=A();a.openPanel('Procedural Library');for(const bk of S.books.slice(0,20)){const d=card((bk.read?'✓ ':'')+H(bk.title),'by '+H(bk.author));d.appendChild(a.btnRow('Read',()=>{bk.read=true;train('lore',2);a.openPanel(bk.title);const pg=document.createElement('div');pg.className='book-page';pg.textContent=bk.text;a.pBody.appendChild(pg)}));a.pBody.appendChild(d)}}
function openEcology(){const a=A();a.openPanel('Monster Ecology');const e=S.ecology;a.pBody.appendChild(card('Living populations',Object.entries(e).map(([k,v])=>`${k}: <b>${Math.round(v)}</b>`).join('<br>')));a.pBody.appendChild(card('Current pressure',ecologySummary()));a.pBody.appendChild(card('Simulation effects','Predators reduce prey; prey surges damage settlements; bandits reduce prosperity; hunting and fishing directly alter populations. The simulation advances each world day.'))}
function openSkills(){const a=A();a.openPanel('Character Growth');ensure();for(const k of Object.keys(S.skills)){const level=S.skills[k],need=10+level*12,pct=Math.min(100,S.skillXp[k]/need*100);a.pBody.appendChild(card(k[0].toUpperCase()+k.slice(1),`Level ${level}<div class="up-meter"><i style="width:${pct}%"></i></div><small>${S.skillXp[k]}/${need}</small>`))}}
function itemRow(it){const a=A(),r=document.createElement('div');r.className='art-row';const img=document.createElement('img');img.className='pixel-icon';img.src=window.PixelArt.item(it,48);const t=document.createElement('div');t.style.flex='1';t.innerHTML='<b>'+H(a.itemName(it,true))+'</b><small style="display:block;color:var(--dim)">'+a.ITEMS[it.key].kind+' · '+a.ITEMS[it.key].slot+'</small>';r.append(img,t);return r}
function openArsenal(){const a=A();a.openPanel('Procedural Arsenal');a.pBody.appendChild(card('Generated locally','Every weapon and armor image is produced deterministically from its item type, name, affixes, and world palette. No internet connection is required.'));const seen=new Set();for(const k in a.ITEMS){const b=a.ITEMS[k];if(!['weapon','armor'].includes(b.kind))continue;const it=a.makeItem(k);it.kn=true;if(seen.has(k))continue;seen.add(k);a.pBody.appendChild(itemRow(it))}}
function openChronicle(){const a=A();a.openPanel('World Chronicle');a.pBody.innerHTML=S.chronicle.slice().reverse().map(x=>'<div class="up-card">'+H(x)+'</div>').join('')||'<div class="note">No history has yet been written.</div>'}
window.RealmSystems={S,applyBackground,onTurn,beforeTurn,serialize,load,openHub};

})();

'use strict';

function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
let R=mulberry32(1);
function rf(){return R();}
function ri(a,b){return a+Math.floor(R()*(b-a+1));}
function pick(arr){return arr[Math.floor(R()*arr.length)];}
function roll(n,s,b){b=b||0;let t=b;for(let i=0;i<n;i++)t+=ri(1,s);return t;}
function clamp(v,a,b){return v<a?a:v>b?b:v;}
function cheb(x1,y1,x2,y2){return Math.max(Math.abs(x1-x2),Math.abs(y1-y2));}

function h2(x,y,s){let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(s,974634749);
  h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296;}
function smoothv(t){return t*t*(3-2*t);}
function vnoise(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
  const a=h2(xi,yi,s),b=h2(xi+1,yi,s),c=h2(xi,yi+1,s),d=h2(xi+1,yi+1,s);
  const u=smoothv(xf),v=smoothv(yf);
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function fbm(x,y,s,o){o=o||4;let v=0,amp=.5,f=1;
  for(let i=0;i<o;i++){v+=amp*vnoise(x*f,y*f,s+i*77);f*=2;amp*=.5;}return v;}

const TDEF=[]; const T={};
function defT(key,ch,fg,bg,walk,opaque,name){T[key]=TDEF.length;
  TDEF.push({key,ch,fg,bg,walk,opaque,name});}
defT('OCEAN','≈','#7fc4f8','#2b6fc4',false,false,'deep water');
defT('COAST','≈','#a8e0ff','#3f8ee0',false,false,'shallows');
defT('SAND','.','#c9ab5f','#ecd88f',true,false,'sandy shore');
defT('GRASS','.','#42953a','#5cb84a',true,false,'grassland');
defT('FOREST','♠','#2e8a3a','#54b046',true,true,'forest');
defT('TAIGA','♠','#2f7a52','#58a86a',true,true,'taiga');
defT('JUNGLE','♣','#1f7a3a','#3fa050',true,true,'jungle');
defT('SWAMP','"','#4a7a3a','#6f9a4f',true,false,'swamp');
defT('DESERT','.','#c9a057','#eccc7a',true,false,'desert');
defT('TUNDRA',',','#7fa898','#a8c8b8',true,false,'tundra');
defT('SNOW','.','#c8dce8','#eef4f8',true,false,'snowfield');
defT('GLACIER','#','#8fc8e8','#bfe0f0',true,false,'glacier');
defT('MOUNT','^','#8f96a5','#6fae5a',true,false,'mountains');
defT('PEAK','▲','#c8d0da','#5f9a4e',false,true,'high peak');
defT('VOLC','.','#8a6a5a','#5a4a44',true,false,'volcanic waste');
defT('LAVA','≈','#ffb066','#e2582a',false,false,'lava');
defT('RIVER','~','#a0d8ff','#3f8ee0',true,false,'river ford');
defT('RUIN','≡','#9aa0ac','#5cb84a',true,false,'ancient ruins');
defT('TFLOOR','.','#b98f5c','#dcb27c',true,false,'town');
defT('TWALL','#','#a06a3e','#5cb84a',false,false,'town fence');
defT('SHOP_W','W','#e8c76a','#dcb27c',true,false,'weaponsmith');
defT('SHOP_A','A','#e8c76a','#dcb27c',true,false,'armorer');
defT('SHOP_M','M','#8fd8f0','#dcb27c',true,false,'magic shop');
defT('SHOP_T','T','#7fce8f','#dcb27c',true,false,'temple');
defT('SHOP_S','S','#8fd8f0','#dcb27c',true,false,"sage's hut");
defT('SHOP_B','B','#e8c76a','#dcb27c',true,false,'storage vault');
defT('DENT','Ω','#3a3a44','#5cb84a',true,false,'dungeon entrance');
defT('DFLOOR','.','#6f6a85','#8f8aa0',true,false,'stone floor');
defT('DWALL','#','#4a4660','#5f5a72',false,true,'stone wall');
defT('SDOWN','>','#ffd24a','#8f8aa0',true,false,'stairs down');
defT('SUP','<','#ffd24a','#8f8aa0',true,false,'stairs up');
defT('DOORC','+','#8a5a34','#8f8aa0',false,true,'closed door');
defT('DOORO','/','#8a5a34','#8f8aa0',true,false,'open door');
function td(t){return TDEF[t];}
function biomeGroup(t){
  const k=TDEF[t].key;
  if(k==='TUNDRA'||k==='SNOW'||k==='GLACIER'||k==='TAIGA')return 'cold';
  if(k==='GRASS'||k==='RUIN')return 'plain';
  if(k==='FOREST')return 'forest';
  if(k==='JUNGLE'||k==='SWAMP')return 'wet';
  if(k==='DESERT'||k==='SAND')return 'dry';
  if(k==='VOLC')return 'fire';
  if(k==='MOUNT')return 'mount';
  return 'plain';
}

const MON={};
function defM(key,name,ch,color,tier,hp,atk,def,dn,ds,db,xp,flags,env){
  MON[key]={key,name,ch,color,tier,hp,atk,def,dn,ds,db,xp,flags:flags||'',env};}
defM('rat','giant rat','r','#a58a6a',1,5,5,3,1,3,0,4,'','any');
defM('bat','cave bat','b','#8a7aa5',1,4,6,5,1,2,0,4,'','dun');
defM('viper','viper','s','#6aa56a',1,5,6,3,1,4,0,6,'','wet,dry,plain');
defM('kobold','kobold','k','#c9855a',1,7,5,4,1,4,1,7,'p','plain,forest,dun');
defM('wolf','wolf','w','#b8bcc9',1,9,7,4,1,5,1,10,'p','cold,forest,plain');
defM('goblin','goblin','g','#7fce5a',2,12,8,6,1,6,1,14,'p','plain,forest,dun');
defM('skel','skeleton','z','#d8d8e0',2,14,8,7,1,6,2,16,'','dun');
defM('zombie','zombie','z','#7a9a6a',2,18,7,4,1,8,1,16,'','dun');
defM('spider','giant spider','x','#5a5a6a',2,12,9,7,1,5,2,18,'','forest,wet,dun');
defM('bandit','bandit','@','#c9a05a',2,15,9,7,1,7,2,20,'f','plain,forest,dry');
defM('orc','orc','o','#5a8a4a',3,24,11,8,1,8,3,30,'p','plain,mount,dun');
defM('wight','barrow wight','W','#aab8d8',3,26,12,9,2,5,2,36,'','dun');
defM('sprite','ice sprite','i','#8fd8f0',3,18,13,11,1,6,2,34,'r','cold');
defM('scorp','giant scorpion','x','#d8a05a',3,24,12,10,2,5,2,34,'','dry');
defM('croc','river crocodile','C','#4a7a5a',3,30,12,8,2,7,2,36,'','wet');
defM('troll','troll','T','#6a9a7a',4,44,14,9,2,8,4,60,'','mount,cold,forest,dun');
defM('ogre','ogre','O','#c98a5a',4,48,14,8,2,10,4,64,'','plain,mount,dun');
defM('wraith','wraith','W','#9a8ad8',4,34,16,13,2,7,3,70,'c','dun');
defM('imp','fire imp','i','#ff8a4a',4,28,16,12,2,6,3,62,'r','fire,dun');
defM('yeti','yeti','Y','#e8f0f8',4,50,15,10,2,9,4,70,'','cold');
defM('fgiant','frost giant','G','#bfe4f2',5,78,18,12,3,8,6,120,'','cold,mount');
defM('drake','storm drake','D','#8ab8e8',5,70,19,14,2,10,6,130,'r','mount,cold');
defM('necro','necromancer','@','#b06ad8',5,52,18,13,3,6,4,130,'cf','dun');
defM('lavab','lava beast','B','#ff6a33',5,80,19,11,3,9,6,132,'','fire');
defM('dbear','dire bear','B','#a5764a',5,84,18,10,3,9,6,126,'','forest,cold');
defM('idragon','ice dragon','D','#bfe4f2',6,120,22,15,3,10,9,260,'r','cold,dun');
defM('sgiant','storm giant','G','#8ab8e8',6,130,22,14,3,12,9,260,'','mount,dun');
defM('lich','lich','L','#d88ad8',6,100,23,17,3,8,6,280,'c','dun');
defM('harpy','harpy','H','#c9a0b8',3,22,12,10,2,5,2,32,'f','mount,dry');
defM('ghost','restless ghost','G','#c9d8e8',2,14,9,9,1,6,1,20,'f','dun');
defM('surt','Surt, Lord of Cinders','&','#ff5a2a',7,300,26,16,4,10,12,1500,'r','boss');
function monsForEnv(tier,group){
  const out=[];
  for(const k in MON){const m=MON[k];
    if(m.env==='boss')continue;
    if(Math.abs(m.tier-tier)>1)continue;
    if(m.env==='any'||m.env.split(',').indexOf(group)>=0)out.push(m);}
  return out;
}
function monsForDun(tier){
  const out=[];
  for(const k in MON){const m=MON[k];
    if(m.env==='boss')continue;
    if(Math.abs(m.tier-tier)>1)continue;
    if(m.env==='any'||m.env.split(',').indexOf('dun')>=0)out.push(m);}
  return out;
}
function spawnMon(map,key,x,y){
  const d=MON[key];
  map.monsters.push({key,x,y,hp:d.hp+ri(0,Math.floor(d.hp/4)),alert:0});
}

let UID=1;
const ITEMS={};
function defI(key,name,glyph,kind,slot,wt,price,x){
  ITEMS[key]=Object.assign({key,name,glyph,kind,slot,wt,price},x||{});}

defI('dagger','dagger',')','weapon','weapon',1,8,{dn:1,ds:4,atk:1});
defI('ssword','short sword',')','weapon','weapon',3,25,{dn:1,ds:6,atk:1});
defI('spear','spear',')','weapon','weapon',4,30,{dn:1,ds:8,atk:0});
defI('lsword','long sword',')','weapon','weapon',5,70,{dn:2,ds:5,atk:1});
defI('waxe','battle axe',')','weapon','weapon',7,90,{dn:2,ds:6,atk:0});
defI('whammer','war hammer',')','weapon','weapon',8,110,{dn:2,ds:7,atk:0});
defI('gstaff','runed staff',')','weapon','weapon',4,60,{dn:1,ds:6,atk:1,mp:5});

defI('larmor','leather armor','[','armor','body',8,30,{def:2});
defI('chain','chain mail','[','armor','body',18,120,{def:4});
defI('plate','plate mail','[','armor','body',30,320,{def:7});
defI('buckler','buckler','[','armor','shield',4,25,{def:1});
defI('kite','kite shield','[','armor','shield',9,90,{def:3});
defI('cap','leather cap','[','armor','helm',2,15,{def:1});
defI('helm','iron helm','[','armor','helm',5,60,{def:2});
defI('boots','sturdy boots','[','armor','boots',3,25,{def:1});
defI('gaunt','gauntlets','[','armor','gauntlets',3,35,{def:1});
defI('belt','broad belt','[','armor','belt',2,20,{def:0,cap:15});
defI('cloak','wool cloak','[','armor','cloak',2,25,{def:1});
defI('ring','ring','=','armor','ring',0,80,{def:0,magicOnly:true});
defI('amulet','amulet','"','armor','amulet',0,90,{def:0,magicOnly:true});
defI('spack','small pack','(','pack',null,1,40,{cap:60});
defI('lpack','large pack','(','pack',null,2,120,{cap:120});

defI('p_heal','potion of healing','!','potion',null,1,30,{heal:[2,8,4]});
defI('p_gheal','potion of greater healing','!','potion',null,1,90,{heal:[5,10,10]});
defI('p_mana','potion of mana','!','potion',null,1,45,{mana:[3,8,4]});
defI('p_speed','potion of quickness','!','potion',null,1,80,{hasteT:20});
defI('s_ident','scroll of identify','?','scroll',null,0,40,{ident:1});
defI('s_tele','scroll of teleportation','?','scroll',null,0,70,{tele:1});
defI('s_map','scroll of magic mapping','?','scroll',null,0,60,{mapping:1});
defI('book','musty spellbook','◆','book',null,2,150,{teach:1});
const IDABLE={potion:1,scroll:1};
const POT_APPEAR=['crimson','azure','murky','fizzing','smoky','golden','violet','milky'];
const SCR_APPEAR=['ᚠᚢᚦ','ᛁᛖᚱ','ᚺᚨᚷ','ᛏᛒᛗ','ᛚᛜᛞ','ᛟᚹᛃ'];
const PRE={ Flaming:{dmg:3,mult:3.2}, Icy:{dmg:2,mult:2.4}, Sharp:{atk:2,mult:2.0},
  Sturdy:{def:2,mult:2.0}, Blessed:{atk:1,def:1,dmg:1,mult:3.6} };
const SUF={ 'of Slaying':{dmg:4,mult:3.8}, 'of Protection':{def:3,mult:3.2},
  'of Speed':{spd:1,mult:4.0}, 'of the Bear':{st:2,mult:3.4},
  'of the Fox':{dx:2,mult:3.4}, 'of Warding':{res:1,mult:3.0} };
const UNIQUES=[
  {key:'lsword',uname:'Gram, Sword of the Volsungs',x:{dmg:8,atk:3}},
  {key:'whammer',uname:'Splinter of Mjölnir',x:{dmg:7,atk:2,spd:1}},
  {key:'cloak',uname:'Cloak of the Valkyrie',x:{def:4,res:1}},
  {key:'amulet',uname:"Allfather's Amulet",x:{def:2,st:1,dx:1,res:1}},
];
function makeItem(key,opts){
  opts=opts||{};
  const it={u:UID++,key,qty:opts.qty||1};
  if(opts.pre)it.pre=opts.pre; if(opts.suf)it.suf=opts.suf;
  if(opts.uname){it.uname=opts.uname;it.ux=opts.ux;}
  return it;
}
function lootItem(tier){
  const r=rf();
  if(r<.30){ 
    return makeItem(pick(['p_heal','p_heal','p_mana','p_gheal','p_speed','s_ident','s_tele','s_map']));
  }
  if(r<.36&&tier>=2)return makeItem('book');
  
  const wkeys=['dagger','ssword','spear','lsword','waxe','whammer','gstaff'];
  const akeys=['larmor','chain','plate','buckler','kite','cap','helm','boots','gaunt','belt','cloak'];
  let key;
  if(rf()<.45)key=wkeys[clamp(ri(0,tier+1),0,wkeys.length-1)];
  else key=pick(akeys.slice(0,clamp(3+tier*2,3,akeys.length)));
  const it=makeItem(key);
  const mchance=.18+tier*.09;
  if(rf()<mchance)it.pre=pick(Object.keys(PRE));
  if(rf()<mchance*.8)it.suf=pick(Object.keys(SUF));
  if(tier>=3&&rf()<.05){ 
    const k=pick(['ring','amulet']);const it2=makeItem(k);
    it2.suf=pick(Object.keys(SUF));return it2;
  }
  return it;
}
function itemBonus(it,stat){
  const b=ITEMS[it.key];let v=b[stat]||0;
  if(it.pre&&PRE[it.pre][stat])v+=PRE[it.pre][stat];
  if(it.suf&&SUF[it.suf][stat])v+=SUF[it.suf][stat];
  if(it.ux&&it.ux[stat])v+=it.ux[stat];
  return v;
}
function isMagic(it){return !!(it.pre||it.suf||it.uname);}
function itemIded(it){
  const b=ITEMS[it.key];
  if(IDABLE[b.kind])return !!G.ided[it.key];
  if(isMagic(it))return !!it.kn;
  return true;
}
function itemName(it,withQty){
  const b=ITEMS[it.key];let n;
  if(!itemIded(it)){
    if(b.kind==='potion')n='a '+G.appear[it.key]+' potion';
    else if(b.kind==='scroll')n='a scroll marked "'+G.appear[it.key]+'"';
    else n=b.name+' (unidentified)';
  } else if(it.uname){n=it.uname;}
  else{n=(it.pre?it.pre+' ':'')+b.name+(it.suf?' '+it.suf:'');}
  if(withQty&&it.qty>1)n=it.qty+'× '+n;
  return n;
}
function itemPrice(it){
  const b=ITEMS[it.key];let p=b.price;
  if(it.pre)p*=PRE[it.pre].mult; if(it.suf)p*=SUF[it.suf].mult;
  if(it.uname)p*=12;const c=G?.p?.originCulture||window.RealmCreation?.S?.culture||'kern';const mult={kern:1,jiavan:1.08,grivmore:.92,drow:1.05,morlakh:.88,halffolk:.96}[c]||1;p*=mult;return Math.floor(p);
}
function itemWt(it){return ITEMS[it.key].wt*it.qty;}

const SPELLS={
  marrow:{name:'Magic Arrow',school:'Attack',element:'Arcane',effect:'Bolt',mp:1,tgt:'attack',dice:[2,4],rng:7,desc:'A focused arcane bolt. 2d4 + level.'},
  fbolt:{name:'Fireball',school:'Attack',element:'Fire',effect:'Burst',mp:4,tgt:'attack',dice:[3,6],rng:7,radius:1,fire:1,desc:'A flaming orb that erupts on impact. 3d6 + level in a small area.'},
  lbolt:{name:'Lightning Bolt',school:'Attack',element:'Air',effect:'Lightning',mp:8,tgt:'attack',dice:[4,8],rng:9,line:1,desc:'A visible stroke of lightning fired at any point. 4d8 + level.'},
  shield:{name:'Shield',school:'Defense',element:'Air',effect:'Ward',mp:3,tgt:'self',desc:'+4 defense for 40 turns.'},
  resist:{name:'Resist Elements',school:'Defense',element:'Earth',effect:'Ward',mp:5,tgt:'self',desc:'Halve fire & frost damage, 40 turns.'},
  cure:{name:'Cure Wounds',school:'Healing',element:'Water',effect:'Healing',mp:3,tgt:'self',desc:'Heal 2d8 + level.'},
  gheal:{name:'Greater Healing',school:'Healing',element:'Spirit',effect:'Healing',mp:8,tgt:'self',desc:'Heal 6d10.'},
  phase:{name:'Phase Door',school:'Movement',element:'Void',effect:'Teleport',mp:4,tgt:'self',desc:'Blink to a nearby open tile.'},
  haste:{name:'Haste',school:'Movement',element:'Air',effect:'Haste',mp:6,tgt:'self',desc:'Act twice each round for 20 turns.'},
  tele:{name:'Teleport',school:'Movement',element:'Void',effect:'Teleport',mp:10,tgt:'tile',rng:12,desc:'Step through the veil to a seen tile.'},
  detect:{name:'Detect Monsters',school:'Divination',element:'Spirit',effect:'Sight',mp:3,tgt:'self',desc:'Sense creatures for 40 turns.'},
  mapping:{name:'Magic Mapping',school:'Divination',element:'Earth',effect:'Sight',mp:6,tgt:'self',desc:'Reveal the surrounding area.'},
  ident:{name:'Identify',school:'Divination',element:'Spirit',effect:'Identify',mp:5,tgt:'item',desc:'Learn the nature of one item.'},
};
const SPELL_ORDER=['marrow','cure','shield','phase','detect','fbolt','resist','ident','haste','mapping','lbolt','gheal','tele'];

const WW=256,WH=256;
let G=null;
function newMap(id,w,h,kind){
  return {id,w,h,kind,tiles:new Uint8Array(w*h),explored:new Uint8Array(w*h),
    monsters:[],items:[],traps:[],mods:[]};
}
function mget(map,x,y){return map.tiles[y*map.w+x];}
function mset(map,x,y,t){map.tiles[y*map.w+x]=t;}
function inB(map,x,y){return x>=0&&y>=0&&x<map.w&&y<map.h;}
function walk(map,x,y){return inB(map,x,y)&&td(mget(map,x,y)).walk;}
function opaque(map,x,y){return !inB(map,x,y)||td(mget(map,x,y)).opaque;}
function setMod(map,x,y,t){mset(map,x,y,t);map.mods.push([y*map.w+x,t]);}
function itemsAt(map,x,y){return map.items.filter(e=>e.x===x&&e.y===y);}
function monAt(map,x,y){return map.monsters.find(m=>m.x===x&&m.y===y&&m.hp>0);}

function elevAt(x,y){return fbm(x/44,y/44,G.seedN)+.18*fbm(x/12,y/12,G.seedN+999)-.09;}
function genWorld(){
  const map=newMap('world',WW,WH,'world');
  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){
    const e=elevAt(x,y);
    const m=fbm(x/38+100,y/38,G.seedN+345);
    const tp=clamp((y/WH)*.9+.35*(fbm(x/50,y/50+50,G.seedN+777)-.5)+.05,0,1);
    let t;
    if(e<.34)t=T.OCEAN;
    else if(e<.37)t=T.COAST;
    else if(e<.405)t=T.SAND;
    else if(e>.80)t=T.PEAK;
    else if(e>.70)t=(tp>.72&&e<.76)?T.VOLC:T.MOUNT;
    else if(tp<.10)t=T.GLACIER;
    else if(tp<.24)t=(m>.55)?T.TAIGA:(tp<.16?T.SNOW:T.TUNDRA);
    else if(tp>.72)t=(e>.62)?T.VOLC:(m>.60?T.JUNGLE:(m>.46&&e<.47?T.SWAMP:T.DESERT));
    else t=(m>.56)?T.FOREST:(m<.32&&tp>.55?T.DESERT:T.GRASS);
    mset(map,x,y,t);
  }
  
  const rr=mulberry32(G.seedN^0xbeef);
  let placedRiv=0,guard=0;
  while(placedRiv<12&&guard++<400){
    let x=Math.floor(rr()*WW),y=Math.floor(rr()*WH);
    if(mget(map,x,y)!==T.MOUNT)continue;
    let steps=0;
    while(steps++<500){
      const t=mget(map,x,y);
      if(t===T.OCEAN||t===T.COAST)break;
      if(t!==T.MOUNT&&t!==T.PEAK&&t!==T.LAVA)mset(map,x,y,T.RIVER);
      let bx=x,by=y,be=1e9;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        if(!dx&&!dy)continue;
        const nx=x+dx,ny=y+dy;
        if(nx<1||ny<1||nx>=WW-1||ny>=WH-1)continue;
        const ee=elevAt(nx,ny)+rr()*.01;
        if(ee<be){be=ee;bx=nx;by=ny;}
      }
      if(bx===x&&by===y)break;
      x=bx;y=by;
    }
    placedRiv++;
  }
  
  for(let i=0;i<48;i++){
    const x=ri(4,WW-5),y=ri(4,WH-5);
    if(!td(mget(map,x,y)).walk)continue;
    for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++)
      if(td(mget(map,x+dx,y+dy)).walk)mset(map,x+dx,y+dy,T.RUIN);
  }
  return map;
}
function areaOk(map,cx,cy,r){
  for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){
    if(!inB(map,x,y))return false;
    const t=mget(map,x,y);
    if(!td(t).walk||t===T.RIVER||t===T.VOLC||t===T.GLACIER)return false;
  }
  return true;
}
function stampTown(map,cx,cy,idx){
  const r=6;
  for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){
    const edge=(x===cx-r||x===cx+r||y===cy-r||y===cy+r);
    mset(map,x,y,edge?T.TWALL:T.TFLOOR);
  }
  mset(map,cx,cy+r,T.TFLOOR); 
  mset(map,cx-3,cy-3,T.SHOP_W); mset(map,cx+3,cy-3,T.SHOP_A);
  mset(map,cx-3,cy,T.SHOP_M);   mset(map,cx+3,cy,T.SHOP_T);
  mset(map,cx-3,cy+3,T.SHOP_S); mset(map,cx+3,cy+3,T.SHOP_B);
  const culture=window.RealmCreation?.S?.culture||'kern';const names={kern:['Seba','York','Mercer','Kern'],jiavan:['Azir','Qadim','Nahara','Jiavan'],grivmore:['Goran','Vandrig','Phemera','Grivmore'],drow:['Altan','Mirewatch','Rootspire','Vel Damar'],morlakh:['Nya Enclave','Stonebreath','Vanstreim Hall','Deep Concord'],halffolk:['Willow Camp','Crossroad Market','Outrider Rest','Podhome']}[culture];
  const town={x:cx,y:cy,name:names[idx%names.length],stock:null};
  stockTown(town,idx+1);
  G.towns.push(town);
}
function stockTown(town,tier){
  const w=[],a=[],mg=[];
  const wk=['dagger','ssword','spear','lsword','waxe','whammer','gstaff'];
  const ak=['larmor','chain','plate','buckler','kite','cap','helm','boots','gaunt','belt','cloak','spack','lpack'];
  for(let i=0;i<6;i++){const it=makeItem(wk[clamp(ri(0,2+tier*2),0,wk.length-1)]);
    if(rf()<.2*tier)it.pre=pick(Object.keys(PRE)); if(rf()<.12*tier)it.suf=pick(Object.keys(SUF));
    it.kn=true;w.push(it);}
  for(let i=0;i<7;i++){const it=makeItem(pick(ak));
    if(rf()<.15*tier)it.suf=pick(Object.keys(SUF)); it.kn=true;a.push(it);}
  const mk=['p_heal','p_heal','p_gheal','p_mana','p_speed','s_ident','s_ident','s_tele','s_map','book'];
  for(let i=0;i<8;i++)mg.push(makeItem(pick(mk)));
  town.stock={W:w,A:a,M:mg};
}
function placeTownsAndDungeons(map){
  
  let placed=0;
  outer:
  for(let rad=0;rad<90;rad+=3){
    for(let a=0;a<24;a++){
      const ang=a/24*Math.PI*2;
      const cx=Math.floor(128+Math.cos(ang)*rad),cy=Math.floor(168+Math.sin(ang)*rad*.6);
      if(cx<10||cy<10||cx>WW-10||cy>WH-10)continue;
      if(areaOk(map,cx,cy,7)){stampTown(map,cx,cy,0);placed=1;break outer;}
    }
  }
  if(!placed){stampTown(map,128,168,0);} 
  const s=G.towns[0];G.start={x:s.x,y:s.y+6};
  
  let tries=0;
  while(G.towns.length<3&&tries++<4000){
    const cx=ri(10,WW-10),cy=ri(10,WH-10);
    if(!areaOk(map,cx,cy,7))continue;
    if(G.towns.some(t=>cheb(t.x,t.y,cx,cy)<55))continue;
    stampTown(map,cx,cy,G.towns.length);
  }
  
  tries=0;
  let farthest=null,farD=-1;
  while(G.dungeons.length<15&&tries++<6000){
    const x=ri(6,WW-6),y=ri(6,WH-6);
    const t=mget(map,x,y);
    if(!td(t).walk||t===T.RIVER)continue;
    if(TDEF[t].key.startsWith('SHOP')||t===T.TFLOOR||t===T.TWALL)continue;
    if(G.towns.some(tt=>cheb(tt.x,tt.y,x,y)<14))continue;
    if(G.dungeons.some(d=>cheb(d.x,d.y,x,y)<18))continue;
    const dst=cheb(x,y,G.start.x,G.start.y);
    const tier=clamp(1+Math.floor((dst-16)/32),1,5);
    const g=biomeGroup(t);
    const themes={cold:'Ice Cave',plain:'Barrow',forest:'Deep Warren',wet:'Sunken Crypt',
      dry:'Scorpion Mine',fire:'Cinder Pit',mount:'Old Delve'};
    const d={id:G.dungeons.length,x,y,tier,depth:2+Math.min(tier,4),
      name:(themes[g]||'Barrow')+' of '+pick(['Hrafn','Ylva','Skorri','Ormr','Frida','Ketil','Runa','Eirik']),
      main:false};
    G.dungeons.push(d);mset(map,x,y,T.DENT);
    if(y<100&&dst>farD){farD=dst;farthest=d;}
  }
  let main=farthest||G.dungeons.reduce((a,b)=>cheb(a.x,a.y,G.start.x,G.start.y)>cheb(b.x,b.y,G.start.x,G.start.y)?a:b);
  main.main=true;main.name='Citadel of the Broken Crown';main.tier=5;main.depth=6;
}

function seedWorldMonsters(map){
  let n=0,tries=0;
  while(n<380&&tries++<10000){
    const x=ri(2,WW-3),y=ri(2,WH-3);
    if(!walk(map,x,y))continue;
    if(T.ROAD!==undefined&&mget(map,x,y)===T.ROAD)continue;
    if(G.towns&&G.towns.some(tt=>cheb(tt.x,tt.y,x,y)<=11))continue;
    if(cheb(x,y,G.start.x,G.start.y)<10)continue;
    const t=mget(map,x,y);
    if(TDEF[t].key.startsWith('SHOP')||t===T.TFLOOR)continue;
    const tier=clamp(1+Math.floor((cheb(x,y,G.start.x,G.start.y)-16)/32),1,6);
    const cands=monsForEnv(tier,biomeGroup(t));
    if(!cands.length)continue;
    const d=pick(cands);
    spawnMon(map,d.key,x,y);
    if(d.flags.includes('p')&&rf()<.6){
      for(let k=0;k<ri(1,2);k++){
        const nx=x+ri(-1,1),ny=y+ri(-1,1);
        if(walk(map,nx,ny)&&!monAt(map,nx,ny))spawnMon(map,d.key,nx,ny);
      }
    }
    n++;
  }
}

function genDungeon(did,lvl){
  const dun=G.dungeons[did];
  const w=52,h=34;
  const map=newMap('d'+did+':'+lvl,w,h,'dun');
  map.did=did;map.dlvl=lvl;
  const lr=mulberry32(hashStr(G.seed+'|d'+did+'|'+lvl));
  const lri=(a,b)=>a+Math.floor(lr()*(b-a+1));
  map.tiles.fill(T.DWALL);
  const rooms=[];const nR=lri(8,12);
  let guard=0;
  while(rooms.length<nR&&guard++<300){
    const rw=lri(4,9),rh=lri(3,6);
    const rx=lri(1,w-rw-2),ry=lri(1,h-rh-2);
    if(rooms.some(r=>rx<r.x+r.w+1&&rx+rw+1>r.x&&ry<r.y+r.h+1&&ry+rh+1>r.y))continue;
    rooms.push({x:rx,y:ry,w:rw,h:rh});
    for(let y=ry;y<ry+rh;y++)for(let x=rx;x<rx+rw;x++)mset(map,x,y,T.DFLOOR);
  }
  rooms.sort((a,b)=>(a.x+a.y)-(b.x+b.y));
  const cxy=r=>[Math.floor(r.x+r.w/2),Math.floor(r.y+r.h/2)];
  for(let i=1;i<rooms.length;i++){
    let [x1,y1]=cxy(rooms[i-1]),[x2,y2]=cxy(rooms[i]);
    const doorSpots=[];
    while(x1!==x2){const wasWall=mget(map,x1,y1)===T.DWALL;mset(map,x1,y1,T.DFLOOR);
      if(wasWall&&lr()<.12)doorSpots.push([x1,y1]);x1+=Math.sign(x2-x1);}
    while(y1!==y2){const wasWall=mget(map,x1,y1)===T.DWALL;mset(map,x1,y1,T.DFLOOR);
      if(wasWall&&lr()<.12)doorSpots.push([x1,y1]);y1+=Math.sign(y2-y1);}
    for(const [dx,dy] of doorSpots){
      
      const hWall=!td(mget(map,dx-1,dy)).walk&&!td(mget(map,dx+1,dy)).walk;
      const vWall=!td(mget(map,dx,dy-1)).walk&&!td(mget(map,dx,dy+1)).walk;
      if(hWall||vWall)mset(map,dx,dy,T.DOORC);
    }
  }
  const [ux,uy]=cxy(rooms[0]);
  mset(map,ux,uy,T.SUP);map.up=[ux,uy];
  const last=rooms[rooms.length-1];
  const [dx2,dy2]=cxy(last);
  if(lvl<dun.depth){mset(map,dx2,dy2,T.SDOWN);map.down=[dx2,dy2];}
  
  const nTr=3+lvl;
  for(let i=0;i<nTr;i++){
    const r=rooms[lri(0,rooms.length-1)];
    const tx=lri(r.x,r.x+r.w-1),ty=lri(r.y,r.y+r.h-1);
    if(mget(map,tx,ty)!==T.DFLOOR)continue;
    map.traps.push({x:tx,y:ty,kind:pick(['dart','tele','alarm']),found:false});
  }
  
  const tier=clamp(dun.tier+Math.floor((lvl-1)/2),1,6);
  const cands=monsForDun(tier);
  const nM=7+lvl*2;
  for(let i=0;i<nM;i++){
    const r=rooms[lri(1,rooms.length-1)];
    const mx=lri(r.x,r.x+r.w-1),my=lri(r.y,r.y+r.h-1);
    if(!walk(map,mx,my)||monAt(map,mx,my))continue;
    if(cheb(mx,my,ux,uy)<4)continue;
    spawnMon(map,pick(cands).key,mx,my);
  }
  for(let i=0;i<3+Math.floor(lvl/2);i++){
    const r=rooms[lri(0,rooms.length-1)];
    const ix=lri(r.x,r.x+r.w-1),iy=lri(r.y,r.y+r.h-1);
    if(mget(map,ix,iy)!==T.DFLOOR)continue;
    map.items.push({x:ix,y:iy,it:lootItem(tier)});
  }
  
  for(let i=0;i<2+lvl;i++){
    const r=rooms[lri(0,rooms.length-1)];
    const ix=lri(r.x,r.x+r.w-1),iy=lri(r.y,r.y+r.h-1);
    if(!walk(map,ix,iy))continue;
    map.items.push({x:ix,y:iy,gold:roll(2,10,tier*8)});
  }
  
  if(lvl===dun.depth){
    if(dun.main){
      spawnMon(map,'surt',dx2,dy2);
      map.items.push({x:dx2,y:dy2,it:makeItem('p_gheal',{qty:2})});
      const u=UNIQUES[0];
      map.items.push({x:dx2+1,y:dy2,it:makeItem(u.key,{uname:u.uname,ux:u.x})});
    }else{
      const bt=clamp(tier+1,2,6);
      const bcands=monsForDun(bt);
      spawnMon(map,pick(bcands).key,dx2,dy2);
      if(lr()<.30){
        const u=pick(UNIQUES.slice(1));
        map.items.push({x:dx2,y:dy2,it:makeItem(u.key,{uname:u.uname,ux:u.x})});
      }else{
        const it=lootItem(tier+1);it.pre=it.pre||pick(Object.keys(PRE));
        map.items.push({x:dx2,y:dy2,it});
      }
      map.items.push({x:dx2,y:dy2,gold:roll(4,20,tier*25)});
    }
  }
  return map;
}
function getMap(id){
  if(G.maps[id])return G.maps[id];
  let map;
  if(id==='world'){map=genWorld();placeTownsAndDungeons(map);seedWorldMonsters(map);}
  else{const mm=id.match(/^d(\d+):(\d+)$/);map=genDungeon(+mm[1],+mm[2]);}
  G.maps[id]=map;
  return map;
}

function newPlayer(name,st,dx,co,iq){
  return {name,x:0,y:0,mapId:'world',st,dx,co,iq,lvl:1,xp:0,pts:0,
    hp:0,hpMax:0,mp:0,mpMax:0,gold:120,inv:[],kills:0,
    eq:{weapon:null,shield:null,body:null,helm:null,boots:null,gauntlets:null,
        belt:null,cloak:null,ring1:null,ring2:null,amulet:null},
    spells:['marrow','cure'],fx:{shield:0,haste:0,resist:0,detect:0}};
}
function recalcMax(p){
  p.hpMax=14+p.co*2+(p.lvl-1)*(4+Math.floor(p.co/3));
  p.mpMax=6+p.iq*2+(p.lvl-1)*(2+Math.floor(p.iq/3));
  p.hp=Math.min(p.hp||p.hpMax,p.hpMax);p.mp=Math.min(p.mp||p.mpMax,p.mpMax);
}
function eqBonus(stat){let v=0;for(const s in G.p.eq){const it=G.p.eq[s];if(it)v+=itemBonus(it,stat);}return v;}
function pAtk(){return 4+Math.floor((G.p.dx+eqBonus('dx'))/2)+Math.floor(G.p.lvl/2)+eqBonus('atk')+eqBonus('spd');}
function pDef(){let v=4+Math.floor((G.p.dx+eqBonus('dx'))/2)+eqBonus('def')+eqBonus('spd');
  if(G.p.fx.shield>0)v+=4;return v;}
function pDmg(){
  const w=G.p.eq.weapon;const stb=Math.floor((G.p.st+eqBonus('st'))/4)-2;
  if(w)return roll(ITEMS[w.key].dn,ITEMS[w.key].ds,Math.max(0,stb)+itemBonus(w,'dmg'));
  return roll(1,3,Math.max(0,stb));
}
function capacity(){let c=40+(G.p.st+eqBonus('st'))*4;
  for(const it of G.p.inv)if(ITEMS[it.key].kind==='pack')c+=ITEMS[it.key].cap;
  c+=eqBonus('cap');return c;}
function load(){let w=0;for(const it of G.p.inv)w+=itemWt(it);
  for(const s in G.p.eq)if(G.p.eq[s])w+=itemWt(G.p.eq[s]);return w;}
function burdened(){return load()>capacity();}
function xpNeed(l){return Math.floor(20*Math.pow(l,1.6));}
function gainXp(n){
  G.p.xp+=n;
  while(G.p.xp>=xpNeed(G.p.lvl)){
    G.p.xp-=xpNeed(G.p.lvl);G.p.lvl++;
    recalcMax(G.p);G.p.hp=G.p.hpMax;G.p.mp=G.p.mpMax;
    if(G.p.lvl%2===0)G.p.pts++;
    log('You are now level '+G.p.lvl+'!','good');
    if(G.p.lvl%2===1){
      const un=SPELL_ORDER.find(s=>!G.p.spells.includes(s));
      if(un){G.p.spells.push(un);log('Insight blooms: you learn '+SPELLS[un].name+'.','ice');}
    }
    if(G.p.pts)log('You have attribute points to spend (Hero panel).','gold');
  }
}

let VIS=new Set();
function losLine(map,x1,y1,x2,y2,mark){
  let dx=Math.abs(x2-x1),dy=Math.abs(y2-y1);
  const sx=x1<x2?1:-1,sy=y1<y2?1:-1;let err=dx-dy,x=x1,y=y1;
  while(true){
    if(mark){VIS.add(y*map.w+x);map.explored[y*map.w+x]=1;}
    if(x===x2&&y===y2)return true;
    if((x!==x1||y!==y1)&&opaque(map,x,y))return false;
    const e2=2*err;
    if(e2>-dy){err-=dy;x+=sx;}
    if(e2<dx){err+=dx;y+=sy;}
  }
}
function computeFov(){
  const map=getMap(G.p.mapId);VIS=new Set();
  const r=map.kind==='world'?9:7;
  const px=G.p.x,py=G.p.y;
  VIS.add(py*map.w+px);map.explored[py*map.w+px]=1;
  for(let i=-r;i<=r;i++){
    for(const [ex,ey] of [[px+i,py-r],[px+i,py+r],[px-r,py+i],[px+r,py+i]]){
      const tx=clamp(ex,0,map.w-1),ty=clamp(ey,0,map.h-1);
      losLine(map,px,py,tx,ty,true);
    }
  }
  
  for(const idx of VIS){
    const x=idx%map.w,y=Math.floor(idx/map.w);
    if(cheb(x,y,px,py)>r)VIS.delete(idx);
  }
}
function seesPlayer(map,m){
  if(cheb(m.x,m.y,G.p.x,G.p.y)>8)return false;
  return losLine(map,m.x,m.y,G.p.x,G.p.y,false);
}

function hitChance(atk,def){return clamp(.55+(atk-def)*.045,.08,.95);}
function playerAttack(m){
  const d=MON[m.key];
  if(window.AudioEngine)AudioEngine.sfx('attack');
  if(rf()<hitChance(pAtk(),d.def)){
    let dmg=Math.max(1,pDmg()-ri(0,Math.floor(d.db/2)));
    m.hp-=dmg;m.alert=30;
    if(window.AudioEngine)AudioEngine.sfx('hit');if(window.Presentation){Presentation.pulse('hit');Presentation.add('spark',innerWidth*.5,innerHeight*.46,'#ffd18a',14);}
    log('You hit the '+d.name+' for '+dmg+'.',m.hp<=0?'good':'');
    if(m.hp<=0)killMon(m);
  }else {if(window.AudioEngine)AudioEngine.sfx('miss');log('You miss the '+d.name+'.','dim');}
}
function killMon(m){
  const d=MON[m.key];
  G.p.kills++;
  if(window.AudioEngine)AudioEngine.sfx('death');if(window.Presentation)Presentation.toast(d.name+' defeated','good');
  log('The '+d.name+' dies!','good');
  gainXp(d.xp);
  const map=getMap(G.p.mapId);
  if(rf()<.22)map.items.push({x:m.x,y:m.y,gold:roll(1,8,d.tier*4)});
  if(rf()<.14)map.items.push({x:m.x,y:m.y,it:lootItem(d.tier)});
  if(m.key==='surt'&&!G.won){G.won=true;setTimeout(showVictory,350);}
}
function monAttack(m,ranged){
  const d=MON[m.key];
  const atk=ranged?d.atk+1:d.atk;
  if(rf()<hitChance(atk,pDef())){
    let dmg=Math.max(1,roll(d.dn,d.ds,d.db)-ri(0,Math.floor(eqBonus('def')/2)));
    const elemental=ranged&&(m.key==='imp'||m.key==='sprite'||m.key==='idragon'||m.key==='surt'||m.key==='drake');
    if(elemental&&(G.p.fx.resist>0||eqBonus('res')>0))dmg=Math.ceil(dmg/2);
    G.p.hp-=dmg;if(window.AudioEngine)AudioEngine.sfx('hurt');if(window.Presentation)Presentation.pulse('hit');
    log('The '+d.name+(ranged?' blasts you':' hits you')+' for '+dmg+'.','bad');
    if(G.p.hp<=0)playerDies('slain by '+(d.name.includes(',')?d.name:'a '+d.name));
  }else log('The '+d.name+(ranged?"'s bolt misses.":' misses.'),'dim');
}
function playerDies(cause){
  if(G.over)return;
  G.over=true;G.cause=cause;
  log('You die... '+cause+'.','bad');
  setTimeout(showGameOver,400);
}

function stepToward(map,m,tx,ty,away){
  const dx=Math.sign(tx-m.x)*(away?-1:1),dy=Math.sign(ty-m.y)*(away?-1:1);
  const tryList=[[dx,dy],[dx,0],[0,dy],[dx===0?(rf()<.5?1:-1):dx,dy],[dx,dy===0?(rf()<.5?1:-1):dy]];
  for(const [mx,my] of tryList){
    if(!mx&&!my)continue;
    const nx=m.x+mx,ny=m.y+my;
    if(nx===G.p.x&&ny===G.p.y&&!away){monAttack(m,false);return;}
    if(walk(map,nx,ny)&&mget(map,nx,ny)!==T.DOORC&&!monAt(map,nx,ny)&&!(nx===G.p.x&&ny===G.p.y)){
      if(mx)m.face=mx>0?1:-1;
      m.x=nx;m.y=ny;return;
    }
  }
}
function monsterTurn(map,m){
  const d=MON[m.key];
  if(m.hp<=0)return;
  const dst=cheb(m.x,m.y,G.p.x,G.p.y);
  if(dst>18)return;
  const sees=seesPlayer(map,m);
  if(sees)m.alert=30;
  if(m.alert<=0){
    if(rf()<.25)stepToward(map,m,m.x+ri(-1,1),m.y+ri(-1,1),false);
    return;
  }
  m.alert--;
  const fleeing=d.flags.includes('f')&&m.hp<MON[m.key].hp*.25;
  if(fleeing){stepToward(map,m,G.p.x,G.p.y,true);return;}
  if(d.flags.includes('c')&&sees){
    const r=rf();
    if(r<.45&&dst<=6){monAttack(m,true);return;}
    if(r<.65&&m.hp<d.hp*.6){m.hp=Math.min(d.hp,m.hp+roll(2,6));log('The '+d.name+' chants — its wounds close.','ice');return;}
  }
  if(d.flags.includes('r')&&sees&&dst>=2&&dst<=6){monAttack(m,true);return;}
  if(dst===1){monAttack(m,false);return;}
  stepToward(map,m,G.p.x,G.p.y,false);
}
function monstersAct(){
  const map=getMap(G.p.mapId);
  for(const m of map.monsters)monsterTurn(map,m);
  map.monsters=map.monsters.filter(m=>m.hp>0);
}

function afterPlayerAct(free){
  if(G.over)return;
  if(window.RealmSystems&&window.RealmSystems.beforeTurn)window.RealmSystems.beforeTurn(free);
  if(!free){
    G.turn++;
    
    let skipMon=false;
    if(G.p.fx.haste>0){G.hasteFlip=!G.hasteFlip;if(G.hasteFlip)skipMon=true;}
    if(!skipMon)monstersAct();
    if(burdened()&&rf()<.5&&!skipMon)monstersAct();
    tickEffects();
    trickleSpawn();
    if(window.RealmSystems&&window.RealmSystems.onTurn)window.RealmSystems.onTurn();
    if(G.turn%25===0)saveGame(true);
  }
  computeFov();
  render();updateHud();
}
function tickEffects(){
  const p=G.p,map=getMap(p.mapId);
  for(const k in p.fx)if(p.fx[k]>0){p.fx[k]--;if(p.fx[k]===0)log('Your '+k+' fades.','dim');}
  const t=mget(map,p.x,p.y);
  if(t===T.VOLC){
    let d=ri(1,2);
    if(p.fx.resist>0||eqBonus('res')>0)d=rf()<.5?0:1;
    if(d>0){p.hp-=d;log('The scorched ground burns you ('+d+').','bad');
      if(p.hp<=0)playerDies('cooked on the volcanic wastes');}
  }
  if(G.turn%6===0&&p.hp<p.hpMax)p.hp=Math.min(p.hpMax,p.hp+1+Math.floor(p.co/8));
  if(G.turn%4===0&&p.mp<p.mpMax)p.mp=Math.min(p.mpMax,p.mp+1+Math.floor(p.iq/8));
}
function trickleSpawn(){
  const map=getMap(G.p.mapId);
  if(map.kind!=='world'||G.turn%40!==0)return;
  const near=map.monsters.filter(m=>cheb(m.x,m.y,G.p.x,G.p.y)<24).length;
  if(near>=6)return;
  for(let t=0;t<30;t++){
    const ang=rf()*Math.PI*2,r=ri(11,15);
    const x=G.p.x+Math.round(Math.cos(ang)*r),y=G.p.y+Math.round(Math.sin(ang)*r);
    if(!inB(map,x,y)||!walk(map,x,y)||monAt(map,x,y))continue;
    const tt=mget(map,x,y);
    if(TDEF[tt].key.startsWith('SHOP')||tt===T.TFLOOR)continue;
    const tier=clamp(1+Math.floor((cheb(x,y,G.start.x,G.start.y)-16)/32),1,6);
    const cands=monsForEnv(tier,biomeGroup(tt));
    if(cands.length){spawnMon(map,pick(cands).key,x,y);break;}
  }
}

function tryMove(dx,dy){
  if(G.over)return;
  const map=getMap(G.p.mapId);
  const nx=G.p.x+dx,ny=G.p.y+dy;
  if(!inB(map,nx,ny))return;
  const m=monAt(map,nx,ny);
  if(m){playerAttack(m);afterPlayerAct(false);return;}
  const t=mget(map,nx,ny);
  if(t===T.DOORC){if(window.AudioEngine)AudioEngine.sfx('door');setMod(map,nx,ny,T.DOORO);log('You push the door open.');afterPlayerAct(false);return;}
  if(!td(t).walk){log('The '+td(t).name+' blocks your way.','dim');return;}
  if(dx)G.p.face=dx>0?1:-1;
  G.p.x=nx;G.p.y=ny;if(window.AudioEngine)AudioEngine.sfx('move');
  onEnterTile(map,t);
  afterPlayerAct(false);
}
function onEnterTile(map,t){
  
  const here=itemsAt(map,G.p.x,G.p.y);
  for(const e of here.slice()){
    if(e.gold){if(window.AudioEngine)AudioEngine.sfx('gold');G.p.gold+=e.gold;log('You pick up '+e.gold+' gold.','gold');
      map.items.splice(map.items.indexOf(e),1);}
  }
  const left=itemsAt(map,G.p.x,G.p.y);
  if(left.length===1)log('You see '+itemName(left[0].it,true)+' here. (tap yourself)','dim');
  else if(left.length>1)log('Several things lie here. (tap yourself)','dim');
  const k=TDEF[t].key;
  if(k.startsWith('SHOP_'))openShop(k[5]);
  else if(t===T.DENT){const d=dungeonAt(G.p.x,G.p.y);
    log('The '+d.name+' yawns below. Tap yourself or press > to enter.','ice');}
  else if(t===T.SDOWN)log('Stairs lead down. Tap yourself or press > .','dim');
  else if(t===T.SUP)log('Stairs lead up. Tap yourself or press < .','dim');
  else if(t===T.SWAMP&&rf()<.25){log('You wade slowly through the mire...','dim');monstersAct();}
  
  if(map.kind==='dun'){
    const tr=map.traps.find(q=>q.x===G.p.x&&q.y===G.p.y&&!q.tripped);
    if(tr){
      tr.found=true;tr.tripped=true;
      if(tr.kind==='dart'){const d=roll(1,6,map.dlvl);G.p.hp-=d;
        log('A dart trap! It stings for '+d+'.','bad');
        if(G.p.hp<=0)playerDies('skewered by a dart trap');}
      else if(tr.kind==='tele'){log('A rune flares — the world lurches!','ice');randomBlink(map,20);}
      else{log('A shrill alarm echoes through the halls!','bad');
        for(const m of map.monsters)m.alert=40;}
    }
  }
  
  if(map.kind==='world'){
    const g=biomeGroup(t);
    if(g!==G.lastBiome){G.lastBiome=g;
      const fl={cold:'The wind bites; snow hisses over the waste.',
        plain:'Open country rolls away under a pale sky.',
        forest:'Boughs close overhead; the light turns green.',
        wet:'The air hangs heavy with rot and birdsong.',
        dry:'Heat shimmers over cracked earth.',
        fire:'Ash drifts. The ground here remembers fire.',
        mount:'Stone rises around you, old and patient.'}[g];
      if(fl)log(fl,'ice');
    }
  }
}
function dungeonAt(x,y){return G.dungeons.find(d=>d.x===x&&d.y===y);}
function randomBlink(map,r){
  for(let t=0;t<200;t++){
    const x=G.p.x+ri(-r,r),y=G.p.y+ri(-r,r);
    if(inB(map,x,y)&&walk(map,x,y)&&!monAt(map,x,y)){G.p.x=x;G.p.y=y;snapView();return;}
  }
}
function useStairs(dir){
  const map=getMap(G.p.mapId);
  const t=mget(map,G.p.x,G.p.y);
  if(dir>0){
    if(t===T.DENT){const d=dungeonAt(G.p.x,G.p.y);
      G.p.mapId='d'+d.id+':1';const nm=getMap(G.p.mapId);
      G.p.x=nm.up[0];G.p.y=nm.up[1];
      log('You descend into the '+d.name+'.','ice');snapView();saveGame(true);afterPlayerAct(false);return;}
    if(t===T.SDOWN){const d=G.dungeons[map.did];
      G.p.mapId='d'+map.did+':'+(map.dlvl+1);const nm=getMap(G.p.mapId);
      G.p.x=nm.up[0];G.p.y=nm.up[1];
      log('You descend to level '+(map.dlvl+1)+' of the '+d.name+'.','ice');
      if(map.dlvl+1===d.depth)log('A great presence stirs below...','bad');
      snapView();saveGame(true);afterPlayerAct(false);return;}
    log('There is no way down here.','dim');
  }else{
    if(t===T.SUP){
      if(map.dlvl===1){const d=G.dungeons[map.did];
        G.p.mapId='world';G.p.x=d.x;G.p.y=d.y;
        log('You climb back into daylight.','ice');}
      else{G.p.mapId='d'+map.did+':'+(map.dlvl-1);const nm=getMap(G.p.mapId);
        G.p.x=nm.down[0];G.p.y=nm.down[1];
        log('You climb to level '+(map.dlvl-1)+'.');}
      snapView();saveGame(true);afterPlayerAct(false);return;
    }
    log('There is no way up here.','dim');
  }
}
function selfTap(){
  const map=getMap(G.p.mapId);
  const t=mget(map,G.p.x,G.p.y);
  if(t===T.DENT||t===T.SDOWN){useStairs(1);return;}
  if(t===T.SUP){useStairs(-1);return;}
  const here=itemsAt(map,G.p.x,G.p.y);
  if(here.length){openPickup();return;}
  afterPlayerAct(false);log('You wait.','dim');
}

let pathTimer=null;
function stopPath(){if(pathTimer){clearInterval(pathTimer);pathTimer=null;}}
function bfsPath(map,sx,sy,tx,ty){
  if(sx===tx&&sy===ty)return null;
  const key=(x,y)=>y*map.w+x;
  const from=new Map();from.set(key(sx,sy),-1);
  const q=[[sx,sy]];let qi=0,found=false,expl=0;
  while(qi<q.length&&expl<2600){
    const [x,y]=q[qi++];expl++;
    if(x===tx&&y===ty){found=true;break;}
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      if(!dx&&!dy)continue;
      const nx=x+dx,ny=y+dy;
      if(!inB(map,nx,ny)||from.has(key(nx,ny)))continue;
      if(!map.explored[key(nx,ny)])continue;
      const tt=mget(map,nx,ny);
      if(!td(tt).walk&&tt!==T.DOORC)continue;
      if(monAt(map,nx,ny)&&!(nx===tx&&ny===ty))continue;
      from.set(key(nx,ny),key(x,y));q.push([nx,ny]);
    }
  }
  if(!found)return null;
  const path=[];let cur=key(tx,ty);
  while(cur!==key(sx,sy)){path.push(cur);cur=from.get(cur);}
  path.reverse();
  return path.map(k=>[k%map.w,Math.floor(k/map.w)]);
}
function visibleThreat(){
  const map=getMap(G.p.mapId);
  return map.monsters.some(m=>m.hp>0&&VIS.has(m.y*map.w+m.x));
}
function tapTile(wx,wy){
  if(G.over||!G.p)return;
  stopPath();
  if(G.targeting){resolveTarget(wx,wy);return;}
  const map=getMap(G.p.mapId);
  if(wx===G.p.x&&wy===G.p.y){selfTap();return;}
  const d=cheb(wx,wy,G.p.x,G.p.y);
  if(d===1){tryMove(wx-G.p.x,wy-G.p.y);return;}
  if(!map.explored[wy*map.w+wx]){log('You have not explored that way.','dim');return;}
  const path=bfsPath(map,G.p.x,G.p.y,wx,wy);
  if(!path){log('No safe path there.','dim');return;}
  let i=0;
  pathTimer=setInterval(()=>{
    if(G.over||i>=path.length){stopPath();return;}
    const [nx,ny]=path[i++];
    const dx=nx-G.p.x,dy=ny-G.p.y;
    if(Math.abs(dx)>1||Math.abs(dy)>1){stopPath();return;}
    tryMove(dx,dy);
    if(visibleThreat()&&i<path.length){log('Something is near — you halt.','bad');stopPath();}
    if((G.p.x!==nx||G.p.y!==ny))stopPath();
  },120);
}

const cv=document.getElementById('cv'),cx2d=cv.getContext('2d');
let TS=44,DPR=1,ANIMT=0;
const VFX=[];let SHAKE=0;
function fxColor(element){return ({Fire:'#ff8a3d',Frost:'#9fe8ff',Storm:'#c6b5ff',Shadow:'#b36cff',Radiance:'#fff2a0',Healing:'#75e69a',Attack:'#a8d8ff',Defense:'#8fd8f0',Movement:'#d0a8ff',Divination:'#f2d277'})[element]||'#b8e8ff';}
function spawnVfx(kind,x1,y1,x2,y2,color,text,extra){VFX.push({kind,x1,y1,x2:x2??x1,y2:y2??y1,color:color||'#b8e8ff',text:text||'',born:performance.now(),life:kind==='projectile'?360:kind==='lightning'?430:kind==='beam'?420:kind==='float'?850:650,seed:Math.random()*999,extra:extra||{}});if(kind==='burst'||kind==='beam'||kind==='lightning')SHAKE=Math.max(SHAKE,kind==='lightning'?6:kind==='beam'?5:3);}
function renderVfx(ox,oy){const now=ANIMT;for(let i=VFX.length-1;i>=0;i--){const f=VFX[i],age=now-f.born,t=age/f.life;if(t>=1){VFX.splice(i,1);continue}const a=1-t;cx2d.save();cx2d.globalAlpha=a;cx2d.lineCap='round';const sx=(f.x1-ox+.5)*TS,sy=(f.y1-oy+.5)*TS,ex=(f.x2-ox+.5)*TS,ey=(f.y2-oy+.5)*TS;if(f.kind==='projectile'){const u=Math.min(1,t*1.22),px=sx+(ex-sx)*u,py=sy+(ey-sy)*u;cx2d.shadowColor=f.color;cx2d.shadowBlur=18*DPR;cx2d.strokeStyle=f.color;cx2d.lineWidth=4*DPR;cx2d.beginPath();cx2d.moveTo(sx+(ex-sx)*Math.max(0,u-.20),sy+(ey-sy)*Math.max(0,u-.20));cx2d.lineTo(px,py);cx2d.stroke();cx2d.fillStyle='#fff';cx2d.beginPath();cx2d.arc(px,py,Math.max(3*DPR,TS*.11),0,Math.PI*2);cx2d.fill();cx2d.strokeStyle=f.color;cx2d.lineWidth=3*DPR;cx2d.beginPath();cx2d.arc(px,py,TS*.17,0,Math.PI*2);cx2d.stroke()}else if(f.kind==='lightning'){const u=Math.min(1,t*1.35),tx=sx+(ex-sx)*u,ty=sy+(ey-sy)*u;cx2d.strokeStyle=f.color;cx2d.shadowColor=f.color;cx2d.shadowBlur=18*DPR;cx2d.lineWidth=5*DPR;cx2d.beginPath();cx2d.moveTo(sx,sy);for(let k=1;k<=9;k++){const q=k/9,limit=Math.min(q,u),jx=(Math.sin(f.seed+k*12.7)*TS*.10)*(1-q);cx2d.lineTo(sx+(ex-sx)*limit+jx,sy+(ey-sy)*limit-jx*.4);if(q>u)break}cx2d.stroke();cx2d.strokeStyle='#fff';cx2d.lineWidth=1.5*DPR;cx2d.stroke()}else if(f.kind==='beam'){cx2d.strokeStyle=f.color;cx2d.lineWidth=(8-4*t)*DPR;cx2d.shadowColor=f.color;cx2d.shadowBlur=14*DPR;cx2d.beginPath();cx2d.moveTo(sx,sy);cx2d.lineTo(ex,ey);cx2d.stroke()}else if(f.kind==='burst'){cx2d.strokeStyle=f.color;cx2d.fillStyle=f.color;cx2d.shadowColor=f.color;cx2d.shadowBlur=14*DPR;const scale=f.extra.radius||1;for(let k=0;k<16;k++){const q=k/16*Math.PI*2+f.seed,r=TS*(.08+t*.62)*scale;const px=sx+Math.cos(q)*r,py=sy+Math.sin(q)*r;cx2d.fillRect(px-2*DPR,py-2*DPR,4*DPR,4*DPR)}cx2d.lineWidth=3*DPR;cx2d.beginPath();cx2d.arc(sx,sy,TS*(.12+t*.52)*scale,0,Math.PI*2);cx2d.stroke()}else if(f.kind==='aura'){cx2d.strokeStyle=f.color;cx2d.lineWidth=3*DPR;cx2d.shadowColor=f.color;cx2d.shadowBlur=12*DPR;for(let k=0;k<3;k++){cx2d.beginPath();cx2d.arc(sx,sy,TS*(.22+t*.38+k*.09),0,Math.PI*2);cx2d.stroke()}}else if(f.kind==='float'){cx2d.fillStyle=f.color;cx2d.font='bold '+Math.floor(TS*.28)+'px system-ui';cx2d.textAlign='center';cx2d.shadowColor='#000';cx2d.shadowBlur=4*DPR;cx2d.fillText(f.text,sx,sy-TS*(.2+t*.6))}cx2d.restore()}}
function hex2rgb(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];}
function shade(h,f){const [r,g,b]=hex2rgb(h);
  return 'rgb('+clamp(Math.round(r*f),0,255)+','+clamp(Math.round(g*f),0,255)+','+clamp(Math.round(b*f),0,255)+')';}
function luma(h){const [r,g,b]=hex2rgb(h);return .3*r+.6*g+.1*b;}
function spriteFrom(rows,pal){
  const c=document.createElement('canvas');c.width=12;c.height=12;
  const g=c.getContext('2d');
  for(let y=0;y<12;y++)for(let x=0;x<12;x++){
    const ch=rows[y][x];if(ch==='.')continue;
    g.fillStyle=pal[ch]||'#f0f';g.fillRect(x,y,1,1);}
  return c;
}

function outlined(src){
  const sil=document.createElement('canvas');sil.width=src.width;sil.height=src.height;
  const sg=sil.getContext('2d');
  sg.drawImage(src,0,0);
  sg.globalCompositeOperation='source-in';
  sg.fillStyle='#2b2338';sg.fillRect(0,0,sil.width,sil.height);
  const c=document.createElement('canvas');c.width=src.width+2;c.height=src.height+2;
  const g=c.getContext('2d');
  for(const [ox,oy] of [[0,1],[2,1],[1,0],[1,2],[0,0],[2,2],[0,2],[2,0]])g.drawImage(sil,ox,oy);
  g.drawImage(src,1,1);
  return c;
}

const TPL={
HUM:['....DDDD....','...DDDDDD...','...LLLLLL...','...LELLEL...','...LLLLLL...','....BBBB....','...LBBBBL...','....BBBB....','....B..B....','....D..D....','............','............'],
BIG:['..DDDDDDDD..','.DLLLLLLLLD.','.DLELLLLELD.','.DLLLLLLLLD.','..BBBBBBBB..','.LBBBBBBBBL.','.LBBBBBBBBL.','..BBBBBBBB..','..BB....BB..','..DD....DD..','............','............'],
RAT:['............','............','............','.......DD...','..BBBBBDED..','.BBBBBBBDD..','D.BBBBBB....','.D.B..B.....','............','............','............','............'],
BAT:['............','............','.D........D.','.DD..BB..DD.','.DDDBBBBDDD.','..DDBEEBDD..','....BBBB....','.....BB.....','............','............','............','............'],
SNK:['............','....DDD.....','...DEED.....','...DDDD.....','....BBB.....','.....BBB....','...BBBB.....','..BB........','...BBBBB....','............','............','............'],
SPI:['............','..D......D..','...D....D...','..D.BBBB.D..','.D.BBEEBB.D.','..DBBBBBBD..','.D.BBBBBB.D.','..D.BBBB.D..','...D....D...','..D......D..','............','............'],
WLF:['............','............','.........DD.','........DED.','..BBBBBBBD..','.DBBBBBBB...','.DBBBBBBB...','..B..B..B...','..B..B..B...','............','............','............'],
CRC:['............','............','............','............','..........DD','.BBBBBBBBBED','DBBBBBBBBBBB','..B..B..B...','............','............','............','............'],
GHO:['............','....BBBB....','...BBBBBB...','..BBEBBEBB..','..BBBBBBBB..','..BBBBBBBB..','..BBBBBBBB..','..B.BB.BB...','............','............','............','............'],
IMP:['............','..D......D..','..DD.DD.DD..','...DBBBBD...','....BEEB....','....BBBB....','...BBBBBB...','....BBBB....','....B..B....','...D....D...','............','............'],
DRG:['............','.......DDD..','......DLED..','..D...DDDD..','..DD.BBBD...','..DBBBBBB...','..BBBBBBBB..','.DBBBBBBBB..','..B.BBBB.B..','....B..B....','...D........','............'],
HRP:['....DDDD....','...DLLLL....','...DLELE....','.D..LLL..D..','.DD.BBB.DD..','.DDDBBBDDD..','..DDBBBDD...','....BBB.....','....B.B.....','...D...D....','............','............'],
BLB:['............','............','....BBBB....','..BBBBBBBB..','.BBBEBBEBBB.','.BBBBBBBBBB.','BBBBBBBBBBBB','BBBBBBBBBBBB','.B.BB.BB.B..','............','............','............'],
BOS:['.D........D.','..D.DDDD.D..','...DDDDDD...','..DLLLLLLD..','..LELLLLEL..','..LLLLLLLL..','..BBBBBBBB..','.XBBBBBBBBX.','..BBBBBBBB..','..BB....BB..','..DD....DD..','............'],
};
const MON_TPL={rat:'RAT',bat:'BAT',viper:'SNK',kobold:'HUM',wolf:'WLF',goblin:'HUM',skel:'HUM',
  zombie:'HUM',spider:'SPI',bandit:'HUM',orc:'HUM',wight:'HUM',sprite:'GHO',scorp:'SPI',croc:'CRC',
  troll:'BIG',ogre:'BIG',wraith:'GHO',imp:'IMP',yeti:'BIG',fgiant:'BIG',drake:'DRG',necro:'HUM',
  lavab:'BLB',dbear:'WLF',idragon:'DRG',sgiant:'BIG',lich:'HUM',harpy:'HRP',ghost:'GHO',surt:'BOS'};
const MON_SCALE={surt:1.6,troll:1.3,ogre:1.3,yeti:1.3,fgiant:1.45,sgiant:1.45,idragon:1.45,drake:1.3,
  lavab:1.3,dbear:1.25,rat:.8,bat:.8,viper:.8,imp:.85,kobold:.9};
const ICONS={
weapon:[['.........X..','........XX..','.......XX...','......XX....','.....XX.....','....XX......','.B.XX.......','..BXB.......','..XB........','.B..B.......','............','............'],{X:'#e8ecf4',B:'#a06a34'}],
armor:[['............','..B......B..','..BBBBBBBB..','..BBBBBBBB..','...BBBBBB...','...BBBBBB...','...BBBBBB...','....BBBB....','....BBBB....','............','............','............'],{B:'#aab6c8'}],
potion:[['.....BB.....','.....BB.....','....B..B....','...B....B...','...B.EE.B...','...BEEEEB...','...BEEEEB...','....BBBB....','............','............','............','............'],{B:'#e8f0f8',E:'#f06a8a'}],
scroll:[['...BBBBBB...','..B......B..','..B.DDDD.B..','..B......B..','..B.DDD..B..','..B......B..','..B.DDDD.B..','...BBBBBB...','............','............','............','............'],{B:'#f0e2b8',D:'#8a6a3a'}],
book:[['.....EE.....','....EEEE....','...EEEEEE...','..EEEEEEEE..','...EEEEEE...','....EEEE....','.....EE.....','............','............','............','............','............'],{E:'#c07ae8'}],
pack:[['....BBB.....','...B...B....','..BBBBBBBB..','..BBBBBBBB..','..BDBBBBDB..','..BBBBBBBB..','...BBBBBB...','............','............','............','............','............'],{B:'#a06a34',D:'#6a4420'}],
gold:[['............','............','.....EE.....','....EEEE....','..EE.EE.EE..','.EEEE..EEEE.','..EE....EE..','............','............','............','............','............'],{E:'#ffd24a'}],
star:[['............','.....X......','.....X......','..X.XXX.X...','...XXXXX....','.....X......','....X.X.....','............','............','............','............','............'],{X:'#e8ecf4'}],
};
const ROOF={W:'#e05a4a',A:'#7a8ab0',M:'#a86ae0',T:'#f0c04a',S:'#4ab0a5',B:'#a5764a'};
const WATER_KEYS={OCEAN:1,COAST:1,RIVER:1};
const TER_VAR={GRASS:3,TUNDRA:3,SNOW:3,DESERT:2,SAND:2,DFLOOR:3,TFLOOR:2,FOREST:2,TAIGA:2,JUNGLE:2,SWAMP:2,VOLC:2};
const SPR={mon:{},ter:[],item:{},hero:null};
function terSprite(def,frame,variant){
  const c=document.createElement('canvas');c.width=16;c.height=16;
  const g=c.getContext('2d');
  const rs=mulberry32((hashStr(def.key)^(frame*40503)^(variant*2654435))>>>0);
  const rnd=n=>Math.floor(rs()*n);
  g.fillStyle=def.bg;g.fillRect(0,0,16,16);
  const P=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w||1,h||1);};
  const speck=(n,col)=>{for(let i=0;i<n;i++){const x=rnd(15),y=rnd(15);P(col,x,y,1+rnd(2),1);}};
  const k=def.key;
  const FLOWERS=['#ffffff','#ffd24a','#ff8ab0','#8ab0ff'];
  if(WATER_KEYS[k]){
    const hi=shade(def.bg,1.35),lo=shade(def.bg,.85);
    speck(3,lo);
    const o=frame?4:0;
    for(let i=0;i<3;i++){const y=2+i*5+rnd(2);P(def.fg,(1+rnd(5)+o)%10,y,4,1);P('#eaf6ff',(1+rnd(5)+o)%10,y,1,1);}
  }else if(k==='LAVA'){
    speck(4,shade(def.bg,.8));
    const o=frame?4:0;
    for(let i=0;i<3;i++)P(def.fg,(1+rnd(5)+o)%10,2+i*5,5,1);
    P('#fff0a0',3+o%4,8,2,1);
  }else if(k==='FOREST'||k==='TAIGA'||k==='JUNGLE'){
    speck(5,shade(def.bg,.9));
    if(variant===1&&k==='FOREST')P(FLOWERS[rnd(4)],2+rnd(3),12+rnd(3),1,1);
    const cnp=def.fg,dark=shade(def.fg,.72),hi=shade(def.fg,1.35);
    P('#7a4e28',7,11,2,3);P('#5e3a1c',7,13,2,1);        
    P(dark,3,3,10,8);                                    
    P(dark,4,2,8,1);P(dark,4,11,8,1);
    P(cnp,4,3,8,7);P(cnp,5,2,6,1);
    P(hi,5,3,4,2);P(hi,4,4,2,3);                         
    P(dark,8,8,4,2);                                     
    if(k==='TAIGA'){P('#eef6fa',5,2,6,1);P('#eef6fa',4,4,3,1);} 
  }else if(k==='SWAMP'){
    speck(6,shade(def.bg,.85));
    P('#4f9ad0',2,5,5,1);P('#4f9ad0',8,11,5,1);P('#7ac06a',3,9,2,2);P('#7ac06a',11,4,2,2);
  }else if(k==='MOUNT'||k==='PEAK'){
    speck(4,shade(def.bg,.9));
    const rock=def.fg,dark=shade(def.fg,.7),hi=shade(def.fg,1.25);
    P(dark,2,10,12,4);P(rock,3,7,10,4);P(rock,5,4,6,3);P(hi,5,5,2,2);P(hi,4,8,2,2);
    if(k==='PEAK'){P('#ffffff',5,3,6,3);P('#eef6fa',4,6,3,1);}
  }else if(k==='GLACIER'){
    speck(4,'#eaf6fc');P('#eaf6fc',3,2,1,11);P('#ffffff',9,3,1,10);P('#d8f0fa',5,7,6,1);
  }else if(k==='VOLC'){
    speck(5,shade(def.bg,.8));
    P('#ff7733',2,9,5,1);P('#ff7733',9,4,4,1);P('#ffb066',3,9,1,1);
    if(variant===1)P('#3a3038',6,6,4,3);
  }else if(k==='RUIN'){
    speck(4,shade(def.bg,.9));
    const st=def.fg,dk=shade(def.fg,.7);
    P(dk,3,5,3,9);P(st,3,5,2,8);P(dk,10,3,3,11);P(st,10,3,2,10);P(dk,2,4,6,1);
  }else if(k==='TWALL'){ 
    speck(4,shade(def.bg,.9));
    const w1=def.fg,w2=shade(def.fg,.7),hi=shade(def.fg,1.3);
    P(w2,2,4,3,10);P(w1,2,4,2,9);P(hi,2,4,2,1);
    P(w2,11,4,3,10);P(w1,11,4,2,9);P(hi,11,4,2,1);
    P(w2,0,6,16,3);P(w1,0,6,16,2);
    P(w2,0,11,16,3);P(w1,0,11,16,2);
  }else if(k==='DWALL'){
    P(shade(def.fg,.6),0,0,16,16);
    g.fillStyle=def.bg;
    for(let y=0;y<16;y+=4){g.fillRect(0,y,16,1);
      for(let x=((y/4)%2)*4;x<16;x+=8)g.fillRect(x,y+1,1,3);}
    P(shade(def.fg,1.15),1,1,3,1);P(shade(def.fg,1.15),9,9,3,1);
  }else if(k.indexOf('SHOP')===0){ 
    const roof=ROOF[k[5]],rdark=shade(roof,.7),rhi=shade(roof,1.25);
    speck(3,shade(def.bg,.9));
    P('#4a3a30',2,7,12,8);P('#f0e0c0',3,8,10,6);        
    P(rdark,1,6,14,2);                                   
    P(rdark,2,4,12,2);P(roof,3,2,10,3);P(roof,5,1,6,2);P(rhi,4,2,4,1); 
    P('#6a4a30',7,10,3,4);P('#3a2a20',7,10,3,1);         
    P('#8fd4f0',4,9,2,2);P('#8fd4f0',11,9,2,2);          
  }else if(k==='DENT'){ 
    speck(3,shade(def.bg,.9));
    P(shade(def.bg,.75),2,6,12,9);P(shade(def.bg,1.15),3,5,10,2);
    P('#6e6a80',4,7,8,8);P('#55516a',5,6,6,2);
    P('#1a1622',6,9,4,6);P('#0a0812',7,11,2,4);
  }else if(k==='SDOWN'||k==='SUP'){
    speck(4,shade(def.bg,.85));
    P(shade(def.bg,.7),3,3,10,10);
    const col='#ffd24a';
    if(k==='SUP'){P(col,7,4,2,2);P(col,5,6,6,2);P(col,3,8,10,2);P(col,7,10,2,3);}
    else{P(col,7,3,2,5);P(col,4,9,8,2);P(col,6,11,4,1);P(col,7,12,2,1);}
  }else if(k==='DOORC'){
    P('#5e3a1c',3,0,10,16);P('#8a5a34',4,1,8,14);P('#a06a3e',4,1,8,2);P('#ffd24a',10,8,1,2);
  }else if(k==='DOORO'){
    P('#5e3a1c',1,0,3,16);P('#5e3a1c',12,0,3,16);P('#8a5a34',2,1,1,14);P('#8a5a34',13,1,1,14);
  }else if(k==='TFLOOR'){ 
    speck(6,shade(def.bg,.88));speck(3,shade(def.bg,1.1));
    if(variant===1){P(shade(def.bg,.8),3,4,2,1);P(shade(def.bg,.8),10,10,2,1);}
  }else{ 
    speck(6,shade(def.bg,.88));speck(3,shade(def.bg,1.08));
    if(k==='GRASS'){
      P(shade(def.bg,.8),2+rnd(3),3+rnd(3),1,2);P(shade(def.bg,.8),9+rnd(3),9+rnd(3),1,2);
      if(variant===1)P(FLOWERS[rnd(4)],3+rnd(8),3+rnd(8),1,1);
      if(variant===2){P('#ffffff',4,5,1,1);P('#ffd24a',10,9,1,1);}
    }
    if((k==='SNOW'||k==='TUNDRA')&&variant===2)P('#ffffff',3+rnd(8),3+rnd(8),2,1);
    if(k==='DFLOOR'&&variant===2)P(shade(def.bg,.75),4+rnd(5),4+rnd(5),3,1);
  }
  return c;
}
function buildSprites(){
  for(const k in MON){const d=MON[k];const light=luma(d.color)>150;
    SPR.mon[k]=outlined(spriteFrom(TPL[MON_TPL[k]],{B:d.color,D:shade(d.color,.55),
      L:shade(d.color,1.5),E:light?'#2b2338':'#ffffff',X:k==='surt'?'#ffd24a':'#e8e0d0'}));}
  SPR.hero=outlined(spriteFrom(TPL.HUM,
    {B:'#4a78c8',D:'#e8b84a',L:'#f0cfa0',E:'#2b2338',X:'#e8ecf4'}));
  for(const k in ICONS)SPR.item[k]=outlined(spriteFrom(ICONS[k][0],ICONS[k][1]));
  for(let i=0;i<TDEF.length;i++){
    const def=TDEF[i],nv=TER_VAR[def.key]||1;
    SPR.ter[i]=[];
    for(let v=0;v<nv;v++)SPR.ter[i].push([terSprite(def,0,v),terSprite(def,1,v)]);
  }
}
buildSprites();
const ANIM_TER={OCEAN:1,COAST:1,RIVER:1,LAVA:1};
const ITEM_GLYPH={weapon:')',armor:'[',potion:'!',scroll:'?',book:'◆',pack:'('};

function resizeCv(){
  DPR=Math.min(window.devicePixelRatio||1,2);
  const r=cv.getBoundingClientRect();
  cv.width=Math.floor(r.width*DPR);cv.height=Math.floor(r.height*DPR);
  TS=clamp(Math.floor(Math.min(r.width/9,r.height/7.2)),34,92)*DPR;
  cx2d.imageSmoothingEnabled=false;
  render();
}
window.addEventListener('resize',resizeCv);
function camOrigin(map){
  const cols=cv.width/TS,rows=cv.height/TS;
  const cx=(G.pv?G.pv.x:G.p.x)+.5,cy2=(G.pv?G.pv.y:G.p.y)+.5;
  let ox=clamp(cx-cols/2,0,Math.max(0,map.w-cols));
  let oy=clamp(cy2-rows/2,0,Math.max(0,map.h-rows));
  if(SHAKE>0){ox+=(Math.random()-.5)*SHAKE/TS;oy+=(Math.random()-.5)*SHAKE/TS;SHAKE*=.82;if(SHAKE<.2)SHAKE=0;}
  return [ox,oy,cols,rows];
}
function snapView(){if(G&&G.p){G.pv={x:G.p.x,y:G.p.y};}}
function stepVisuals(){
  if(!G||!G.p)return;
  if(!G.pv)snapView();
  G.pv.x+=(G.p.x-G.pv.x)*.28;G.pv.y+=(G.p.y-G.pv.y)*.28;
  if(Math.abs(G.p.x-G.pv.x)<.02)G.pv.x=G.p.x;
  if(Math.abs(G.p.y-G.pv.y)<.02)G.pv.y=G.p.y;
  const map=getMap(G.p.mapId);
  for(const m of map.monsters){
    if(m.vx===undefined||Math.abs(m.vx-m.x)>3||Math.abs(m.vy-m.y)>3){m.vx=m.x;m.vy=m.y;}
    m.vx+=(m.x-m.vx)*.28;m.vy+=(m.y-m.vy)*.28;
    if(Math.abs(m.x-m.vx)<.02)m.vx=m.x;
    if(Math.abs(m.y-m.vy)<.02)m.vy=m.y;
  }
}
function blit(img,x,y,s,flip,alpha){
  cx2d.save();
  if(alpha!==undefined)cx2d.globalAlpha=alpha;
  cx2d.translate(x+TS/2,y+TS/2);
  if(flip)cx2d.scale(-1,1);
  cx2d.drawImage(img,-s/2,-s/2+(TS-s)/2,s,s);
  cx2d.restore();
}
function shadow(x,y,scale,alpha){
  cx2d.save();
  cx2d.globalAlpha=alpha===undefined?.25:alpha;
  cx2d.fillStyle='#1a2030';
  cx2d.beginPath();
  cx2d.ellipse(x+TS/2,y+TS*.88,TS*.30*scale,TS*.10*scale,0,0,Math.PI*2);
  cx2d.fill();
  cx2d.restore();
}
function isWaterT(t){return !!WATER_KEYS[TDEF[t].key];}
function render(){
  if(!G||!G.p)return;
  const map=getMap(G.p.mapId);
  const [ox,oy,cols,rows]=camOrigin(map);
  cx2d.imageSmoothingEnabled=false;
  cx2d.fillStyle='#0a1220';cx2d.fillRect(0,0,cv.width,cv.height);
  cx2d.textAlign='center';cx2d.textBaseline='middle';
  const wf=Math.floor(ANIMT/450)%2;
  const x0=Math.floor(ox),y0=Math.floor(oy);
  const foamW=Math.max(2,Math.floor(TS*.08));
  for(let y=y0;y<=y0+Math.ceil(rows);y++)for(let x=x0;x<=x0+Math.ceil(cols);x++){
    if(!inB(map,x,y))continue;
    const idx=y*map.w+x;
    const seen=map.explored[idx],vis=VIS.has(idx);
    if(!seen)continue;
    const tid=mget(map,x,y),t=td(tid);
    const px=(x-ox)*TS,py=(y-oy)*TS;
    const variants=SPR.ter[tid]||SPR.ter[T.GRASS];
    const v=variants.length>1?Math.floor(h2(x,y,tid+31)*variants.length):0;
    const frame=ANIM_TER[t.key]?wf:0;
    cx2d.drawImage(variants[v][frame],px,py,TS+1,TS+1);
    
    if(WATER_KEYS[t.key]){
      cx2d.fillStyle='rgba(228,246,255,.75)';
      if(inB(map,x,y-1)&&!isWaterT(mget(map,x,y-1))&&mget(map,x,y-1)!==T.LAVA)cx2d.fillRect(px,py,TS+1,foamW);
      if(inB(map,x,y+1)&&!isWaterT(mget(map,x,y+1))&&mget(map,x,y+1)!==T.LAVA)cx2d.fillRect(px,py+TS-foamW,TS+1,foamW);
      if(inB(map,x-1,y)&&!isWaterT(mget(map,x-1,y))&&mget(map,x-1,y)!==T.LAVA)cx2d.fillRect(px,py,foamW,TS+1);
      if(inB(map,x+1,y)&&!isWaterT(mget(map,x+1,y))&&mget(map,x+1,y)!==T.LAVA)cx2d.fillRect(px+TS-foamW,py,foamW,TS+1);
    }
    if(t.key.indexOf('SHOP')===0){ 
      const sw=TS*.34,sh=TS*.26,sx2=px+TS*.05,sy2=py+TS*.05;
      cx2d.fillStyle='#4a3a30';cx2d.fillRect(sx2-1,sy2-1,sw+2,sh+2);
      cx2d.fillStyle='#f0e0c0';cx2d.fillRect(sx2,sy2,sw,sh);
      cx2d.font='bold '+Math.floor(TS*.2)+'px system-ui,sans-serif';
      cx2d.fillStyle='#4a3a30';cx2d.fillText(t.ch,sx2+sw/2,sy2+sh/2+1);
    }
    if(vis){
      if(map.kind==='dun'){
        const tr=map.traps.find(q=>q.x===x&&q.y===y&&q.found&&!q.tripped);
        if(tr){cx2d.font='bold '+Math.floor(TS*.6)+'px Menlo,monospace';
          cx2d.fillStyle='#e26d5a';cx2d.fillText('^',px+TS/2,py+TS/2);}
      }
      const its=itemsAt(map,x,y);
      if(its.length){
        const e=its[its.length-1];
        const icon=e.gold?SPR.item.gold:(SPR.item[ITEMS[e.it.key].kind]||SPR.item.star);
        shadow(px,py,.7,.18);
        blit(icon,px,py+Math.sin(ANIMT/400+x+y)*TS*.02,TS*.72,false);
      }
    }
    if(!vis){cx2d.fillStyle='rgba(24,32,54,.55)';cx2d.fillRect(px,py,TS+1,TS+1);}
  }
  
  if(window.RealmConsistency&&typeof window.RealmConsistency.renderWorld==='function')window.RealmConsistency.renderWorld(map,ox,oy);
  if(window.RealmLandmarks&&typeof window.RealmLandmarks.drawWorld==='function')window.RealmLandmarks.drawWorld(map,ox,oy);
  
  const detect=G.p.fx.detect>0;
  for(const m of map.monsters){
    if(m.hp<=0)continue;
    const idx=m.y*map.w+m.x;
    const vis=VIS.has(idx);
    if(!vis&&!detect)continue;
    if(m.vx===undefined){m.vx=m.x;m.vy=m.y;}
    const sx=(m.vx-ox)*TS,sy=(m.vy-oy)*TS;
    if(sx<-TS*1.6||sy<-TS*1.6||sx>cv.width+TS*.6||sy>cv.height+TS*.6)continue;
    const d=MON[m.key];
    const moving=Math.abs(m.vx-m.x)+Math.abs(m.vy-m.y)>.05;
    const wobble=moving&&Math.floor(ANIMT/140)%2===0;
    const flip=(m.face===-1)!==wobble;
    const bob=moving?0:Math.sin(ANIMT/300+m.x*3+m.y)*TS*.02;
    const scl=MON_SCALE[m.key]||1;
    shadow(sx,sy,scl,vis?.25:.12);
    blit(SPR.mon[m.key],sx,sy+bob,TS*scl,flip,vis?1:.45);
    if(vis&&m.hp<d.hp){
      cx2d.fillStyle='rgba(20,24,38,.8)';cx2d.fillRect(sx+2,sy+1,TS-4,3*DPR);
      cx2d.fillStyle='#e2564a';cx2d.fillRect(sx+2,sy+1,(TS-4)*clamp(m.hp/d.hp,0,1),3*DPR);
    }
  }
  
  const psx=(G.pv.x-ox)*TS,psy=(G.pv.y-oy)*TS;
  const pmoving=Math.abs(G.pv.x-G.p.x)+Math.abs(G.pv.y-G.p.y)>.05;
  const pwobble=pmoving&&Math.floor(ANIMT/140)%2===0;
  const pflip=((G.p.face||1)===-1)!==pwobble;
  const pbob=pmoving?0:Math.sin(ANIMT/320)*TS*.025;
  shadow(psx,psy,1);
  if(G.p.fx.shield>0){
    cx2d.strokeStyle='rgba(143,216,240,.6)';cx2d.lineWidth=2*DPR;
    cx2d.beginPath();cx2d.arc(psx+TS/2,psy+TS/2,TS*.54,0,Math.PI*2);cx2d.stroke();
  }
  blit(SPR.hero,psx,psy+pbob,TS*.98,pflip);
  if(window.RealmLandmarks&&typeof window.RealmLandmarks.drawHero==='function')window.RealmLandmarks.drawHero(ox,oy);
  renderVfx(ox,oy);
  
  const here=td(mget(map,G.p.x,G.p.y)).key;
  cx2d.save();cx2d.globalAlpha=.55;
  if(here==='SNOW'||here==='GLACIER'||here==='TUNDRA'||(window.RealmSystems&&window.RealmSystems.S&&window.RealmSystems.S.season===3)){cx2d.fillStyle='#eef8ff';for(let i=0;i<26;i++){const q=(i*977+Math.floor(ANIMT/28))%1000,x=(q*37%1000)/1000*cv.width,y=((q*91+ANIMT*.045)%1000)/1000*cv.height;cx2d.fillRect(x,y,2*DPR,2*DPR)}}
  else if(here==='VOLC'||here==='LAVA'){cx2d.fillStyle='#ff9a55';for(let i=0;i<18;i++){const q=(i*613)%1000,x=(q*43%1000)/1000*cv.width,y=cv.height-((q*71+ANIMT*.06)%1000)/1000*cv.height;cx2d.fillRect(x,y,2*DPR,3*DPR)}}
  cx2d.restore();
  const glow=cx2d.createRadialGradient(psx+TS/2,psy+TS/2,TS*.4,psx+TS/2,psy+TS/2,TS*4);glow.addColorStop(0,'rgba(255,225,165,.06)');glow.addColorStop(1,'rgba(4,8,18,.20)');cx2d.fillStyle=glow;cx2d.fillRect(0,0,cv.width,cv.height);
  if(G.targeting){
    const pulse=.5+.4*Math.sin(ANIMT/180);
    cx2d.strokeStyle='rgba(143,216,240,'+pulse+')';cx2d.lineWidth=2*DPR;
    cx2d.strokeRect(psx-TS*.15,psy-TS*.15,TS*1.3,TS*1.3);
  }
}
let rafOn=false;
function startLoop(){
  if(rafOn)return;rafOn=true;
  const f=(t)=>{ANIMT=t;stepVisuals();render();requestAnimationFrame(f);};
  requestAnimationFrame(f);
}

function updateHud(){
  const p=G.p;
  document.getElementById('hudName').textContent=p.name+' ·'+p.lvl;
  const hb=document.getElementById('hpBar'),mb=document.getElementById('mpBar');
  hb.querySelector('i').style.transform='scaleX('+clamp(p.hp/p.hpMax,0,1)+')';
  hb.querySelector('b').textContent=Math.max(0,p.hp)+'/'+p.hpMax;
  mb.querySelector('i').style.transform='scaleX('+clamp(p.mp/p.mpMax,0,1)+')';
  mb.querySelector('b').textContent=p.mp+'/'+p.mpMax;
  document.getElementById('hudGold').textContent=p.gold+'g';
  const st=[];
  if(p.fx.haste>0)st.push('⚡');if(p.fx.shield>0)st.push('◈');
  if(p.fx.resist>0)st.push('❄');if(p.fx.detect>0)st.push('◉');
  if(burdened())st.push('⚠ burdened');
  if(p.pts)st.push('+'+p.pts+' pts');
  document.getElementById('hudStatus').textContent=st.join(' ');
  const map=getMap(p.mapId);
  let place;
  if(map.kind==='world'){
    const town=G.towns.find(t=>cheb(t.x,t.y,p.x,p.y)<=6);
    place=town?town.name:td(mget(map,p.x,p.y)).name;
  }else place=G.dungeons[map.did].name+' · L'+map.dlvl;
  document.getElementById('hudPlace').textContent=place+' · t'+G.turn;if(window.AudioEngine)AudioEngine.setBiome(map.kind==='world'?biomeGroup(mget(map,p.x,p.y)):'dungeon');
  const up=window.RealmSystems&&window.RealmSystems.S;if(up){const sn=['Spring','Summer','Autumn','Winter'][up.season]||'Season';document.getElementById('worldSeason').textContent=sn+' · '+place;document.getElementById('worldDay').textContent='Day '+up.day;}else{document.getElementById('worldSeason').textContent=place;document.getElementById('worldDay').textContent='Turn '+G.turn;}
}

function log(msg,cls){
  if(window.Presentation&&(cls==='gold'||cls==='bad'||cls==='good')&&(/level|learn|pick up|dies|heal|legend|crafted|enchanted/i.test(msg)))Presentation.toast(msg,cls);
  G.msgs.push([msg,cls||'']);
  if(G.msgs.length>200)G.msgs.shift();
  const el=document.getElementById('log');
  el.innerHTML=G.msgs.slice(-4).map(m=>'<div class="m '+m[1]+'">'+m[0]+'</div>').join('');
}

cv.addEventListener('pointerdown',ev=>{
  ev.preventDefault();
  if(!G||!G.p||document.getElementById('title').style.display!=='none')return;
  const r=cv.getBoundingClientRect();
  const px=(ev.clientX-r.left)*DPR,py=(ev.clientY-r.top)*DPR;
  const map=getMap(G.p.mapId);
  const [ox,oy]=camOrigin(map);
  const wx=ox+Math.floor(px/TS),wy=oy+Math.floor(py/TS);
  if(!inB(map,wx,wy))return;
  tapTile(wx,wy);
});
document.getElementById('log').addEventListener('pointerdown',()=>openLogPanel());
document.querySelectorAll('#dpad button').forEach(b=>{
  b.addEventListener('pointerdown',ev=>{
    ev.preventDefault();stopPath();
    const [dx,dy]=b.dataset.d.split(',').map(Number);
    if(dx===0&&dy===0)selfTap();else tryMove(dx,dy);
  });
});
document.getElementById('bPad').addEventListener('click',()=>{
  const d=document.getElementById('dpad');
  d.classList.toggle('hidden');
  document.getElementById('log').style.right=d.classList.contains('hidden')?'6px':'182px';
});
document.getElementById('bWait').addEventListener('click',()=>{stopPath();log('You wait.','dim');afterPlayerAct(false);});
document.getElementById('bQuickSpell').addEventListener('click',()=>openSpells());
document.getElementById('bQuickAct').addEventListener('click',()=>{stopPath();selfTap();});
document.getElementById('bInv').addEventListener('click',()=>openInv());
document.getElementById('bSpell').addEventListener('click',()=>openSpells());
document.getElementById('bChar').addEventListener('click',()=>openChar());
document.getElementById('bMap').addEventListener('click',()=>openMapPanel());
document.getElementById('bMenu').addEventListener('click',()=>openMenu());
window.addEventListener('keydown',ev=>{
  if(!G||!G.p||G.over)return;
  if(document.getElementById('panel').classList.contains('show')){
    if(ev.key==='Escape')closePanel();return;}
  const K=ev.key;
  const dirs={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],
    w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],
    '8':[0,-1],'2':[0,1],'4':[-1,0],'6':[1,0],'7':[-1,-1],'9':[1,-1],'1':[-1,1],'3':[1,1]};
  if(dirs[K]){ev.preventDefault();stopPath();tryMove(dirs[K][0],dirs[K][1]);return;}
  if(K==='5'||K==='.'){log('You wait.','dim');afterPlayerAct(false);return;}
  if(K==='g')openPickup();
  else if(K==='i')openInv();
  else if(K==='c')openChar();
  else if(K==='m')openMapPanel();
  else if(K==='S'||K==='p')openSpells();
  else if(K==='>')useStairs(1);
  else if(K==='<')useStairs(-1);
  else if(K==='?')openHelp();
  else if(K==='Escape'&&G.targeting)cancelTarget();
});

function castSpell(id){
  const s=SPELLS[id],p=G.p;
  if(p.mp<s.mp){log('Not enough mana.','dim');return;}
  if(s.tgt==='self'){
    p.mp-=s.mp;closePanel();
    if(window.AudioEngine)AudioEngine.sfx('spell',s.school);if(window.Presentation)Presentation.pulse('spell');
    if(id==='shield'){p.fx.shield=40;spawnVfx('aura',p.x,p.y,null,null,fxColor('Defense'));log('A pale ward settles over you.','ice');}
    else if(id==='resist'){p.fx.resist=40;spawnVfx('aura',p.x,p.y,null,null,fxColor('Frost'));log('Frost and flame feel distant.','ice');}
    else if(id==='cure'){if(window.AudioEngine)AudioEngine.sfx('heal');if(window.Presentation)Presentation.pulse('heal');const h=roll(2,8,p.lvl);p.hp=Math.min(p.hpMax,p.hp+h);spawnVfx('aura',p.x,p.y,null,null,fxColor('Healing'));spawnVfx('float',p.x,p.y,null,null,fxColor('Healing'),'+'+h);log('You heal '+h+'.','good');}
    else if(id==='gheal'){if(window.AudioEngine)AudioEngine.sfx('heal');if(window.Presentation)Presentation.pulse('heal');const h=roll(6,10);p.hp=Math.min(p.hpMax,p.hp+h);spawnVfx('aura',p.x,p.y,null,null,fxColor('Radiance'));spawnVfx('float',p.x,p.y,null,null,fxColor('Healing'),'+'+h);log('You heal '+h+'.','good');}
    else if(id==='haste'){p.fx.haste=20;spawnVfx('aura',p.x,p.y,null,null,fxColor('Storm'));log('The world slows around you.','ice');}
    else if(id==='phase'){const bx=p.x,by=p.y;randomBlink(getMap(p.mapId),8);spawnVfx('burst',bx,by,null,null,fxColor('Movement'));spawnVfx('burst',p.x,p.y,null,null,fxColor('Movement'));log('You blink through the veil.','ice');}
    else if(id==='detect'){p.fx.detect=40;log('You sense living things nearby.','ice');}
    else if(id==='mapping'){magicMap(20);log('Passages etch themselves in your mind.','ice');}
    afterPlayerAct(false);return;
  }
  if(s.tgt==='item'){closePanel();openIdentify('spell');return;}
  
  closePanel();
  G.targeting={id};G.tCursor=null;
  showBanner(s.name+': point at any visible tile, wall, or creature and tap to cast');
  render();
}
function cancelTarget(){G.targeting=null;G.tCursor=null;hideBanner();render();}
function resolveTarget(wx,wy){
  const s=SPELLS[G.targeting.id],map=getMap(G.p.mapId);
  if(!inB(map,wx,wy)){log('That point is beyond the world.','dim');return;}
  const idx=wy*map.w+wx;
  if(cheb(wx,wy,G.p.x,G.p.y)>s.rng){log('Too far.','dim');return;}
  if(s.tgt==='attack'){
    if(!VIS.has(idx)){log('You cannot clearly point there.','dim');return;}
    G.p.mp-=s.mp;const id=G.targeting.id;cancelTarget();
    if(window.AudioEngine)AudioEngine.sfx('spell',s.element||s.school);if(window.Presentation)Presentation.pulse('spell');
    const col=spellColor(s),travel=s.effect==='Lightning'?390:330;
    spawnVfx(s.effect==='Lightning'?'lightning':'projectile',G.p.x,G.p.y,wx,wy,col,'',{effect:s.effect});
    setTimeout(()=>{
      const targets=[];const radius=s.radius||0;
      for(const m of map.monsters){if(m.hp<=0)continue;const d=cheb(m.x,m.y,wx,wy);if((radius&&d<=radius)||(!radius&&m.x===wx&&m.y===wy))targets.push(m)}
      if(s.effect==='Lightning'&&s.line){for(const m of map.monsters){if(m.hp<=0||targets.includes(m))continue;if(pointNearLine(m.x+.5,m.y+.5,G.p.x+.5,G.p.y+.5,wx+.5,wy+.5,.38))targets.push(m)}}
      spawnVfx('burst',wx,wy,null,null,col,'',{radius:radius?1.65:1});
      if(!targets.length)log(s.name+' strikes '+td(mget(map,wx,wy)).name.toLowerCase()+'.','ice');
      for(const m of targets){const dmg=roll(s.dice[0],s.dice[1],G.p.lvl);m.hp-=dmg;m.alert=30;spawnVfx('float',m.x,m.y,null,null,'#fff','-'+dmg);log(s.name+' hits the '+MON[m.key].name+' for '+dmg+'.',m.hp<=0?'good':'ice');if(m.hp<=0)killMon(m)}
      afterPlayerAct(false);
    },travel);return;
  }
  if(!map.explored[idx]||!walk(map,wx,wy)||monAt(map,wx,wy)){log('You cannot arrive there.','dim');return;}
  G.p.mp-=s.mp;cancelTarget();if(window.AudioEngine)AudioEngine.sfx('teleport');if(window.Presentation)Presentation.pulse('spell');const tx0=G.p.x,ty0=G.p.y;spawnVfx('burst',tx0,ty0,null,null,fxColor('Movement'));G.p.x=wx;G.p.y=wy;snapView();spawnVfx('burst',wx,wy,null,null,fxColor('Movement'));log('You step through the veil.','ice');afterPlayerAct(false);
}
function pointNearLine(px,py,x1,y1,x2,y2,tol){const vx=x2-x1,vy=y2-y1,wx=px-x1,wy=py-y1,c1=vx*wx+vy*wy;if(c1<=0)return Math.hypot(px-x1,py-y1)<=tol;const c2=vx*vx+vy*vy;if(c2<=c1)return Math.hypot(px-x2,py-y2)<=tol;const b=c1/c2;return Math.hypot(px-(x1+b*vx),py-(y1+b*vy))<=tol}
function spellColor(s){return ({Fire:'#ff6b2d',Water:'#62c7ff',Air:'#c7ddff',Earth:'#b89155',Spirit:'#fff1a8',Void:'#ab70ff',Arcane:'#62e4ff'})[s.element]||fxColor(s.school)}
function spellGlyph(s){const e=s.element||s.school,ef=s.effect||s.school;const g=ef==='Burst'?'✹':ef==='Lightning'?'ϟ':ef==='Healing'?'✚':ef==='Ward'?'⬡':ef==='Teleport'?'◇':ef==='Sight'?'◉':ef==='Identify'?'⌘':ef==='Haste'?'»':'➤';return g}
function spellIconSvg(s){const c=spellColor(s),g=spellGlyph(s),e=(s.element||s.school).slice(0,1);return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="r"><stop stop-color="#fff"/><stop offset=".35" stop-color="'+c+'"/><stop offset="1" stop-color="#17202b"/></radialGradient></defs><path d="M50 3 84 17 97 50 83 84 50 97 16 83 3 50 17 16Z" fill="#d5c08c" stroke="#70542f" stroke-width="5"/><circle cx="50" cy="50" r="34" fill="url(#r)" stroke="'+c+'" stroke-width="4"/><text x="50" y="61" text-anchor="middle" font-size="38" font-family="serif" fill="#fff">'+g+'</text><text x="77" y="84" text-anchor="middle" font-size="16" font-weight="bold" fill="#38291d">'+e+'</text></svg>'}
function magicMap(r){
  const map=getMap(G.p.mapId);
  for(let y=G.p.y-r;y<=G.p.y+r;y++)for(let x=G.p.x-r;x<=G.p.x+r;x++)
    if(inB(map,x,y))map.explored[y*map.w+x]=1;
}
function showBanner(t){document.getElementById('bannerText').textContent=t;
  document.getElementById('banner').style.display='block';}
function hideBanner(){document.getElementById('banner').style.display='none';}
document.getElementById('bannerCancel').addEventListener('click',cancelTarget);

const panel=document.getElementById('panel'),pBody=document.getElementById('panelBody'),
  pTitle=document.getElementById('panelTitle'),pTabs=document.getElementById('panelTabs');
function openPanel(title){stopPath();panel.classList.remove('spellbook-mode');pTitle.textContent=title;pTabs.classList.add('hidden');
  pTabs.innerHTML='';pBody.innerHTML='';panel.classList.add('show');}
function closePanel(){panel.classList.remove('show','spellbook-mode');updateHud();render();}
document.getElementById('panelClose').addEventListener('click',closePanel);
panel.addEventListener('pointerdown',ev=>{if(ev.target===panel)closePanel();});
function el(html){const d=document.createElement('div');d.innerHTML=html;return d.firstElementChild;}
function btnRow(label,cb,cls){const b=document.createElement('button');
  if(cls)b.className=cls;b.textContent=label;b.addEventListener('click',cb);return b;}

const SLOT_LABEL={weapon:'Weapon',shield:'Shield',body:'Armor',helm:'Helm',boots:'Boots',
  gauntlets:'Gauntlets',belt:'Belt',cloak:'Cloak',ring1:'Ring',ring2:'Ring',amulet:'Amulet'};
function slotFor(it){
  const s=ITEMS[it.key].slot;
  if(s==='ring')return G.p.eq.ring1?(G.p.eq.ring2?'ring1':'ring2'):'ring1';
  return s;
}
function statSummaryHtml(){
  return '<div class="note">Attack '+pAtk()+' · Defense '+pDef()+' · Load '+load()+'/'+capacity()+
    (burdened()?' <span style="color:var(--danger)">burdened</span>':'')+'</div>';
}
function openInv(){
  openPanel('Gear & Goods');
  pBody.appendChild(el(statSummaryHtml()));
  const grid=el('<div class="slotgrid"></div>');
  for(const s in G.p.eq){
    const it=G.p.eq[s];
    const d=el('<div class="slot"><b>'+SLOT_LABEL[s]+'</b>'+(it?itemName(it):'<span style="color:var(--dim)">—</span>')+'</div>');
    if(it)d.addEventListener('click',()=>{
      G.p.eq[s]=null;G.p.inv.push(it);log('You remove '+itemName(it)+'.');openInv();});
    grid.appendChild(d);
  }
  pBody.appendChild(grid);
  pBody.appendChild(el('<div class="note" style="margin-top:8px">Pack — tap an item for actions</div>'));
  if(!G.p.inv.length)pBody.appendChild(el('<div class="note">Your pack is empty.</div>'));
  for(const it of G.p.inv.slice()){
    const b=ITEMS[it.key];
    const r=el('<div class="row"><span class="g">'+(ITEM_GLYPH[b.kind]||'*')+'</span>'+
      '<span class="t">'+itemName(it,true)+'<small>'+b.kind+' · '+itemWt(it)+' wt'+
      (isMagic(it)&&itemIded(it)?' · magical':'')+'</small></span></div>');
    r.addEventListener('click',()=>itemActions(it));
    pBody.appendChild(r);
  }
}
function removeFromInv(it,all){
  if(it.qty>1&&!all){it.qty--;return Object.assign({},it,{u:UID++,qty:1});}
  G.p.inv.splice(G.p.inv.indexOf(it),1);return it;
}
function itemActions(it){
  const b=ITEMS[it.key];
  openPanel(itemName(it));
  const info=[];
  if(b.kind==='weapon')info.push('Damage '+b.dn+'d'+b.ds+(itemBonus(it,'dmg')?'+'+itemBonus(it,'dmg'):''));
  if(itemBonus(it,'def'))info.push('Defense +'+itemBonus(it,'def'));
  if(itemBonus(it,'atk'))info.push('Attack +'+itemBonus(it,'atk'));
  for(const s of ['st','dx','spd','res'])if(itemBonus(it,s))info.push(s+' +'+itemBonus(it,s));
  if(b.kind==='pack')info.push('+'+b.cap+' carry capacity (works from pack)');
  if(!itemIded(it))info.push('Unidentified — a sage or spell may reveal it.');
  pBody.appendChild(el('<div class="note">'+(info.join(' · ')||b.kind)+' · weight '+b.wt+'</div>'));
  const acts=el('<div class="actions"></div>');
  if(b.slot)acts.appendChild(btnRow('Equip',()=>{
    const s=slotFor(it);
    const one=removeFromInv(it);
    if(G.p.eq[s])G.p.inv.push(G.p.eq[s]);
    G.p.eq[s]=one;one.kn=true;
    log('You wield '+itemName(one)+'.');openInv();},'primary'));
  if(b.kind==='potion')acts.appendChild(btnRow('Drink',()=>{quaff(it);},'primary'));
  if(b.kind==='scroll')acts.appendChild(btnRow('Read',()=>{readScroll(it);},'primary'));
  if(b.kind==='book')acts.appendChild(btnRow('Study',()=>{studyBook(it);},'primary'));
  acts.appendChild(btnRow('Drop',()=>{
    const one=removeFromInv(it,true);
    getMap(G.p.mapId).items.push({x:G.p.x,y:G.p.y,it:one});
    log('You drop '+itemName(one,true)+'.');openInv();}));
  acts.appendChild(btnRow('Back',()=>openInv()));
  pBody.appendChild(acts);
}
function quaff(it){
  const b=ITEMS[it.key];const p=G.p;
  removeFromInv(it);G.ided[it.key]=true;closePanel();
  if(b.heal){const h=roll(b.heal[0],b.heal[1],b.heal[2]);p.hp=Math.min(p.hpMax,p.hp+h);
    log('You drink — '+h+' healed. (It was a '+b.name+'.)','good');}
  else if(b.mana){const h=roll(b.mana[0],b.mana[1],b.mana[2]);p.mp=Math.min(p.mpMax,p.mp+h);
    log('Cool light floods your veins — '+h+' mana. ('+b.name+')','ice');}
  else if(b.hasteT){p.fx.haste=b.hasteT;log('Your heart races! ('+b.name+')','ice');}
  afterPlayerAct(false);
}
function readScroll(it){
  const b=ITEMS[it.key];
  removeFromInv(it);G.ided[it.key]=true;closePanel();
  if(b.ident){log('It is a scroll of identify.','ice');openIdentify('scroll');return;}
  if(b.tele){log('The runes flare! ('+b.name+')','ice');randomBlink(getMap(G.p.mapId),25);}
  if(b.mapping){magicMap(20);log('Lines of the land burn into memory. ('+b.name+')','ice');}
  afterPlayerAct(false);
}
function studyBook(it){
  removeFromInv(it);closePanel();
  const un=SPELL_ORDER.filter(s=>!G.p.spells.includes(s));
  if(!un.length){log('The book holds nothing new for you.','dim');}
  else{const s=pick(un);G.p.spells.push(s);
    log('The pages whisper: you learn '+SPELLS[s].name+'!','gold');}
  afterPlayerAct(false);
}
function openIdentify(src){
  openPanel('Identify what?');
  const cands=[...G.p.inv,...Object.values(G.p.eq).filter(Boolean)].filter(i=>!itemIded(i));
  if(!cands.length){pBody.appendChild(el('<div class="note">Nothing needs identifying.</div>'));return;}
  for(const it of cands){
    const r=el('<div class="row"><span class="g">'+(ITEM_GLYPH[ITEMS[it.key].kind]||'*')+'</span>'+
      '<span class="t">'+itemName(it,true)+'</span></div>');
    r.addEventListener('click',()=>{
      if(src==='spell'){if(G.p.mp<SPELLS.ident.mp){log('Not enough mana.','dim');return;}G.p.mp-=SPELLS.ident.mp;}
      G.ided[it.key]=true;it.kn=true;
      log('It is '+itemName(it,true)+'.','gold');closePanel();afterPlayerAct(false);});
    pBody.appendChild(r);
  }
}
function openPickup(){
  const map=getMap(G.p.mapId);
  const here=itemsAt(map,G.p.x,G.p.y);
  if(!here.length){log('Nothing here to take.','dim');return;}
  openPanel('On the ground');
  for(const e of here){
    if(!e.it)continue;
    const r=el('<div class="row"><span class="g">'+(ITEM_GLYPH[ITEMS[e.it.key].kind]||'*')+'</span>'+
      '<span class="t">'+itemName(e.it,true)+'<small>'+itemWt(e.it)+' wt</small></span><span class="p">take</span></div>');
    r.addEventListener('click',()=>{
      map.items.splice(map.items.indexOf(e),1);
      addToInv(e.it);log('You take '+itemName(e.it,true)+'.');
      if(itemsAt(map,G.p.x,G.p.y).length)openPickup();else{closePanel();afterPlayerAct(false);}
    });
    pBody.appendChild(r);
  }
  const acts=el('<div class="actions"></div>');
  acts.appendChild(btnRow('Take all',()=>{
    for(const e of here.slice()){if(!e.it)continue;
      map.items.splice(map.items.indexOf(e),1);addToInv(e.it);}
    log('You gather everything.');closePanel();afterPlayerAct(false);},'primary'));
  pBody.appendChild(acts);
}
function addToInv(it){
  const b=ITEMS[it.key];
  if((b.kind==='potion'||b.kind==='scroll')&&!isMagic(it)){
    const ex=G.p.inv.find(q=>q.key===it.key&&!isMagic(q));
    if(ex){ex.qty+=it.qty;return;}
  }
  G.p.inv.push(it);
  if(burdened())log('You strain under the weight.','dim');
}
function openSpells(){
  openPanel('Spellbook');panel.classList.add('spellbook-mode');
  const known=[...SPELL_ORDER,...G.p.spells.filter(x=>!SPELL_ORDER.includes(x))].filter((id,i,a)=>G.p.spells.includes(id)&&SPELLS[id]&&a.indexOf(id)===i);
  const byElement={};for(const id of known){const s=SPELLS[id],k=s.element||s.school;(byElement[k]||(byElement[k]=[])).push([id,s])}
  const elements=Object.keys(byElement);const initial=elements[0]||'Arcane';
  const book=el('<div class="spell-tome"><div class="tome-ribbon"><b>'+G.p.mp+'</b><small>/ '+G.p.mpMax+' mana</small></div><div class="tome-pages"><section class="tome-page tome-left"><div class="tome-school"></div><div class="tome-description">Select a spell, then point directly at the world. Attack magic may be fired at creatures, floors, doors, or walls.</div><div class="tome-grid left-grid"></div></section><div class="tome-gutter"></div><section class="tome-page tome-right"><div class="tome-grid right-grid"></div></section></div><nav class="tome-tabs"></nav></div>');
  pBody.appendChild(book);
  const tabs=book.querySelector('.tome-tabs');
  function showElement(element){book.dataset.element=element;book.querySelector('.tome-school').innerHTML='<span class="school-seal">'+spellIconSvg({element,effect:'Sight',school:element})+'</span><h3>'+element+' Magic</h3>';const list=byElement[element]||[];const half=Math.ceil(list.length/2);for(const [node,part] of [[book.querySelector('.left-grid'),list.slice(0,half)],[book.querySelector('.right-grid'),list.slice(half)]]){node.innerHTML='';for(const [id,s] of part){const b=el('<button class="tome-spell"><span class="tome-icon">'+spellIconSvg(s)+'</span><span class="tome-name">'+s.name+'</span><small>'+s.mp+' mana · '+(s.effect||s.school)+'</small><em>'+s.desc+'</em></button>');if(G.p.mp<s.mp)b.disabled=true;b.addEventListener('click',()=>castSpell(id));node.appendChild(b)}}tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.element===element))}
  for(const element of elements){const b=el('<button data-element="'+element+'"><span>'+spellGlyph({element,effect:element==='Fire'?'Burst':'Bolt'})+'</span>'+element+'</button>');b.addEventListener('click',()=>showElement(element));tabs.appendChild(b)}
  showElement(initial);
}
function openChar(){
  openPanel('Hero');
  const p=G.p;
  const rows=[['Species',p.species||'Human'],['Culture',p.culture||'Unrecorded'],['Class',p.className||'Adventurer'],['Background',p.backgroundName||'Wanderer'],['Faith',p.religion||'Unaligned'],['Level',p.lvl+' ('+p.xp+'/'+xpNeed(p.lvl)+' xp)'],['Renown',window.RealmCampaign?.state?.renown||0],['Gold',p.gold],['Attack',pAtk()],['Defense',pDef()],['Load',load()+'/'+capacity()],['Kills',p.kills],['Turn',G.turn]];
  for(const [k,v] of rows)pBody.appendChild(el('<div class="statline"><span>'+k+'</span><b>'+v+'</b></div>'));
  pBody.appendChild(el('<div class="note" style="margin-top:8px">Attributes'+(p.pts?' — <span style="color:var(--gold)">'+p.pts+' point'+(p.pts>1?'s':'')+' to spend</span>':'')+'</div>'));
  for(const s of ['st','dx','co','iq']){
    const names={st:'Strength',dx:'Dexterity',co:'Constitution',iq:'Intelligence'};
    const line=el('<div class="statline"><span>'+names[s]+'</span><b>'+p[s]+(eqBonus(s)?' (+'+eqBonus(s)+')':'')+'</b></div>');
    if(p.pts){
      const b=btnRow('+',()=>{p.pts--;p[s]++;recalcMax(p);openChar();updateHud();},'gold');
      b.style.minHeight='36px';line.appendChild(b);
    }
    pBody.appendChild(line);
  }
  const fx=[];
  for(const k in p.fx)if(p.fx[k]>0)fx.push(k+' ('+p.fx[k]+')');
  if(fx.length)pBody.appendChild(el('<div class="note">Active: '+fx.join(', ')+'</div>'));
}
function openLogPanel(){
  openPanel('Chronicle');
  pBody.innerHTML=G.msgs.slice().reverse().map(m=>'<div class="m '+m[1]+'" style="padding:3px 0">'+m[0]+'</div>').join('');
}

function nearestTown(){
  let best=null,bd=1e9;
  for(const t of G.towns){const d=cheb(t.x,t.y,G.p.x,G.p.y);if(d<bd){bd=d;best=t;}}
  return bd<=7?best:null;
}
function openShop(letter){
  const town=nearestTown();
  if(!town)return;
  if(letter==='T'){openTemple(town);return;}
  if(letter==='S'){openSage(town);return;}
  if(letter==='B'){openBank(town);return;}
  const names={W:'Weaponsmith',A:'Armorer',M:'Magic Shop'};
  const stock=town.stock[letter];
  openPanel(town.name+' — '+names[letter]);
  pTabs.classList.remove('hidden');
  const tabBuy=btnRow('Buy',()=>renderShop(town,letter,'buy'),'on');
  const tabSell=btnRow('Sell',()=>renderShop(town,letter,'sell'));
  pTabs.appendChild(tabBuy);pTabs.appendChild(tabSell);
  renderShop(town,letter,'buy');
}
function renderShop(town,letter,mode){
  const stock=town.stock[letter];
  pTabs.querySelectorAll('button').forEach((b,i)=>{
    b.className=(mode==='buy'?i===0:i===1)?'on':'';});
  pBody.innerHTML='';
  pBody.appendChild(el('<div class="note">Your gold: <span style="color:var(--gold)">'+G.p.gold+'g</span></div>'));
  if(mode==='buy'){
    if(!stock.length)pBody.appendChild(el('<div class="note">Sold out. Trade elsewhere or return richer.</div>'));
    for(const it of stock.slice()){
      const price=itemPrice(it);
      const r=el('<div class="row"><span class="g">'+(ITEM_GLYPH[ITEMS[it.key].kind]||'*')+'</span>'+
        '<span class="t">'+itemName(it,true)+'<small>'+ITEMS[it.key].kind+' · '+itemWt(it)+' wt</small></span>'+
        '<span class="p">'+price+'g</span></div>');
      r.addEventListener('click',()=>{
        if(G.p.gold<price){log('You cannot afford that.','dim');return;}
        G.p.gold-=price;stock.splice(stock.indexOf(it),1);
        addToInv(it);log('Bought '+itemName(it,true)+' for '+price+'g.','gold');
        renderShop(town,letter,'buy');});
      pBody.appendChild(r);
    }
  }else{
    if(!G.p.inv.length)pBody.appendChild(el('<div class="note">Your pack is empty.</div>'));
    for(const it of G.p.inv.slice()){
      const price=Math.max(1,Math.floor(itemPrice(it)*.4));
      const r=el('<div class="row"><span class="g">'+(ITEM_GLYPH[ITEMS[it.key].kind]||'*')+'</span>'+
        '<span class="t">'+itemName(it,true)+'</span><span class="p">+'+price+'g</span></div>');
      r.addEventListener('click',()=>{
        const one=removeFromInv(it);
        G.p.gold+=price;stock.push(one);one.kn=true;
        log('Sold '+itemName(one,true)+' for '+price+'g.','gold');
        renderShop(town,letter,'sell');});
      pBody.appendChild(r);
    }
  }
}
function openTemple(town){
  openPanel(town.name+' — Temple of the Aesir');
  const p=G.p;
  const missing=p.hpMax-p.hp;
  const cost=Math.max(0,Math.ceil(missing*.8));
  pBody.appendChild(el('<div class="note">The priestess studies your wounds. Gold: '+p.gold+'g</div>'));
  const acts=el('<div class="actions"></div>');
  const b=btnRow(missing?('Heal all wounds — '+cost+'g'):'You are whole already',()=>{
    if(!missing)return;
    if(p.gold<cost){log('The temple asks more than you carry.','dim');return;}
    p.gold-=cost;p.hp=p.hpMax;log('Warm light knits your flesh.','good');closePanel();updateHud();
  },'primary');
  acts.appendChild(b);
  pBody.appendChild(acts);
}
function openSage(town){
  openPanel(town.name+' — Sage');
  pBody.appendChild(el('<div class="note">"Bring me mysteries." Identification: 25g each. Gold: '+G.p.gold+'g</div>'));
  const cands=[...G.p.inv,...Object.values(G.p.eq).filter(Boolean)].filter(i=>!itemIded(i));
  if(!cands.length){pBody.appendChild(el('<div class="note">Nothing you carry puzzles the sage.</div>'));return;}
  for(const it of cands){
    const r=el('<div class="row"><span class="g">'+(ITEM_GLYPH[ITEMS[it.key].kind]||'*')+'</span>'+
      '<span class="t">'+itemName(it,true)+'</span><span class="p">25g</span></div>');
    r.addEventListener('click',()=>{
      if(G.p.gold<25){log('You cannot afford the sage\'s fee.','dim');return;}
      G.p.gold-=25;G.ided[it.key]=true;it.kn=true;
      log('The sage nods: it is '+itemName(it,true)+'.','gold');
      openSage(town);});
    pBody.appendChild(r);
  }
}
function openBank(town){
  openPanel(town.name+' — Storage Vault');
  pBody.appendChild(el('<div class="note">Items stored here are safe, weightless, and shared between all vaults.</div>'));
  pBody.appendChild(el('<div class="note" style="color:var(--ice)">In the vault — tap to withdraw</div>'));
  if(!G.bank.length)pBody.appendChild(el('<div class="note">The vault is empty.</div>'));
  for(const it of G.bank.slice()){
    const r=el('<div class="row"><span class="g">'+(ITEM_GLYPH[ITEMS[it.key].kind]||'*')+'</span>'+
      '<span class="t">'+itemName(it,true)+'</span><span class="p">withdraw</span></div>');
    r.addEventListener('click',()=>{
      G.bank.splice(G.bank.indexOf(it),1);addToInv(it);
      log('You withdraw '+itemName(it,true)+'.');openBank(town);});
    pBody.appendChild(r);
  }
  pBody.appendChild(el('<div class="note" style="color:var(--ice);margin-top:8px">In your pack — tap to deposit</div>'));
  if(!G.p.inv.length)pBody.appendChild(el('<div class="note">Your pack is empty.</div>'));
  for(const it of G.p.inv.slice()){
    const r=el('<div class="row"><span class="g">'+(ITEM_GLYPH[ITEMS[it.key].kind]||'*')+'</span>'+
      '<span class="t">'+itemName(it,true)+'</span><span class="p">deposit</span></div>');
    r.addEventListener('click',()=>{
      const one=removeFromInv(it,true);
      G.bank.push(one);log('You store '+itemName(one,true)+'.');openBank(town);});
    pBody.appendChild(r);
  }
}

function openMapPanel(){
  openPanel('Map');
  const map=getMap(G.p.mapId);
  const c=document.createElement('canvas');
  c.id='mapCv';c.width=map.w;c.height=map.h;
  pBody.appendChild(c);
  pBody.appendChild(el('<div class="note">'+(map.kind==='world'
    ?'The known world. Towns glow gold; dungeon mouths glow orange; you are the white point.'
    :'This level of the delve. Stairs glow gold; you are the white point.')+'</div>'));
  const ctx=c.getContext('2d');
  ctx.fillStyle='#05080f';ctx.fillRect(0,0,c.width,c.height);
  const img=ctx.createImageData(map.w,map.h);
  for(let i=0;i<map.w*map.h;i++){
    if(!map.explored[i])continue;
    const t=TDEF[map.tiles[i]];
    let hex=t.fg;
    if(t.key==='TFLOOR'||t.key.startsWith('SHOP')||t.key==='TWALL')hex='#e8c76a';
    if(t.key==='DENT')hex='#ff9a3a';
    if(t.key==='SDOWN'||t.key==='SUP')hex='#e8c76a';
    const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
    img.data[i*4]=r;img.data[i*4+1]=g;img.data[i*4+2]=b;img.data[i*4+3]=255;
  }
  ctx.putImageData(img,0,0);
  ctx.fillStyle='#ffffff';
  ctx.fillRect(G.p.x-1,G.p.y-1,3,3);
}
function openMenu(){
  openPanel('Menu');
  const acts=el('<div class="actions" style="flex-direction:column"></div>');
  acts.appendChild(btnRow('💾 Save now',()=>{saveGame(false);closePanel();},'primary'));
  acts.appendChild(btnRow('🌍 Living World',()=>window.RealmSystems.openHub(),'primary'));
  acts.appendChild(btnRow('❓ How to play',()=>openHelp()));
  acts.appendChild(btnRow('🌱 Abandon & start new saga',()=>{
    if(confirm('Abandon this hero and start over?')){localStorage.removeItem('realm_save');location.reload();}
  }));
  pBody.appendChild(acts);
  pBody.appendChild(el('<div class="note" style="margin-top:10px">Legends of the Realm. '+
    'World seed: <b>'+G.seed+'</b>. Your choices alter the Realm. Death is permanent.</div>'));
}
function openHelp(){
  openPanel('How to play');
  pBody.innerHTML=[
    '<b style="color:var(--ice)">Moving</b>',
    'Tap any explored tile to walk there; tap an adjacent monster to attack. Tap yourself to pick up, enter a dungeon, or use stairs. The ⌖ Pad button shows an 8-way d-pad. Keyboard: arrows / WASD / numpad, 5 or . to wait, g get, i gear, p spells, c hero, m map, &gt; and &lt; stairs.',
    '<b style="color:var(--ice)">Fighting & magic</b>',
    'Everything is turn-based: the world moves only when you do. Cast attack spells from the Spellbook, then tap a visible target. Shield, Haste and Resist buy time; Phase Door and Teleport buy distance.',
    '<b style="color:var(--ice)">The world</b>',
    'Danger varies by region, road security, weather and faction activity. Named landmarks have coherent architecture, inhabitants and histories.',
    '<b style="color:var(--ice)">Towns</b>',
    'Step on a lettered building: W weapons, A armor, M magic wares, T temple healing, S sage identification, B a shared storage vault.',
    '<b style="color:var(--ice)">Death</b>',
    'Death is permanent — but the world seed survives, so you may try the same world again.',
  ].map(s=>'<div style="padding:4px 0;font-size:13px">'+s+'</div>').join('');
}
function showGameOver(){
  openPanel('The Saga Ends');
  pBody.appendChild(el('<div style="text-align:center;padding:12px 0;font-size:16px;color:var(--danger)">'+
    G.p.name+' — '+(G.cause||'slain')+'</div>'));
  pBody.appendChild(el('<div class="note" style="text-align:center">Level '+G.p.lvl+' · '+G.p.kills+
    ' kills · '+G.turn+' turns · seed "'+G.seed+'"</div>'));
  const acts=el('<div class="actions"></div>');
  acts.appendChild(btnRow('↻ Same world, new hero',()=>{
    localStorage.removeItem('realm_save');
    sessionStorage.setItem('realm_seed',G.seed);location.reload();},'primary'));
  acts.appendChild(btnRow('🌱 New world',()=>{
    localStorage.removeItem('realm_save');sessionStorage.removeItem('realm_seed');location.reload();}));
  pBody.appendChild(acts);
  localStorage.removeItem('realm_save');
}
function showVictory(){
  openPanel('Victory');
  pBody.appendChild(el('<div style="text-align:center;padding:12px 0;font-size:17px;color:var(--gold)">'+
    'Surt falls, and the north wind goes quiet.</div>'));
  pBody.appendChild(el('<div class="note" style="text-align:center">'+G.p.name+' · level '+G.p.lvl+' · '+
    G.p.kills+' kills · '+G.turn+' turns · seed "'+G.seed+'"</div>'));
  pBody.appendChild(el('<div class="note" style="text-align:center">The saga is won. You may keep wandering the world you saved.</div>'));
  const acts=el('<div class="actions"></div>');
  acts.appendChild(btnRow('Keep exploring',()=>closePanel(),'primary'));
  pBody.appendChild(acts);
}

function rleEnc(u8){
  const out=[];let i=0;
  while(i<u8.length){let v=u8[i],n=1;
    while(i+n<u8.length&&u8[i+n]===v&&n<65000)n++;
    out.push(n,v);i+=n;}
  return out;
}
function rleDec(arr,len){
  const u8=new Uint8Array(len);let p=0;
  for(let i=0;i<arr.length;i+=2){
    const n=arr[i],v=arr[i+1];
    u8.fill(v,p,p+n);p+=n;}
  return u8;
}
function saveGame(auto){
  if(!G||G.over)return;
  const mapsOut={};
  for(const id in G.maps){
    const m=G.maps[id];
    mapsOut[id]={mods:m.mods,explored:rleEnc(m.explored),
      monsters:m.monsters,items:m.items,traps:m.traps};
  }
  const data={v:5,game:'legends-of-the-realm',seed:G.seed,turn:G.turn,uid:UID,p:G.p,ided:G.ided,appear:G.appear,
    upgrade:(window.RealmSystems&&window.RealmSystems.serialize)?window.RealmSystems.serialize():null,
    bank:G.bank,won:G.won,lastBiome:G.lastBiome,
    stocks:G.towns.map(t=>t.stock),maps:mapsOut,msgs:G.msgs.slice(-30)};
  try{localStorage.setItem('realm_save',JSON.stringify(data));
    if(!auto)log('Saga saved.','gold');
  }catch(e){log('Could not save (storage full?).','bad');}
}
function buildWorldFromSeed(seed){
  
  G.seed=seed;G.seedN=hashStr(seed);
  R=mulberry32(G.seedN^0x9e3779b9);
  
  G.appear={};
  const pots=POT_APPEAR.slice(),scrs=SCR_APPEAR.slice();
  for(const k in ITEMS){
    if(ITEMS[k].kind==='potion')G.appear[k]=pots.splice(Math.floor(rf()*pots.length),1)[0];
    if(ITEMS[k].kind==='scroll')G.appear[k]=scrs.splice(Math.floor(rf()*scrs.length),1)[0];
  }
  getMap('world');
}
function freshG(){
  return {seed:'',seedN:0,turn:0,p:null,maps:{},dungeons:[],towns:[],bank:[],
    appear:{},ided:{},msgs:[],won:false,over:false,lastBiome:null,
    targeting:null,tCursor:null,hasteFlip:false,start:null};
}
function startGame(name,seed,stats){
  G=freshG();if(window.RealmSystems?.S)window.RealmSystems.S.backgroundApplied=false;
  buildWorldFromSeed(seed);
  UID=1000;
  const p=newPlayer(name,stats.st,stats.dx,stats.co,stats.iq);
  G.p=p;recalcMax(p);p.hp=p.hpMax;p.mp=p.mpMax;
  p.x=G.start.x;p.y=G.start.y;
  const sw=makeItem('ssword');sw.kn=true;p.eq.weapon=sw;
  const la=makeItem('larmor');la.kn=true;p.eq.body=la;
  p.inv.push(makeItem('p_heal',{qty:2}),makeItem('spack'));
  G.ided.p_heal=true;
  if(window.RealmCreation&&window.RealmCreation.applyToPlayer)window.RealmCreation.applyToPlayer(p);
  if(window.RealmSystems&&window.RealmSystems.applyBackground)window.RealmSystems.applyBackground();
  R=mulberry32((Date.now()&0xffffffff)>>>0);
  beginPlay();
  const home=p.culture||'the Realm';log('Welcome, '+p.name+'. Your journey begins in '+home+'.','gold');
  log('Roads, factions and old powers will respond to what you do. (☰ → Guide)','ice');
  saveGame(true);
}
function loadGame(){
  let data;
  try{data=JSON.parse(localStorage.getItem('realm_save'));}catch(e){data=null;}
  if(!data){log('No saved saga found.','dim');return false;}
  G=freshG();
  buildWorldFromSeed(data.seed);
  UID=data.uid;
  G.turn=data.turn;G.p=data.p;G.ided=data.ided;G.appear=data.appear;
  G.bank=data.bank||[];G.won=!!data.won;G.lastBiome=data.lastBiome;
  G.msgs=data.msgs||[];
  if(window.RealmSystems&&window.RealmSystems.load)window.RealmSystems.load(data.upgrade||null);
  if(window.RealmSystems?.S?.craftedSpells)for(const x of window.RealmSystems.S.craftedSpells){if(x&&x.id&&x.def)SPELLS[x.id]=x.def;}
  data.stocks.forEach((s,i)=>{if(G.towns[i])G.towns[i].stock=s;});
  for(const id in data.maps){
    const saved=data.maps[id];
    const m=getMap(id); 
    for(const [idx,t] of saved.mods){m.tiles[idx]=t;}
    m.mods=saved.mods;
    m.explored=rleDec(saved.explored,m.w*m.h);
    m.monsters=saved.monsters;m.items=saved.items;m.traps=saved.traps;
  }
  R=mulberry32((Date.now()&0xffffffff)>>>0);
  beginPlay();
  log('The saga resumes. (turn '+G.turn+')','gold');
  return true;
}
function beginPlay(){
  document.getElementById('title').style.display='none';
  snapView();resizeCv();computeFov();render();updateHud();startLoop();
  const lg=document.getElementById('log');lg.innerHTML='';
  if(G.msgs.length){const keep=G.msgs.slice(-3);G.msgs=[];for(const m of keep)log(m[0],m[1]);}
}

function initTitle(){
  const stats={st:10,dx:10,co:10,iq:10};let pts=10;
  const box=document.getElementById('statAlloc');
  const ptsEl=document.getElementById('ptsLeft');
  const names={st:'Strength',dx:'Dexterity',co:'Constitution',iq:'Intelligence'};
  function draw(){
    ptsEl.textContent=pts;box.innerHTML='';
    for(const k in stats){
      const row=el('<div class="statrow"><span>'+names[k]+'</span></div>');
      const minus=btnRow('−',()=>{if(stats[k]>8){stats[k]--;pts++;draw();}});
      const val=el('<b>'+stats[k]+'</b>');
      const plus=btnRow('+',()=>{if(pts>0&&stats[k]<16){stats[k]++;pts--;draw();}});
      row.appendChild(minus);row.appendChild(val);row.appendChild(plus);
      box.appendChild(row);
    }
  }
  draw();
  const savedSeed=sessionStorage.getItem('realm_seed');
  if(savedSeed)document.getElementById('tSeed').value=savedSeed;
  if(localStorage.getItem('realm_save'))document.getElementById('tLoad').classList.remove('hidden');
  document.getElementById('tStart').addEventListener('click',()=>{
    const name=(document.getElementById('tName').value.trim()||'Wanderer').slice(0,16);
    let seed=document.getElementById('tSeed').value.trim();
    if(!seed)seed=Math.random().toString(36).slice(2,10);
    sessionStorage.removeItem('realm_seed');
    if(localStorage.getItem('realm_save')&&!confirm('Begin a new journey? Your current autosave will be replaced when the new journey begins.'))return;
    startGame(name,seed,stats);
  });
  document.getElementById('tLoad').addEventListener('click',()=>{loadGame();});
}

window.RealmGame={
  get G(){return G;}, get ITEMS(){return ITEMS;}, get SPELLS(){return SPELLS;}, get MON(){return MON;},
  makeItem, itemName, itemBonus, itemPrice, itemWt, isMagic, recalcMax, eqBonus, pAtk, pDef,
  capacity, load, gainXp, afterPlayerAct, getMap, mget, biomeGroup, td, cheb, ri, rf, pick, roll,
  log, openPanel, closePanel, btnRow, el, get pBody(){return pBody;}, saveGame, updateHud, startGame
};

initTitle();
