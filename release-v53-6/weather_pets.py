#!/usr/bin/env python3
"""Yard-only, transient pet shelter behaviour. Uses existing actor walking and frame loop."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
code=r'''
/* CASTLE_WEATHER_PETS_V53 — ephemeral actor metadata only, no database writes. */
let weatherPetStates=new WeakMap,weatherPetLastTick=-1e9,weatherPetWasWet=false,weatherPetSlotKey='',weatherPetLastMode=null,weatherPetCuePending=false,weatherPetCueNode=null,weatherPetCueUntil=0;
function weatherPetMode(){const mode=stage.dataset.weather;return room.id==='courtyard'&&!visiting()&&(mode==='rain'||mode==='storm')?mode:null;}
function weatherPetAwake(a){
 return !!a?.node?.isConnected&&!a.p.bellySleep&&!a.p.tummySad&&!petIsSleeping(a.p.id)&&!['nap','sleep'].includes(a.state)&&a.seat==null&&a.storyBed==null&&!a.node.matches('.full,.bellySleeping,.inPetTub,.held');
}
function weatherPetMeta(a){let m=weatherPetStates.get(a);if(!m){m={slot:null,walk:null,deferUntil:0,sheltered:false};weatherPetStates.set(a,m);}return m;}
function weatherPetStopOwned(a,m,t){
 if(m?.walk&&a.walking===m.walk){a.walking=null;a.after=null;setAction(a,'idle',t,600);}
 if(m){m.walk=null;m.sheltered=false;}
}
function weatherPetRemove(a,t){
 const m=weatherPetStates.get(a);weatherPetStopOwned(a,m,t);
 a.node.classList.remove('weatherPetWet','weatherPetStorm','weatherPetSheltered','weatherPetShiver');
 a.node.querySelector('.weatherPetDrops')?.remove();
 if(m){m.slot=null;weatherPetStates.delete(a);}
}
function weatherPetClearCue(){weatherPetCueNode?.remove();weatherPetCueNode=null;weatherPetCueUntil=0;}
function weatherPetReset(){
 weatherPetClearCue();weatherPetLastMode=null;weatherPetCuePending=false;
 weatherPetStates=new WeakMap;weatherPetLastTick=-1e9;weatherPetWasWet=false;weatherPetSlotKey='';
}
function weatherPetPause(id){
 if(!weatherPetMode())return;
 const a=actors.get(id);if(!a)return;
 const m=weatherPetMeta(a);
 // The existing manual action owns the actor from now on; our metadata doesn't
 // cancel a replacement walk, pose, drag, saved position, or care action.
 m.deferUntil=performance.now()+7000;m.walk=null;m.sheltered=false;
 a.node.classList.remove('weatherPetSheltered','weatherPetShiver');
}
function weatherPetBusy(){
 return document.hidden||!shade.hidden||roomTransition||prefs.speech||!!move||!!foodDrag||!!careGesture||!!voiceScene||!!voiceDone||!!castMic||!!partyData||!!heroWalk||girl?.classList.contains('patting')||freeLifePointers.size>0;
}
function weatherPetDecor(a,m,mode,quiet){
 const node=a.node;node.classList.add('weatherPetWet');node.classList.toggle('weatherPetStorm',mode==='storm');
 node.classList.toggle('weatherPetSheltered',m.sheltered);
 node.classList.toggle('weatherPetShiver',mode==='storm'&&!quiet&&!a.walking&&!reduced.matches);
 if(!node.querySelector('.weatherPetDrops')){
  const drops=el('span','weatherPetDrops');drops.setAttribute('aria-hidden','true');
  for(let i=0;i<3;i++){const d=el('i');d.style.setProperty('--drop-delay',(-i*.37)+'s');drops.append(d);}
  node.append(drops);
 }
}
function weatherPetSlots(t){
 const box=stage.getBoundingClientRect();if(!box.width||!box.height)return;
 const slide=itemNode('slide'),sr=slide?.isConnected?fitImage(slide):null,
       left=sr?(sr.left-box.left)/box.width*100:12,
       width=sr?sr.width/box.width*100:25,
       bottom=sr?(sr.top+sr.height-box.top)/box.height*100:72;
 const active=[...actors.values()].filter(a=>weatherPetAwake(a)||a.node.classList.contains('held'));
 const key=[Math.round(box.width),Math.round(box.height),Math.round(left),Math.round(width),Math.round(bottom),...active.map(a=>a.p.id)].join('|');
 if(key===weatherPetSlotKey)return;weatherPetSlotKey=key;
 const q=(x,y)=>[limit(x,10,90),limit(y,70,87)];
 // The little pets take the clear front edge of the slide's alcove. Bigger
 // sprites reserve space beside it, along the nearby tree/arch and bridge.
 const slideSlots=[q(left+width*.24,bottom+7),q(left+width*.76,bottom+8),q(left+width*.53,bottom+15),q(left+width+4,bottom+12)];
 const edgeSlots=[q(left+width+15,bottom+5),q(left-3,bottom+14),q(left+width+22,bottom+15),q(left+width+33,bottom+5),q(73,82),q(85,87),q(64,87),q(12,86),q(43,87),q(90,75),q(56,76),q(27,86),q(78,74)];
 const reserved=[],hero=girl?.getBoundingClientRect(),heroX=hero?(hero.left+hero.width*.5-box.left)/box.width*100:50,heroY=hero?(hero.bottom-box.top)/box.height*100:90;
 const sizes=active.map(a=>{const r=a.node.getBoundingClientRect();return {a,w:limit(r.width/box.width*100,7,30),h:limit(r.height/box.height*100,9,38),large:['horse','pony','unicorn','sheep'].includes(a.p.look)};}).sort((a,b)=>Number(a.large)-Number(b.large)||a.w-b.w||a.a.index-b.a.index);
 for(const size of sizes){
  const pool=size.large?edgeSlots.concat(slideSlots):slideSlots.concat(edgeSlots);
  const score=p=>{
   let cost=0;
   for(const r of reserved){const dx=Math.abs(p[0]-r.p[0]),dy=Math.abs(p[1]-r.p[1]);const w=(size.w+r.w)*.44,h=(size.h+r.h)*.30;
    if(dx<w&&dy<h)cost+=100+(w-dx)*2+(h-dy)*2;
   }
   if(Math.abs(p[0]-heroX)<size.w*.55+5&&Math.abs(p[1]-heroY)<8)cost+=145;
   return cost+pool.indexOf(p);
  };
  const slot=pool.slice().sort((a,b)=>score(a)-score(b))[0];if(!slot)continue;
  const m=weatherPetMeta(size.a),old=m.slot;m.slot=slot;
  if(old&&Math.hypot(old[0]-slot[0],old[1]-slot[1])>2){weatherPetStopOwned(size.a,m,t);m.sheltered=false;}
  reserved.push({p:slot,w:size.w,h:size.h});
 }
}
function weatherPetNaturalWalk(...args){animalWalk(...args);const a=args[0];a.weatherNaturalWalk=a.walking;}
function weatherPetHold(a,t){
 // Once a normal/manual walk has completed, suspend wandering in wet weather,
 // but do not change existing sleep, care or seating state.
 return !!weatherPetMode()&&!a.p.bellySleep&&!a.p.tummySad&&!['nap','sleep'].includes(a.state)&&a.seat==null&&a.storyBed==null&&!a.node.matches('.full,.bellySleeping,.inPetTub,.held');
}
function weatherPetTick(t=performance.now(),force=false){
 if(!force&&t-weatherPetLastTick<500)return;weatherPetLastTick=t;
 const mode=weatherPetMode();
 if(mode!==weatherPetLastMode){weatherPetClearCue();weatherPetCuePending=mode==='storm';weatherPetLastMode=mode;}
 if(weatherPetCueNode&&t>=weatherPetCueUntil)weatherPetClearCue();
 if(!mode){if(weatherPetWasWet){for(const a of actors.values())weatherPetRemove(a,t);weatherPetWasWet=false;weatherPetSlotKey='';}return;}
 weatherPetWasWet=true;
 const busy=weatherPetBusy();
 if(weatherPetCuePending&&!busy){
  const actor=[...actors.values()].find(a=>weatherPetAwake(a)&&t>=(weatherPetStates.get(a)?.deferUntil||0));
  if(actor){weatherPetCuePending=false;const cue=el('span','weatherPetCue');cue.textContent='Бр-р!';cue.setAttribute('aria-hidden','true');actor.node.append(cue);weatherPetCueNode=cue;weatherPetCueUntil=t+1800;}
 }
 // Geometry is refreshed only when the room / dimensions / actor roster changes.
 if(!busy)weatherPetSlots(t);
 for(const a of actors.values()){
  if(!weatherPetAwake(a)){
   // A sleeping or manually held actor keeps its existing body/animation.
   // Preserve the defer marker on a held pet until the drag is finished.
   const m=weatherPetStates.get(a);
   if(a.node.classList.contains('held')){if(m){m.deferUntil=Math.max(m.deferUntil,t+7000);weatherPetStopOwned(a,m,t);}a.node.classList.remove('weatherPetShiver','weatherPetSheltered');continue;}
   if(m)weatherPetRemove(a,t);continue;
  }
  const m=weatherPetMeta(a);
  if(m.walk&&a.walking!==m.walk){m.walk=null;}
  const manual=busy||t<m.deferUntil;
  if(manual){
   weatherPetStopOwned(a,m,t);weatherPetDecor(a,m,mode,true);
   continue;
  }
  if(m.slot){
   if(a.walking&&a.walking===a.weatherNaturalWalk){a.walking=null;a.after=null;a.weatherNaturalWalk=null;setAction(a,'idle',t,0);}
   const distance=Math.hypot(a.x-m.slot[0],a.y-m.slot[1]);
   if(distance<1.6&&!a.walking){m.sheltered=true;}
   else if(!m.walk&&!a.walking&&distance>=1.6){
    m.sheltered=false;
    // Existing walking route and paw animation; never use a 'run' clip or
    // change a pet's baseX/baseY, saved position, room, hunger, or dirt.
    if(!reduced.matches){animalWalk(a,m.slot[0],m.slot[1],t,'idle',false);m.walk=a.walking;if(m.walk&&mode==='storm'){m.walk.ms=Math.min(m.walk.ms,4400);a.until=t+m.walk.ms;}}
   }
  }
  weatherPetDecor(a,m,mode,false);
 }
}
'''
repl("function updateAnimal(e,t){",code+"\nfunction updateAnimal(e,t){")
# Hook only at the end of real walking, before regular idle AI chooses a new destination.
repl('activityLength[o.after]||1100)))}if(t<e.until)return;const o=e.p.look,','activityLength[o.after]||1100)))}if(weatherPetHold(e,t))return;if(t<e.until)return;const o=e.p.look,')
# Mark only natural AI paths, allowing a quick shelter response without interrupting
# a user/nanny-directed walk. Identity is compared before any cancellation.
start=s.index('function updateAnimal(e,t){')
end=s.index('function abortHero(){',start)
segment=s[start:end]
assert segment.count('animalWalk(')==4
s=s[:start]+segment.replace('animalWalk(','weatherPetNaturalWalk(')+s[end:]
# Preserve precise manual placement/interaction, including asynchronous care and grazing.
repl('function pauseAnimal(e){const t=actors.get(e);','function pauseAnimal(e){weatherPetPause(e);const t=actors.get(e);')
repl('function parkAnimal(e,t,o){const a=actors.get(e);','function parkAnimal(e,t,o){weatherPetPause(e);const a=actors.get(e);')
repl('for(const[e,r]of t.slice(0,2).entries())animalWalk(r,o-4+8*e,a+4*e,performance.now(),"graze");','for(const[e,r]of t.slice(0,2).entries()){weatherPetPause(r.p.id);animalWalk(r,o-4+8*e,a+4*e,performance.now(),"graze");}')
# One throttled check in the existing life loop: no independent timer or extra RAF.
repl('if(lifeTick=t,moveSky(t),tickPetChat(t),tickPetSounds(t),heroWalk)','if(lifeTick=t,moveSky(t),weatherPetTick(t),tickPetChat(t),tickPetSounds(t),heroWalk)')
repl('function resetLife(){lifeFrame&&cancelAnimationFrame(lifeFrame),','function resetLife(){weatherPetReset();lifeFrame&&cancelAnimationFrame(lifeFrame),')
repl("putJSON('yardWeather',kind);closeCastleWeather();refreshGlobalSky();return true;","putJSON('yardWeather',kind);closeCastleWeather();refreshGlobalSky();weatherPetTick(performance.now(),true);return true;")
# Weather visuals are restricted to the pet itself. No image rotation, no flash/sound.
css=r'''
#stage[data-room=courtyard] .pet.weatherPetWet:not(.held):not(.full):not(.bellySleeping) .piece{filter:saturate(.88) brightness(.96)}
#stage[data-room=courtyard] .pet.weatherPetSheltered:not(.held) .piece{filter:saturate(.95) brightness(.99)}
#stage[data-room=courtyard] .pet.weatherPetShiver:not([data-act=walk]):not(.held):not(.full) .piece{animation:weatherPetShiver .95s ease-in-out infinite}
.weatherPetDrops{position:absolute;inset:0;pointer-events:none!important;overflow:visible;z-index:3}
.weatherPetDrops i{position:absolute;width:clamp(3px,.39vw,6px);height:clamp(5px,.72vw,10px);background:#d9efffea;border:1px solid #b1d8f1;border-radius:65% 60% 70% 55%;box-shadow:0 1px 2px #8aa8c244;pointer-events:none;animation:weatherPetDrip 1.65s var(--drop-delay,0s) ease-in infinite}
.weatherPetDrops i:nth-child(1){left:14%;top:44%}.weatherPetDrops i:nth-child(2){right:12%;top:58%}.weatherPetDrops i:nth-child(3){left:26%;top:72%}
.weatherPetSheltered .weatherPetDrops{opacity:.34}
.weatherPetCue{position:absolute;left:77%;top:75%;transform:translate(0,-50%);white-space:nowrap;pointer-events:none!important;z-index:3;font:700 11px/1.1 system-ui;color:#705b85;background:#fff9f4ed;border:1px solid #d5c9e6;border-radius:8px;padding:3px 4px;box-shadow:0 1px 5px #70618b20}
.weatherPetWet.held .weatherPetDrops{opacity:.25}
@keyframes weatherPetShiver{0%,100%{translate:0 0}20%,60%{translate:-.9px 0}40%,80%{translate:.9px 0}}
@keyframes weatherPetDrip{0%{translate:0 -4px;opacity:.25}35%{opacity:.9}100%{translate:0 6px;opacity:.12}}
@media(prefers-reduced-motion:reduce){.weatherPetDrops i,#stage[data-room=courtyard] .pet.weatherPetShiver .piece{animation:none!important}}
'''
repl('</head>','<style id="castleWeatherPetsV53">'+css+'</style></head>')
p.write_text(s)
