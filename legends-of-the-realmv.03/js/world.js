(function(){
'use strict';
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function canvas(w=160,h=100){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function data(c){return c.toDataURL('image/png')}
function dungeon(seed,theme='barrow'){
 const R=rng(hash(seed+'|'+theme)),c=canvas(192,112),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const pal={ice:['#071522','#16425d','#79cbe8','#d9f5ff'],fire:['#160c0a','#4b1d14','#b74a20','#ffbd5a'],crypt:['#100d17','#342b48','#756d8e','#c9c2dd'],forest:['#07150d','#183c24','#3f7950','#a1c98d'],mine:['#110f0d','#3f342d','#88705b','#d3ad78']}[theme]||['#0d111a','#26334b','#647493','#c4d0df'];
 g.fillStyle=pal[0];g.fillRect(0,0,c.width,c.height);
 const horizon=45+Math.floor(R()*15);g.fillStyle=pal[1];g.fillRect(0,horizon,c.width,c.height-horizon);
 for(let i=0;i<18;i++){const x=Math.floor(R()*192),w=8+Math.floor(R()*24),h=12+Math.floor(R()*35);g.fillStyle=i%3===0?pal[2]:pal[1];g.fillRect(x,horizon-h,w,h)}
 g.fillStyle='#05070b';const doorX=76+Math.floor(R()*34);g.fillRect(doorX,48,40,64);g.fillStyle=pal[2];g.fillRect(doorX+4,52,32,4);g.fillRect(doorX+4,52,4,60);g.fillRect(doorX+32,52,4,60);
 for(let y=0;y<112;y+=4){g.fillStyle='rgba(255,255,255,'+(0.01+R()*.04)+')';g.fillRect(0,y,192,1)}
 for(let i=0;i<45;i++){g.fillStyle=R()>.7?pal[3]:pal[2];g.globalAlpha=.15+R()*.35;g.fillRect(Math.floor(R()*192),Math.floor(R()*112),1+Math.floor(R()*3),1+Math.floor(R()*3))}g.globalAlpha=1;
 return data(c)
}
function legendary(seed,type='weapon',element='Frost'){
 const R=rng(hash(seed+'|'+type+'|'+element)),c=canvas(96,96),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const colors={Fire:['#6b1a0c','#e24c1d','#ffd06a'],Frost:['#1b5270','#7fd5ef','#e8fbff'],Storm:['#3c3477','#9b8ff2','#f2ecff'],Shadow:['#281436','#8a42bd','#e2b1ff'],Radiance:['#85671a','#f0cc54','#fff5b6'],Nature:['#24542a','#6aa35d','#d4efad']}[element]||['#46566d','#a8b4c7','#f4f6f8'];
 const bg=g.createRadialGradient(48,48,4,48,48,48);bg.addColorStop(0,colors[1]);bg.addColorStop(.5,colors[0]);bg.addColorStop(1,'#080b11');g.fillStyle=bg;g.fillRect(0,0,96,96);
 g.strokeStyle=colors[2];g.lineWidth=2;g.globalAlpha=.6;for(let i=0;i<3;i++){g.beginPath();g.arc(48,48,25+i*6,R()*3,R()*3+4.5);g.stroke()}g.globalAlpha=1;
 if(type==='armor'){
   g.fillStyle='#202936';g.fillRect(24,18,48,58);g.fillStyle=colors[1];g.fillRect(28,22,40,48);g.fillStyle=colors[2];g.fillRect(32,25,32,7);g.fillRect(42,32,12,34);g.fillStyle=colors[0];g.fillRect(28,45,40,5);g.fillRect(20,28,10,30);g.fillRect(66,28,10,30);
 }else{
   g.save();g.translate(48,48);g.rotate(-.72);g.fillStyle='#3b2a1a';g.fillRect(-5,14,10,32);g.fillStyle=colors[2];g.fillRect(-17,8,34,8);g.fillStyle='#eef4fa';g.fillRect(-5,-37,10,49);g.fillStyle=colors[1];g.fillRect(-2,-34,4,43);g.restore();
 }
 for(let i=0;i<18;i++){g.fillStyle=colors[2];g.globalAlpha=.3+R()*.7;const x=8+R()*80,y=8+R()*80;g.fillRect(x,y,1+R()*2,1+R()*2)}g.globalAlpha=1;
 return data(c)
}
function spell(seed,element='Frost',shape='Bolt'){
 const R=rng(hash(seed+'|'+element+'|'+shape)),c=canvas(72,72),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const colors={Fire:['#ff5a25','#ffc45c'],Frost:['#65cbed','#e9fbff'],Storm:['#9586f5','#f5f0ff'],Shadow:['#944bd1','#edcaff'],Radiance:['#f1cf54','#fff8c4'],Nature:['#62a759','#d9efb6']}[element]||['#7fc8ed','#eefaff'];
 g.fillStyle='#090d16';g.fillRect(0,0,72,72);g.translate(36,36);g.strokeStyle=colors[0];g.fillStyle=colors[1];g.shadowColor=colors[0];g.shadowBlur=10;
 const n=shape==='Nova'?12:shape==='Beam'?6:shape==='Ward'?8:5;
 g.lineWidth=3;g.beginPath();for(let i=0;i<n;i++){const a=i/n*Math.PI*2-Math.PI/2,r=i%2?14:27,x=Math.cos(a)*r,y=Math.sin(a)*r;i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.stroke();
 g.beginPath();g.arc(0,0,8,0,Math.PI*2);g.fill();for(let i=0;i<10;i++){g.globalAlpha=.3+R()*.7;g.fillRect(-30+R()*60,-30+R()*60,2,2)}g.globalAlpha=1;return data(c)
}
window.AdvancedArt={dungeon,legendary,spell};
})();

(function(){
'use strict';
const U=window.RealmSystems;if(!U)return;
const A=()=>window.RealmGame, S=U.S;
S.advanced=S.advanced||{version:1,runes:['Frost','Bolt'],legendaries:[],factions:[],npcs:[],events:[],dungeonLore:{},discoveries:[],worldAge:0,lastDay:0};
const X=S.advanced;
function H(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function seeded(n){let a=n>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function pick(R,a){return a[Math.floor(R()*a.length)]}
function card(title,body,img){const d=document.createElement('div');d.className='myth-card';if(img){const im=document.createElement('img');im.src=img;im.className='myth-art';d.appendChild(im)}const t=document.createElement('div');t.className='myth-copy';t.innerHTML='<h3>'+H(title)+'</h3>'+body;d.appendChild(t);return d}
function init(){const a=A();if(!a||!a.G)return;const R=seeded(hash(a.G.seed+'|mythic'));
 if(!X.factions.length){const names=['The Raven Compact','Wardens of Rime','Ember Crown','Green Mantle','Free Caravans'];const aims=['secure the old roads','contain northern magic','seize volcanic relics','protect the deep wilds','keep trade independent'];for(let i=0;i<5;i++)X.factions.push({name:names[i],power:35+Math.floor(R()*40),favor:0,aim:aims[i],territory:1+Math.floor(R()*3)})}
 if(!X.npcs.length){const first=['Yrsa','Hakon','Edda','Torvi','Sven','Runa','Ketil','Siv','Orm','Freja'],jobs=['smith','hunter','scribe','healer','guard','fisher','trader','rune-worker'];for(let i=0;i<24;i++)X.npcs.push({name:pick(R,first)+' '+String.fromCharCode(65+i),job:pick(R,jobs),village:i%Math.max(1,S.villages.length),trust:Math.floor(R()*25),schedule:['work','travel','tavern','sleep'],memory:[]})}
 for(const d of a.G.dungeons){if(!X.dungeonLore[d.id]){const group=['crypt','ice','forest','mine','fire'][d.id%5],past=pick(R,['a king’s failed refuge','a monastery consumed by silence','a mine that cut into an older world','a prison for something without a name','a city abandoned during the Long Winter']);X.dungeonLore[d.id]={theme:group,title:d.name,history:past,trait:pick(R,['echoing halls','unstable floors','rune-locked chambers','predator nests','living frost']),art:AdvancedArt.dungeon(a.G.seed+'|'+d.id,group)}}}
}
function button(label,fn,cls){return A().btnRow(label,fn,cls)}
function openMythic(){init();const a=A();a.openPanel('Mythic World');const grid=document.createElement('div');grid.className='myth-grid';[
 ['✦ Rune Spell Forge',openRuneForge],['⚔ Legendary Forge',openLegendaryForge],['🏰 Dungeon Atlas',openDungeons],['♟ Factions',openFactions],['👥 Living NPCs',openNPCs],['🌌 World Events',openEvents],['📖 Story Threads',openStories],['⚙ Settings',openSettings]
 ].forEach(([n,f])=>grid.appendChild(button(n,f)));a.pBody.appendChild(grid);a.pBody.appendChild(card('Persistent sandbox','The world now tracks factions, named residents, dungeon histories, legendary artifacts and simulation-driven story events. These systems are saved with the existing saga.'))}
function openRuneForge(){const a=A();a.openPanel('Rune Spell Forge');const elements=['Fire','Frost','Storm','Shadow','Radiance','Nature'],shapes=['Bolt','Beam','Nova','Ward'],mods=['Piercing','Lingering','Efficient','Violent','Seeking'],tiers=[['Lesser',1],['Greater',2],['Master',3]];
 const box=document.createElement('div');box.className='rune-forge';box.innerHTML='<label>Spell name</label><input id="rfName" maxlength="28" value="Rime Lance"><div class="forge-cols"><div><label>Element</label><select id="rfElement">'+elements.map(x=>'<option>'+x+'</option>').join('')+'</select></div><div><label>Shape</label><select id="rfShape">'+shapes.map(x=>'<option>'+x+'</option>').join('')+'</select></div></div><div class="forge-cols"><div><label>Modifier</label><select id="rfMod">'+mods.map(x=>'<option>'+x+'</option>').join('')+'</select></div><div><label>Magnitude</label><select id="rfTier">'+tiers.map(x=>'<option value="'+x[1]+'">'+x[0]+'</option>').join('')+'</select></div></div><div id="spellPreview"></div>';
 function preview(){const e=box.querySelector('#rfElement').value,sh=box.querySelector('#rfShape').value,m=box.querySelector('#rfMod').value,p=+box.querySelector('#rfTier').value,name=box.querySelector('#rfName').value||'Unnamed Spell';const mp=2+p*3+(sh==='Nova'?2:0)-(m==='Efficient'?2:0),dice=[1+p+(m==='Violent'?1:0),4+p*2],img=AdvancedArt.spell(name,e,sh);box.querySelector('#spellPreview').innerHTML='<div class="spell-preview"><img src="'+img+'"><div><b>'+H(name)+'</b><small>'+e+' '+sh+' · '+m+'</small><span>'+dice[0]+'d'+dice[1]+' + level · '+mp+' MP</span></div></div>'}
 box.querySelectorAll('input,select').forEach(x=>x.addEventListener('input',preview));preview();box.appendChild(button('Inscribe spell — 4 essence',()=>{if((S.materials.essence||0)<4){a.log('You need 4 essence.','dim');return}S.materials.essence-=4;const e=box.querySelector('#rfElement').value,sh=box.querySelector('#rfShape').value,m=box.querySelector('#rfMod').value,p=+box.querySelector('#rfTier').value,name=(box.querySelector('#rfName').value.trim()||'Unnamed Spell'),id='rune_'+Date.now();const mp=Math.max(1,2+p*3+(sh==='Nova'?2:0)-(m==='Efficient'?2:0));a.SPELLS[id]={name,school:e,mp,tgt:'attack',element:e,effect:sh==='Nova'?'Burst':sh==='Beam'?'Lightning':'Bolt',dice:[1+p+(m==='Violent'?1:0),4+p*2],rng:sh==='Beam'?9:6+p,desc:e+' '+sh+' with '+m.toLowerCase()+' runes.'};a.G.p.spells.push(id);S.craftedSpells.push({id,def:a.SPELLS[id],shape:sh,modifier:m,icon:AdvancedArt.spell(name,e,sh)});X.runes.push(e,sh,m);a.log(name+' is inscribed into your spellbook.','gold');a.saveGame(true);openRuneForge()},'primary'));a.pBody.appendChild(box);
 if(S.craftedSpells.length){a.pBody.appendChild(card('Created grimoire',S.craftedSpells.slice().reverse().map(s=>'<div class="mini-spell"><img src="'+(s.icon||AdvancedArt.spell(s.def.name,s.def.school,s.shape||'Bolt'))+'"><span><b>'+H(s.def.name)+'</b><small>'+H(s.def.desc)+'</small></span></div>').join('')))}
}
function gearList(){const a=A(),out=[];for(const s in a.G.p.eq)if(a.G.p.eq[s])out.push(a.G.p.eq[s]);for(const it of a.G.p.inv)if(['weapon','armor'].includes(a.ITEMS[it.key]?.kind))out.push(it);return out}
function openLegendaryForge(){const a=A();a.openPanel('Legendary Forge');a.pBody.appendChild(card('Soul-forging','Transform an owned weapon or armor into a named world artifact. Cost: 6 essence, 5 ore and 2 hide. The artifact gains history, a generated portrait and a signature power.'));
 for(const it of gearList().slice(0,16)){const base=a.ITEMS[it.key],row=document.createElement('div');row.className='legend-row';const img=document.createElement('img');img.src=window.PixelArt.item(it,56);const text=document.createElement('div');text.innerHTML='<b>'+H(a.itemName(it,true))+'</b><small>'+base.kind+'</small>';row.append(img,text,button('Soul-forge',()=>forgeLegend(it)));a.pBody.appendChild(row)}
}
function forgeLegend(it){const a=A(),cost={essence:6,ore:5,hide:2};for(const k in cost)if((S.materials[k]||0)<cost[k])return a.log('The forge lacks essence, ore or hide.','dim');for(const k in cost)S.materials[k]-=cost[k];const R=seeded(hash(a.G.seed+'|'+it.u+'|legend')),element=pick(R,['Fire','Frost','Storm','Shadow','Radiance','Nature']),first=pick(R,['Dawn','Grief','Wolf','Raven','Winter','Oath','Star','Ash']),last=pick(R,['fang','keeper','song','breaker','ward','brand','heart','edge']),name=first+last;it.uname=name;it.kn=true;it.ux=Object.assign(it.ux||{},basePower(element));const legend={uid:it.u,name,element,type:a.ITEMS[it.key].kind,history:'Forged on Day '+S.day+' from '+a.ITEMS[it.key].name+', '+pick(R,['after a vision beneath the aurora','using ore recovered from a forgotten road','while distant wolves answered the hammer','under a sky crossed by falling fire'])+'.',power:powerName(element),art:AdvancedArt.legendary(name,a.ITEMS[it.key].kind,element)};X.legendaries.push(legend);S.chronicle.push('Day '+S.day+': '+name+' was forged.');a.log(name+' enters the history of the Realm.','gold');a.saveGame(true);showLegend(legend)}
function basePower(e){return {Fire:{dmg:5},Frost:{def:3,res:1},Storm:{atk:3,spd:1},Shadow:{dx:3},Radiance:{def:2,st:2},Nature:{st:2,res:2}}[e]}
function powerName(e){return {Fire:'Cinder Wake',Frost:'Winter Aegis',Storm:'Thunder Step',Shadow:'Veiled Edge',Radiance:'Dawn Oath',Nature:'Old Growth'}[e]}
function showLegend(l){const a=A();a.openPanel(l.name);a.pBody.appendChild(card(l.name,'<b>'+l.element+' artifact · '+l.power+'</b><p>'+H(l.history)+'</p>',l.art))}
function openDungeons(){init();const a=A();a.openPanel('Dungeon Atlas');for(const d of a.G.dungeons){const l=X.dungeonLore[d.id];const c=card(l.title,'Tier '+d.tier+' · depth '+d.depth+'<br><b>'+H(l.trait)+'</b><p>'+H(l.history)+'</p>',l.art);c.appendChild(button('Mark expedition',()=>{X.discoveries.push({day:S.day,type:'expedition',name:d.name});S.chronicle.push('Day '+S.day+': An expedition was planned for '+d.name+'.');a.log('The route is entered into your chronicle.','ice')}));a.pBody.appendChild(c)}}
function openFactions(){const a=A();a.openPanel('Factions');for(const f of X.factions){const pct=Math.max(0,Math.min(100,f.power));const c=card(f.name,'<p>'+H(f.aim)+'.</p><div class="faction-meter"><i style="width:'+pct+'%"></i></div><small>Power '+f.power+' · territory '+f.territory+' · your favor '+f.favor+'</small>');c.appendChild(button('Offer aid — 20g',()=>{if(a.G.p.gold<20)return a.log('You lack the gold.','dim');a.G.p.gold-=20;f.favor+=3;f.power=Math.min(100,f.power+2);S.chronicle.push('Day '+S.day+': '+a.G.p.name+' aided '+f.name+'.');openFactions()}));a.pBody.appendChild(c)}}
function openNPCs(){const a=A();a.openPanel('Living Residents');const phase=['Morning','Day','Evening','Night'][Math.floor((a.G.turn%240)/60)];a.pBody.appendChild(card('Current hour',phase+' routines are active. Residents remember aid, harm and major world events.'));for(const n of X.npcs.slice(0,18)){const action=phase==='Morning'?'at work':phase==='Day'?'traveling or trading':phase==='Evening'?'at the tavern or hearth':'sleeping or on watch';const v=S.villages[n.village]?.name||'the north';const c=card(n.name,n.job+' of '+H(v)+' · '+action+'<br>Trust '+n.trust+(n.memory.length?'<br><small>Remembers: '+H(n.memory[n.memory.length-1])+'</small>':''));c.appendChild(button('Speak',()=>{n.trust++;n.memory.push('a conversation on Day '+S.day);a.log(n.name+' shares a local rumor.','ice');S.chronicle.push('Day '+S.day+': Spoke with '+n.name+', '+n.job+' of '+v+'.');openNPCs()}));a.pBody.appendChild(c)}}
function simulateDay(){init();const R=seeded(hash(A().G.seed+'|event|'+S.day));X.worldAge++;for(const f of X.factions){f.power=Math.max(5,Math.min(100,f.power+Math.floor(R()*9)-4));if(R()<.15)f.territory=Math.max(1,f.territory+(R()<.5?-1:1))}if(R()<.55){const f=pick(R,X.factions),v=pick(R,S.villages),k=pick(R,['secured a road near','lost influence around','opened trade with','sent wardens toward','disputed control of']),txt=f.name+' '+k+' '+v.name+'.';X.events.push({day:S.day,text:txt});S.chronicle.push('Day '+S.day+': '+txt)}
}
const oldTurn=U.onTurn;U.onTurn=function(){oldTurn&&oldTurn();if(S.day!==X.lastDay){X.lastDay=S.day;simulateDay()}}
function openEvents(){const a=A();a.openPanel('World Events');a.pBody.appendChild(button('Advance one world day (rest)',()=>{for(let i=0;i<240;i++)a.afterPlayerAct(false);openEvents()},'primary'));const events=X.events.slice().reverse();if(!events.length)a.pBody.appendChild(card('Quiet season','No major faction event has yet been recorded.'));for(const e of events.slice(0,30))a.pBody.appendChild(card('Day '+e.day,H(e.text)))}
function openStories(){const a=A();a.openPanel('Procedural Story Threads');const e=S.ecology,threads=[];if(e.wolves>40)threads.push(['The Hunger in the Pines','Wolf packs have displaced hunters. Their movement suggests something worse behind them.']);if(e.bandits>35)threads.push(['The Broken Road','Caravans have stopped arriving. A faction may be funding the bandits.']);if(e.deer>105)threads.push(['Too Many Antlers','The growing deer herds are stripping village fields and drawing predators.']);for(const v of S.villages.filter(v=>v.prosperity<35).slice(0,3))threads.push(['A Village in Decline',v.name+' is losing people and wealth because of '+v.problem+'.']);if(!threads.length)threads.push(['Whispers Under Ice','Sages report a rhythmic light beneath a northern glacier.']);for(const [t,b] of threads){const c=card(t,'<p>'+H(b)+'</p>');c.appendChild(button('Follow thread',()=>{S.chronicle.push('Day '+S.day+': Began investigating “'+t+'.”');a.log('A new story thread enters your chronicle.','gold')}));a.pBody.appendChild(c)}}
function openSettings(){const a=A();a.openPanel('Presentation Settings');const prefs=JSON.parse(localStorage.getItem('realm_prefs')||'{}');const opts=[['Reduced motion','reducedMotion'],['High contrast','highContrast'],['Large interface','largeUI']];for(const [name,key] of opts){const row=card(name,prefs[key]?'Enabled':'Disabled');row.appendChild(button(prefs[key]?'Disable':'Enable',()=>{prefs[key]=!prefs[key];localStorage.setItem('realm_prefs',JSON.stringify(prefs));applyPrefs();openSettings()}));a.pBody.appendChild(row)}}
function applyPrefs(){const p=JSON.parse(localStorage.getItem('realm_prefs')||'{}');document.documentElement.classList.toggle('reduced-motion',!!p.reducedMotion);document.documentElement.classList.toggle('high-contrast',!!p.highContrast);document.documentElement.classList.toggle('large-ui',!!p.largeUI)}
function install(){applyPrefs();setTimeout(init,200)}
window.RealmAdvanced={openMythic,simulateDay,init};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
})();

(function(){
'use strict';
const U=window.RealmSystems;if(!U)return;
const A=()=>window.RealmGame;
const L={version:1,initialized:false,year:1,week:1,weather:null,forecast:[],mythology:null,kingdoms:[],cities:[],castles:[],ports:[],ships:[],guilds:[],people:[],events:[],lore:[],titles:[],director:{tension:25,prosperity:50,danger:35,lastReport:0},activeGuild:null,ship:null};
function h(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function hash(s){let x=2166136261;for(const c of String(s)){x^=c.charCodeAt(0);x=Math.imul(x,16777619)}return x>>>0}
function rng(n){let a=n>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function pick(R,a){return a[Math.floor(R()*a.length)]}
function card(t,b){const d=document.createElement('div');d.className='legend-card';d.innerHTML='<h3>'+h(t)+'</h3>'+b;return d}
function btn(t,f,c){return A().btnRow(t,f,c)}
function addLore(kind,title,text,source='World Chronicle'){if(L.lore.some(x=>x.title===title&&x.text===text))return;L.lore.push({day:U.S.day,year:L.year,kind,title,text,source});if(L.lore.length>240)L.lore.shift()}
function init(){const a=A();if(!a?.G||L.initialized)return;const R=rng(hash(a.G.seed+'|legends-world'));
 const gods=['Aestra','Vorn','Myr','Kael','Eir','Tharos','Nym'];const domains=['winter','storms','memory','forge-fire','wild beasts','the sea','fate'];
 L.mythology={creation:pick(R,['The world was sung from a glacier by the first raven.','The north formed around a coal stolen from the sun.','Seven sleeping giants became the mountains and seas.']),gods:gods.slice(0,5).map((n,i)=>({name:n,domain:domains[(i+Math.floor(R()*domains.length))%domains.length],temper:pick(R,['stern','merciful','jealous','distant','capricious'])})),catastrophe:pick(R,['the Long White Silence','the Sundering Tide','the Ashen Noon','the War Beneath the Roots']),lostPeople:pick(R,['the Glass Dwarves','the Star-Bound Court','the Ormish Sea Kings','the Pale Architects'])};
 const kn=['Rimehold','Valeward','Stormmark','Eldervane'];for(let i=0;i<4;i++)L.kingdoms.push({name:kn[i],ruler:pick(R,['Queen','King','Jarl','High Warden'])+' '+pick(R,['Sigrid','Eirik','Astrid','Torvald','Runa','Hakon']),power:40+Math.floor(R()*45),wealth:35+Math.floor(R()*55),stability:40+Math.floor(R()*50),relation:0,heraldry:pick(R,['white wolf','golden raven','black tower','silver stag']),war:null});
 const cityEnds=['haven','gate','spire','port','holm','watch'];for(let i=0;i<7;i++){const k=L.kingdoms[i%4],name=pick(R,['Frost','Raven','Stone','Moon','Iron','Mist'])+pick(R,cityEnds);L.cities.push({name,kingdom:k.name,pop:600+Math.floor(R()*7000),prosperity:35+Math.floor(R()*55),districts:['Market','Temple','Craft Quarter',pick(R,['Harbor','University','Old Wall','Garden District'])],problem:pick(R,['food shortages','guild rivalry','pirate raids','a disputed succession','plague rumors','monster migration'])})}
 for(let i=0;i<8;i++){const c=L.cities[i%L.cities.length];L.castles.push({name:pick(R,['Black','White','Raven','Storm','Iron'])+' '+pick(R,['Keep','Citadel','Hall','Crown']),city:c.name,ruler:L.kingdoms.find(k=>k.name===c.kingdom).ruler,rooms:['Great Hall','Barracks','Chapel','Treasury','Crypt','Secret Passage'],secret:pick(R,['a sealed star-metal vault','a hidden heir','a sleeping revenant','a tunnel to the sea'])})}
 for(let i=0;i<5;i++)L.ports.push({name:L.cities[i].name+' Docks',city:L.cities[i].name,danger:15+Math.floor(R()*55),trade:35+Math.floor(R()*60),sea:pick(R,['Grey Sea','Whale Road','Shattered Gulf'])});
 for(let i=0;i<6;i++)L.ships.push({name:pick(R,['North Star','Black Gull','Frostwake','Sea Wyrm','Silver Oar','Storm Daughter']),type:pick(R,['trader','longship','fishing vessel','explorer']),condition:55+Math.floor(R()*45),port:L.ports[i%L.ports.length].name});
 const gs=[['Rune Collegium','Mages'],['Green Lodge','Hunters'],['Free Scale','Merchants'],['Lantern Society','Explorers'],['Hammer Compact','Craftsmen'],['Veiled Hand','Spies']];L.guilds=gs.map((g,i)=>({name:g[0],type:g[1],rank:0,reputation:0,hall:L.cities[i%L.cities.length].name,agenda:pick(R,['recover lost relics','control regional trade','map the wild north','protect settlements','influence the crown'])}));
 const first=['Yrsa','Hakon','Edda','Torvi','Sven','Runa','Ketil','Siv','Orm','Freja','Leif','Astrid'],last=['Ravensdottir','Ironhand','Wolfson','of the Mere','Ashcloak','Stone-Eye'];for(let i=0;i<60;i++){const city=L.cities[i%L.cities.length];L.people.push({name:pick(R,first)+' '+pick(R,last),age:16+Math.floor(R()*62),birthplace:city.name,profession:pick(R,['guard','scribe','fisher','smith','healer','merchant','priest','sailor','hunter','courtier']),trait:pick(R,['brave','suspicious','generous','ambitious','melancholic','curious']),goal:pick(R,['gain wealth','protect family','discover a ruin','rise in a guild','avenge a loss','serve a god']),fear:pick(R,['wolves','war','the sea','magic','poverty','dishonor']),mood:'steady',alive:true,friend:null,enemy:null,memories:[]})}
 L.people.forEach((p,i)=>{p.friend=L.people[(i+7)%L.people.length].name;p.enemy=L.people[(i+19)%L.people.length].name});
 L.weather=makeWeather(R);L.forecast=[makeWeather(R),makeWeather(R),makeWeather(R)];L.initialized=true;addLore('myth','The First Account',L.mythology.creation+' The oldest surviving tradition names '+L.mythology.catastrophe+' as the end of the first age.','Temple Archive');
}
function makeWeather(R){const types=['Clear','Rain','Fog','Snow','Thunderstorm','Blizzard','Aurora','Gale','Ashfall'];const type=pick(R,types);return {type,wind:Math.floor(R()*45),temp:-18+Math.floor(R()*48),effect:{Clear:'good travel',Rain:'bows are less reliable',Fog:'sight is reduced',Snow:'tracks are easier to read',Thunderstorm:'storm magic is stronger',Blizzard:'travel drains warmth',Aurora:'spellcraft gains increase',Gale:'sea travel is dangerous',Ashfall:'breathing and visibility suffer'}[type]}}
function updateTitles(){const a=A(),p=a.G.p,c=[];if(p.kills>=25)c.push('Monster Hunter');if(p.kills>=100)c.push('Scourge of Beasts');if(U.S.skills?.spellcraft>=5)c.push('Rune-Speaker');if(U.S.skills?.crafting>=5)c.push('Master Forger');if(U.S.ecology?.bandits<10)c.push('Road-Warden');if(L.guilds.some(g=>g.rank>=3))c.push('Guildmaster');if(L.ship)c.push('Captain of '+L.ship.name);L.titles=[...new Set(c)]}
function directorDay(){init();const a=A(),R=rng(hash(a.G.seed+'|director|'+U.S.day));L.week=Math.floor(U.S.day/7)+1;L.year=Math.floor(U.S.day/120)+1;L.weather=L.forecast.shift()||makeWeather(R);L.forecast.push(makeWeather(R));
 const e=U.S.ecology;L.director.danger=Math.round((e.wolves+e.bandits)/2);L.director.prosperity=Math.round(U.S.villages.reduce((s,v)=>s+v.prosperity,0)/Math.max(1,U.S.villages.length));L.director.tension=Math.max(5,Math.min(95,L.director.tension+Math.floor(R()*13)-6+(L.director.danger>45?4:-2)));
 for(const k of L.kingdoms){k.wealth=Math.max(5,Math.min(100,k.wealth+Math.floor(R()*9)-4));k.stability=Math.max(5,Math.min(100,k.stability+Math.floor(R()*9)-4));if(R()<.07){const other=pick(R,L.kingdoms.filter(x=>x!==k));k.war=other.name;other.war=k.name;record('war',k.name+' and '+other.name+' entered open conflict.')}else if(k.war&&R()<.08){record('peace',k.name+' and '+k.war+' agreed to an uneasy truce.');const other=L.kingdoms.find(x=>x.name===k.war);if(other)other.war=null;k.war=null}}
 for(const c of L.cities){const king=L.kingdoms.find(k=>k.name===c.kingdom);c.prosperity=Math.max(5,Math.min(100,c.prosperity+Math.floor(R()*7)-3+(king?.war?-2:1)));c.pop=Math.max(100,c.pop+Math.round((c.prosperity-45)/18));if(c.pop>5000&&!c.districts.includes('New Ward')){c.districts.push('New Ward');record('city',c.name+' expanded beyond its old walls.')}}
 for(const p of L.people){if(!p.alive)continue;p.age+=(U.S.day%120===0?1:0);p.mood=pick(R,['steady','hopeful','worried','angry','weary']);if(p.age>72&&R()<.006){p.alive=false;record('death',p.name+', '+p.profession+' of '+p.birthplace+', died at age '+p.age+'.')}else if(R()<.015){const memory=pick(R,['survived a road ambush','joined '+pick(R,L.guilds).name,'lost property in a storm','became known for unusual kindness','claimed to see an omen']);p.memories.push(memory);record('life',p.name+' '+memory+'.')}}
 if(R()<.35){const hooks=[()=>{const c=pick(R,L.cities);return c.name+' seeks aid with '+c.problem+'.'},()=>{const s=pick(R,L.ships);return s.name+' vanished after leaving '+s.port+'.'},()=>{const g=pick(R,L.guilds);return g.name+' announced a new effort to '+g.agenda+'.'},()=>{const ca=pick(R,L.castles);return 'Rumors spread concerning '+ca.secret+' beneath '+ca.name+'.'},()=>{const god=pick(R,L.mythology.gods);return 'Priests of '+god.name+' declared the '+L.weather.type.toLowerCase()+' a divine sign.'}];record('event',pick(R,hooks)())}
 loreEngine(R);updateTitles();a.saveGame(true)
}
function record(kind,text){L.events.push({day:U.S.day,year:L.year,kind,text});if(L.events.length>180)L.events.shift();U.S.chronicle.push('Day '+U.S.day+': '+text)}
function loreEngine(R){const recent=L.events[L.events.length-1];if(!recent)return;const perspectives=[['Chronicle','The annalist records that '+recent.text],['Ballad','A traveling bard now sings of how '+recent.text.toLowerCase()],['Sermon','Temple speakers claim that '+recent.text.toLowerCase()+' fulfilled an older warning.'],['Broadsheet','NORTHERN GAZETTE — '+recent.text]];const p=pick(R,perspectives);addLore(p[0].toLowerCase(),p[0]+' of Year '+L.year,p[1],pick(R,['Royal Archive','Traveling Bard','Temple of '+pick(R,L.mythology.gods).name,'Northern Gazette']))}
const oldSerialize=U.serialize,oldLoad=U.load,oldTurn=U.onTurn;U.serialize=function(){const d=oldSerialize();d.legends=L;return d};U.load=function(d){oldLoad(d);if(d?.legends)Object.assign(L,d.legends);setTimeout(init,40)};U.onTurn=function(){oldTurn&&oldTurn();if(U.S.day!==L.director.lastReport){L.director.lastReport=U.S.day;directorDay()}}
function openHub(){init();const a=A();a.openPanel('Living Realm');const b=a.pBody;b.appendChild(card('World Director','Year '+L.year+' · Week '+L.week+'<br>Prosperity '+L.director.prosperity+' · Danger '+L.director.danger+' · Political tension '+L.director.tension));const grid=document.createElement('div');grid.className='legend-grid';[['◉ Director Report',openDirector],['☁ Weather',openWeather],['♛ Kingdoms',openKingdoms],['🏙 Cities',openCities],['🏰 Castles',openCastles],['⚓ Oceans & Ships',openOceans],['⚜ Guilds',openGuilds],['👤 Biographies',openPeople],['♜ Reputation',openReputation],['✧ Mythology',openMyth],['📜 Lore Engine',openLore],['⚔ Creature Tactics',openAI]].forEach(([n,f])=>grid.appendChild(btn(n,f)));b.appendChild(grid)}
function openDirector(){const a=A();a.openPanel('World Director');a.pBody.appendChild(card('Simulation state','The director evaluates settlements, ecology, kingdoms, trade, weather and named lives each day.<br><br><b>Current pressure:</b> '+L.director.tension+'/100'));for(const e of L.events.slice(-12).reverse())a.pBody.appendChild(card('Day '+e.day+' · '+e.kind,h(e.text)))}
function openWeather(){const a=A();a.openPanel('Weather & Climate');a.pBody.appendChild(card(L.weather.type,L.weather.temp+'°C · wind '+L.weather.wind+' km/h<br>'+h(L.weather.effect)));L.forecast.forEach((w,i)=>a.pBody.appendChild(card('Forecast +'+(i+1),w.type+' · '+w.temp+'°C · '+w.effect)))}
function openKingdoms(){const a=A();a.openPanel('Kingdoms');for(const k of L.kingdoms){const c=card(k.name,'Ruled by <b>'+h(k.ruler)+'</b><br>Heraldry: '+h(k.heraldry)+'<br>Power '+k.power+' · Wealth '+k.wealth+' · Stability '+k.stability+(k.war?'<br><b>At war with '+h(k.war)+'</b>':''));c.appendChild(btn('Offer service',()=>{k.relation+=3;A().G.p.gold+=5;record('reputation',A().G.p.name+' entered the service of '+k.name+'.');openKingdoms()}));a.pBody.appendChild(c)}}
function openCities(){const a=A();a.openPanel('Cities');for(const c of L.cities)a.pBody.appendChild(card(c.name,c.kingdom+' · population '+c.pop+' · prosperity '+c.prosperity+'<br>'+c.districts.join(' · ')+'<br><b>Current concern:</b> '+h(c.problem)))}
function openCastles(){const a=A();a.openPanel('Procedural Castles');for(const c of L.castles)a.pBody.appendChild(card(c.name,'Near '+c.city+' · seat of '+h(c.ruler)+'<br>'+c.rooms.join(' · ')+'<br><b>Rumored secret:</b> '+h(c.secret)))}
function openOceans(){const a=A();a.openPanel('Oceans & Ships');if(L.ship)a.pBody.appendChild(card('Your vessel',L.ship.name+' · '+L.ship.type+' · condition '+L.ship.condition));for(const s of L.ships){const c=card(s.name,s.type+' · at '+s.port+' · condition '+s.condition);if(!L.ship)c.appendChild(btn('Purchase — 300g',()=>{if(a.G.p.gold<300)return a.log('You need 300 gold.','dim');a.G.p.gold-=300;L.ship=s;record('sea',a.G.p.name+' became captain of '+s.name+'.');openOceans()},'primary'));else if(L.ship.name===s.name)c.appendChild(btn('Sail expedition',()=>{s.condition=Math.max(10,s.condition-5);a.G.p.gold+=20+Math.floor(Math.random()*50);record('sea',s.name+' completed an expedition across the '+pick(rng(Date.now()),L.ports).sea+'.');openOceans()}));a.pBody.appendChild(c)}}
function openGuilds(){const a=A();a.openPanel('Guilds');for(const g of L.guilds){const c=card(g.name,g.type+' · hall in '+g.hall+'<br>Rank '+g.rank+' · reputation '+g.reputation+'<br>Agenda: '+h(g.agenda));c.appendChild(btn(g.rank?'Complete commission':'Join guild',()=>{g.rank=Math.min(5,g.rank+1);g.reputation+=10;L.activeGuild=g.name;a.G.p.gold+=15;record('guild',a.G.p.name+' advanced within '+g.name+'.');openGuilds()},g.rank?'':'primary'));a.pBody.appendChild(c)}}
function openPeople(){const a=A();a.openPanel('Named Lives');for(const p of L.people.filter(x=>x.alive).slice(0,28)){const c=card(p.name,p.age+' · '+p.profession+' of '+p.birthplace+'<br>'+p.trait+'; seeks to '+p.goal+'; fears '+p.fear+'<br>Friend: '+p.friend+' · Rival: '+p.enemy+(p.memories.length?'<br><small>'+p.memories.slice(-2).join('; ')+'</small>':''));c.appendChild(btn('Speak',()=>{p.memories.push('met '+a.G.p.name+' on Day '+U.S.day);record('life',a.G.p.name+' spoke with '+p.name+'.');openPeople()}));a.pBody.appendChild(c)}}
function openReputation(){updateTitles();const a=A();a.openPanel('Reputation');a.pBody.appendChild(card('Known titles',L.titles.length?L.titles.map(x=>'<b>'+h(x)+'</b>').join('<br>'):'Your deeds have not yet earned a lasting title.'));for(const k of L.kingdoms)a.pBody.appendChild(card(k.name,'Standing '+k.relation));for(const g of L.guilds)a.pBody.appendChild(card(g.name,'Rank '+g.rank+' · reputation '+g.reputation))}
function openMyth(){const a=A();a.openPanel('Generated Mythology');a.pBody.appendChild(card('Creation',h(L.mythology.creation)));a.pBody.appendChild(card('The first catastrophe',h(L.mythology.catastrophe)+' ended the age of '+h(L.mythology.lostPeople)+'.'));for(const g of L.mythology.gods)a.pBody.appendChild(card(g.name,'A '+g.temper+' power of '+g.domain+'.'))}
function openLore(){const a=A();a.openPanel('Lore Engine');a.pBody.appendChild(card('Procedurally remembered world','Events are rewritten as chronicles, songs, sermons and broadsheets. Accounts can disagree because each institution interprets history differently.'));for(const l of L.lore.slice().reverse())a.pBody.appendChild(card(l.title,'<small>'+h(l.source)+' · Year '+l.year+'</small><p>'+h(l.text)+'</p>'))}
function openAI(){const a=A();a.openPanel('Creature Tactics');[['Wolves','Coordinate in packs and become dangerous when their ecology is strong.'],['Bandits','Prefer road ambushes and withdraw when wounded.'],['Necromancers','Use summoned creatures as a screen and heal or retreat.'],['Dragons','Use range, defend territory and become world-level threats.'],['Cowardly creatures','Flee below one-quarter health.'],['Ranged creatures','Maintain distance when possible.']].forEach(x=>a.pBody.appendChild(card(x[0],x[1])))}
function install(){setTimeout(init,200)}
window.RealmWorld={L,openHub,directorDay};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
})();

(function(){
'use strict';
let ctx=null, master=null, music=null, ambience=null, timer=null, ambientTimer=null, sceneKey='', step=0;
const state={music:.28,ambience:.35,enabled:localStorage.getItem('lotn_audio')!=='off'};
const THEMES={
 city:{scale:[130.81,164.81,196,261.63,329.63],tempo:1050,wave:'triangle',bass:65.41},
 village:{scale:[146.83,174.61,220,261.63],tempo:1320,wave:'sine',bass:73.42},
 forest:{scale:[110,146.83,164.81,220,246.94],tempo:1600,wave:'sine',bass:55},
 taiga:{scale:[98,130.81,146.83,196],tempo:1850,wave:'triangle',bass:49},
 plains:{scale:[130.81,164.81,196,220,261.63],tempo:1450,wave:'triangle',bass:65.41},
 swamp:{scale:[82.41,110,123.47,164.81],tempo:2100,wave:'sine',bass:41.2},
 mountain:{scale:[73.42,98,110,146.83],tempo:2000,wave:'sawtooth',bass:36.71},
 snow:{scale:[196,246.94,293.66,392],tempo:2300,wave:'sine',bass:49},
 coast:{scale:[110,138.59,164.81,220],tempo:1700,wave:'sine',bass:55},
 fire:{scale:[73.42,92.5,110,138.59],tempo:1200,wave:'sawtooth',bass:36.71},
 tower:{scale:[98,123.47,146.83,196,233.08],tempo:1550,wave:'triangle',bass:49},
 mine:{scale:[65.41,82.41,98,130.81],tempo:1350,wave:'square',bass:32.7},
 monastery:{scale:[130.81,174.61,196,261.63],tempo:2200,wave:'sine',bass:65.41},
 barrow:{scale:[73.42,98,116.54,146.83],tempo:2400,wave:'sine',bass:36.71},
 keep:{scale:[98,130.81,164.81,196],tempo:1150,wave:'triangle',bass:49},
 library:{scale:[146.83,185,220,293.66],tempo:1900,wave:'sine',bass:73.42},
 cavern:{scale:[55,73.42,82.41,110],tempo:2500,wave:'sine',bass:27.5},
 crypt:{scale:[65.41,77.78,98,116.54],tempo:2300,wave:'triangle',bass:32.7},
 temple:{scale:[174.61,220,261.63,349.23],tempo:2050,wave:'sine',bass:87.31}
};
function init(){if(ctx||!state.enabled)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();music=ctx.createGain();ambience=ctx.createGain();master.gain.value=.5;music.gain.value=state.music;ambience.gain.value=state.ambience;music.connect(master);ambience.connect(master);master.connect(ctx.destination)}
function tone(freq,dur=.5,type='sine',vol=.025,delay=0,dest=music){if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay;o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.03)}
function noise(dur=.8,vol=.012,cut=900){if(!ctx)return;const n=Math.floor(ctx.sampleRate*dur),b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=cut;g.gain.value=vol;s.connect(f);f.connect(g);g.connect(ambience);s.start()}
function context(){if(!window.RealmGame||!RealmGame.G||!RealmGame.G.p)return null;const G=RealmGame.G,map=RealmGame.getMap(G.p.mapId);if(map.kind==='dun'){const d=G.dungeons[map.did];return {key:(d&&d.archetype)||'barrow',label:d&&d.name};}const near=G.towns&&G.towns.find(t=>RealmGame.cheb(t.x,t.y,G.p.x,G.p.y)<=7);if(near)return {key:G.towns.indexOf(near)===0?'city':'village',label:near.name};const t=RealmGame.td(RealmGame.mget(map,G.p.x,G.p.y)).key.toLowerCase();if(/forest/.test(t))return{key:'forest'};if(/taiga/.test(t))return{key:'taiga'};if(/snow|tundra|glacier/.test(t))return{key:'snow'};if(/mount|peak/.test(t))return{key:'mountain'};if(/swamp|jungle/.test(t))return{key:'swamp'};if(/ocean|coast|river|sand/.test(t))return{key:'coast'};if(/volc|lava/.test(t))return{key:'fire'};return{key:'plains'};}
function ambienceTick(k){if(k==='city'){noise(.18,.015,1700);if(Math.random()<.35)tone(520,.07,'triangle',.008,0,ambience)}else if(k==='village'){noise(.16,.01,1200);if(Math.random()<.3)tone(900+Math.random()*300,.08,'sine',.007,0,ambience)}else if(k==='forest'||k==='taiga'){noise(.9,.009,1800);if(Math.random()<.45)tone(900+Math.random()*700,.09,'sine',.006,0,ambience)}else if(k==='coast'){noise(1.4,.018,650)}else if(k==='swamp'){noise(.5,.012,500);if(Math.random()<.35)tone(150+Math.random()*70,.12,'sine',.008,0,ambience)}else if(k==='mine'){noise(.22,.018,400);if(Math.random()<.4){tone(180,.09,'square',.009,0,ambience);tone(270,.08,'square',.006,.05,ambience)}}else if(k==='tower'){noise(.7,.008,1400)}else if(k==='monastery'||k==='temple'){tone(523.25,1.8,'sine',.006,0,ambience)}else if(k==='fire'){noise(.35,.018,350)}else noise(.8,.007,1000)}
function restart(k){init();if(!ctx)return;sceneKey=k;step=0;if(timer)clearInterval(timer);if(ambientTimer)clearInterval(ambientTimer);const th=THEMES[k]||THEMES.plains;const play=()=>{if(document.hidden||!ctx)return;const n=th.scale[step%th.scale.length];tone(n,Math.max(.55,th.tempo/1000*1.6),th.wave,.014);if(step%2===0)tone(n*1.5,Math.max(.5,th.tempo/1000*1.3),'sine',.007,.08);if(step%4===0)tone(th.bass,Math.max(.8,th.tempo/1000*2.5),'sine',.012);step++};play();timer=setInterval(play,th.tempo);ambientTimer=setInterval(()=>ambienceTick(k),1500)}
function update(){if(!state.enabled)return;init();const c=context();if(c&&c.key!==sceneKey)restart(c.key)}
setInterval(update,900);document.addEventListener('pointerdown',()=>{init();if(ctx&&ctx.state==='suspended')ctx.resume();update()},{once:true});
window.WorldAudio={update,restart,get scene(){return sceneKey}};
})();

(function(){
'use strict';
const WC={version:'3.1'};
function key(x,y){return x+','+y}
function isTownTile(t){return t===T.TFLOOR||t===T.TWALL||(TDEF[t]&&TDEF[t].key.indexOf('SHOP_')===0)}
function canRoad(map,x,y){if(!inB(map,x,y))return false;const t=mget(map,x,y);return td(t).walk&&t!==T.RIVER&&t!==T.VOLC&&t!==T.GLACIER&&!isTownTile(t)&&t!==T.DENT}
function lineRoad(map,a,b){
 let x=a.x,y=a.y,guard=0;
 while((x!==b.x||y!==b.y)&&guard++<900){
   const dx=Math.sign(b.x-x),dy=Math.sign(b.y-y);
   const options=Math.abs(b.x-x)>Math.abs(b.y-y)?[[dx,0],[0,dy],[dx,dy]]:[[0,dy],[dx,0],[dx,dy]];
   let moved=false;
   for(const [sx,sy] of options){const nx=x+sx,ny=y+sy;if(!sx&&!sy)continue;if(inB(map,nx,ny)&&(canRoad(map,nx,ny)||isTownTile(mget(map,nx,ny))||mget(map,nx,ny)===T.DENT)){x=nx;y=ny;moved=true;break}}
   if(!moved){let found=false;for(let r=1;r<=4&&!found;r++)for(let yy=-r;yy<=r&&!found;yy++)for(let xx=-r;xx<=r;xx++){const nx=x+xx,ny=y+yy;if(canRoad(map,nx,ny)){x=nx;y=ny;found=true;break}}if(!found)break}
   if(canRoad(map,x,y))mset(map,x,y,T.ROAD);
 }
}
function nearest(from,list,used){let best=null,bd=1e9;for(const q of list){if(used&&used.has(q))continue;const d=cheb(from.x,from.y,q.x,q.y);if(d<bd){bd=d;best=q}}return best}
WC.buildRoadNetwork=function(map){
 if(!G||!G.towns||!G.towns.length)return;
 map.roadCells=new Set();
 for(let i=0;i<G.towns.length;i++)for(let j=i+1;j<G.towns.length;j++)lineRoad(map,G.towns[i],G.towns[j]);
 for(const d of G.dungeons){const t=nearest(d,G.towns);if(t)lineRoad(map,t,d)}
 for(let y=0;y<map.h;y++)for(let x=0;x<map.w;x++)if(mget(map,x,y)===T.ROAD)map.roadCells.add(key(x,y));
 map.guards=[];
 for(const t of G.towns){
   const routes=[];for(let y=t.y-14;y<=t.y+14;y++)for(let x=t.x-14;x<=t.x+14;x++)if(inB(map,x,y)&&mget(map,x,y)===T.ROAD)routes.push([x,y]);
   for(let i=0;i<3;i++){const p=routes[Math.floor((i+1)*routes.length/4)]||[t.x,t.y+6];map.guards.push({x:p[0],y:p[1],vx:p[0],vy:p[1],home:t,route:routes,step:i*7,name:['road warden','town guard','ranger patrol'][i]})}
 }
};
WC.safeAt=function(map,x,y){
 if(!map||map.kind!=='world')return false;
 if(G.towns&&G.towns.some(t=>cheb(t.x,t.y,x,y)<=10))return true;
 if(mget(map,x,y)===T.ROAD)return true;
 for(let yy=y-2;yy<=y+2;yy++)for(let xx=x-2;xx<=x+2;xx++)if(inB(map,xx,yy)&&mget(map,xx,yy)===T.ROAD)return true;
 return !!(map.guards&&map.guards.some(g=>cheb(g.x,g.y,x,y)<=5));
};
const naturallyHostile=new Set(['kobold','goblin','bandit','orc','wight','zombie','wraith','imp','necro','lich','surt']);
const territorial=new Set(['wolf','spider','troll','ogre','yeti','fgiant','drake','lavab','dbear','idragon','sgiant','harpy','croc','scorp']);
const skittish=new Set(['rat','bat','viper','sprite','ghost']);
WC.disposition=function(m,map){if(map.kind==='dun')return 'hostile';if(naturallyHostile.has(m.key))return 'hostile';if(territorial.has(m.key))return 'territorial';if(skittish.has(m.key))return 'skittish';return 'neutral'};
function patrolGuards(map){if(!map.guards)return;for(const g of map.guards){if(!g.route||!g.route.length)continue;g.vx=g.x;g.vy=g.y;g.step=(g.step+1)%g.route.length;const target=g.route[g.step];if(cheb(g.x,g.y,target[0],target[1])>1){g.x+=Math.sign(target[0]-g.x);g.y+=Math.sign(target[1]-g.y)}else{g.x=target[0];g.y=target[1]}
 const threat=map.monsters.find(m=>m.hp>0&&naturallyHostile.has(m.key)&&cheb(m.x,m.y,g.x,g.y)<=4);if(threat){threat.hp-=Math.max(2,ri(2,6));if(threat.hp<=0)log('A '+g.name+' defeats a '+MON[threat.key].name+' near the road.','good')}}}
const priorMonsterTurn=window.monsterTurn;
window.monsterTurn=function(map,m){
 if(map.kind!=='world')return priorMonsterTurn(map,m);
 const d=MON[m.key],dst=cheb(m.x,m.y,G.p.x,G.p.y),disp=WC.disposition(m,map),safe=WC.safeAt(map,m.x,m.y)||WC.safeAt(map,G.p.x,G.p.y);
 if(m.hp<=0||dst>18)return;
 if(safe&&disp!=='hostile'){m.alert=0;if(dst<4)stepToward(map,m,G.p.x,G.p.y,true);return}
 if(disp==='skittish'){if(m.alert>0&&dst<=1)monAttack(m,false);else if(dst<5)stepToward(map,m,G.p.x,G.p.y,true);return}
 if(disp==='territorial'&&m.alert<=0){if(dst<=3&&seesPlayer(map,m))m.alert=18;else{if(rf()<.16)stepToward(map,m,m.x+ri(-1,1),m.y+ri(-1,1),false);return}}
 return priorMonsterTurn(map,m);
};
const priorMonstersAct=window.monstersAct;
window.monstersAct=function(){const map=getMap(G.p.mapId);if(map.kind==='world')patrolGuards(map);priorMonstersAct()};
const priorTrickle=window.trickleSpawn;
window.trickleSpawn=function(){const map=getMap(G.p.mapId);if(map.kind==='world'&&WC.safeAt(map,G.p.x,G.p.y))return;return priorTrickle()};
function drawRoadDetails(map,ox,oy){const ctx=cx2d;ctx.save();ctx.globalAlpha=.4;ctx.strokeStyle='#d7bd8a';ctx.lineWidth=Math.max(1,TS*.07);for(let y=Math.max(0,Math.floor(oy)-1);y<Math.min(map.h,Math.ceil(oy+cv.height/TS)+1);y++)for(let x=Math.max(0,Math.floor(ox)-1);x<Math.min(map.w,Math.ceil(ox+cv.width/TS)+1);x++)if(mget(map,x,y)===T.ROAD){const px=(x-ox)*TS,py=(y-oy)*TS;ctx.beginPath();ctx.moveTo(px+TS*.2,py+TS*.55);ctx.lineTo(px+TS*.8,py+TS*.45);ctx.stroke()}ctx.restore()}
function drawGuards(map,ox,oy){if(!map.guards)return;const ctx=cx2d;for(const g of map.guards){const gx=((g.vx??g.x)-ox)*TS,gy=((g.vy??g.y)-oy)*TS;if(gx<-TS||gy<-TS||gx>cv.width||gy>cv.height)continue;ctx.save();ctx.fillStyle='#335d8d';ctx.fillRect(gx+TS*.3,gy+TS*.35,TS*.4,TS*.42);ctx.fillStyle='#c7d0dc';ctx.fillRect(gx+TS*.35,gy+TS*.15,TS*.3,TS*.22);ctx.fillStyle='#e8c76a';ctx.fillRect(gx+TS*.67,gy+TS*.28,TS*.08,TS*.56);ctx.restore()}}
WC.renderWorld=function(map,ox,oy){if(map.kind!=='world')return;drawRoadDetails(map,ox,oy);drawGuards(map,ox,oy)};
const priorHud=window.updateHud;
window.updateHud=function(){priorHud();if(!G||!G.p)return;const map=getMap(G.p.mapId);if(map.kind==='world'&&WC.safeAt(map,G.p.x,G.p.y)){const h=document.getElementById('hudStatus');if(h&&!h.textContent.includes('Guarded'))h.textContent=(h.textContent?h.textContent+' · ':'')+'🛡 Guarded road'}};
window.RealmConsistency=WC;
})();

(function(){
'use strict';
if(T.ROAD===undefined){
  defT('ROAD','·','#8b7657','#a58a62',true,false,'guarded road');
  if(window.SPR&&typeof terSprite==='function'){
    const def=TDEF[T.ROAD];
    SPR.ter[T.ROAD]=[];
    for(let v=0;v<3;v++)SPR.ter[T.ROAD].push([terSprite(def,0,v),terSprite(def,1,v)]);
  }
}
const DUNGEON_ARCHETYPES=[
 {archetype:'tower',name:'Hollowspire, Tower of Ash',subtitle:'A black-stone sorcerer tower',rooms:['Gate Hall','Guard Gallery','Occult Library','Alchemical Laboratory','Astronomer’s Chamber','Storm Crown'],monsters:['bat','ghost','wraith','necro','imp','lich'],boss:'lich',palette:['#201b32','#45355e','#8b63bd','#d9b8ff']},
 {archetype:'mine',name:'Irondeep Mine',subtitle:'An abandoned dwarven extraction complex',rooms:['Ore Yard','Cart Works','Smeltery','Collapsed Shafts','Deep Forge','King’s Vault'],monsters:['rat','kobold','goblin','orc','troll','sgiant'],boss:'sgiant',palette:['#211b18','#5a4637','#b58552','#f0c477']},
 {archetype:'monastery',name:'Raven Monastery',subtitle:'A windswept abbey of bells and graves',rooms:['Outer Cloister','Dormitory','Scriptorium','Chapel','Catacombs','Bell Tower'],monsters:['ghost','skel','wight','wraith','necro'],boss:'wraith',palette:['#191d28','#414b61','#9aa9c5','#e6edf8']},
 {archetype:'barrow',name:'The Silent Barrow',subtitle:'A royal burial mound older than the kingdoms',rooms:['Stone Passage','Offering Hall','Ancestor Gallery','Rune Chamber','Royal Tomb'],monsters:['skel','zombie','ghost','wight'],boss:'wight',palette:['#171b18','#3e4b3c','#7c8e69','#c8d1a7']},
 {archetype:'keep',name:'Frostwatch Keep',subtitle:'A ruined fortress guarding the northern road',rooms:['Gatehouse','Barracks','Great Hall','Armory','Commander’s Wing','Battlements'],monsters:['bandit','goblin','orc','troll','fgiant'],boss:'fgiant',palette:['#171c25','#445167','#8598b5','#e0edf7']},
 {archetype:'library',name:'The Whispering Library',subtitle:'A sealed archive whose books remember',rooms:['Receiving Hall','Stacks','Map Vault','Forbidden Archive','Memory Rotunda'],monsters:['sprite','ghost','wraith','necro','lich'],boss:'lich',palette:['#1f1825','#54385c','#aa78af','#f0c9ed']},
 {archetype:'crypt',name:'Sunken Cathedral',subtitle:'A drowned sanctuary beneath the marsh',rooms:['Flooded Nave','Reliquary','Choir Crypt','Bishop’s Tomb','Drowned Sanctum'],monsters:['croc','zombie','ghost','wight','wraith'],boss:'wraith',palette:['#132126','#30515a','#65a1aa','#b9e4e4']},
 {archetype:'temple',name:'Temple of the Cinder Sun',subtitle:'A volcanic shrine still burning',rooms:['Ash Court','Pilgrim Hall','Ember Chapel','Sacrificial Gallery','Solar Furnace'],monsters:['imp','lavab','necro','surt'],boss:'surt',palette:['#241411','#642a20','#d65a2d','#ffd082']},
 {archetype:'cavern',name:'Crystal Caverns of Ylva',subtitle:'A living cave of blue crystal and ice',rooms:['Ice Mouth','Crystal Gallery','Frozen Lake','Prismatic Chasm','Heart Crystal'],monsters:['bat','sprite','yeti','drake','idragon'],boss:'idragon',palette:['#101b29','#285274','#69b5d8','#d8f6ff']}
];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function seedHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function decorateDungeons(){if(!window.G||!G.dungeons)return;G.dungeons.forEach((d,i)=>{const a=DUNGEON_ARCHETYPES[i%DUNGEON_ARCHETYPES.length];Object.assign(d,JSON.parse(JSON.stringify(a)));d.id=i;d.depth=a.rooms.length;d.tier=clamp(1+Math.floor(i/3),1,5);d.main=i===G.dungeons.length-1;if(d.main){d.archetype='keep';d.name='Citadel of the Broken Crown';d.subtitle='A vast canonical stronghold shaped by the region and current campaign';d.rooms=['Lower Gate','Frozen Courtyard','Hall of Shields','Royal Chapel','Storm Galleries','Throne of Cinders'];d.monsters=['orc','troll','fgiant','drake','sgiant','surt'];d.boss='surt';d.depth=6;d.tier=6;}})}
const oldPlace=window.placeTownsAndDungeons;window.placeTownsAndDungeons=function(map){oldPlace(map);decorateDungeons();if(window.RealmConsistency)RealmConsistency.buildRoadNetwork(map)};
function carve(map,x,y){if(x>0&&y>0&&x<map.w-1&&y<map.h-1)mset(map,x,y,T.DFLOOR)}
function roomRect(map,x,y,w,h){for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)carve(map,xx,yy)}
function corridor(map,x1,y1,x2,y2){let x=x1,y=y1;while(x!==x2){carve(map,x,y);x+=Math.sign(x2-x)}while(y!==y2){carve(map,x,y);y+=Math.sign(y2-y)}carve(map,x,y)}
function circleRoom(map,cx,cy,r){for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if((x-cx)**2+(y-cy)**2<=r*r)carve(map,x,y)}
function thematicLayout(map,d,lvl,lr){const points=[];if(d.archetype==='tower'){
  const cx=26,cy=17,r=clamp(12-lvl,8,12);circleRoom(map,cx,cy,r);circleRoom(map,cx,cy,3);for(let a=0;a<8;a++){const q=a/8*Math.PI*2,x=Math.round(cx+Math.cos(q)*(r-3)),y=Math.round(cy+Math.sin(q)*(r-3));roomRect(map,x-2,y-2,5,5);points.push([x,y])}map.ascent=true;map.decor='tower';
 }else if(d.archetype==='mine'){let x=4,y=17;roomRect(map,2,12,9,10);points.push([6,17]);for(let i=0;i<6;i++){const nx=13+i*6,ny=clamp(17+Math.floor((lr()-.5)*18),5,28);corridor(map,x,y,nx,ny);roomRect(map,nx-2,ny-2,5,5);points.push([nx,ny]);x=nx;y=ny}map.decor='mine';
 }else if(d.archetype==='monastery'||d.archetype==='keep'||d.archetype==='library'||d.archetype==='temple'||d.archetype==='crypt'){
  const specs=[[3,4,12,10],[20,3,12,12],[37,4,12,10],[5,21,13,9],[22,20,11,10],[38,20,11,9]];for(const r of specs){roomRect(map,...r);points.push([r[0]+Math.floor(r[2]/2),r[1]+Math.floor(r[3]/2)])}for(let i=1;i<points.length;i++)corridor(map,...points[i-1],...points[i]);map.decor=d.archetype;
 }else if(d.archetype==='barrow'){const cs=[[9,17,7],[25,17,8],[42,17,6]];for(const [x,y,r] of cs){circleRoom(map,x,y,r);points.push([x,y])}corridor(map,9,17,42,17);map.decor='barrow';
 }else{const cs=[[9,9,6],[23,10,7],[40,8,6],[14,25,7],[34,24,8]];for(const [x,y,r] of cs){circleRoom(map,x,y,r);points.push([x,y])}for(let i=1;i<points.length;i++)corridor(map,...points[i-1],...points[i]);map.decor='cavern'}return points}
function monsterCandidates(d,tier){return d.monsters.map(k=>MON[k]).filter(Boolean).filter(m=>Math.abs(m.tier-tier)<=3&&m.env!=='boss')}
window.genDungeon=function(did,lvl){const d=G.dungeons[did],w=52,h=34,map=newMap('d'+did+':'+lvl,w,h,'dun');map.did=did;map.dlvl=lvl;map.identity=d.name;map.floorName=d.rooms[Math.min(lvl-1,d.rooms.length-1)];map.tiles.fill(T.DWALL);const rr=mulberry32(seedHash(G.seed+'|specific|'+did+'|'+lvl)),lr=()=>rr();const points=thematicLayout(map,d,lvl,lr);const up=points[0]||[5,5],down=points[points.length-1]||[46,28];mset(map,up[0],up[1],T.SUP);map.up=up;if(lvl<d.depth){mset(map,down[0],down[1],T.SDOWN);map.down=down}
 const tier=clamp(d.tier+Math.floor((lvl-1)/2),1,6),cands=monsterCandidates(d,tier);for(let i=0;i<7+lvl*2;i++){const p=points[1+Math.floor(lr()*Math.max(1,points.length-1))]||down;const x=clamp(p[0]+Math.floor(lr()*7)-3,1,w-2),y=clamp(p[1]+Math.floor(lr()*7)-3,1,h-2);if(walk(map,x,y)&&!monAt(map,x,y)&&cheb(x,y,up[0],up[1])>4&&cands.length)spawnMon(map,cands[Math.floor(lr()*cands.length)].key,x,y)}
 for(let i=0;i<2+lvl;i++){const p=points[Math.floor(lr()*points.length)]||down;const x=clamp(p[0]+Math.floor(lr()*5)-2,1,w-2),y=clamp(p[1]+Math.floor(lr()*5)-2,1,h-2);if(walk(map,x,y))map.items.push({x,y,it:lootItem(tier)})}
 for(let i=0;i<2+lvl;i++){const p=points[Math.floor(lr()*points.length)]||down;const x=clamp(p[0]+Math.floor(lr()*5)-2,1,w-2),y=clamp(p[1]+Math.floor(lr()*5)-2,1,h-2);if(walk(map,x,y))map.items.push({x,y,gold:roll(2,10,tier*7)})}
 if(lvl===d.depth){const boss=MON[d.boss]?d.boss:(d.main?'surt':'wight');spawnMon(map,boss,down[0],down[1]);const it=lootItem(Math.min(7,tier+1));it.pre=it.pre||pick(Object.keys(PRE));map.items.push({x:down[0],y:down[1],it});map.items.push({x:down[0],y:down[1],gold:roll(5,20,tier*30)})}return map};
const oldBuild=window.buildWorldFromSeed;window.buildWorldFromSeed=function(seed){const r=oldBuild(seed);decorateDungeons();return r};
function injectUi(){if(document.getElementById('locationCard'))return;const stage=document.getElementById('stage');const c=document.createElement('div');c.id='locationCard';c.innerHTML='<b></b><small></small>';stage.appendChild(c);const p=document.createElement('div');p.id='landmarkPrompt';stage.appendChild(p)}
let lastLocation='';function locationUpdate(){if(!window.G||!G.p)return;injectUi();const map=getMap(G.p.mapId),card=document.getElementById('locationCard'),prompt=document.getElementById('landmarkPrompt');let title='',sub='';if(map.kind==='dun'){const d=G.dungeons[map.did];title=d.name;sub=(map.ascent?'Ascending':'Exploring')+' · '+map.floorName}else{const d=G.dungeons.find(q=>cheb(q.x,q.y,G.p.x,G.p.y)<=2);if(d){title=d.name;sub=d.subtitle;prompt.textContent='◎ '+(d.archetype==='tower'?'Enter the tower and ascend':'Enter '+d.name);prompt.classList.add('show')}else prompt.classList.remove('show')}
 const key=title+'|'+sub;if(title&&key!==lastLocation){lastLocation=key;card.querySelector('b').textContent=title;card.querySelector('small').textContent=sub;card.classList.add('show');setTimeout(()=>card.classList.remove('show'),3200)}}
function landmarkAt(x,y){return G&&G.dungeons&&G.dungeons.find(d=>d.x===x&&d.y===y)}
function drawLandmark(d,ox,oy){const px=(d.x-ox)*TS,py=(d.y-oy)*TS,s=TS,ctx=cx2d;ctx.save();ctx.imageSmoothingEnabled=false;const pal=d.palette||['#202638','#4c5870','#8fa0ba','#e7edf5'];ctx.shadowColor='#000';ctx.shadowBlur=8*DPR;
 if(d.archetype==='tower'){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(px+s*.5,py+s*.92,s*.75,s*.22,0,0,Math.PI*2);ctx.fill();ctx.fillStyle=pal[1];ctx.fillRect(px-s*.15,py-s*1.95,s*1.3,s*2.8);ctx.fillStyle=pal[0];ctx.fillRect(px-s*.28,py-s*2.1,s*1.56,s*.3);ctx.fillStyle=pal[2];for(let i=0;i<3;i++){ctx.fillRect(px+s*.12,py-s*1.55+i*s*.7,s*.25,s*.28);ctx.fillRect(px+s*.64,py-s*1.25+i*s*.7,s*.22,s*.25)}ctx.fillStyle=pal[3];ctx.fillRect(px+s*.4,py-s*2.42,s*.2,s*.42);ctx.fillStyle='#130f18';ctx.fillRect(px+s*.34,py+s*.35,s*.32,s*.65)}
 else if(d.archetype==='keep'){ctx.fillStyle=pal[1];ctx.fillRect(px-s*.7,py-s*.9,s*2.4,s*1.8);for(const dx of [-.65,.95]){ctx.fillRect(px+dx*s,py-s*1.55,s*.7,s*2.25);ctx.fillStyle=pal[0];ctx.fillRect(px+(dx-.08)*s,py-s*1.72,s*.86,s*.28);ctx.fillStyle=pal[1]}ctx.fillStyle='#17131a';ctx.fillRect(px+s*.25,py+s*.1,s*.48,s*.8)}
 else if(d.archetype==='monastery'||d.archetype==='temple'||d.archetype==='crypt'){ctx.fillStyle=pal[1];ctx.fillRect(px-s*.55,py-s*.85,s*2.1,s*1.7);ctx.beginPath();ctx.moveTo(px-s*.75,py-s*.85);ctx.lineTo(px+s*.5,py-s*1.85);ctx.lineTo(px+s*1.75,py-s*.85);ctx.fill();ctx.fillStyle=pal[2];ctx.fillRect(px+s*.34,py+s*.05,s*.34,s*.8);ctx.fillStyle=pal[3];ctx.beginPath();ctx.arc(px+s*.5,py-s*.48,s*.23,0,Math.PI*2);ctx.fill()}
 else if(d.archetype==='mine'){ctx.fillStyle=pal[0];ctx.beginPath();ctx.moveTo(px-s*.75,py+s);ctx.lineTo(px+s*.05,py-s*1.05);ctx.lineTo(px+s*1.75,py+s);ctx.fill();ctx.fillStyle='#100d0b';ctx.beginPath();ctx.arc(px+s*.5,py+s*.22,s*.65,Math.PI,0);ctx.fill();ctx.fillRect(px-s*.15,py+s*.2,s*1.3,s*.8);ctx.strokeStyle=pal[2];ctx.lineWidth=Math.max(2,s*.08);ctx.strokeRect(px-s*.18,py+s*.18,s*1.36,s*.82)}
 else if(d.archetype==='barrow'){ctx.fillStyle=pal[1];ctx.beginPath();ctx.ellipse(px+s*.5,py+s*.55,s*1.4,s*1.25,0,Math.PI,Math.PI*2);ctx.fill();ctx.fillStyle='#151717';ctx.fillRect(px+s*.2,py+s*.22,s*.6,s*.78);ctx.fillStyle=pal[3];ctx.fillRect(px+s*.46,py-s*.5,s*.08,s*.5)}
 else{ctx.fillStyle=pal[1];ctx.beginPath();ctx.moveTo(px-s*.75,py+s);ctx.lineTo(px,py-s*1.35);ctx.lineTo(px+s*.5,py-s*.75);ctx.lineTo(px+s,py-s*1.4);ctx.lineTo(px+s*1.75,py+s);ctx.fill();ctx.fillStyle=pal[3];for(let i=0;i<5;i++){ctx.fillRect(px+(i*.35-.25)*s,py+((i%2)*.35-.45)*s,s*.12,s*.55)}}ctx.restore()}
function drawEquippedHero(ox,oy){if(!G||!G.p)return;const p=G.p,v=G.pv||p,x=(v.x-ox)*TS,y=(v.y-oy)*TS,s=TS,eq=p.eq||{},ctx=cx2d;ctx.save();ctx.imageSmoothingEnabled=false;const armor=eq.body&&ITEMS[eq.body.key],helm=eq.helm&&ITEMS[eq.helm.key],cloak=eq.cloak&&ITEMS[eq.cloak.key],weapon=eq.weapon&&ITEMS[eq.weapon.key],shield=eq.shield&&ITEMS[eq.shield.key];if(cloak){ctx.fillStyle=isMagic(eq.cloak)?'#5e3f88':'#6b4c38';ctx.beginPath();ctx.moveTo(x+s*.32,y+s*.34);ctx.lineTo(x+s*.18,y+s*.9);ctx.lineTo(x+s*.82,y+s*.9);ctx.lineTo(x+s*.68,y+s*.34);ctx.fill()}if(armor){ctx.fillStyle=armor.def>=7?'#aeb7c7':armor.def>=4?'#7c8799':'#72533d';ctx.fillRect(x+s*.33,y+s*.43,s*.34,s*.34);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x+s*.36,y+s*.46,s*.08,s*.22)}if(helm){ctx.fillStyle=helm.def>=2?'#aab3c2':'#775b45';ctx.fillRect(x+s*.34,y+s*.18,s*.32,s*.22);ctx.fillStyle='#3a2e28';ctx.fillRect(x+s*.4,y+s*.3,s*.2,s*.06)}if(shield){ctx.fillStyle='#8a704a';ctx.beginPath();ctx.moveTo(x+s*.18,y+s*.43);ctx.lineTo(x+s*.34,y+s*.5);ctx.lineTo(x+s*.3,y+s*.78);ctx.lineTo(x+s*.14,y+s*.68);ctx.fill();if(isMagic(eq.shield)){ctx.strokeStyle='#8fd8f0';ctx.lineWidth=2;ctx.stroke()}}if(weapon){ctx.strokeStyle=isMagic(eq.weapon)?'#e8c76a':'#d9dde5';ctx.lineWidth=Math.max(2,s*.065);ctx.beginPath();ctx.moveTo(x+s*.72,y+s*.62);ctx.lineTo(x+s*.94,y+s*.18);ctx.stroke();ctx.strokeStyle='#6f4a2f';ctx.beginPath();ctx.moveTo(x+s*.68,y+s*.7);ctx.lineTo(x+s*.76,y+s*.55);ctx.stroke();if(isMagic(eq.weapon)){ctx.shadowColor='#e8c76a';ctx.shadowBlur=8;ctx.strokeStyle='rgba(232,199,106,.7)';ctx.stroke()}}ctx.restore()}
window.RealmLandmarks={
  drawWorld:function(map,ox,oy){if(map.kind==='world')for(const d of G.dungeons){if(Math.abs(d.x-G.p.x)<18&&Math.abs(d.y-G.p.y)<14)drawLandmark(d,ox,oy)}},
  drawHero:drawEquippedHero
};
const oldUse=window.useStairs;window.useStairs=function(dir){const map=getMap(G.p.mapId);if(map.kind==='world'){const d=G.dungeons.find(q=>q.x===G.p.x&&q.y===G.p.y);if(d){openPanel(d.name);pBody.classList.add('landmark-sheet');const wrap=el('<div class="identity"><canvas width="112" height="112"></canvas><div><div class="hero-title">'+d.name+'</div><div class="note">'+d.subtitle+'</div><div class="dungeon-key"><span>'+d.archetype+'</span><span>'+d.depth+' areas</span><span>tier '+d.tier+'</span></div></div></div>');pBody.appendChild(wrap);const cv=wrap.querySelector('canvas'),ct=cv.getContext('2d');ct.fillStyle=d.palette[0];ct.fillRect(0,0,112,112);ct.fillStyle=d.palette[1];ct.fillRect(18,55,76,45);ct.fillStyle=d.palette[2];ct.fillRect(27,37,58,23);ct.fillStyle=d.palette[3];ct.fillRect(50,15,12,35);d.rooms.forEach((r,i)=>pBody.appendChild(el('<div class="route"><b>'+(i+1)+'. '+r+'</b><small>'+(i===0?'Entrance and orientation':i===d.rooms.length-1?'Boss domain and signature treasure':'A specific functional area of the location')+'</small></div>')));const actions=el('<div class="actions"></div>');actions.appendChild(btnRow(d.archetype==='tower'?'Enter and ascend':'Enter landmark',()=>{pBody.classList.remove('landmark-sheet');closePanel();oldUse(dir)},'primary'));actions.appendChild(btnRow('Leave',()=>{pBody.classList.remove('landmark-sheet');closePanel()}));pBody.appendChild(actions);return}}return oldUse(dir)};
setInterval(locationUpdate,250);setTimeout(()=>{injectUi();if(window.G)decorateDungeons()},100);
})();

(function(){
'use strict';
const EX={version:'3.2'};
function addTerrain(key,ch,fg,bg,walkable,opaque,name){
  if(T[key]!==undefined)return T[key];
  defT(key,ch,fg,bg,walkable,opaque,name);
  const id=T[key],def=TDEF[id];
  if(window.SPR&&SPR.ter){SPR.ter[id]=[];for(let v=0;v<3;v++)SPR.ter[id].push([terSprite(def,0,v),terSprite(def,1,v)]);}
  return id;
}
addTerrain('DEEPRIVER','≈','#83c9ef','#24598d',false,false,'deep river');
addTerrain('FIELD','·','#cab56b','#8e833f',true,false,'cultivated field');

function townTile(t){return t===T.TFLOOR||t===T.TWALL||(TDEF[t]&&TDEF[t].key.startsWith('SHOP_'));}
function validTownArea(map,cx,cy,r){for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){if(!inB(map,x,y))return false;const t=mget(map,x,y);if(t===T.OCEAN||t===T.COAST||t===T.DEEPRIVER||t===T.PEAK||t===T.LAVA)return false;}return true;}
function settlementName(i){const c=window.RealmCreation?.S?.culture||'kern';const names={kern:['Seba','York','Mercer','Kern'],jiavan:['Azir','Qadim','Nahara','Jiavan'],grivmore:['Goran','Vandrig','Phemera','Grivmore'],drow:['Altan','Mirewatch','Rootspire','Vel Damar'],morlakh:['Nya Enclave','Stonebreath','Vanstreim Hall','Deep Concord'],halffolk:['Willow Camp','Crossroad Market','Outrider Rest','Podhome']}[c];return names?.[i]||('Waystead '+(i+1));}
const PROFILES=[
 {size:6,type:'farming village',feature:'Granaries, orchards and a weekly produce market',shops:['W','A','T','B']},
 {size:7,type:'trade town',feature:'A caravan yard, inn district and broad market square',shops:['W','A','M','T','S','B']},
 {size:8,type:'craft city',feature:'Forge quarter, guild workshops and a scholars’ hall',shops:['W','A','M','T','S','B']},
 {size:10,type:'walled capital',feature:'Citadel, grand temple, guild halls and a permanent bazaar',shops:['W','A','M','T','S','B']}
];
function shopTile(letter){return T['SHOP_'+letter];}
function stampSizedTown(map,town,index){
 const p=PROFILES[index],r=p.size,cx=town.x,cy=town.y;
 town.size=r;town.type=p.type;town.feature=p.feature;town.population=[110,360,820,1850][index];town.safeRadius=r+6;
 for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){
   if(!inB(map,x,y))continue;const edge=x===cx-r||x===cx+r||y===cy-r||y===cy+r;
   mset(map,x,y,edge?T.TWALL:T.TFLOOR);
 }

 mset(map,cx,cy-r,T.TFLOOR);mset(map,cx,cy+r,T.TFLOOR);mset(map,cx-r,cy,T.TFLOOR);mset(map,cx+r,cy,T.TFLOOR);
 const spots=[[-Math.max(2,r-3),-Math.max(2,r-3)],[Math.max(2,r-3),-Math.max(2,r-3)],[-Math.max(2,r-3),0],[Math.max(2,r-3),0],[-Math.max(2,r-3),Math.max(2,r-3)],[Math.max(2,r-3),Math.max(2,r-3)]];
 p.shops.forEach((s,i)=>{const q=spots[i];if(q)mset(map,cx+q[0],cy+q[1],shopTile(s));});

 const farmBands=index===3?1:2;
 for(let band=1;band<=farmBands;band++){
   const rr=r+band+1;
   for(let y=cy-rr;y<=cy+rr;y++)for(let x=cx-rr;x<=cx+rr;x++){
     if(!inB(map,x,y)||Math.max(Math.abs(x-cx),Math.abs(y-cy))!==rr)continue;
     const tile=mget(map,x,y);if(td(tile).walk&&tile!==T.RIVER&&tile!==T.ROAD&&h2(x,y,G.seedN+index)>.28)mset(map,x,y,T.FIELD);
   }
 }
}
function findFourth(map){
 const anchors=[[68,170],[188,165],[82,78],[178,78],[128,120]];
 for(const a of anchors)for(let rad=0;rad<55;rad+=3)for(let k=0;k<20;k++){
   const ang=k/20*Math.PI*2,cx=Math.floor(a[0]+Math.cos(ang)*rad),cy=Math.floor(a[1]+Math.sin(ang)*rad);
   if(!validTownArea(map,cx,cy,12)||G.towns.some(t=>cheb(t.x,t.y,cx,cy)<48))continue;
   const town={x:cx,y:cy,name:settlementName(3),stock:null};stockTown(town,4);G.towns.push(town);return town;
 }
 return null;
}
function convertDeepRivers(map){
 for(let y=1;y<map.h-1;y++)for(let x=1;x<map.w-1;x++)if(mget(map,x,y)===T.RIVER){
   const broad=[mget(map,x-1,y),mget(map,x+1,y),mget(map,x,y-1),mget(map,x,y+1)].filter(t=>t===T.RIVER).length;
   if(broad>=2&&h2(x,y,G.seedN+909)>.56)mset(map,x,y,T.DEEPRIVER);
 }
}
function rebuildWorldInfrastructure(map){
 if(G.towns.length<4)findFourth(map);
 G.towns.sort((a,b)=>a.y-b.y||a.x-b.x);
 G.towns.forEach((t,i)=>{t.name=settlementName(i);stampSizedTown(map,t,i);});
 if(window.RealmConsistency)RealmConsistency.buildRoadNetwork(map);
 setupCivilians(map);
}
const previousPlace=window.placeTownsAndDungeons;
window.placeTownsAndDungeons=function(map){previousPlace(map);convertDeepRivers(map);rebuildWorldInfrastructure(map);};

function roadPath(map,start,end){
 const q=[[start.x,start.y]],seen=new Set([start.x+','+start.y]),prev=new Map(),dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];
 let finish=null;
 while(q.length&&seen.size<50000){const [x,y]=q.shift();if(cheb(x,y,end.x,end.y)<=end.size+1){finish=[x,y];break;}for(const [dx,dy] of dirs){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(!inB(map,nx,ny)||seen.has(k))continue;const t=mget(map,nx,ny);if(t!==T.ROAD&&!townTile(t))continue;seen.add(k);prev.set(k,[x,y]);q.push([nx,ny]);}}
 if(!finish)return[];const path=[];let cur=finish;while(cur){path.push(cur);const k=cur[0]+','+cur[1];cur=prev.get(k);}return path.reverse();
}
function setupCivilians(map){
 map.caravans=[];map.farmers=[];
 for(let i=0;i<G.towns.length;i++){
   const a=G.towns[i],b=G.towns[(i+1)%G.towns.length],path=roadPath(map,a,b);
   if(path.length>2)map.caravans.push({x:path[0][0],y:path[0][1],vx:path[0][0],vy:path[0][1],path,index:0,dir:1,from:a.name,to:b.name,cargo:['grain','iron goods','books','salt fish'][i]});
   for(let n=0;n<(i===0?5:i===3?2:3);n++)map.farmers.push({x:a.x+ri(-a.size-2,a.size+2),y:a.y+ri(-a.size-2,a.size+2),vx:a.x,vy:a.y,home:a,phase:ri(0,20),name:n%2?'farmer':'hunter'});
 }
}
function moveCivilians(map){
 if(!map.caravans||G.turn%2)return;
 for(const c of map.caravans){c.vx=c.x;c.vy=c.y;c.index+=c.dir;if(c.index>=c.path.length-1){c.index=c.path.length-1;c.dir=-1;}if(c.index<=0){c.index=0;c.dir=1;}const p=c.path[c.index];c.x=p[0];c.y=p[1];}
 for(const f of map.farmers||[]){f.vx=f.x;f.vy=f.y;f.phase++;const target=f.phase%24<15?{x:f.home.x+ri(-f.home.size-3,f.home.size+3),y:f.home.y+ri(-f.home.size-3,f.home.size+3)}:f.home;const nx=f.x+Math.sign(target.x-f.x),ny=f.y+Math.sign(target.y-f.y);if(inB(map,nx,ny)&&td(mget(map,nx,ny)).walk){f.x=nx;f.y=ny;}}
}
const oldMonstersAct=window.monstersAct;
window.monstersAct=function(){const map=getMap(G.p.mapId);if(map.kind==='world')moveCivilians(map);return oldMonstersAct();};

const oldTryMove=window.tryMove;
window.tryMove=function(dx,dy){
 if(!G||!G.p)return oldTryMove(dx,dy);const map=getMap(G.p.mapId),nx=G.p.x+dx,ny=G.p.y+dy;
 const beforeX=G.p.x,beforeY=G.p.y,t=inB(map,nx,ny)?mget(map,nx,ny):-1;
 oldTryMove(dx,dy);
 if(G.p.x===beforeX&&G.p.y===beforeY)return;
 const slow=t===T.SWAMP||t===T.MOUNT||t===T.SNOW||t===T.TUNDRA||t===T.GLACIER;
 if(slow){log('The terrain slows your travel.','dim');afterPlayerAct(false);}
};

function ensureMiniMap(){
 if(document.getElementById('miniMap'))return;const wrap=document.createElement('div');wrap.id='miniMapWrap';wrap.innerHTML='<canvas id="miniMap" width="180" height="180"></canvas><div>LOCAL MAP</div>';document.getElementById('stage').appendChild(wrap);
 const style=document.createElement('style');style.textContent=`#miniMapWrap{position:absolute;left:10px;top:10px;z-index:7;background:rgba(9,15,27,.9);border:1px solid #526887;border-radius:10px;padding:5px;box-shadow:0 5px 18px #0008;pointer-events:none}#miniMap{display:block;width:132px;height:132px;image-rendering:pixelated;border-radius:6px;background:#050811}#miniMapWrap>div{text-align:center;font-size:9px;letter-spacing:.14em;color:#9db0c8;margin-top:3px}@media(max-width:650px){#miniMapWrap{left:6px;top:54px;padding:3px}#miniMap{width:92px;height:92px}#miniMapWrap>div{display:none}}`;
 document.head.appendChild(style);
}
const MINI_COL={OCEAN:'#173d69',COAST:'#2b6fa3',DEEPRIVER:'#1f5f91',RIVER:'#438fc4',SAND:'#b89a58',GRASS:'#527d42',FOREST:'#245b34',TAIGA:'#356451',JUNGLE:'#1e6333',SWAMP:'#53653a',DESERT:'#a8864d',TUNDRA:'#78958b',SNOW:'#d7e1e6',GLACIER:'#a8d3e5',MOUNT:'#777b82',PEAK:'#b9bec5',VOLC:'#59413a',LAVA:'#dc4f24',ROAD:'#9d7848',FIELD:'#9f9148',TFLOOR:'#c39a68',TWALL:'#774d32',DENT:'#b5a5d0'};
function drawMiniMap(){
 ensureMiniMap();if(!G||!G.p)return;const map=getMap(G.p.mapId),canvas=document.getElementById('miniMap'),ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);const radius=map.kind==='world'?25:16,scale=w/(radius*2+1);
 for(let yy=-radius;yy<=radius;yy++)for(let xx=-radius;xx<=radius;xx++){const x=G.p.x+xx,y=G.p.y+yy;if(!inB(map,x,y))continue;const idx=y*map.w+x;if(!map.explored[idx])continue;const key=TDEF[mget(map,x,y)].key;ctx.fillStyle=MINI_COL[key]||'#555';ctx.fillRect((xx+radius)*scale,(yy+radius)*scale,Math.ceil(scale),Math.ceil(scale));}
 if(map.kind==='world'){
   for(const t of G.towns){const dx=t.x-G.p.x,dy=t.y-G.p.y;if(Math.abs(dx)<=radius&&Math.abs(dy)<=radius){ctx.fillStyle='#f0d27b';ctx.fillRect((dx+radius)*scale-2,(dy+radius)*scale-2,5,5);}}
   for(const c of map.caravans||[]){const dx=c.x-G.p.x,dy=c.y-G.p.y;if(Math.abs(dx)<=radius&&Math.abs(dy)<=radius){ctx.fillStyle='#f2a65a';ctx.fillRect((dx+radius)*scale-1,(dy+radius)*scale-1,3,3);}}
 }
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc((radius+.5)*scale,(radius+.5)*scale,Math.max(2,scale*.8),0,Math.PI*2);ctx.fill();ctx.strokeStyle='#0b1220';ctx.stroke();
}
function drawCivilian(ctx,x,y,kind){ctx.save();if(kind==='caravan'){ctx.fillStyle='#7d4f2b';ctx.fillRect(x+TS*.18,y+TS*.46,TS*.62,TS*.3);ctx.fillStyle='#d2b36a';ctx.fillRect(x+TS*.24,y+TS*.28,TS*.48,TS*.25);ctx.fillStyle='#20242b';ctx.beginPath();ctx.arc(x+TS*.28,y+TS*.8,TS*.1,0,Math.PI*2);ctx.arc(x+TS*.7,y+TS*.8,TS*.1,0,Math.PI*2);ctx.fill();}else{ctx.fillStyle=kind==='hunter'?'#496b46':'#8a6e3e';ctx.fillRect(x+TS*.34,y+TS*.38,TS*.32,TS*.4);ctx.fillStyle='#d1ab82';ctx.fillRect(x+TS*.38,y+TS*.2,TS*.24,TS*.2);ctx.fillStyle='#695030';ctx.fillRect(x+TS*.28,y+TS*.74,TS*.16,TS*.18);ctx.fillRect(x+TS*.56,y+TS*.74,TS*.16,TS*.18);}ctx.restore();}
function drawCivilians(map,ox,oy){if(map.kind!=='world')return;for(const c of map.caravans||[]){const x=((c.vx??c.x)-ox)*TS,y=((c.vy??c.y)-oy)*TS;if(x>-TS&&y>-TS&&x<cv.width&&y<cv.height)drawCivilian(cx2d,x,y,'caravan');}for(const f of map.farmers||[]){const x=((f.vx??f.x)-ox)*TS,y=((f.vy??f.y)-oy)*TS;if(x>-TS&&y>-TS&&x<cv.width&&y<cv.height)drawCivilian(cx2d,x,y,f.name);}}
const oldWCWorld=window.RealmConsistency&&RealmConsistency.renderWorld;
if(window.RealmConsistency)RealmConsistency.renderWorld=function(map,ox,oy){if(oldWCWorld)oldWCWorld(map,ox,oy);drawCivilians(map,ox,oy);};
setInterval(drawMiniMap,180);
window.RealmSettlements=EX;
})();

(function(){
'use strict';
const ROOT=window;
const WorldBible={
 version:'4.0.0',
 title:'The Realm of Kern',
 premise:'A living post-Breaking world where elemental magic, old machinery, city-states and emerging aether technology coexist.',
 cultures:{
  kern:{name:'Kernish',palette:['#4a5568','#c8b06b','#8f2f2f'],architecture:'layered stone walls, military roads, church towers and farm belts',economy:'grain, hemp, leather, tobacco and ceramic marks',tone:'ordered, devout, militarized and suspicious of uncontrolled magic'},
  jiavan:{name:'Jiavani',palette:['#d3a447','#a64d2d','#efe0b1'],architecture:'sandstone terraces, bazaars, exterior stairs, courtyards and science schools',economy:'silk, glass, oils, spices, medicine, gems and silver currency',tone:'honor-bound, cosmopolitan, scientific and commercially wealthy'},
  grivmore:{name:'Grivmorian',palette:['#50633f','#9b6b3e','#b7a878'],architecture:'timber palisades, clan halls, bathhouses, markets and community workshops',economy:'salt, lumber, slate, wool, furs and barter',tone:'clan-centered, elemental, rural, ritualistic and pragmatic'},
  drow:{name:'Drow Enclaves',palette:['#44534d','#738c7d','#9f71ad'],architecture:'bog platforms, root bridges, low towers and spell-warded halls',economy:'reeds, medicines, dyes, bog iron and guarded trade',tone:'insular, philosophical, magically integrated and politically divided'},
  morlakh:{name:'Morlakh Enclaves',palette:['#6f6a61','#d7d1bc','#46515a'],architecture:'stone-cut halls, clay chambers, leather screens and fungus farms',economy:'fungus, beetle shell, stonecraft and communal exchange',tone:'communal, ascetic, subterranean and reluctant to waste life'},
  halffolk:{name:'Half-folk Roads',palette:['#8a6840','#d7b665','#5e7c4e'],architecture:'mobile camps, horse yards, low halls and road markets',economy:'horses, mounted services, preserved foods and itinerant trade',tone:'mobile, convivial, practical and fiercely protective of their pods'}
 },
 species:{
  human:{name:'Human',cultures:['kern','jiavan','grivmore']},
  halforc:{name:'Thal-Born',traits:['enduring','slow to anger','socially stigmatized','work-hardened']},
  dwarf:{name:'Dwarf',traits:['secluded','engineering tradition','outpost traders']},
  halfling:{name:'Halfling',traits:['mounted','mobile','social','roadwise']},
  drow:{name:'Drow',traits:['bog-adapted','spell-blade tradition','philosophical']},
  seaelf:{name:'Sea Elf',traits:['maritime','trade-oriented','blue-water culture']},
  gnome:{name:'Gnome',traits:['experimental','craft-oriented','volatile curiosity']},
  morlakh:{name:'Morlakh',traits:['subterranean','light-sensitive','communal','earth-magic tradition']}
 },
 magic:{
  axes:{horizontal:['Earth','Water'],opposites:['Air','Fire'],vertical:['Spirit','Void']},
  principles:['Magic is woven from elemental talents.','Spirit and Void alter the moral and metaphysical cost of a working.','Schools teach disciplines through different elemental philosophies.','Powerful improvised workings risk fatigue, mutation or social consequences.'],
  elements:{Earth:'matter, endurance, growth and binding',Air:'motion, perception, distance and release',Water:'healing, adaptation, memory and protection',Fire:'energy, appetite, destruction and transformation',Spirit:'connection, life, sanctity and purpose',Void:'sacrifice, absence, corruption and unmaking'}
 },
 technology:{
  fantasy:{label:'Kingdom Age',features:['steel arms','guild craft','horse roads','elemental spellwork','fortified cities']},
  aether:{label:'Aether Age',features:['rune circuits','crystal memory cores','clockwork sentries','signal towers','magically assisted prosthetics','limited sky and ground vehicles'],rule:'Technology must look locally invented from glass, brass, ceramic, crystal, leather, wood and elemental principles; avoid recognizable modern brands or borrowed franchise terminology.'}
 },
 ecology:{
  spicebloom:{
   name:'Amberseed Spicebloom',kind:'seeded perennial',biomes:['dry','plain'],
   description:'A low thorned plant whose seed pods produce an aromatic amber spice after repeated feeding and scarification by venom locusts.',
   lifecycle:['Seeds remain dormant until abraded by locust mouthparts.','Adult plants attract locusts with heat and sweet resin.','Locusts carry sticky seed dust between colonies.','Cultivators maintain sacrificial plots and smoke barriers rather than eliminating the swarm.'],
   harvest:'Pods are cut after the locust flight and cured in shaded clay racks.',
   threat:'The same locusts that cultivate the crop carry venom in their leg spines and can strip exposed fields or overwhelm unprotected travelers.'
  },
  venomLocust:{name:'Glasswing Venom Locust',disposition:'territorial swarm',role:'pollinator, seed scarifier and crop hazard',counterplay:['smoke','wind magic','thick clothing','night harvesting','trained insect-eating birds']},
  sandSerpents:{name:'Spice Serpents',forms:['needle snake','sand adder','burrowing ribbon serpent'],role:'small predators that feed on locust larvae and rodents',constraint:'They can work through loose sand and root beds, but dense stone, claypan and deep excavation are difficult; they do not create vast tunnels or produce spice.'}
 },
 phrases:['This is wind over a grave.','May the night save you.','Honor be with you.','This is my dagger.','A dagger we must bear.'],
 campaignTemplates:[
  {id:'civic_corruption',name:'The Guild Beneath the Market',beats:['public disturbance','retaliation','investigation','faction choice','hidden headquarters','political consequence']},
  {id:'northern_raids',name:'The Road North',beats:['request for aid','unsafe road','damaged farms','besieged settlement','source revealed','regional consequence']},
  {id:'rune_conflict',name:'The Rune Work',beats:['commission','competing patrons','festival arrival','nonviolent options','magical consequence']},
  {id:'border_pressure',name:'The Swamplands Under Pressure',beats:['propaganda','settler movement','guarded trade','cultural conflict','escalation or settlement']},
  {id:'spice_harvest',name:'The Glasswing Harvest',beats:['crop failure rumor','poisoned workers','locust migration','cultivator dispute','swarm management','trade consequence']}
 ]
};
ROOT.RealmBible=WorldBible;
})();

(function(){
'use strict';
const B=window.RealmBible;if(!B)return;
const state={version:1,era:'blended',culture:'kern',renown:0,titles:[],knownLore:[],activeThreads:[],spice:{plants:[],swarms:[],serpents:[],stock:0,venom:0,lastDay:0},chronicle:[]};
function A(){return window.RealmGame}
function U(){return window.RealmSystems}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function pick(R,a){return a[Math.floor(R()*a.length)]}
function card(title,html){const d=document.createElement('div');d.className='realm-card';d.innerHTML='<h3>'+esc(title)+'</h3><div>'+html+'</div>';return d}
function button(t,fn,cls){return A().btnRow(t,fn,cls)}
function initialize(){const a=A();if(!a||!a.G||!a.G.p)return;const map=a.getMap('world');if(!state.spice.plants.length){const R=rng(hash(a.G.seed+'|amberseed'));for(let i=0;i<18;i++){let placed=false;for(let q=0;q<400&&!placed;q++){const x=18+Math.floor(R()*(map.w-36)),y=18+Math.floor(R()*(map.h-36)),g=a.biomeGroup(a.mget(map,x,y));if((g==='dry'||g==='plain')&&!a.G.towns.some(t=>a.cheb(t.x,t.y,x,y)<18)){state.spice.plants.push({id:i,x,y,maturity:.35+R()*.6,health:65+Math.floor(R()*35),cultivated:R()<.48,harvested:false});placed=true;}}}
 for(let i=0;i<7;i++){const p=pick(R,state.spice.plants);state.spice.swarms.push({id:i,x:p.x+Math.floor(R()*7)-3,y:p.y+Math.floor(R()*7)-3,target:p.id,size:18+Math.floor(R()*55),venom:1+Math.floor(R()*3)});}for(let i=0;i<12;i++){const p=pick(R,state.spice.plants);state.spice.serpents.push({id:i,x:p.x+Math.floor(R()*11)-5,y:p.y+Math.floor(R()*11)-5,form:pick(R,B.ecology.sandSerpents.forms),alert:0});}
 if(!state.activeThreads.length){state.activeThreads.push({template:'spice_harvest',stage:0,status:'rumor',location:state.spice.plants.find(p=>p.cultivated)?.id||0});for(const t of B.campaignTemplates.filter(x=>x.id!=='spice_harvest').slice(0,3))state.activeThreads.push({template:t.id,stage:0,status:'rumor'});}state.chronicle.push('The Amberseed plots were established before the beginning of this saga.');}
}
function dayStep(){initialize();advanceThreads();const day=U()?.S?.day||1;if(day<=state.spice.lastDay)return;const map=A().getMap('world'),R=rng(hash(A().G.seed+'|spice-day|'+day));for(const p of state.spice.plants){if(p.harvested){p.maturity=Math.min(1,p.maturity+.035);if(p.maturity>.45)p.harvested=false;}else p.maturity=Math.min(1,p.maturity+.012);}
 for(const s of state.spice.swarms){const target=state.spice.plants.find(p=>p.id===s.target)||pick(R,state.spice.plants);s.x+=Math.sign(target.x-s.x);s.y+=Math.sign(target.y-s.y);if(Math.max(Math.abs(s.x-target.x),Math.abs(s.y-target.y))<=2){target.maturity=Math.min(1,target.maturity+.03);target.health=Math.max(20,target.health-(s.size>55?1:0));if(R()<.08)s.target=pick(R,state.spice.plants).id;}if(R()<.06)s.size=Math.max(8,Math.min(90,s.size+(R()<.5?-4:5)));}
 for(const q of state.spice.serpents){const near=state.spice.swarms.slice().sort((a,b)=>Math.max(Math.abs(a.x-q.x),Math.abs(a.y-q.y))-Math.max(Math.abs(b.x-q.x),Math.abs(b.y-q.y)))[0];if(near&&R()<.55){q.x+=Math.sign(near.x-q.x);q.y+=Math.sign(near.y-q.y);}const t=A().mget(map,q.x,q.y);if(!A().td(t).walk){q.x-=Math.sign(near?near.x-q.x:0);q.y-=Math.sign(near?near.y-q.y:0);}}
 state.spice.lastDay=day;}

function advanceThreads(){const a=A(),u=U();if(!a?.G?.p||!u?.S)return;for(const t of state.activeThreads){if(t.status==='complete')continue;const template=B.campaignTemplates.find(x=>x.id===t.template);if(!template)continue;const trigger=(u.S.day||1)+(state.renown||0)+a.G.p.kills;if(trigger>=(t.stage+1)*8){t.stage++;state.renown+=2;state.chronicle.push('Day '+u.S.day+': '+template.name+' advanced: '+(template.beats[t.stage-1]||'A consequence was resolved.')+'.');if(t.stage>=template.beats.length){t.status='complete';const title=template.name.replace(/^(The|A) /,'');if(!state.titles.includes(title))state.titles.push(title);state.renown+=8;}}}}
function nearby(kind,dist){initialize();const p=A().G.p,arr=state.spice[kind]||[];return arr.filter(q=>Math.max(Math.abs(q.x-p.x),Math.abs(q.y-p.y))<=dist)}
function harvestNearby(){const a=A(),p=nearby('plants',1).find(x=>x.maturity>=.65&&!x.harvested);if(!p){a.log('No ripe Amberseed pods are within reach.','dim');return}const sw=nearby('swarms',4).sort((x,y)=>y.size-x.size)[0];if(sw&&Math.random()<Math.min(.8,.18+sw.size/120)){const dmg=1+Math.floor(sw.venom*Math.random()*3);a.G.p.hp-=dmg;state.spice.venom+=1;a.log('Glasswing locusts slash through your clothing. Venom burns for '+dmg+'.','bad');if(a.G.p.hp<=0)return;}const n=1+Math.floor(p.maturity*3);state.spice.stock+=n;p.harvested=true;p.maturity=.1;U().S.materials.herb=(U().S.materials.herb||0)+1;state.renown+=p.cultivated?1:0;a.log('You cut '+n+' measures of Amberseed spice and preserve one medicinal plant sample.','gold');state.chronicle.push('Day '+U().S.day+': '+a.G.p.name+' harvested Amberseed near a '+(p.cultivated?'cultivated plot':'wild stand')+'.');a.saveGame(true)}
function openRealm(){initialize();const a=A();a.openPanel('Realm Codex');const top=document.createElement('div');top.className='realm-grid';[['◉ World Director',()=>window.RealmWorld?.openHub()],['🧭 World Bible',openBible],['✦ Elemental Weave',openMagic],['🏙 Cultures',openCultures],['🧬 Peoples',openSpecies],['⚙ Aether & Craft',openTech],['🌾 Spice Ecology',openSpice],['📜 Campaign Threads',openThreads],['⚒ Artifacts & Spellcraft',()=>window.RealmAdvanced?.openMythic()],['🏅 Renown',openRenown]].forEach(([t,f])=>top.appendChild(button(t,f)));a.pBody.appendChild(top);a.pBody.appendChild(card(B.title,'<p>'+esc(B.premise)+'</p><small>Canonical lore constrains procedural generation; the simulation creates new histories without replacing the setting.</small>'))}
function openBible(){const a=A();a.openPanel('World Bible');a.pBody.appendChild(card('Canonical foundation','Kingdoms, major cultures, elemental principles, species histories and landmark identities remain fixed. Settlement fortunes, local leaders, encounters and consequences vary by seed.'));a.pBody.appendChild(card('Current presentation mode','<b>'+esc(state.era==='blended'?'Fantasy–Aether Blend':state.era)+'</b><p>Fantasy and emerging science exist in one chronology rather than separate copyrighted genre modes.</p>'));a.pBody.appendChild(button('Use grounded fantasy emphasis',()=>{state.era='fantasy';openBible()}));a.pBody.appendChild(button('Use blended aether emphasis',()=>{state.era='blended';openBible()},'primary'))}
function openCultures(){const a=A();a.openPanel('Cultures of the Realm');for(const [k,c] of Object.entries(B.cultures)){const d=card(c.name,'<b>'+esc(c.tone)+'</b><p>'+esc(c.architecture)+'.</p><small>Trade: '+esc(c.economy)+'</small>');d.style.setProperty('--realm-accent',c.palette[1]);d.appendChild(button(state.culture===k?'Current cultural lens':'Set as cultural lens',()=>{state.culture=k;openCultures()},state.culture===k?'primary':''));a.pBody.appendChild(d)}}
function openSpecies(){const a=A();a.openPanel('Peoples & Species');for(const x of Object.values(B.species))a.pBody.appendChild(card(x.name,'<p>'+esc((x.traits||x.cultures||[]).join(' · '))+'</p>'))}
function openMagic(){const a=A();a.openPanel('The Elemental Weave');a.pBody.appendChild(card('Elemental relation','<div class="element-cross"><b>Spirit</b><span>Earth ——— Water</span><span>Air ——— Fire</span><b>Void</b></div>'));for(const [k,v] of Object.entries(B.magic.elements))a.pBody.appendChild(card(k,esc(v)));a.pBody.appendChild(card('Design rule',B.magic.principles.map(x=>'• '+esc(x)).join('<br>')))}
function openTech(){const a=A();a.openPanel('Craft & Aether');for(const x of Object.values(B.technology))a.pBody.appendChild(card(x.label,(x.features||[]).map(y=>'• '+esc(y)).join('<br>')+(x.rule?'<p>'+esc(x.rule)+'</p>':'')))}
function openSpice(){initialize();const a=A(),e=B.ecology;a.openPanel('Amberseed Ecology');a.pBody.appendChild(card(e.spicebloom.name,'<p>'+esc(e.spicebloom.description)+'</p><b>Harvest:</b> '+esc(e.spicebloom.harvest)+'<p><b>Threat:</b> '+esc(e.spicebloom.threat)+'</p>'));a.pBody.appendChild(card(e.venomLocust.name,'Swarm role: '+esc(e.venomLocust.role)+'<p>Counterplay: '+esc(e.venomLocust.counterplay.join(', '))+'.</p>'));a.pBody.appendChild(card(e.sandSerpents.name,'Forms: '+esc(e.sandSerpents.forms.join(', '))+'<p>'+esc(e.sandSerpents.constraint)+'</p>'));a.pBody.appendChild(card('Current world state','Ripe nearby plants: <b>'+nearby('plants',8).filter(p=>p.maturity>=.65&&!p.harvested).length+'</b><br>Nearby swarms: <b>'+nearby('swarms',8).length+'</b><br>Spice carried: <b>'+state.spice.stock+'</b><br>Venom exposure: <b>'+state.spice.venom+'</b>'));a.pBody.appendChild(button('Harvest a nearby ripe plant',harvestNearby,'primary'))}
function openThreads(){const a=A();a.openPanel('Campaign Threads');for(const t of B.campaignTemplates){const active=state.activeThreads.find(q=>q.template===t.id);a.pBody.appendChild(card((active?'◆ ':'')+t.name,t.beats.map((b,i)=>(active&&i===active.stage?'<b>→ '+esc(b)+'</b>':'• '+esc(b))).join('<br>')))}}
function openRenown(){const a=A();a.openPanel('Renown & Chronicle');a.pBody.appendChild(card('Renown',String(state.renown)+'<p>'+(state.titles.length?state.titles.map(esc).join(' · '):'No formal title yet.')+'</p>'));for(const x of state.chronicle.slice().reverse())a.pBody.appendChild(card('Recorded event',esc(x)))}
function drawWorld(map,ox,oy){if(!A()||map.kind!=='world')return;const ctx=window.cx2d,TS=window.TS,cv=window.cv;if(!ctx||!TS||!cv)return;for(const p of state.spice.plants){const x=(p.x-ox)*TS,y=(p.y-oy)*TS;if(x<-TS||y<-TS||x>cv.width||y>cv.height)continue;ctx.save();ctx.fillStyle=p.cultivated?'#c99533':'#b67f2d';ctx.fillRect(x+TS*.42,y+TS*.28,TS*.16,TS*.5);ctx.fillStyle=p.maturity>.65?'#e8b747':'#6f8b3d';ctx.beginPath();ctx.arc(x+TS*.4,y+TS*.34,TS*.12,0,Math.PI*2);ctx.arc(x+TS*.6,y+TS*.38,TS*.11,0,Math.PI*2);ctx.fill();ctx.restore();}
 for(const s of state.spice.swarms){const x=(s.x-ox)*TS,y=(s.y-oy)*TS;if(x<-TS||y<-TS||x>cv.width||y>cv.height)continue;ctx.save();ctx.fillStyle='rgba(199,180,74,.8)';for(let i=0;i<Math.min(9,2+Math.floor(s.size/10));i++){const q=hash(s.id+'|'+i)%97;ctx.fillRect(x+((q*7)%80)/100*TS,y+((q*13)%65)/100*TS,Math.max(1,TS*.045),Math.max(1,TS*.03));}ctx.restore();}
 for(const q of state.spice.serpents){const x=(q.x-ox)*TS,y=(q.y-oy)*TS;if(x<-TS||y<-TS||x>cv.width||y>cv.height)continue;ctx.save();ctx.strokeStyle='#8f7139';ctx.lineWidth=Math.max(1,TS*.06);ctx.beginPath();ctx.moveTo(x+TS*.25,y+TS*.65);ctx.quadraticCurveTo(x+TS*.5,y+TS*.35,x+TS*.76,y+TS*.62);ctx.stroke();ctx.restore();}}
function install(){const wait=()=>{if(!A()||!U()||!window.RealmConsistency){setTimeout(wait,50);return}initialize();
 const b=document.createElement('button');b.id='bRealm';b.textContent='◉ Realm';b.addEventListener('click',openRealm);document.getElementById('btnbar').insertBefore(b,document.getElementById('bWait'));
 const oldRender=RealmConsistency.renderWorld;RealmConsistency.renderWorld=function(map,ox,oy){if(oldRender)oldRender(map,ox,oy);drawWorld(map,ox,oy)};
 const oldTurn=U().onTurn;U().onTurn=function(){if(oldTurn)oldTurn();dayStep();};
 const oldSer=U().serialize;U().serialize=function(){const x=oldSer?oldSer():{};x.engine4=state;return x};
 const oldLoad=U().load;U().load=function(data){if(oldLoad)oldLoad(data);if(data&&data.engine4)Object.assign(state,data.engine4);setTimeout(initialize,0)};
 document.title='Legends of the Realm';const mark=document.querySelector('.edition-mark');if(mark)mark.textContent='A LIVING CAMPAIGN WORLD';
 };wait()}
window.RealmCampaign={state,openRealm,openSpice,harvestNearby};install();
})();
