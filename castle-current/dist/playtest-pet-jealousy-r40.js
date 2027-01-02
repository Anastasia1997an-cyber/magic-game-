/* R43: a fair, persistent hug round. Only pets who were actually present
   and awake witness a hug. Attention is emotional, never a new health need. */
(()=>{'use strict';if(!window.CastlePlaytestR34||!window.CastleLifeR39)return;
const ui=window.CastleLifeR39,key='playtest.pet-hug-rounds.r43',now=()=>performance.now();
let rounds=Object.create(null),task=null,lastRoom='',nextApproach=0;
const shown=new Map(),quietUntil=new Map(),approached=new Map(),idleSeen=new Map();
try{const saved=json(key,{});for(const [r,v] of Object.entries(saved||{})){if(Array.isArray(v?.waiting)&&Array.isArray(v?.hugged)&&v.waiting.length){rounds[r]={waiting:new Set(v.waiting.filter(x=>typeof x==='string')),hugged:new Set(v.hugged.filter(x=>typeof x==='string'))}}}}catch{}
function persist(){try{const data=Object.fromEntries(Object.entries(rounds).filter(([,v])=>v.waiting.size).map(([r,v])=>[r,{waiting:[...v.waiting],hugged:[...v.hugged]}]));putJSON(key,data)}catch{}}
function waiting(id){return Object.values(rounds).some(v=>v.waiting.has(id))}
function awake(a){return !!a?.node?.isConnected&&!a.p.bellySleep&&!petIsSleeping(a.p.id)&&!['nap','sleep'].includes(a.state)&&!a.node.matches('.held,.full,.bellySleeping,.inPetTub,[data-yardsleep]')}
function ready(a){return awake(a)&&ui.safe()&&ui.canTouch?.(a)&&!petTouchR16Active.has(a.node)&&!a.node.matches('.r38Paired,.r38Laugh,.r38Embrace')}
function clearVisual(n){if(!n)return;shown.get(n)?.remove();shown.delete(n);n.classList.remove('r43Jealous','r40Jealous','r45HugAsk');window.CastlePetLifeR38?.clearJealousMood?.(n)}
function mark(a){const n=a.node;let badge=shown.get(n);if(!badge?.isConnected){badge=el('span','r43HugWish');badge.setAttribute('aria-hidden','true');for(const event of ['pointerdown','pointerup','pointermove'])badge.addEventListener(event,e=>e.stopPropagation());badge.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(waiting(a.p.id))ui.hugPet?.(a.p.id)});const heart=el('span','r45HugHeart');heart.textContent='♥';heart.setAttribute('aria-hidden','true');const txt=el('span','r45HugWords');txt.textContent='Обними меня!';badge.append(heart,txt);badge.title='Мне тоже хочется обнимашек!';n.append(badge);shown.set(n,badge)}if(!n.classList.contains('r43Jealous')){n.classList.add('r43Jealous','r40Jealous');if(!a.walking&&ready(a)){window.CastlePetDirectionR39?.faceHero(a,2400);window.CastlePetLifeR38?.persistGrumpy?.(a)}}}
function ask(a){if(!a?.node?.isConnected||!waiting(a.p.id))return;mark(a);const n=a.node;n.classList.remove('r45HugAsk');void n.offsetWidth;n.classList.add('r45HugAsk');setTimeout(()=>n.classList.remove('r45HugAsk'),2300);if(ready(a)&&!a.walking){pauseAnimal(a.p.id);a.until=Math.max(a.until||0,now()+4600);window.CastlePetDirectionR39?.faceHero(a,4500);window.CastlePetLifeR38?.persistGrumpy?.(a)}window.CastlePetVoiceR44?.ask(a)}
function clearTask(stopWalk=false){const t=task;if(!t)return;task=null;if(stopWalk&&t.walk&&t.a.walking===t.walk&&t.a.node.isConnected)pauseAnimal(t.a.p.id)}
function nearby(a){
 const s=stage.getBoundingClientRect(),gx=parseFloat(girl.style.left),gy=parseFloat(girl.style.top),g=girl.getBoundingClientRect(),r=a.node.getBoundingClientRect();
 const gap=limit((g.width*.5+r.width*.55)/s.width*100,9,19),side=a.x<gx?-1:1,lo=limit((Math.max(0,s.left)+35-s.left)/s.width*100,9,85),hi=limit((Math.min(innerWidth,s.right)-35-s.left)/s.width*100,15,91);
 const points=[[gx+side*gap,gy+4],[gx-side*gap,gy+4],[gx+side*(gap+4),gy-3],[gx-side*(gap+4),gy-3]].map(([x,y])=>[limit(x,lo,hi),limit(y,66,room.id==='courtyard'?87:91)]);
 let best=null,score=Infinity;for(const p of points){const line=window.CastleTestNavR36?.routePet(a.x,a.y,...p),end=line?.end||p;
 if(Math.hypot(end[0]-gx,end[1]-gy)<7||Math.hypot(end[0]-gx,end[1]-gy)>24)continue;
 if([...actors.values()].some(o=>o!==a&&Math.hypot(o.x-end[0],o.y-end[1])<7))continue;
 const len=line?.length??Math.hypot(end[0]-a.x,end[1]-a.y);if(len<score){score=len;best={line,p:end}}}return best;
}
function approach(a){
 approached.set(a.p.id,now());nextApproach=now()+7500;
 const dest=nearby(a);
 if(!dest||Math.hypot(dest.p[0]-a.x,dest.p[1]-a.y)<2){ask(a);return}
 // Walking uses the existing floor route and true direction frames.
 window.CastlePetLifeR38?.clearJealousMood?.(a.node);
 const t=now();animalWalk(a,...dest.p,t,'idle',false);
 if(a.walking&&dest.line?.length>.45){const w=a.walking;w.line=dest.line;w.start=t;w.ms=limit(550+102*dest.line.length,650,7500);delete w.r40;[a.x,a.y]=dest.line.start;at(a.node,a.x,a.y);window.CastlePetDirectionR39?.begin(a,w)}
 task={a,walk:a.walking,room:room.id,deadline:t+Math.max(1500,(a.walking?.ms||0)+1200)};
}
function onStart(id){
 window.CastlePetVoiceR44?.cancelWitnesses();quietUntil.set(id,now()+8500);
 const a=actors.get(id);if(a)window.CastlePetLifeR38?.clearJealousMood?.(a.node);
 if(task)clearTask(true);
}
function onCare(id,kind){
 const t=now();quietUntil.set(id,t+2700);
 if(kind!=='hug')return; // Strokes and tickles do not satisfy a request for a hug.
 const r=room.id,others=[...actors.values()].filter(a=>a.p.id!==id&&awake(a));
 let round=rounds[r];
 if(!round||!round.waiting.size)round=rounds[r]={waiting:new Set(),hugged:new Set()};
 // Complete the current round before allowing another. A friend already hugged
 // during this round never becomes jealous again just because another gets their turn.
 round.hugged.add(id);
 const newest=[];
 for(const a of others){const k=a.p.id;if(!round.hugged.has(k)&&!round.waiting.has(k)){round.waiting.add(k);approached.delete(k);newest.push(a);mark(a);a.node.classList.add('r45HugAsk');setTimeout(()=>a.node?.classList.remove('r45HugAsk'),2300)}}
 for(const [name,v] of Object.entries(rounds)){if(v.waiting.delete(id))v.hugged.add(id);if(!v.waiting.size)delete rounds[name]}
 approached.delete(id);
 const a=actors.get(id);if(a)clearVisual(a.node);
 if(newest.length){window.CastlePetLifeR38?.prewarm();nextApproach=t+1700;window.CastlePetVoiceR44?.witnesses(newest)}
 persist();
}
function update(){
 if(!stage?.isConnected)return;
 if(lastRoom!==room.id){lastRoom=room.id;clearTask(true);nextApproach=now()+2500;for(const n of [...shown.keys()])clearVisual(n)}
 for(const n of [...shown.keys()]){const a=actors.get(n.dataset.pet);if(!n.isConnected||a?.node!==n||!waiting(n.dataset.pet))clearVisual(n)}
 const t=now();let count=0;
 for(const a of actors.values()){
  const id=a.p.id,n=a.node;if(!n?.isConnected||!waiting(id))continue;
  count++;
  // Sleeping pets or those actively receiving care retain their memory, not
  // a permanently pasted expression. Waking restores the visible wish.
  if(!awake(a)){clearVisual(n);continue}
  mark(a);
  if(!ready(a)||a.walking||t<(quietUntil.get(id)||0))window.CastlePetLifeR38?.clearJealousMood?.(n);
  else {window.CastlePetLifeR38?.persistGrumpy?.(a);if(a.state==='idle')a.until=Math.max(a.until||0,t+1400)}
 }
 // Prefer labels directly above the pet. Close neighbours use staggered lanes.
 for(const emotion of stage.querySelectorAll('.storyEmotion[data-actor]')){const a=actors.get(emotion.dataset.actor);if(a&&waiting(a.p.id)&&ready(a)&&t>(quietUntil.get(a.p.id)||0)&&['thought','joy','proud'].includes(emotion.dataset.mood))emotion.remove()}
 const boxes=[],labels=[];
 for(const a of actors.values()){const badge=shown.get(a.node);if(!badge?.isConnected)continue;const r=a.node.getBoundingClientRect(),half=(badge.offsetWidth||105)/2;labels.push({badge,r,half})}
 for(const {badge,r,half} of labels){let lane=0;const cx=r.left+r.width/2;while(lane<3&&boxes.some(b=>Math.abs(b.x-cx)<b.half+half+5&&Math.abs(b.y-(r.top-30*lane))<25))lane++;boxes.push({x:cx,y:r.top-30*lane,half});const offset=String(lane*30)+'px';const shift=r.right>0&&r.left<innerWidth?limit(limit(cx,half+8,innerWidth-half-8)-cx,-half,half):0;const clamped=String(Math.round(shift))+'px';if(badge.style.getPropertyValue('--r45HugLift')!==offset)badge.style.setProperty('--r45HugLift',offset);if(badge.style.getPropertyValue('--r45HugShift')!==clamped)badge.style.setProperty('--r45HugShift',clamped)}
 if(task){const a=task.a;if(task.room!==room.id||!a.node.isConnected||!waiting(a.p.id)||!ready(a)||ui.isMenuOpen?.()||heroWalk){clearTask(true)}
 else if(!a.walking||t>task.deadline){clearTask(false);if(waiting(a.p.id)){ask(a)}}}
 if(count&&t>=nextApproach&&!task&&ui.safe()&&!ui.isMenuOpen?.()&&!heroWalk&&!move){
  const gx=parseFloat(girl.style.left),gy=parseFloat(girl.style.top);
  const a=[...actors.values()].filter(a=>waiting(a.p.id)&&ready(a)&&!a.walking&&t-(approached.get(a.p.id)||-1e9)>22000&&t>(quietUntil.get(a.p.id)||0)).sort((a,b)=>Math.hypot(a.x-gx,a.y-gy)-Math.hypot(b.x-gx,b.y-gy))[0];
  if(a)approach(a)
 }
}
let idleNext=now()+18000;
setInterval(()=>{if(task||now()<idleNext||!ui.safe()||heroWalk||ui.isMenuOpen?.()||document.hidden)return;
 const candidates=[...actors.values()].filter(a=>ready(a)&&!waiting(a.p.id)&&a.state==='idle'&&!a.walking&&a.p.id!=='snow-kitten'&&now()-(idleSeen.get(a.p.id)||-100000)>30000);
 if(!candidates.length)return;const a=candidates.sort((x,y)=>(idleSeen.get(x.p.id)||0)-(idleSeen.get(y.p.id)||0))[0];idleNext=now()+18000+Math.random()*9000;idleSeen.set(a.p.id,now());pauseAnimal(a.p.id);a.until=now()+2200;window.CastlePetDirectionR39?.faceHero(a,2100);window.CastlePetLifeR38?.curious(a,1650)
},2400);
(window.CastleRuntimeR108?.every||setInterval)(update,280,{heavy:true,label:"pet mood"});addEventListener('pagehide',()=>{clearTask(true);persist()});document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTask(true)});
window.CastlePetJealousyR40={onCare,onStart,busy:()=>!!task,waiting};
})();
