(function(){
'use strict';
const prev=window.RealmLandmarks||{};
function h(x,y,s=0){let n=Math.imul((x|0)^0x9e3779b9,374761393)+Math.imul((y|0)^s,668265263);n=(n^(n>>>13))*1274126177;return ((n^(n>>>16))>>>0)/4294967295}
function rect(c,col,x,y,w,hh){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(hh)))}
function terrainDetails(map,ox,oy){
 const c=cx2d, cols=cv.width/TS, rows=cv.height/TS, x0=Math.floor(ox),y0=Math.floor(oy);
 c.save();c.imageSmoothingEnabled=false;
 for(let y=y0;y<=y0+Math.ceil(rows);y++)for(let x=x0;x<=x0+Math.ceil(cols);x++){
  if(!inB(map,x,y))continue;const idx=y*map.w+x;if(!map.explored[idx])continue;
  const k=td(mget(map,x,y)).key,px=(x-ox)*TS,py=(y-oy)*TS,r=h(x,y,17);
  if(k==='GRASS'||k==='TUNDRA'){
   c.globalAlpha=.55; c.strokeStyle=k==='GRASS'?'#496d3c':'#7c8569';c.lineWidth=Math.max(1,DPR);
   for(let i=0;i<3;i++){const q=h(x*7+i,y*11,91);c.beginPath();c.moveTo(px+TS*(.18+q*.62),py+TS*(.74+h(i,x+y)*.16));c.lineTo(px+TS*(.16+q*.62),py+TS*(.59+h(i,y)*.1));c.stroke()}
   if(r>.73){c.fillStyle=r>.88?'#f4d56a':'#e8eff7';c.fillRect(px+TS*(.25+r*.35),py+TS*(.28+r*.28),Math.max(1,DPR*2),Math.max(1,DPR*2))}
  }else if(k==='FOREST'||k==='TAIGA'||k==='JUNGLE'){
   const evergreen=k==='TAIGA', col=evergreen?'#214c3c':k==='JUNGLE'?'#1e623b':'#2d673e';
   c.globalAlpha=.92;c.fillStyle='rgba(4,10,8,.22)';c.beginPath();c.ellipse(px+TS*.53,py+TS*.74,TS*.32,TS*.12,0,0,Math.PI*2);c.fill();
   rect(c,'#5f4228',px+TS*.47,py+TS*.39,TS*.1,TS*.42);
   c.fillStyle=col;for(let i=0;i<3;i++){c.beginPath();c.arc(px+TS*(.35+i*.15),py+TS*(.28+(i%2)*.08),TS*(evergreen?.22:.24),0,Math.PI*2);c.fill()}
   c.fillStyle='rgba(183,224,157,.22)';c.beginPath();c.arc(px+TS*.42,py+TS*.19,TS*.09,0,Math.PI*2);c.fill();
  }else if(k==='ROAD'){
   c.globalAlpha=.45;c.strokeStyle='#5d4933';c.lineWidth=Math.max(1,TS*.035);c.setLineDash([TS*.13,TS*.09]);
   c.beginPath();c.moveTo(px+TS*.3,py);c.lineTo(px+TS*.3,py+TS);c.moveTo(px+TS*.7,py);c.lineTo(px+TS*.7,py+TS);c.stroke();c.setLineDash([]);
   if(r>.82){rect(c,'#72563b',px+TS*.1,py+TS*.75,TS*.16,TS*.06);rect(c,'#9b825f',px+TS*.77,py+TS*.2,TS*.1,TS*.05)}
  }else if(k==='SWAMP'){
   c.globalAlpha=.48;c.strokeStyle='#6b8a55';c.lineWidth=Math.max(1,DPR);
   for(let i=0;i<4;i++){const q=.16+i*.2;c.beginPath();c.moveTo(px+TS*q,py+TS*.86);c.lineTo(px+TS*(q-.03),py+TS*(.53+h(i,x)*.18));c.stroke()}
   c.fillStyle='rgba(171,211,177,.18)';c.beginPath();c.ellipse(px+TS*.58,py+TS*.7,TS*.25,TS*.09,0,0,Math.PI*2);c.fill();
  }else if(k==='MOUNT'||k==='PEAK'){
   c.globalAlpha=.5;c.strokeStyle='#c7d0da';c.lineWidth=Math.max(1,DPR);c.beginPath();c.moveTo(px+TS*.15,py+TS*.75);c.lineTo(px+TS*.5,py+TS*.19);c.lineTo(px+TS*.87,py+TS*.76);c.stroke();
   if(k==='PEAK'){c.fillStyle='rgba(245,249,255,.75)';c.beginPath();c.moveTo(px+TS*.39,py+TS*.37);c.lineTo(px+TS*.5,py+TS*.19);c.lineTo(px+TS*.61,py+TS*.37);c.fill()}
  }else if(k==='SNOW'||k==='GLACIER'){
   c.globalAlpha=.45;c.strokeStyle='#dff6ff';c.lineWidth=Math.max(1,DPR);c.beginPath();c.moveTo(px+TS*.12,py+TS*.36);c.quadraticCurveTo(px+TS*.5,py+TS*.27,px+TS*.88,py+TS*.39);c.stroke();
  }else if(k==='TWALL'||k.indexOf('SHOP')===0){
   const roof=k.indexOf('SHOP')===0?'#8f4639':'#5f4d48';c.globalAlpha=.95;rect(c,'rgba(0,0,0,.22)',px+TS*.08,py+TS*.72,TS*.84,TS*.17);rect(c,'#7a665b',px+TS*.14,py+TS*.35,TS*.72,TS*.48);
   c.fillStyle=roof;c.beginPath();c.moveTo(px+TS*.08,py+TS*.38);c.lineTo(px+TS*.5,py+TS*.09);c.lineTo(px+TS*.92,py+TS*.38);c.fill();rect(c,'#d1aa6c',px+TS*.44,py+TS*.56,TS*.14,TS*.27);rect(c,'#8fc2d0',px+TS*.22,py+TS*.48,TS*.13,TS*.12);rect(c,'#8fc2d0',px+TS*.66,py+TS*.48,TS*.13,TS*.12);
  }
 }
 c.restore();
}
function heroLayer(ox,oy){
 if(!window.G||!G.p)return;const p=G.p,v=G.pv||p,c=cx2d,s=TS,x=(v.x-ox)*s,y=(v.y-oy)*s,eq=p.eq||{};
 const moving=Math.abs(v.x-p.x)+Math.abs(v.y-p.y)>.035, phase=moving?Math.sin(ANIMT/75):Math.sin(ANIMT/430)*.16, flip=(p.face||1)<0;
 c.save();c.imageSmoothingEnabled=false;c.translate(x+s/2,y+s/2);if(flip)c.scale(-1,1);c.translate(-s/2,-s/2);
 const px=u=>u*s, magic=i=>i&&typeof isMagic==='function'&&isMagic(i);

 if(eq.cloak){c.fillStyle=magic(eq.cloak)?'#60438b':'#6e4934';c.beginPath();c.moveTo(px(.31),px(.34));c.quadraticCurveTo(px(.15-phase*.02),px(.62),px(.21-phase*.045),px(.91));c.lineTo(px(.76-phase*.03),px(.88));c.quadraticCurveTo(px(.73),px(.56),px(.66),px(.34));c.fill()}

 c.fillStyle='#2f3441';rect(c,c.fillStyle,px(.38+phase*.035),px(.66),px(.11),px(.22));rect(c,c.fillStyle,px(.53-phase*.035),px(.66),px(.11),px(.22));
 rect(c,'#4a3428',px(.35+phase*.04),px(.84),px(.16),px(.09));rect(c,'#4a3428',px(.51-phase*.04),px(.84),px(.16),px(.09));

 const body=eq.body&&ITEMS[eq.body.key], metal=body&&body.def>=4;
 rect(c,metal?'#8794a8':'#5d6f91',px(.31),px(.37),px(.38),px(.34));
 if(body){rect(c,metal?'#b7c0ce':'#8d7355',px(.36),px(.4),px(.28),px(.08));rect(c,metal?'#667387':'#453b35',px(.47),px(.47),px(.06),px(.22));rect(c,'rgba(255,255,255,.24)',px(.35),px(.41),px(.05),px(.23))}

 rect(c,metal?'#768497':'#d2a87b',px(.22-phase*.025),px(.4),px(.11),px(.27));rect(c,metal?'#768497':'#d2a87b',px(.68+phase*.025),px(.4),px(.11),px(.27));

 c.fillStyle='#d7ad83';c.beginPath();c.arc(px(.5),px(.27),px(.16),0,Math.PI*2);c.fill();rect(c,'#47362f',px(.36),px(.14),px(.28),px(.09));
 if(eq.helm){const helm=ITEMS[eq.helm.key];c.fillStyle=helm.def>=2?'#a7b1c1':'#72573f';c.beginPath();c.arc(px(.5),px(.25),px(.18),Math.PI,0);c.lineTo(px(.68),px(.31));c.lineTo(px(.32),px(.31));c.fill();rect(c,'#303541',px(.39),px(.26),px(.22),px(.045))}

 if(eq.shield){c.fillStyle=magic(eq.shield)?'#526f9d':'#806542';c.beginPath();c.moveTo(px(.17-phase*.02),px(.43));c.lineTo(px(.35-phase*.02),px(.48));c.lineTo(px(.31-phase*.02),px(.77));c.lineTo(px(.14-phase*.02),px(.67));c.closePath();c.fill();c.strokeStyle=magic(eq.shield)?'#9fe8ff':'#b69a68';c.lineWidth=Math.max(1,DPR*1.4);c.stroke()}
 if(eq.weapon){const glow=magic(eq.weapon);c.save();c.translate(px(.76+phase*.02),px(.54));c.rotate(-.62+phase*.05);if(glow){c.shadowColor='#f3d86c';c.shadowBlur=8*DPR}rect(c,'#60452f',-px(.025),0,px(.05),px(.31));rect(c,glow?'#f5e38f':'#d7dde8',-px(.035),-px(.31),px(.07),px(.34));rect(c,'#af8b55',-px(.11),-px(.02),px(.22),px(.045));c.restore()}

 if(p.inv&&p.inv.length>8){rect(c,'#694a32',px(.66),px(.43),px(.12),px(.26));rect(c,'#9a754b',px(.68),px(.46),px(.08),px(.04))}
 if((eq.weapon&&/bow/i.test(ITEMS[eq.weapon.key].name||''))){c.strokeStyle='#845f36';c.lineWidth=Math.max(1,DPR*1.5);c.beginPath();c.moveTo(px(.7),px(.2));c.lineTo(px(.75),px(.7));c.stroke()}
 c.restore();
}
window.RealmLandmarks={
 drawWorld:function(map,ox,oy){terrainDetails(map,ox,oy);if(prev.drawWorld)prev.drawWorld(map,ox,oy)},
 drawHero:function(ox,oy){heroLayer(ox,oy)}
};

window.openMapPanel=function(){
 openPanel('Field Atlas');const map=getMap(G.p.mapId),wrap=el('<div class="atlas-frame"><div class="atlas-title">'+(map.kind==='world'?'Known Realm':'Surveyed Interior')+'</div></div>');pBody.appendChild(wrap);
 const c=document.createElement('canvas');c.id='mapCv';c.width=map.w;c.height=map.h;wrap.appendChild(c);const ctx=c.getContext('2d');ctx.fillStyle='#d3b77e';ctx.fillRect(0,0,c.width,c.height);const img=ctx.createImageData(map.w,map.h);
 for(let i=0;i<map.w*map.h;i++){if(!map.explored[i])continue;const t=TDEF[map.tiles[i]],key=t.key;let col=[118,111,74];if(/FOREST|TAIGA|JUNGLE/.test(key))col=[54,91,56];else if(/OCEAN|COAST|RIVER/.test(key))col=[57,105,126];else if(/MOUNT|PEAK/.test(key))col=[100,94,88];else if(/SNOW|GLACIER/.test(key))col=[219,225,217];else if(/SWAMP/.test(key))col=[69,91,67];else if(/DESERT|SAND/.test(key))col=[186,147,81];else if(key==='ROAD')col=[113,72,42];else if(key==='DENT')col=[159,66,38];else if(key==='TFLOOR'||key.indexOf('SHOP')===0||key==='TWALL')col=[155,112,55];img.data[i*4]=col[0];img.data[i*4+1]=col[1];img.data[i*4+2]=col[2];img.data[i*4+3]=255}
 ctx.putImageData(img,0,0);ctx.fillStyle='#fff7d6';ctx.fillRect(G.p.x-1,G.p.y-1,3,3);ctx.strokeStyle='#3e2b1d';ctx.strokeRect(.5,.5,c.width-1,c.height-1);
 pBody.appendChild(el('<div class="note atlas-note">Parchment records only what this hero has explored. Roads, settlements, water, mountains, and named landmarks retain their own symbols.</div>'));
};
function title(){const e=document.querySelector('.edition-mark');if(e)e.textContent='A LIVING CAMPAIGN WORLD';document.title='Legends of the Realm'}
title();
})();

(function(){
'use strict';
const D={
 cultures:{
  kern:{name:'Kern',desc:'Militarized farmland, layered stone cities, the Church, ceramic marks.',accent:'#b89a5a'},
  jiavan:{name:'Jiavan',desc:'Sandstone terraces, bazaars, alchemy, medicine, silk and honor law.',accent:'#d08b3e'},
  grivmore:{name:'Grivmore',desc:'Clan lands, timber forts, druids, barter, furs and elemental rites.',accent:'#72824f'},
  drow:{name:'Drow Enclaves',desc:'Bog cities, root bridges, spell-swords and integrated Spirit–Void thought.',accent:'#8a6da0'},
  morlakh:{name:'Morlakh Enclaves',desc:'Subterranean communes, stone halls, fungus farms and earth shamans.',accent:'#9a9280'},
  halffolk:{name:'Half-folk Roads',desc:'Mounted caravans, road markets, preserved food and protective outriders.',accent:'#b88a4a'}
 },
 species:{
  human:{name:'Human',desc:'Adaptable and culturally diverse.',mods:{}},
  halforc:{name:'Thal-Born',desc:'A lineage found across Kernish, caravan, frontier, scholarly and guild communities.',mods:{st:1,co:1}},
  dwarf:{name:'Dwarf',desc:'Stout engineer and outpost trader.',mods:{co:2,dx:-1}},
  halfling:{name:'Halfling',desc:'Roadwise, social and naturally mounted.',mods:{dx:1,st:-1}},
  gnome:{name:'Gnome',desc:'Experimental, tough and craft-minded.',mods:{co:1,iq:1,st:-1}},
  drow:{name:'Drow',desc:'Bog-adapted, learned and magically integrated.',mods:{iq:2,co:-1}},
  seaelf:{name:'Sea Elf',desc:'Maritime, agile and trade-oriented.',mods:{dx:2,co:-1}},
  morlakh:{name:'Morlakh',desc:'Rare subterranean people whose surface presence follows exceptional deep-earth events.',mods:{st:1,co:1,dx:-1}}
 },
 classes:{
  fighter:{name:'Fighter',desc:'Weapon mastery, armor and direct combat.',spells:0,gear:['ssword','larmor','buckler'],mods:{st:1}},
  ranger:{name:'Ranger',desc:'Tracking, bows, survival and animal knowledge.',spells:0,gear:['lbow','dagger','cloak','boots'],mods:{dx:1}},
  rogue:{name:'Rogue',desc:'Stealth, locks, streetcraft and opportunism.',spells:0,gear:['dagger','larmor'],mods:{dx:1}},
  bard:{name:'Bard',desc:'Performance, languages, charm and limited elemental song.',spells:1,gear:['dagger','book'],mods:{iq:1}},
  trainedMage:{name:'Trained Mage',desc:'Guild education, four core elements and disciplined spell study.',spells:2,gear:['gstaff','book','p_mana'],mods:{iq:2,co:-1}},
  wildMage:{name:'Wild Mage',desc:'All elements open, improvised power and greater casting risk.',spells:2,gear:['gstaff','p_mana'],mods:{iq:1}},
  druid:{name:'Druid',desc:'Elemental nature magic, survival and transformation.',spells:2,gear:['gstaff','cloak'],mods:{co:1,iq:1}},
  preacher:{name:'Preacher',desc:'Healing, spiritual wards and religious knowledge.',spells:2,gear:['gstaff','book'],mods:{co:1}},
  paladin:{name:'Paladin',desc:'Armored guardian with healing and protective rites.',spells:1,gear:['ssword','larmor','buckler'],mods:{st:1,co:1}},
  alchemist:{name:'Jiavani Alchemist',desc:'Potions, compounds, thrown mixtures and enchantment.',spells:0,gear:['dagger','book','p_heal','p_mana'],mods:{iq:2,st:-1}}
 },
 backgrounds:{
  fisher:{name:'Fishing-Village Competitor',desc:'Aquatic lore, nets, spear traditions and practical endurance.',upgrade:'fisher'},
  caravan:{name:'Former Caravan Guard',desc:'Road knowledge, trade, survival and a pack mount.',upgrade:'merchant'},
  hunter:{name:'Wilderness Hunter',desc:'Tracking, bowcraft and living from the land.',upgrade:'hunter'},
  locksmith:{name:'Dwarven Locksmith',desc:'Engineering, locks, acid and unconventional entry.',upgrade:'smith'},
  stableboy:{name:'Stablehand Storyteller',desc:'Horses, bluff, performance and mounted ambition.',upgrade:'guard'},
  urchin:{name:'City Urchin',desc:'Streetwise, stealth, rumor gathering and hidden knives.',upgrade:'wanderer'},
  scholar:{name:'Runic Scholar',desc:'Lore, elemental theory and spell construction.',upgrade:'scholar'},
  escaped:{name:'Escaped Laborer',desc:'Endurance, restraint and fierce opposition to needless violence.',upgrade:'wanderer'},
  devotee:{name:'Church Devotee',desc:'Healing, religion, motive-reading and moral certainty.',upgrade:'guard'},
  wanderer:{name:'Wanderer',desc:'No strong institutional ties; balanced and adaptable.',upgrade:'wanderer'}
 },
 spells:{
  marrow:{name:'Magic Arrow',element:'Air / Force',desc:'Reliable ranged bolt.'},
  cure:{name:'Cure Wounds',element:'Water / Spirit',desc:'Restore health.'},
  shield:{name:'Shield',element:'Earth / Air',desc:'Temporary protection.'},
  phase:{name:'Phase Door',element:'Air / Void',desc:'Short-range relocation.'},
  detect:{name:'Detect Monsters',element:'Air / Spirit',desc:'Sense nearby creatures.'},
  fbolt:{name:'Fire Bolt',element:'Fire',desc:'Direct burning attack.'},
  resist:{name:'Resist Elements',element:'Earth / Water',desc:'Reduce elemental harm.'},
  mapping:{name:'Magic Mapping',element:'Air / Earth',desc:'Reveal surroundings.'}
 }
};
const compatibility={kern:['human','halforc','dwarf','halfling','seaelf'],jiavan:['human','halforc','halfling','seaelf','gnome'],grivmore:['human','halforc','dwarf','halfling','gnome'],drow:['drow','halforc','human'],morlakh:['morlakh','dwarf','gnome'],halffolk:['halfling','human','halforc','seaelf']};
const faiths={unaligned:'Unaligned',lord:'Church of the Lord',oldgods:'Old Elemental Gods',greatspirit:'The Great Spirit',roadgods:'Road and Harvest Gods',deepstone:'Deep-Stone Traditions'};
const S={culture:'kern',species:'human',classId:'fighter',background:'fisher',religion:'unaligned',era:'blended',spells:[],ready:false,outsider:false};
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function optionGrid(id,data,onPick){const box=document.getElementById(id);box.innerHTML='';for(const [key,v] of Object.entries(data)){const b=document.createElement('button');b.type='button';b.className='creation-choice';b.dataset.key=key;b.innerHTML='<b>'+esc(v.name)+'</b><small>'+esc(v.desc)+'</small>';b.onclick=()=>{onPick(key);renderAll()};box.appendChild(b)}}
function mark(id,key){document.querySelectorAll('#'+id+' .creation-choice').forEach(b=>b.classList.toggle('on',b.dataset.key===key))}
function allowedSpellCount(){return D.classes[S.classId].spells||0}
function normalizeSpells(){const n=allowedSpellCount();if(n===0)S.spells=[];else{S.spells=S.spells.filter(x=>D.spells[x]);while(S.spells.length<n){const k=Object.keys(D.spells).find(x=>!S.spells.includes(x));if(!k)break;S.spells.push(k)}S.spells=S.spells.slice(0,n)}}
function spellPool(){const all=Object.keys(D.spells),c=S.classId;if(c==='trainedMage')return all.filter(k=>!['shadow'].includes(k));if(c==='preacher'||c==='paladin')return all.filter(k=>['heal','shield','light'].includes(k));if(c==='druid')return all.filter(k=>['heal','frost','shield','light'].includes(k));if(c==='bard')return all.filter(k=>['light','magicArrow','shield'].includes(k));if(c==='wildMage')return all;return []}
function renderSpells(){normalizeSpells();const box=document.getElementById('spellChoiceGrid');box.innerHTML='';const n=allowedSpellCount();document.getElementById('spellChoiceNote').textContent=n?('Choose '+n+' starting '+(n===1?'spell':'spells')+'.'):'This class begins without memorized spells.';for(const k of spellPool()){const v=D.spells[k];const b=document.createElement('button');b.type='button';b.className='creation-choice spell-choice';b.dataset.key=k;b.disabled=n===0;b.innerHTML='<b>'+esc(v.name)+'</b><small>'+esc(v.element)+' · '+esc(v.desc)+'</small>';b.onclick=()=>{if(S.spells.includes(k))S.spells=S.spells.filter(x=>x!==k);else if(S.spells.length<n)S.spells.push(k);else{S.spells.shift();S.spells.push(k)}renderSpells()};b.classList.toggle('on',S.spells.includes(k));box.appendChild(b)}}
function summary(){const c=D.cultures[S.culture],sp=D.species[S.species],cl=D.classes[S.classId],bg=D.backgrounds[S.background];document.getElementById('creationSummary').innerHTML='<b>'+esc(sp.name)+' '+esc(cl.name)+'</b><span>'+esc(c.name)+' · '+esc(bg.name)+' · '+esc(S.era==='aether'?'Aether-forward':S.era==='fantasy'?'Grounded fantasy':'Blended age')+(S.outsider?' · Outsider origin':'')+' · '+esc(faiths[S.religion])+'</span><small>'+(S.spells.length?'Starting magic: '+S.spells.map(x=>esc(D.spells[x].name)).join(', '):'No starting spells')+'</small>'}
function renderAll(){mark('cultureGrid',S.culture);mark('speciesGrid',S.species);mark('classGrid',S.classId);mark('backgroundGrid',S.background);mark('religionGrid',S.religion);mark('eraGrid',S.era);renderSpells();summary()}
function build(){
 const title=document.getElementById('title'),card=title&&title.querySelector('.card');if(!card||document.getElementById('titleSplash'))return;
 const original=document.getElementById('titleMain');original.classList.add('creation-hidden');
 const splash=document.createElement('div');splash.id='titleSplash';splash.innerHTML='<canvas id="coverArt" width="720" height="860" aria-label="Procedurally generated fantasy cover art"></canvas><div class="cover-copy"><div class="cover-kicker">AN A LIVING REALM</div><h1>Legends of the Realm</h1><p>A living campaign world of old kingdoms, elemental magic, dangerous roads and emerging aether craft.</p><button id="newJourney" class="primary go">Begin a New Journey</button><button id="continueJourney" class="go hidden">Continue Saved Journey</button><button id="rerollCover" class="cover-small">Reroll Cover Art</button></div>';
 card.insertBefore(splash,card.firstChild);
 const creator=document.createElement('div');creator.id='characterCreator';creator.className='creation-hidden';creator.innerHTML='<div class="creator-head"><button id="backToCover">← Cover</button><div><h2>Create Your Hero</h2><p>Your culture, people, calling and background shape starting equipment, magic and how the realm reads you.</p></div></div><section><h3>World Lens</h3><div id="eraGrid" class="creation-grid compact"></div></section><section><h3>Culture of Origin</h3><div id="cultureGrid" class="creation-grid"></div></section><section><h3>Species</h3><div id="speciesGrid" class="creation-grid"></div></section><section><h3>Class</h3><div id="classGrid" class="creation-grid"></div></section><section><h3>Background</h3><div id="backgroundGrid" class="creation-grid"></div></section><section><h3>Faith or Philosophy</h3><div id="religionGrid" class="creation-grid compact"></div></section><section><h3>Starting Spellbook</h3><p id="spellChoiceNote" class="creation-note"></p><div id="spellChoiceGrid" class="creation-grid"></div></section><div id="creationSummary" class="creation-summary"></div><div id="baseCreationMount"></div>';
 card.appendChild(creator);document.getElementById('baseCreationMount').appendChild(original);original.classList.remove('creation-hidden');

 const eraData={fantasy:{name:'Grounded Fantasy',desc:'Steel, roads, guild craft and elemental magic dominate.'},blended:{name:'Blended Age',desc:'Fantasy society with rare brass, crystal and rune-circuit technology.'},aether:{name:'Aether-Forward',desc:'The same realm later in its history, with stronger magitech presence.'}};
 optionGrid('eraGrid',eraData,k=>S.era=k);optionGrid('cultureGrid',D.cultures,k=>{S.culture=k;const ok=compatibility[k]||[];if(!ok.includes(S.species)){S.species=ok[0]||'human';S.outsider=false}});optionGrid('speciesGrid',D.species,k=>{S.species=k;S.outsider=!(compatibility[S.culture]||[]).includes(k)});optionGrid('classGrid',D.classes,k=>{S.classId=k;normalizeSpells()});optionGrid('backgroundGrid',D.backgrounds,k=>S.background=k);optionGrid('religionGrid',Object.fromEntries(Object.entries(faiths).map(([k,name])=>[k,{name,desc:'Shapes dialogue, rites and faction standing.'}])),k=>S.religion=k);renderAll();
 const showCreator=()=>{splash.classList.add('creation-hidden');creator.classList.remove('creation-hidden');drawCover()};
 document.getElementById('newJourney').onclick=showCreator;document.getElementById('backToCover').onclick=()=>{creator.classList.add('creation-hidden');splash.classList.remove('creation-hidden')};document.getElementById('continueJourney').onclick=()=>document.getElementById('tLoad').click();document.getElementById('rerollCover').onclick=()=>drawCover(Math.random().toString(36));if(localStorage.getItem('realm_save'))document.getElementById('continueJourney').classList.remove('hidden');
 setTimeout(()=>{const bg=document.getElementById('backgroundSelect');if(bg){bg.previousElementSibling?.classList.add('hidden');bg.classList.add('hidden')}},100);
 drawCover();
}
function rng(seed){let h=2166136261;for(const ch of seed){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function drawCover(extra){const cv=document.getElementById('coverArt');if(!cv)return;const c=cv.getContext('2d'),seed=(document.getElementById('tSeed')?.value||'realm')+'|'+(extra||'cover'),R=rng(seed),w=cv.width,h=cv.height;c.clearRect(0,0,w,h);const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#09061c');sky.addColorStop(.45,'#35225f');sky.addColorStop(.72,'#e05a3d');sky.addColorStop(1,'#160d16');c.fillStyle=sky;c.fillRect(0,0,w,h);

 for(let i=0;i<180;i++){const x=R()*w,y=R()*h*.55,r=R()*2.2;c.fillStyle='rgba(255,245,205,'+(.25+R()*.75)+')';c.fillRect(x,y,r,r)}
 for(let i=0;i<5;i++){const x=R()*w,y=80+R()*250,rr=70+R()*130,g=c.createRadialGradient(x,y,0,x,y,rr);g.addColorStop(0,'rgba('+(120+R()*100|0)+','+(60+R()*80|0)+',190,.22)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-rr,y-rr,rr*2,rr*2)}

 const mx=110+R()*500,my=90+R()*170,mr=55+R()*55;c.fillStyle='#f7e6ae';c.beginPath();c.arc(mx,my,mr,0,Math.PI*2);c.fill();c.fillStyle='rgba(94,55,92,.22)';for(let i=0;i<8;i++){c.beginPath();c.arc(mx+(R()-.5)*mr*1.4,my+(R()-.5)*mr*1.4,5+R()*16,0,Math.PI*2);c.fill()}

 const mountain=(base,col,amp,steps)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,h);c.lineTo(0,base);for(let i=0;i<=steps;i++){const x=i*w/steps,y=base-(R()*.75+.25)*amp*(i%2?1:.55);c.lineTo(x,y)}c.lineTo(w,h);c.closePath();c.fill()};mountain(500,'#1c1830',190,12);mountain(590,'#281a2b',140,18);mountain(675,'#120e18',90,24);

 const tx=450+R()*130,ground=660,tw=95+R()*45,th=270+R()*110;c.fillStyle='#0a0710';c.fillRect(tx,ground-th,tw,th);c.beginPath();c.moveTo(tx-18,ground-th);c.lineTo(tx+tw/2,ground-th-70);c.lineTo(tx+tw+18,ground-th);c.fill();for(let y=ground-th+45;y<ground-25;y+=55){c.fillStyle='#ffb24a';c.fillRect(tx+tw*.25,y,tw*.18,22);c.fillRect(tx+tw*.6,y,tw*.16,22)}

 c.save();c.translate(160+R()*180,250+R()*100);c.rotate(-.2+R()*.4);c.strokeStyle='#10091b';c.lineWidth=22;c.lineCap='round';c.beginPath();c.moveTo(-80,40);c.bezierCurveTo(-20,-20,60,35,120,-15);c.stroke();c.fillStyle='#10091b';c.beginPath();c.moveTo(40,15);c.lineTo(5,-80);c.lineTo(82,-5);c.fill();c.beginPath();c.moveTo(65,12);c.lineTo(125,-62);c.lineTo(108,5);c.fill();c.restore();

 const hx=230+R()*150,hy=710;c.save();c.translate(hx,hy);c.fillStyle='#09070b';c.beginPath();c.arc(0,-145,34,0,Math.PI*2);c.fill();c.fillRect(-38,-120,76,120);c.beginPath();c.moveTo(-38,-105);c.lineTo(-95,-15);c.lineTo(-55,-5);c.lineTo(-5,-82);c.fill();c.beginPath();c.moveTo(38,-105);c.lineTo(92,-22);c.lineTo(58,-7);c.lineTo(5,-82);c.fill();c.fillRect(-32,0,24,110);c.fillRect(10,0,24,110);c.strokeStyle='#f7b04a';c.lineWidth=6;c.beginPath();c.moveTo(55,-95);c.lineTo(115,-235);c.stroke();c.strokeStyle='rgba(255,151,54,.35)';c.lineWidth=20;c.stroke();c.restore();

 c.globalAlpha=.12;for(let i=0;i<7000;i++){c.fillStyle=R()>.5?'#fff':'#000';c.fillRect(R()*w,R()*h,1,1)}c.globalAlpha=1;c.strokeStyle='#d6a85b';c.lineWidth=10;c.strokeRect(8,8,w-16,h-16);c.strokeStyle='#2b1439';c.lineWidth=4;c.strokeRect(20,20,w-40,h-40);
}
function applyToPlayer(p){const sp=D.species[S.species],cl=D.classes[S.classId],bg=D.backgrounds[S.background];p.species=sp.name;p.className=cl.name;p.culture=D.cultures[S.culture].name;p.originCulture=S.culture;p.worldLens=S.era;p.backgroundName=bg.name;p.religion=faiths[S.religion];p.outsiderOrigin=S.outsider;p.spells=S.spells.slice();p.openElements=S.classId==='trainedMage'?['Earth','Air','Water','Fire']:S.classId==='wildMage'?['Earth','Air','Water','Fire','Spirit','Void']:S.classId==='druid'?['Earth','Air','Water','Fire']:S.classId==='preacher'||S.classId==='paladin'?['Spirit','Water','Air']:[];for(const [k,v] of Object.entries(sp.mods||{}))p[k]=Math.max(1,p[k]+v);for(const [k,v] of Object.entries(cl.mods||{}))p[k]=Math.max(1,p[k]+v);if(window.RealmSystems?.S)window.RealmSystems.S.background=bg.upgrade; if(window.RealmCampaign?.state){window.RealmCampaign.state.culture=S.culture;window.RealmCampaign.state.era=S.era==='aether'?'aether':S.era==='fantasy'?'fantasy':'blended'}
 const a=window.RealmGame;if(a){p.eq.weapon=null;p.eq.body=null;p.eq.shield=null;for(const key of cl.gear){if(!a.ITEMS[key])continue;const it=a.makeItem(key);it.kn=true;const slot=a.ITEMS[key].slot;if(slot&&p.eq[slot]===null)p.eq[slot]=it;else p.inv.push(it)}a.recalcMax(p);p.hp=p.hpMax;p.mp=p.mpMax}}
window.RealmCreation={D,S,build,applyToPlayer,drawCover,getSelection:()=>JSON.parse(JSON.stringify(S))};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

(function(){
'use strict';
const wait=()=>{const G=window.RealmGame,S=window.RealmSystems,C=window.RealmCreation,W=window.RealmCampaign;if(!G||!S||!C||!W){setTimeout(wait,40);return;}
const cultureData={kern:{currency:'marks',buy:1,faith:'Church of the Lord'},jiavan:{currency:'najii',buy:1.08,faith:'Code of Muvan'},grivmore:{currency:'barter value',buy:.92,faith:'Old Elemental Gods'},drow:{currency:'trade seals',buy:1.05,faith:'The Great Spirit'},morlakh:{currency:'communal credit',buy:.88,faith:'Deep-Stone Traditions'},halffolk:{currency:'road coin',buy:.96,faith:'Road and Harvest Gods'}};
const oldOpen=G.openPanel;const identity=()=>{const p=G.G?.p;if(!p)return;const hud=document.getElementById('hudStatus');if(hud)hud.title=[p.species,p.culture,p.className,p.religion].filter(Boolean).join(' · ')};
const originalUpdate=G.updateHud;G.updateHud=function(){originalUpdate();identity()};
const oldSave=G.saveGame;G.saveGame=function(auto){if(G.G?.p){G.G.p.saveSchema=5;G.G.p.realmIdentity={species:G.G.p.species,culture:G.G.p.culture,className:G.G.p.className,background:G.G.p.backgroundName,religion:G.G.p.religion,openElements:G.G.p.openElements||[]};}oldSave(auto)};
const b=document.getElementById('bChar');if(b)b.textContent='◈ Character';
const mapButton=document.getElementById('bMap');if(mapButton)mapButton.textContent='🗺 Atlas';
const mainMenu=document.getElementById('bMenu');if(mainMenu)mainMenu.setAttribute('aria-label','Open game menu');
const style=document.createElement('style');style.textContent='.identity-strip{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:8px 0}.identity-strip span{padding:7px;border:1px solid #6d5739;background:#20180f;border-radius:6px}.regional-note{font-size:.86rem;color:#cbb98d}.creation-choice.disabled{opacity:.42}.creation-choice.outsider:after{content:"Outsider";display:block;color:#d5a65c;font-size:.72rem}';document.head.appendChild(style);
const observer=new MutationObserver(()=>{const title=document.getElementById('panelTitle');if(title?.textContent==='Hero')title.textContent='Character';});observer.observe(document.getElementById('panel'),{subtree:true,childList:true,characterData:true});
const addRegionalGuide=()=>{const btn=document.getElementById('bRealm');if(!btn)return;btn.textContent='◉ World';btn.title='World Bible, cultures, campaign threads and chronicle'};addRegionalGuide();
};wait();
})();
