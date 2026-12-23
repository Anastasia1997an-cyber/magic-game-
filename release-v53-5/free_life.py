#!/usr/bin/env python3
"""Optional autonomous visual life. Reuses sole idle timer and existing walking/collision."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
code=r'''
/* CASTLE_FREE_LIFE_V53 — optional, local, no automatic care, quests, or world mutations. */
const freeLifeIdleMs=14000;
let freeLifeIdleSince=performance.now(),freeLifeNextAt=freeLifeIdleSince+freeLifeIdleMs,freeLifeOwn=null,freeLifeStarting=false,freeLifeCycle=0;
const freeLifePointers=new Set;
const freeLifeModes=Object.freeze([{value:false,title:'Управляю сама',icon:'☝️'},{value:true,title:'Свободная жизнь',icon:'✨'}]);
const freeLifeAnchors=Object.freeze({
 courtyard:[[35,88],[47,88],[58,87],[64,89]],
 living:[[26,93],[40,93],[55,94],[73,94]],
 kitchen:[[14,94],[25,94],[76,94],[88,94]],
 bedroom:[[20,89],[30,92],[43,94],[67,94]],
 home:[[31,92],[46,93],[62,92],[73,91]],
 wardrobe:[[38,72],[50,72],[62,72]],
 bathroom:[[16,93],[26,94],[75,94],[85,94]]
});
function freeLifeEnabled(){return json('freeLifeMode',false)===true;}
function freeLifeCancel(){
 const own=freeLifeOwn;if(!own)return;freeLifeOwn=null;
 // Only cancel the exact walk object or CSS classes that this controller created.
 // The hero's ordinary abortHero() also stops rides and invalidates actions; never call it here.
 if(own.walk&&heroWalk===own.walk){
  heroWalk=null;own.actor?.classList.remove('walking');
 }
 if(own.visual&&own.actor){own.actor.classList.remove(own.visual);own.actor.classList.remove('freeLifeWaveHasPose');own.spark?.remove();}
}
function freeLifeInterrupt(now=performance.now()){
 freeLifeCancel();freeLifeIdleSince=now;freeLifeNextAt=now+freeLifeIdleMs;
}
function setFreeLife(value){
 putJSON('freeLifeMode',value===true);freeLifeInterrupt();
 for(const button of document.querySelectorAll('[data-free-life-toggle]'))button.setAttribute('aria-pressed',String((button.dataset.freeLifeToggle==='on')===freeLifeEnabled()));
}
function freeLifeControls(){
 const box=el('section','freeLifePrefs');box.setAttribute('aria-label','Управление принцессой');
 const row=el('div','freeLifeModes'),title=el('strong');title.textContent='Как играет Мира?';
 box.append(title,row);
 for(const mode of freeLifeModes){
  const button=makeButton('freeLifeMode',mode.title);button.dataset.freeLifeToggle=mode.value?'on':'off';button.setAttribute('aria-pressed',String(freeLifeEnabled()===mode.value));
  const icon=el('span');icon.textContent=mode.icon;icon.setAttribute('aria-hidden','true');
  const label=el('b');label.textContent=mode.title;button.append(icon,label);button.addEventListener('click',()=>setFreeLife(mode.value));row.append(button);
 }
 const hint=el('small');hint.textContent='Мира гуляет сама, пока ты отдыхаешь. Коснись экрана, чтобы снова управлять ей.';box.append(hint);return box;
}
function freeLifeCanAct(){
 if(!freeLifeEnabled()||document.hidden||freeLifePointers.size||!girl?.isConnected||!stage.isConnected||!shade.hidden||roomTransition||visiting()||prefs.speech)return false;
 // The nursery belongs to Ella's own gameplay. Don't approach the child or
 // start actions while the player uses a cabinet, tool, ride or another activity.
 if(room.id==='nursery'||!['courtyard','living','home','kitchen','bedroom','wardrobe','pillows','bathroom'].includes(room.id))return false;
 if(move||foodDrag||careGesture||castMic||voiceScene||voiceDone||partyData||servingLock.size||toyRoom?.circle||toyRoom?.reading||toyRoom?.rider||toyRoom?.drag||pillowRoom?.flight||pillowRoom?.stand||storyState?.seat||storyState?.tale)return false;
 if(!actionState||actionState.inBath||actionState.carePet||actionState.ride||actionState.jumping||actionState.bedBusy||actionState.cabinet||actionState.careShelf||Number.isInteger(actionState.food)||dressingRoom?.spray)return false;
 if(girl.matches('.seatedPrincess,.trueSeat,.vanitySeated,.bathing,.pajamaMode,.sleep,.welcome,.patting,.pillowJump,.storyReading,.storySitting,.castSpeaking,.speaking,.ridingSwing,.ridingSlide,.gettingUp,.springAir,.springLand,.bathHelper,.washingFriend,.bodyInvisible,.bedChanging,.sleepPending,.needsRest,.nurseryHolding,.nurseryRocking,.onPartyFloor'))return false;
 if(heroWalk&&heroWalk!==freeLifeOwn?.walk)return false;
 if(girl.classList.contains('walking')&&!freeLifeOwn?.walk)return false;
 if(room.id==='bedroom'&&bedtime().hero)return false;
 if(document.querySelector('#timePopover,#weatherPopover,#petOverview .petOverviewPanel:not([hidden]),.nannyWorking,.ellaPillowFlight,.ellaDancing,.ellaWaltzParticipant,.ellaDiscoParticipant'))return false;
 return true;
}
function freeLifeFloorBoxes(){
 const box=stage.getBoundingClientRect();if(!box.width||!box.height)return [];
 const blocks=[];
 const furniture=new Set(['swing','slide','castle','bridge','tree','sofa','chair','table','plant','lamp','books','bath','petbed','bed','fountain','chest','rocker','rockinghorse','pillow','mirror','wardrobe','kchair','pettub','kitchencab','bathcab']);
 for(const node of stage.querySelectorAll('.entity[data-word],.royalPlanter,.storyLounger,.cloudBed,.trampoline,.nurseryBaby,.ellaTravel,.toyFriend')){
  if(node===girl||!node.getClientRects().length||node.classList.contains('pet'))continue;
  const isCompanion=node.matches('.nurseryBaby,.ellaTravel,.toyFriend'),isProp=furniture.has(node.dataset.word)||node.matches('.royalPlanter,.storyLounger,.cloudBed,.trampoline');
  if(!isCompanion&&!isProp)continue;
  const r=node.getBoundingClientRect();if(r.width<3||r.height<3)continue;
  // Only the object's feet/base obstruct our path; the empty area below a tall
  // window or its decoration isn't a wall. Stay away from Ella and guests entirely.
  const padX=isCompanion?4:1.9,padY=isCompanion?3.5:1.4;
  blocks.push([(r.left-box.left)/box.width*100-padX,(r.right-box.left)/box.width*100+padX,(r.top+r.height*(isCompanion?.60:.76)-box.top)/box.height*100-padY,(r.bottom-box.top)/box.height*100+padY]);
 }
 return blocks;
}
function freeLifeLineClear(a,b,blocks){
 const steps=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*1.5));
 for(let k=0;k<=steps;k++){const x=a[0]+(b[0]-a[0])*k/steps,y=a[1]+(b[1]-a[1])*k/steps;if(blocks.some(q=>x>=q[0]&&x<=q[1]&&y>=q[2]&&y<=q[3]))return false;}
 return true;
}
function freeLifePetPoint(x,y){
 if(!['courtyard','living','home'].includes(room.id))return null;
 const choices=[...actors.values()].filter(a=>a.node?.isConnected&&!a.p?.bellySleep&&a.seat==null&&!['sleep','nap'].includes(a.state)&&Number.isFinite(a.x)&&Number.isFinite(a.y)&&a.y>=76);
 if(!choices.length)return null;
 const a=choices[Math.floor(Math.random()*choices.length)];return [limit(a.x+(x<a.x?-14:14),26,74),limit(a.y+4,room.id==='courtyard'?83:88,room.id==='courtyard'?89:94)];
}
function freeLifeTarget(){
 if(reduced.matches||!freeLifeAnchors[room.id]||stage.querySelector('.ellaTravel'))return null; // Avoid triggering Ella's existing follow-Mira AI with an autonomous walk.
 // Wardrobe poses are carefully anchored to the mirror and can't safely be moved
 // while the permanent outfit strip is present. Use gentle idle visuals there.
 if(room.id==='wardrobe'&&dressingRoom)return null;
 const x=parseFloat(girl.style.left),y=parseFloat(girl.style.top);if(!Number.isFinite(x)||!Number.isFinite(y))return null;
 if(room.id==='kitchen'){
  const map=kitchenMap(),current=kitchenNearest(x,y,map);
  const candidates=freeLifeAnchors.kitchen.map(([a,b])=>kitchenNearest(a,b,map)).filter(p=>Math.hypot(p[0]-current[0],p[1]-current[1])>=9);
  return candidates.length?candidates[Math.floor(Math.random()*candidates.length)]:null;
 }
 const blocks=freeLifeFloorBoxes(),candidates=freeLifeAnchors[room.id].map(p=>p.slice()),pet=freeLifePetPoint(x,y);
 if(pet)candidates.unshift(pet);
 const safe=candidates.filter(p=>Math.hypot(p[0]-x,p[1]-y)>=8&&freeLifeLineClear([x,y],p,blocks));
 if(pet&&safe.includes(pet)&&Math.random()<.45)return pet;
 return safe.length?safe[Math.floor(Math.random()*safe.length)]:null;
}
function freeLifeWalk(){
 const actor=girl,target=freeLifeTarget();if(!target)return false;
 // This is the only autonomous walking call. Existing kitchenRoute and walkLine
 // own movement/collisions. Null end callback prevents any sound or care effect.
 freeLifeStarting=true;
 try{walkPrincess(target[0],target[1],null);}finally{freeLifeStarting=false;}
 if(heroWalk?.actor===actor){freeLifeOwn={actor,walk:heroWalk,roomId:room.id};return true;}
 return false;
}
function freeLifeVisual(now,kind){
 const actor=girl;if(!actor?.isConnected)return false;
 const visual=['freeLifeWave','freeLifeSmile','freeLifeQuiet'][kind%3];
 actor.classList.add(visual);
 if(visual==='freeLifeWave'&&actor.querySelector('.paintPose.pose-wave'))actor.classList.add('freeLifeWaveHasPose');
 let spark=null;if(visual==='freeLifeSmile'){spark=el('span','freeLifeSpark');spark.textContent='♡';spark.setAttribute('aria-hidden','true');actor.append(spark);}
 freeLifeOwn={actor,visual,spark,roomId:room.id,until:now+2100};return true;
}
function freeLifeTick(now=performance.now()){
 if(!freeLifeCanAct()){
  if(freeLifeOwn)freeLifeCancel();
  // A busy screen isn't considered bored; require a fresh idle period.
  freeLifeIdleSince=now;freeLifeNextAt=now+freeLifeIdleMs;return;
 }
 if(freeLifeOwn){
  const own=freeLifeOwn;
  if(own.actor!==girl||own.roomId!==room.id){freeLifeCancel();freeLifeInterrupt(now);return;}
  if(own.walk){if(heroWalk===own.walk)return;freeLifeOwn=null;}
  else if(now<own.until)return;else freeLifeCancel();
 }
 if(now-freeLifeIdleSince<freeLifeIdleMs||now<freeLifeNextAt)return;
 const step=freeLifeCycle++%4;
 // Interleave calm travel and little visuals; never invoke care, feeding,
 // wardrobe, story, pet or multiplayer actions.
 if((step===0||step===2)&&freeLifeWalk()){}
 else freeLifeVisual(now,step);
 freeLifeNextAt=now+17000+Math.random()*8000;
}
function freeLifeInput(e){
 if(e.type==='pointerdown')freeLifePointers.add(e.pointerId);
 else if(e.type==='pointerup'||e.type==='pointercancel')freeLifePointers.delete(e.pointerId);
 else if(e.type==='pointermove'&&!freeLifePointers.has(e.pointerId)&&!e.buttons)return;
 freeLifeInterrupt();
}
// Capture, but never preventDefault, stopPropagation, capture the pointer or add
// a screen hit area. The existing interaction gets the same original event.
for(const type of ['pointerdown','pointermove','pointerup','pointercancel','click','keydown','wheel','input','change','dragstart','contextmenu'])window.addEventListener(type,freeLifeInput,{capture:true,passive:true});
window.addEventListener('blur',()=>{freeLifePointers.clear();freeLifeInterrupt()});
window.addEventListener('pagehide',()=>{freeLifePointers.clear();freeLifeInterrupt()});
document.addEventListener('visibilitychange',()=>{freeLifePointers.clear();freeLifeInterrupt()});
'''
repl("function startLife(){",code+"\nfunction startLife(){")
# Replace the previous home/courtyard idle wander, not the existing markDirt/return greeting.
repl('const a=()=>{if(document.hidden||markDirt(),"wardrobe"!==room.id&&!document.hidden&&shade.hidden&&girl&&!move&&Date.now()-lastActive>28e3&&(lastActive=Date.now(),["home","courtyard"].includes(room.id)&&!reduced.matches&&!actionState.ride&&!partyData)){const e=girl,t=room.princess;e&&!heroWalk&&walkPrincess(limit(t[0]+(Math.random()<.5?-12:12),12,88),t[1],null)}setTimeout(a,4200)};setTimeout(a,4200)', 'let freeLifeLastDirt=performance.now();const a=()=>{const now=performance.now();if(!document.hidden&&now-freeLifeLastDirt>=4200){freeLifeLastDirt=now;markDirt()}freeLifeTick(now);setTimeout(a,1000)};setTimeout(a,1000)')
repl("function walkPrincess(e,t,o){if(!girl)return;","function walkPrincess(e,t,o){if(!freeLifeStarting)freeLifeInterrupt();if(!girl)return;")
repl("function abortHero(){playVersion++","function abortHero(){freeLifeInterrupt();playVersion++")
repl("function paint(){rendered++","function paint(){freeLifeInterrupt();rendered++")
repl("function openPanel(e,t=\"\"){","function openPanel(e,t=\"\"){freeLifeInterrupt();")
repl("function travelRoom(e){if(!e||e.id===room.id||roomTransition)return;","function travelRoom(e){if(!e||e.id===room.id||roomTransition)return;freeLifeInterrupt();")
repl('function settings(){openPanel("settings","Настройки для взрослых");castleThemeChooser();','function settings(){openPanel("settings","Настройки для взрослых");panel.append(freeLifeControls());castleThemeChooser();')
repl("head.append(heading,noteEl);panel.append(head);const list=el('div','journeyGrid');","head.append(heading,noteEl);panel.append(head,freeLifeControls());const list=el('div','journeyGrid');")
css=r'''
.freeLifePrefs{margin:8px 0 11px;padding:8px 10px 9px;border:1px solid #e8cdda;border-radius:16px;background:#fff8f4;color:#795570}
.freeLifePrefs>strong{font-size:13px;font-weight:700;display:block;margin:0 0 6px}
.freeLifeModes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.freeLifeMode{display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:5px;border:1px solid #e2cad8;border-radius:12px;background:#fffcf8;color:#825b78;text-align:center;touch-action:manipulation;cursor:pointer}
.freeLifeMode span{font-size:19px}.freeLifeMode b{font-size:11px;line-height:1.2}
.freeLifeMode[aria-pressed=true]{background:#e8d8f1;border-color:#b78bc6;color:#6d4980}
.freeLifePrefs>small{font-size:11px;line-height:1.28;display:block;margin-top:6px;color:#846a81}
#stage .girl.freeLifeWaveHasPose .paintPose.pose-idle{opacity:0}
#stage .girl.freeLifeWaveHasPose .paintPose.pose-wave{opacity:1}
#stage .girl.freeLifeWave .piece{animation:freeLifeSoftSway .72s ease-in-out 2}
#stage .girl.freeLifeWave .rigArmR{animation:storyWave .38s ease-in-out 4 alternate;transform-origin:45% 13%}
#stage .girl.freeLifeSmile .piece{animation:freeLifeHappyHop .95s ease-in-out 1}
#stage .girl.freeLifeQuiet .piece{animation:freeLifeSoftSway 1.8s ease-in-out 1}
.freeLifeSpark{position:absolute;left:62%;top:4%;font-size:clamp(16px,2.4vw,25px);color:#e6a1ba;text-shadow:0 1px 5px #fff9f9;pointer-events:none;animation:freeLifeSpark 1.65s ease-out both}
@keyframes freeLifeSoftSway{0%,100%{translate:0 0}50%{translate:0 -2px}}
@keyframes freeLifeHappyHop{0%,100%{translate:0 0}45%{translate:0 -6px}}
@keyframes freeLifeSpark{0%{opacity:0;translate:0 6px}25%{opacity:1}85%,100%{opacity:0;translate:0 -18px}}
@media(prefers-reduced-motion:reduce){#stage .girl:is(.freeLifeWave,.freeLifeSmile,.freeLifeQuiet) .piece,#stage .girl.freeLifeWave .rigArmR,.freeLifeSpark{animation:none!important}}
'''
repl('</head>','<style id="castleFreeLifeV53">'+css+'</style></head>')
p.write_text(s)
