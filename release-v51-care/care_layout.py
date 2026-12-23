"""Calmer care cycle, visible temporary caretaker and consistent game controls."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(s.count(a),a[:100])
 s=s.replace(a,b,1)
# Normal pet requests are spread over real active play, with a global gap and an individual cooldown.
repl("const BASE={food:150,wash:410,yard:240,hug:175,sleep:320};","const BASE={food:360,wash:650,yard:420,hug:360,sleep:600};")
repl("const make=()=>({clock:0,bath:0,food:0,pets:Object.create(null),requests:Object.create(null),cooldown:Object.create(null)});\nconst CARE_REST=28; // active seconds after a fulfilled request, not wall-clock time", """const CARE_REST=420;
const careInterval=id=>300+Array.from(String(id)).reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,73)%121;
const make=()=>({scheduleVersion:2,clock:0,bath:0,food:0,nextAsk:300,lastAsked:'',pets:Object.create(null),requests:Object.create(null),cooldown:Object.create(null)});""")
repl("  return out;\n }catch{return make()}\n}\nlet data=load(),saved=data.clock,last=Date.now(),activity=last;", """  if(v.scheduleVersion===2){
   out.nextAsk=Number.isFinite(v.nextAsk)?Math.max(0,Math.min(v.clock+CARE_REST,v.nextAsk)):v.clock+careInterval('castle');
   out.lastAsked=typeof v.lastAsked==='string'?v.lastAsked:'';
  } else {
   // Older versions could issue nine requests simultaneously. Keep one valid pending need;
   // preserve all care timestamps, pet data and saved progress.
   const pending=Object.keys(out.requests);for(const id of pending.slice(1))delete out.requests[id];
   out.lastAsked=pending[0]||'';out.nextAsk=v.clock+careInterval(out.lastAsked||'castle');
  }
  return out;
 }catch{return make()}
}
let data=load(),saved=data.clock,last=Date.now(),activity=last;""")
repl(" data.cooldown[id]=data.clock+CARE_REST;\n return true;", " data.cooldown[id]=data.clock+careInterval(id);\n data.nextAsk=Math.max(data.nextAsk,data.clock+careInterval(id));\n return true;")
repl("function heroStatus(){return {hungry:!visiting()&&data.clock-data.food>=240,dirty:!visiting()&&data.clock-data.bath>=330};}", "function heroStatus(){return {hungry:!visiting()&&data.clock-data.food>=420,dirty:!visiting()&&data.clock-data.bath>=600};}")
a=s.index("function rank(id,p,place,sleeping){");b=s.index("/* Face anchors",a)
s=s[:a]+"""function dueKind(id,p,place,sleeping){
 if(p.bellySleep||sleeping||p.tummySad||data.requests[id]||(data.cooldown[id]||0)>data.clock)return null;
 const stat=ensure(id),h=Array.from(id).reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,73);
 const overdue=Object.keys(BASE).map((k,index)=>[k,(data.clock-stat[k])/(BASE[k]*(0.87+((h>>>index*4)%19)/50))]).filter(([k,value])=>!(k==='yard'&&place==='courtyard')&&value>=1);
 if(overdue.some(([k])=>k==='food'))return 'food';
 overdue.sort((a,b)=>b[1]-a[1]);return overdue[0]?.[0]||null;
}
function maybeIssue(){
 if(!active()||data.nextAsk>data.clock||Object.keys(data.requests).length>=2)return;
 const b=bedtime(),sleeping=new Set([...Object.values(b.pets||{}),...(b.yard||[])]);
 const n=pets.length,prev=pets.findIndex(p=>p.id===data.lastAsked);
 for(let step=1;step<=n;step++){
  const p=pets[(prev+step)%n];if(!p)continue;
  const a=actors.get(p.id),place=p.room||'courtyard',asleep=sleeping.has(p.id)||['sleep','nap'].includes(a?.state);
  const k=dueKind(p.id,p,place,asleep);if(!k)continue;
  data.requests[p.id]=k;data.lastAsked=p.id;data.nextAsk=data.clock+careInterval(p.id);save();break;
 }
}
function rank(id,p,place,sleeping){
 const stat=ensure(id),pending=data.requests[id];
 if(pending&&(pending==='yard'&&place==='courtyard'||pending==='food'&&p.tummySad)){
  if(pending==='yard')stat.yard=data.clock;
  completeRequest(id,pending);
 }
 if(p.bellySleep||sleeping)return null;
 return data.requests[id]||null;
}
"""+s[b:]
repl(" const sleep=quiet?null:sleepingIds();\n refreshOverview(!quiet&&count);"," const sleep=quiet?null:sleepingIds();\n if(!quiet&&count)maybeIssue();\n refreshOverview(!quiet&&count);")
# A temporary princess speech bubble, independent of the persistent needs state.
repl("heroLastNeeds='',babyFeelUntil=0","heroLastNeeds='',heroNeedShowUntil=0,heroNeedNext=0,babyFeelUntil=0")
repl(" const label=happy?heroFeelText:mood.hungry?'🥣 Хочу кушать':mood.dirty?'🫧 Пора умыться':'';", """ const kind=mood.hungry?'food':mood.dirty?'wash':'';
 if(!kind){heroNeedShowUntil=0;heroNeedNext=0;}
 else if(!happy&&!heroWalk&&(kind!==heroLastNeeds||now>=heroNeedNext)){heroNeedShowUntil=now+5500;heroNeedNext=now+300000;}
 const label=happy?heroFeelText:now<heroNeedShowUntil?(kind==='food'?'🥣 Хочу кушать':kind==='wash'?'🫧 Пора умыться':''):'';""")
# Re-enable the caretaker only within the lifespan of an actual assignment.
repl("let nannyBusy=false,nannyActive=null,nannyCancelled=false;","let nannyBusy=false,nannyActive=null,nannyCancelled=false,nannyPhase='idle';")
repl("#stage .nannyScene{display:none!important;pointer-events:none!important}","#stage .nannyScene{pointer-events:none!important}")
repl("function mountNanny(){stage.querySelector('.nannyScene')?.remove();return null;}","""function nannyLocation(a){
 const pet=a?.node;if(!pet?.isConnected)return null;
 const box=pet.getBoundingClientRect();const [x,y]=normalized(box.left+box.width/2,box.bottom);
 const gx=parseFloat(girl?.style.left)||50;
 const candidates=[limit(x-15,9,91),limit(x+15,9,91)];candidates.sort((l,r)=>Math.abs(r-gx)-Math.abs(l-gx));
 const side=candidates.find(v=>Math.abs(v-x)>9)??candidates[0];
 return{x:side,y:limit(y,65,91),face:side>x?-1:1,petX:x,petY:y};
}
function mountNanny(){
 let node=stage.querySelector('.nannyScene');
 if(!nannyBusy||nannyCancelled||!nannyActive||visiting()||stage.hasAttribute('data-bath-private')||nannyPhase==='leaving'||room.id==='wardrobe'){node?.remove();return null;}
 const a=actors.get(nannyActive.id),pos=nannyLocation(a);
 // If the pet is in another room, show Agatha briefly by the door, then let her travel independently.
 if(!pos&&nannyPhase!=='arriving'){node?.remove();return null;}
 if(!node){
  node=el('div','nannyScene');node.setAttribute('aria-hidden','true');
  const img=useArt('nanny-idle','');img.dataset.pose='idle';node.append(img);stage.append(node);
  const entry=pos?(pos.x<50?7:93):9;
  nannyAt(node,entry,87,'idle',entry<50?1:-1);
  if(pos&&nannyPhase==='arriving')requestAnimationFrame(()=>{if(node.isConnected&&nannyActive&&nannyPhase==='arriving')nannyAt(node,pos.x,pos.y,'idle',pos.face);});
 } 
 if(pos&&nannyPhase==='working'){const kind=nannyActive.kind;nannyAt(node,pos.x,pos.y,['hug','wash','sleep'].includes(kind)?'kneel':kind==='food'||kind==='tummy'?'serve':'idle',pos.face);node.dataset.task=kind;node.style.zIndex='104';}
 return node;
}
function removeNannyProps(){for(const n of stage.querySelectorAll('.nannyTaskProp'))n.remove();}
function nannyShowAction(task){
 removeNannyProps();
 const a=actors.get(task.id),pos=nannyLocation(a);if(!a||!pos||a.node.matches('.held,.inPetTub')||stage.hasAttribute('data-bath-private'))return;
 const n=mountNanny();if(!n)return;
 pauseAnimal(task.id);a.until=Math.max(a.until,performance.now()+3600);
 if(['food','tummy','wash'].includes(task.kind)){
  const tool=el('span','nannyTaskProp');tool.dataset.task=task.kind;tool.setAttribute('aria-hidden','true'); 
  if(task.kind==='wash')tool.append(careIcon('sponge'));
  else tool.innerHTML=pantryArt(['rabbit','sheep','pony','horse','unicorn'].includes(a.p.look)?'vegetables':'soup');
  const b=a.node.getBoundingClientRect(),[x,y]=normalized(b.left+b.width*.5,b.top+b.height*(task.kind==='wash'?.52:.32));
  tool.style.left=x+'%';tool.style.top=y+'%';tool.style.setProperty('--from-x',(pos.x-x)+'%');stage.append(tool);
 }
 if(task.kind==='hug'){fromNode(a.node,'heart');a.node.classList.add('nannyPetHappy');}
 if(task.kind==='wash'){fromNode(a.node,'bubble');a.node.classList.add('nannyPetHappy');}
 if(task.kind==='sleep')fromNode(a.node,'star');
 if(task.kind==='yard'&&a.seat==null&&!a.p.bellySleep){animalWalk(a,pos.x<50?10:90,Math.max(a.y,82),performance.now(),'idle');if(a.walking)a.walking.ms=850;}
}
function nannyLeave(){
 removeNannyProps();for(const n of stage.querySelectorAll('.nannyPetHappy'))n.classList.remove('nannyPetHappy');
 const node=stage.querySelector('.nannyScene');if(node){const x=parseFloat(node.style.left)||50;nannyAt(node,x<50?4:96,87,'idle',x<50?-1:1);node.classList.add('nannyLeaving');}
}
""")
repl("function dismissNanny(){nannyCancelled=true;nannyActive=null;stage.querySelector('.nannyScene')?.remove();","function dismissNanny(){nannyCancelled=true;nannyActive=null;nannyPhase='idle';removeNannyProps();stage.querySelector('.nannyScene')?.remove();")
# Avoid overfeeding by a task and update each need by the real existing care/sleep/room functions.
a=s.index("async function beginNanny(tasks){");b=s.index("const nannyBell=",a)
s=s[:a]+"""async function beginNanny(tasks){
 if(nannyBusy||visiting()||!tasks.length)return;
 nannyBusy=true;nannyCancelled=false;closePanel();syncNannyBell();let done=0;
 const rest=ms=>new Promise(resolve=>setTimeout(resolve,reduced.matches?Math.min(ms,140):ms));
 try{
  for(const t of tasks){
   if(visiting()||nannyCancelled)break;
   if(!nannyTasks().some(x=>x.id===t.id&&x.kind===t.kind))continue;
   nannyActive=t;nannyPhase='arriving';const a=actors.get(t.id),inRoom=!!a?.node?.isConnected;
   if(inRoom){pauseAnimal(t.id);a.until=performance.now()+3500;}
   mountNanny();nannyNotice(inRoom?'Помогу: '+t.name:'Иду помочь: '+t.name);
   await rest(800);if(visiting()||nannyCancelled)break;
   nannyPhase='working';mountNanny();nannyShowAction(t);
   await rest(1100);if(visiting()||nannyCancelled)break;
   if(await applyNanny(t)){done++;nannyNotice('Готово! '+t.name+' ♡');storyChime();}
   await rest(850);nannyPhase='leaving';nannyLeave();await rest(450);
   removeNannyProps();stage.querySelector('.nannyScene')?.remove();
  }
 }catch{nannyNotice('Не получилось. Попробуем ещё раз?');}
 finally{const stopped=nannyCancelled;nannyBusy=false;nannyActive=null;nannyPhase='idle';nannyCancelled=false;removeNannyProps();stage.querySelector('.nannyScene')?.remove();for(const n of stage.querySelectorAll('.nannyPetHappy'))n.classList.remove('nannyPetHappy');syncNannyBell();if(!stopped&&done>1)nannyNotice('Все поручения выполнены! ♡');}
}
"""+s[b:]
# Combine playroom controls in a single responsive layout; DOM wrapper is transparent outside compact layouts.
repl('t.append(o),stage.append(t);const a=[[23,88,22]', 't.append(o),(stage.querySelector(".playControlDock")||stage).append(t);const a=[[23,88,22]')
repl('s.append(l,c,d),stage.append(s),toyRoom=', 's.append(l,c,d),stage.append(s);const controls=el("div","playControlDock"),jumpBar=stage.querySelector(".pillowBar");controls.append(s,o);jumpBar&&controls.append(jumpBar);stage.append(controls);toyRoom=')
css="""
<style id="castleCareAndControlsV513">
#stage .characterSceneName{display:none!important}
#world #stage .nannyScene{display:block;position:absolute;pointer-events:none!important;width:13%;height:30%;transition:left .7s ease,top .7s ease,opacity .45s ease;filter:drop-shadow(0 3px 4px #80636b40);z-index:104}
#world #stage .nannyScene[data-pose=kneel]{width:17%;height:24%}
#world #stage .nannyScene.nannyLeaving{opacity:0}
#world #stage[data-bath-private] .nannyScene{display:none!important}
#world #stage .nannyScene[data-task] img{animation:nannyCareBody .9s ease-in-out infinite alternate}
@keyframes nannyCareBody{50%{translate:0 -1.5%;rotate:1deg}}
#world #stage .nannyTaskProp{position:absolute;transform:translate(-50%,-50%);z-index:129;width:clamp(22px,6%,56px);height:clamp(22px,9%,54px);pointer-events:none!important;animation:nannyOffer .9s ease-in-out infinite alternate}
#world #stage .nannyTaskProp img,#world #stage .nannyTaskProp svg{width:100%;height:100%;object-fit:contain;display:block}
#world #stage .nannyTaskProp[data-task=wash]{animation:nannyWash .7s ease-in-out infinite alternate}
@keyframes nannyOffer{from{translate:-35% 12%;opacity:.9}to{translate:4% -4%;opacity:1}}
@keyframes nannyWash{from{translate:-30% -5%;rotate:-8deg}to{translate:35% 12%;rotate:8deg}}
#world #stage .nannyPetHappy>.piece{animation:nannyPetJoy .44s ease-in-out infinite alternate}
@keyframes nannyPetJoy{to{translate:0 -2%;scale:1.02 .98}}
.playControlDock{display:contents}
body[data-visiting] .playControlDock{display:none!important}
@media (max-width:1100px) and (orientation:portrait){
 :root{--m-dock:calc(59px + env(safe-area-inset-bottom,0px));--m-action:116px;}
 :root:has(#stage[data-room=wardrobe]){--m-action:142px}
 :root:has(#stage[data-room=pillows]){--m-action:114px}
 body:not([data-visiting]) .toolbar.dock{
  grid-template-columns:repeat(7,minmax(0,1fr))!important;grid-auto-rows:44px!important;width:min(calc(100vw - 10px),430px)!important;
  max-width:calc(100vw - 10px)!important;gap:3px!important;padding:3px!important;
 }
 body:not([data-visiting]) .toolbar.dock .icon{min-width:0!important;width:100%!important;height:44px!important;min-height:44px!important}
 #world #stage[data-room=pillows] .playControlDock{
  display:grid;grid-template-columns:1fr auto;grid-template-rows:46px 46px;gap:5px;align-items:center;
  position:absolute;z-index:115;left:50%;top:calc(100% + 5px);transform:translateX(-50%);width:min(calc(100vw - 12px),460px);
  padding:4px;box-sizing:border-box;border-radius:20px;border:1px solid #fff4ea;background:#fff0e7e8;box-shadow:0 3px 8px #926b9033;touch-action:manipulation;
 }
 #world #stage[data-room=pillows] .playControlDock :is(.toyBar,.toyZoneControls,.pillowBar){
  position:static!important;top:auto!important;bottom:auto!important;left:auto!important;right:auto!important;transform:none!important;
  width:auto!important;max-width:none!important;margin:0!important;gap:4px!important;flex-wrap:nowrap!important;padding:0!important;
  border:0;background:none;box-shadow:none;
 }
 #world #stage[data-room=pillows] .playControlDock .toyZoneControls{grid-column:1/-1;justify-content:center}
 #world #stage[data-room=pillows] .playControlDock .toyBar{grid-column:1;justify-content:center}
 #world #stage[data-room=pillows] .playControlDock .pillowBar{grid-column:2;justify-content:end}
 #world #stage[data-room=pillows] .playControlDock .actionIcon{min-height:44px!important;height:44px!important;min-width:44px!important;padding:3px 7px!important;font-size:12px}
 #world #stage[data-room=pillows] .playControlDock .pillowBar .actionIcon{width:auto!important;min-width:83px!important;font-size:12px!important;gap:4px}
 #world #stage[data-room=pillows] .playControlDock .pillowBar .actionIcon svg{width:19px}
 #world #stage[data-room=pillows] .playControlDock .toyRead{min-width:44px!important}
}
@media (orientation:landscape) and (max-height:510px){
 #world #stage[data-room=pillows] .playControlDock{display:flex;position:absolute;z-index:115;top:3px;left:50%;transform:translateX(-50%);justify-content:center;align-items:center;gap:4px;width:max-content;max-width:98%;padding:3px;border-radius:16px;background:#fff2e6df}
 #world #stage[data-room=pillows] .playControlDock :is(.toyBar,.toyZoneControls,.pillowBar){position:static!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;width:auto!important;max-width:none!important;background:none;box-shadow:none;border:0;gap:3px!important;padding:0!important;flex-wrap:nowrap!important}
 #world #stage[data-room=pillows] .playControlDock .actionIcon{width:38px!important;min-width:38px!important;height:38px!important;min-height:38px!important;padding:0!important}
 #world #stage[data-room=pillows] .playControlDock .toyZoneControls .actionIcon span{display:none}
 #world #stage[data-room=pillows] .playControlDock .pillowBar .actionIcon{font-size:0!important;gap:0}
}
@media (max-width:1100px) and (orientation:portrait),(orientation:landscape) and (max-height:510px){
 /* All dancing actors use the room dimensions, not the tall phone viewport. */
 #world #stage .partyScene .partyPair{height:34%!important;width:30%!important;min-width:0!important}
 #world #stage .partyScene .partyPair0{top:86%;left:50%;height:37%!important;width:31%!important}
 #world #stage .partyScene .partyPair1{left:23%;top:67%;height:30%!important;width:27%!important}
 #world #stage .partyScene .partyPair2{left:77%;top:68%;height:30%!important;width:27%!important}
 #world #stage .partyScene .petPartyHero{height:37%!important;width:24%!important}
 #world #stage .partyScene .petDancePet{height:16%!important;width:17%!important}
 #world #stage .partyScene .petDancePet:is([data-look=pony],[data-look=horse],[data-look=unicorn]){height:20%!important;width:19%!important}
 #world #stage .nannyScene{width:12%;height:28%}
 #world #stage .nannyScene[data-pose=kneel]{width:16%;height:23%}
}
@media(prefers-reduced-motion:reduce){#stage .nannyTaskProp,#stage .nannyScene,#stage .nannyScene img,#stage .nannyPetHappy>.piece{animation:none!important;transition:none!important}}
</style>
"""
assert s.count('</head>')==1
p.write_text(s.replace('</head>',css+'</head>',1))
