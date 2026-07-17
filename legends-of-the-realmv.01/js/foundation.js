(function(){
'use strict';
let ctx=null, master=null, ambience=null, music=null, enabled=localStorage.getItem('lotn_audio')!=='off';
let musicTimer=null, ambientTimer=null, lastBiome='';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function init(){
  if(ctx||!enabled)return;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  ctx=new AC();master=ctx.createGain();ambience=ctx.createGain();music=ctx.createGain();
  master.gain.value=.62;ambience.gain.value=.32;music.gain.value=.22;
  ambience.connect(master);music.connect(master);master.connect(ctx.destination);
  startMusic();
}
function resume(){if(!enabled)return;init();if(ctx&&ctx.state==='suspended')ctx.resume()}
function setEnabled(v){enabled=!!v;localStorage.setItem('lotn_audio',enabled?'on':'off');if(enabled){resume();startMusic()}else stopAll();updateButton()}
function toggle(){setEnabled(!enabled)}
function updateButton(){const b=document.getElementById('audioToggle');if(b){b.textContent=enabled?'🔊':'🔇';b.setAttribute('aria-label',enabled?'Mute sound':'Enable sound')}}
function stopAll(){if(musicTimer)clearInterval(musicTimer);if(ambientTimer)clearInterval(ambientTimer);musicTimer=ambientTimer=null;if(ctx){try{ctx.close()}catch(e){}ctx=null;master=ambience=music=null}}
function osc(freq,dur=.12,type='sine',vol=.08,dest){if(!enabled)return;resume();if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,ctx.currentTime);g.gain.setValueAtTime(0.0001,ctx.currentTime);g.gain.exponentialRampToValueAtTime(vol,ctx.currentTime+.008);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+dur);o.connect(g);g.connect(dest||master);o.start();o.stop(ctx.currentTime+dur+.02)}
function noise(dur=.12,vol=.05,filter=1200){if(!enabled)return;resume();if(!ctx)return;const n=Math.max(1,Math.floor(ctx.sampleRate*dur)),buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=buf;f.type='lowpass';f.frequency.value=filter;g.gain.value=vol;s.connect(f);f.connect(g);g.connect(master);s.start()}
function chord(freqs,dur=.8,vol=.025){freqs.forEach((f,i)=>setTimeout(()=>osc(f,dur,'sine',vol,music),i*35))}
function sfx(name,detail){if(!enabled)return;resume();switch(name){
case'move': noise(.035,.014,500);break;
case'attack': osc(95,.08,'sawtooth',.07);noise(.08,.045,1800);break;
case'miss': osc(210,.08,'triangle',.025);break;
case'hit': noise(.1,.08,900);osc(72,.11,'square',.035);break;
case'hurt': osc(88,.22,'sawtooth',.08);noise(.15,.045,700);break;
case'death': [180,145,110,73].forEach((f,i)=>setTimeout(()=>osc(f,.35,'triangle',.065),i*90));break;
case'pickup': [660,880].forEach((f,i)=>setTimeout(()=>osc(f,.09,'sine',.045),i*55));break;
case'gold': [740,990,1240].forEach((f,i)=>setTimeout(()=>osc(f,.08,'triangle',.035),i*45));break;
case'door': noise(.24,.05,400);break;
case'ui': osc(430,.05,'sine',.018);break;
case'level': [392,523,659,784].forEach((f,i)=>setTimeout(()=>osc(f,.22,'triangle',.055),i*95));break;
case'heal': [392,523,659].forEach((f,i)=>setTimeout(()=>osc(f,.32,'sine',.045),i*70));break;
case'teleport': noise(.32,.055,3000);[330,660,990].forEach((f,i)=>setTimeout(()=>osc(f,.35,'sine',.035),i*35));break;
case'spell': {const e=(detail||'').toLowerCase();if(e.includes('fire')){noise(.25,.08,2200);osc(130,.28,'sawtooth',.06)}else if(e.includes('frost')){[1200,900,1400].forEach((f,i)=>setTimeout(()=>osc(f,.22,'sine',.04),i*40))}else if(e.includes('storm')){noise(.28,.10,5000);osc(75,.22,'square',.05)}else if(e.includes('shadow')){osc(120,.5,'sine',.06);osc(178,.45,'triangle',.03)}else{[440,660,880].forEach((f,i)=>setTimeout(()=>osc(f,.2,'sine',.035),i*40))}break;}
}}
function startMusic(){if(!enabled)return;resume();if(!ctx||musicTimer)return;const scales=[[110,146.83,164.81,220],[98,130.81,146.83,196],[130.81,174.61,196,261.63]];let step=0;musicTimer=setInterval(()=>{if(document.hidden||!ctx)return;const s=scales[(Math.floor(Date.now()/30000))%scales.length],root=s[step%s.length];chord([root,root*1.5,root*2],2.6,.012);if(step%2===0)osc(root/2,2.8,'sine',.016,music);step++},2900)}
function setBiome(b){if(!enabled||b===lastBiome)return;lastBiome=b;resume();if(ambientTimer)clearInterval(ambientTimer);const tick=()=>{if(!ctx||document.hidden)return;if(/ocean|coast|river|swamp|wet/.test(b)){noise(1.5,.012,700)}else if(/forest|taiga|grass|plain/.test(b)){noise(.7,.009,2400);if(Math.random()<.35)osc(1100+Math.random()*500,.08,'sine',.008,ambience)}else if(/snow|glacier|tundra|cold/.test(b)){noise(1.2,.01,1500)}else if(/volc|lava|fire/.test(b)){noise(.45,.025,350);if(Math.random()<.3)osc(55,.18,'sawtooth',.012,ambience)}else{noise(.35,.008,900)}};tick();ambientTimer=setInterval(tick,1800)}
document.addEventListener('pointerdown',resume,{once:true});document.addEventListener('keydown',resume,{once:true});
window.AudioEngine={init,resume,toggle,setEnabled,get enabled(){return enabled},updateButton,sfx,setBiome};
setTimeout(updateButton,0);
})();

(function(){
'use strict';
let canvas,ctx,particles=[],last=0;
function setup(){
 const stage=document.getElementById('stage');if(!stage||document.getElementById('fxOverlay'))return;
 canvas=document.createElement('canvas');canvas.id='fxOverlay';canvas.setAttribute('aria-hidden','true');stage.appendChild(canvas);ctx=canvas.getContext('2d');resize();window.addEventListener('resize',resize);
 document.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>window.AudioEngine&&AudioEngine.sfx('ui')));
 requestAnimationFrame(loop);
}
function resize(){if(!canvas)return;const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);canvas.width=r.width*d;canvas.height=r.height*d;ctx.setTransform(d,0,0,d,0,0)}
function add(type,x,y,color='#fff',count=10){for(let i=0;i<count;i++)particles.push({type,x,y,vx:(Math.random()-.5)*2.8,vy:(Math.random()-.7)*2.6,life:1,color,size:1+Math.random()*3})}
function loop(t){const dt=Math.min(32,t-last||16)/16;last=t;if(ctx){const w=canvas.clientWidth,h=canvas.clientHeight;ctx.clearRect(0,0,w,h);const up=window.RealmSystems&&RealmSystems.S;const weather=window.RealmWorld&&RealmWorld.S&&RealmWorld.S.weather;const season=up&&up.season;
  if(weather){const k=String(weather.kind||weather.type||'').toLowerCase();ctx.save();if(k.includes('rain')||k.includes('storm')){ctx.strokeStyle='rgba(165,205,235,.34)';ctx.lineWidth=1;for(let i=0;i<55;i++){const x=(i*79+t*.42)%w,y=(i*137+t*.85)%h;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-5,y+13);ctx.stroke()}}else if(k.includes('fog')){const g=ctx.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(215,228,235,.05)');g.addColorStop(.5,'rgba(215,228,235,.16)');g.addColorStop(1,'rgba(215,228,235,.04)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}ctx.restore()}
  if(season===3){ctx.fillStyle='rgba(245,251,255,.62)';for(let i=0;i<25;i++){const x=(i*113+t*.018*(i%4+1))%w,y=(i*67+t*.025*(i%3+1))%h;ctx.fillRect(x,y,2,2)}}
  for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.08*dt;p.life-=.035*dt;if(p.life<=0){particles.splice(i,1);continue}ctx.globalAlpha=p.life;ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.size,p.size)}ctx.globalAlpha=1;
 }requestAnimationFrame(loop)}
function pulse(kind){const s=document.getElementById('stage');if(!s)return;s.classList.remove('pulse-hit','pulse-heal','pulse-spell');void s.offsetWidth;s.classList.add(kind==='heal'?'pulse-heal':kind==='spell'?'pulse-spell':'pulse-hit')}
function toast(text,cls=''){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.className=cls;t.textContent=text;t.classList.add('show');clearTimeout(t._to);t._to=setTimeout(()=>t.classList.remove('show'),1700)}
window.Presentation={setup,add,pulse,toast};
setTimeout(setup,0);
})();

(function(){
'use strict';
const cache=new Map();
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rnd(seed){return()=>((seed=Math.imul(seed^seed>>>15,1|seed)+0x6D2B79F5|0),(seed^seed>>>14)>>>0)/4294967296}
const pals=[['#252336','#e6d2a4','#8b4d35','#d9b44a'],['#18253b','#b9dbea','#4a7ca8','#eef7ff'],['#2b1d30','#d88bb1','#8d3457','#f0c05a'],['#263026','#a9d27d','#477552','#e5d28d'],['#251f1a','#d7a66c','#8c5633','#efdfb2']];
function make(key,kind,size=48){const id=key+'|'+kind+'|'+size;if(cache.has(id))return cache.get(id);const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');x.imageSmoothingEnabled=false;const R=rnd(hash(id)),p=pals[Math.floor(R()*pals.length)];x.clearRect(0,0,24,24);
 function q(a,b,w,h,col){x.fillStyle=col;x.fillRect(a,b,w,h)} function mir(a,b,w,h,col){q(a,b,w,h,col);q(24-a-w,b,w,h,col)}

 q(5,21,14,2,'rgba(20,20,30,.35)');
 if(kind==='weapon'){
   const t=key.includes('staff')?'staff':key.includes('axe')?'axe':key.includes('hammer')?'hammer':key.includes('spear')?'spear':'sword';
   x.save();x.translate(12,12);x.rotate(-.7);x.translate(-12,-12);q(11,3,2,16,p[1]);q(10,16,4,2,p[3]);q(11,18,2,4,p[2]);
   if(t==='axe'){q(5,4,7,5,p[2]);q(5,5,3,3,p[1])} else if(t==='hammer'){q(6,3,12,5,p[2]);q(7,4,10,2,p[3])} else if(t==='staff'){q(10,2,4,4,p[3]);q(11,0,2,3,p[1])} else if(t==='spear'){q(9,1,6,5,p[1]);q(11,0,2,2,p[3])} else {q(9,1,6,4,p[1]);q(11,0,2,2,p[3])}x.restore();
 }else if(kind==='armor'){
   if(key.includes('ring')||key.includes('amulet')){x.strokeStyle=p[3];x.lineWidth=3;x.beginPath();x.arc(12,12,6,0,7);x.stroke();q(10,5,4,4,p[1])}
   else if(key.includes('helm')||key.includes('cap')){q(6,6,12,10,p[2]);q(8,4,8,3,p[1]);q(7,13,10,3,p[0]);q(10,13,4,2,p[3])}
   else if(key.includes('shield')||key.includes('buckler')||key.includes('kite')){q(5,4,14,13,p[2]);q(7,6,10,10,p[0]);q(10,7,4,8,p[3]);q(7,10,10,3,p[3]);mir(5,17,3,3,p[2])}
   else {q(6,5,12,14,p[2]);q(9,3,6,4,p[1]);q(8,8,8,8,p[0]);q(11,7,2,10,p[3]);mir(4,7,3,10,p[2])}
 }else {q(7,5,10,14,p[2]);q(9,3,6,4,p[1]);q(9,8,6,6,p[0]);mir(5,8,2,8,p[2]);q(10,10,1,1,p[3]);q(13,10,1,1,p[3])}

 for(let i=0;i<8;i++)if(R()>.45)q(3+Math.floor(R()*18),3+Math.floor(R()*17),1,1,R()>.5?p[1]:p[3]);
 const o=document.createElement('canvas');o.width=o.height=size;const ox=o.getContext('2d');ox.imageSmoothingEnabled=false;ox.drawImage(c,0,0,size,size);const url=o.toDataURL();cache.set(id,url);return url}
 window.PixelArt={item:(it,size)=>{const A=window.RealmGame;const b=A&&A.ITEMS?A.ITEMS[it.key]:{kind:'armor'};return make((it.pre||'')+it.key+(it.suf||''),b.kind,size)},entity:(key,size)=>make(key,'entity',size)};
})();
