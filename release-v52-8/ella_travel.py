#!/usr/bin/env python3
"""Ella's age-gated independent wardrobe and optional companion travel."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b,1)
repl("outfits:{},asleep:false,sleepAt:0,everStage:0","outfits:{},asleep:false,sleepAt:0,everStage:0,following:false")
repl("st.baby=baby;}return st;}","baby.following=b.following===true&&baby.everStage>=4&&!baby.asleep;st.baby=baby;}return st;}")
repl("function syncBaby(){if(room.id!=='nursery')return;","function syncBaby(){if(room.id!=='nursery'){syncEllaTravel();return;}")
repl("syncMagicButton(b);const play=stage.querySelector('[data-baby-action=play]');","syncMagicButton(b);syncEllaNurseryButton(b);const play=stage.querySelector('[data-baby-action=play]');")
repl("babyCare(b.asleep?'sleep':stageOf(b,nowSafe())<=2?'hold':'hug');","if(ellaCanTravel(b))openEllaMenu();else babyCare(b.asleep?'sleep':stageOf(b,nowSafe())<=2?'hold':'hug');")
repl("['food','hold','hug','clean','play','sleep','wear'])bar.append(babyButton(k,{food:'Накормить',hold:'Взять Эллу на руки',hug:'Обнять',clean:'Умыть и переодеть',play:'Поиграть',sleep:'Уложить или разбудить',wear:'Открыть гардероб'}[k],babyIcons[k]||'🤲'))","['food','hold','hug','clean','play','sleep','wear','travel'])bar.append(babyButton(k,{food:'Накормить',hold:'Взять Эллу на руки',hug:'Обнять',clean:'Умыть и переодеть',play:'Поиграть',sleep:'Уложить или разбудить',wear:'Открыть гардероб',travel:'Гулять вместе'}[k],k==='travel'?'👣':babyIcons[k]||'🤲'))")
repl("function openBabyWardrobe(){const b=babyState();","function openBabyWardrobe(){if(visiting())return;const b=babyState();")
repl("btn.onclick=()=>{b.outfits[i]=n;writeStory();closePanel();syncBaby();","btn.onclick=()=>{if(visiting()||story.baby!==b||stageOf(b,nowSafe())!==i)return;b.outfits[i]=n;writeStory();closePanel();syncBaby();")
repl("function babyCare(k){if(prefs.speech","function babyCare(k){if(visiting())return;if(k==='travel'){ellaToggleFollow();return;}if(prefs.speech")
repl("b.asleep=true;b.sleepAt=nowSafe();}if(k==='food')","b.asleep=true;b.following=false;b.sleepAt=nowSafe();}if(k==='food')")
repl("if(room.id==='nursery')mountNursery();mountNanny();","if(room.id==='nursery')mountNursery();else mountEllaTravel();mountNanny();")
repl("if(room.id==='nursery'&&story.baby)syncBaby();}},650);","if(room.id==='nursery'&&story.baby&&!visiting())syncBaby();else syncEllaTravel();}},650);")
js=r'''
// ELLA_TRAVEL_V528. No new network state or hero outfit mutation.
// Growth stage is never displayed before the existing surprise reveal.
function ellaCanTravel(b){return !!b&&stageOf(b,nowSafe())>=4;}
function ellaFollowing(b){return ellaCanTravel(b)&&b.following===true&&!b.asleep;}
function syncEllaNurseryButton(b){
 const button=stage.querySelector('[data-baby-action=travel]');if(!button)return;
 button.hidden=!ellaCanTravel(b);button.disabled=!!b.asleep;
 button.title=ellaFollowing(b)?'Остаться в детской':'Гулять вместе';button.setAttribute('aria-label',button.title);
 button.setAttribute('aria-pressed',String(ellaFollowing(b)));const ico=button.querySelector('span');if(ico)ico.textContent=ellaFollowing(b)?'🏠':'👣';
}
function ellaToggleFollow(){
 const b=story.baby;if(room.id!=='nursery'||!storySafe()||nurseryBusy||!ellaCanTravel(b)||b.asleep)return;
 if(prefs.speech){educationalTap(babyElement(),'ella');return;}
 b.following=!b.following;writeStory();syncBaby();const child=babyElement();
 if(child){fromNode(child,'heart');child.classList.add('babyHappy');setTimeout(()=>child.classList.remove('babyHappy'),1000);}
 storyNotice(b.following?'Пойдём вместе!':'Элла остаётся в детской');if(prefs.fx)tone('hello');
}
function ellaSafeFloor(){
 // Leave clear space near the edge; no following into furniture, bath, or rides.
 const anchors={courtyard:[27,85],living:[74,88],kitchen:[15,92],bathroom:[82,91],bedroom:[24,90],wardrobe:[19,90],pillows:[19,90],home:[22,90]};
 return anchors[room.id]||[19,88];
}
function ellaPrivateScene(){return room.id==='bathroom'&&!!actionState?.inBath;}
function ellaTravelNode(){return stage.querySelector('.ellaTravel');}
const ellaFinalPoseURLs=Object.freeze({
 chair:'assets/ella-v528-chair.webp',swing:'assets/ella-v528-swing.webp',
 bath:'assets/ella-v528-bath.webp',sofa:'assets/ella-v528-book.webp'
});
function ellaPoseURL(kind,b=story.baby){
 const age=stageOf(b,nowSafe());
 return window.CastleEllaPoses?.[age]?.[kind]||(age===6?ellaFinalPoseURLs[kind]:null)||null;
}
function ellaClearPose(node=ellaTravelNode()){
 if(!node?.ellaPose)return;const p=node.ellaPose;node.ellaPose=null;const poseImage=node.querySelector('img');if(poseImage)poseImage.onerror=null;
 clearTimeout(node.ellaPoseTimer);node.classList.remove('ellaPosed','ellaSwinging','ellaBathing');
 stage.querySelector('[data-front=ella-chair]')?.remove();stage.querySelector('[data-front=ella-tub]')?.remove();
 if(p.kind==='swing')p.furniture?.classList.remove('activeSwing');
 node.style.removeProperty('--ellaPivot');node.style.removeProperty('width');
 node.style.setProperty('--babyH',Math.min(31,growth[stageOf(story.baby,nowSafe())].size)+'%');
 const im=node.querySelector('img');im.dataset.asset='';im.reactionKey='';
 if(node.isConnected){let floor=ellaSafeFloor();if(room.id==='kitchen'){floor=kitchenNearest(...floor,kitchenMap());seatButtons();}positionBaby(node,...floor);}
}
function ellaStartPose(kind,chosenSlot=null){
 const b=story.baby,node=ellaTravelNode(),url=ellaPoseURL(kind,b);
 if(!storySafe()||!ellaFollowing(b)||!node||!url)return;
 if(node.ellaPose?.kind===kind&&(chosenSlot===null||chosenSlot===node.ellaPose.slot)){ellaClearPose(node);syncEllaTravel();return;}
 ellaClearPose(node);
 let furniture=null,slot=-1,box,anchor,height;
 if(kind==='chair'&&room.id==='kitchen'){
  slot=[2,3,0,1].filter(i=>chosenSlot===null||i===chosenSlot).find(i=>!actionState.seats[i]&&artElements.get('chair:'+i)?.isConnected);
  if(slot===undefined){storyNotice('Нет свободного стула');return;}
  furniture=artElements.get('chair:'+slot);box=fitImage(furniture);
  anchor=normalized(box.left+box.width*.46,box.top+box.height*.87);height=box.height*.98;
 }else if(kind==='swing'&&room.id==='courtyard'&&!actionState.ride){
  furniture=itemNode('swing');if(!furniture)return;box=fitImage(furniture);
  height=box.height*.40;anchor=normalized(box.left+box.width*.50,box.top+box.height*.855+height*.32);
 }else if(kind==='bath'&&room.id==='bathroom'&&!actionState.inBath&&!actionState.carePet){
  furniture=itemNode('bath');if(!furniture)return;box=fitImage(furniture);
  anchor=normalized(box.left+box.width*.53,box.top+box.height*.75);height=box.height*.70;
 }else if(kind==='sofa'&&room.id==='living'&&!storyState?.seat){
  furniture=itemNode('sofa');if(!furniture)return;box=fitImage(furniture);
  anchor=normalized(box.left+box.width*.66,box.top+box.height*.89);height=box.height*.68;
 }else return;
 const stageBox=stage.getBoundingClientRect();node.ellaPose={kind,slot,furniture,url};
 positionBaby(node,...anchor);node.style.setProperty('--babyH',height/stageBox.height*100+'%');node.classList.add('ellaPosed');
 node.style.zIndex=kind==='bath'?'101':kind==='chair'?(slot<2?'98':'104'):'105';
 const im=node.querySelector('img');im.dataset.asset='ella-pose-'+kind;im.reactionKey='';im.onerror=()=>{im.onerror=null;if(node.isConnected&&node.ellaPose?.kind===kind){ellaClearPose(node);syncEllaTravel();storyNotice('Пока выберем другую игру');}};im.src=url;
 if(kind==='chair'){frontLayer(furniture,'ella-chair','chairFront'+(slot<2?' chairFarFront':''));seatButtons();}
 if(kind==='swing'){
  node.style.setProperty('--ellaPivot',100+(box.top+box.height*.235-(box.top+box.height*.855+height*.32))/height*100+'%');
  node.classList.add('ellaSwinging');furniture.classList.add('activeSwing');if(prefs.fx)tone('swing');
  node.ellaPoseTimer=setTimeout(()=>{if(node.isConnected){ellaClearPose(node);syncEllaTravel();}},4000);
 }
 if(kind==='bath'){
  node.classList.add('ellaBathing');frontLayer(furniture,'ella-tub','heroTubFront');recordCare(b,'clean',nowSafe());writeStory();careParticles('clean',node);
  node.ellaPoseTimer=setTimeout(()=>{if(node.isConnected){ellaClearPose(node);syncEllaTravel();}},4300);
 }
 if(kind==='sofa'){recordCare(b,'play',nowSafe());writeStory();careParticles('play',node);}
}
function ellaPoseBusy(node){
 const p=node.ellaPose;if(!p)return false;
 const bad=!p.furniture?.isConnected||(p.kind==='chair'&&actionState.seats[p.slot])||(p.kind==='swing'&&actionState.ride)||(p.kind==='bath'&&(actionState.inBath||actionState.carePet))||(p.kind==='sofa'&&storyState?.seat);
 if(bad){ellaClearPose(node);return false;}
 return true;
}
function ellaEatPortion(slot,node){
 const b=story.baby,a=kitchenPortions()[slot];
 if(!storySafe()||room.id!=='kitchen'||!ellaFollowing(b)||node!==ellaTravelNode()||!a||servingLock.has(slot)||prefs.speech)return;
 servingLock.add(slot);try{const portions=kitchenPortions();if(portions[slot]!==a)return;portions[slot]=null;putJSON('kitchenPortions',portions);actionState.food=null;recordCare(b,'food',nowSafe());writeStory();careParticles('food',node);node.classList.add('babyHappy');setTimeout(()=>node.classList.remove('babyHappy'),1000);syncEllaTravel();}
 finally{servingLock.delete(slot);paintPortions();}
}

function mountEllaTravel(){
 if(!ellaFollowing(story.baby)||visiting()||room.id==='nursery'||!storyOpen(room.id)||ellaPrivateScene()||ellaTravelNode())return;
 const b=story.baby,age=stageOf(b,nowSafe()),node=makeButton('nurseryBaby ellaTravel','Элла');
 node.dataset.age=age;const asset=spriteFor(b,age),im=useArt(asset,'Элла');im.dataset.asset=asset;node.append(im);
 node.style.setProperty('--babyH',Math.min(31,growth[age].size)+'%');let floor=ellaSafeFloor();
 if(room.id==='kitchen')floor=kitchenNearest(...floor,kitchenMap());
 positionBaby(node,...floor);node.style.setProperty('transition','none');stage.append(node);
 requestAnimationFrame(()=>{if(node.isConnected)node.style.removeProperty('transition');});
 for(const type of ['pointerdown','pointermove','pointerup','pointercancel'])node.addEventListener(type,e=>e.stopPropagation());
 node.addEventListener('click',e=>{e.stopPropagation();if(prefs.speech)return void educationalTap(node,'ella');if(room.id==='kitchen'&&Number.isInteger(actionState?.food)){ellaEatPortion(actionState.food,node);return;}openEllaMenu();});
 syncEllaTravel();
}
function ellaMoveTravel(node){
 if(!shade.hidden||roomTransition||nurseryBusy||!girl?.isConnected||node.matches?.('.ellaJumping,.ellaDancing'))return;
 const x=parseFloat(node.style.left),y=parseFloat(node.style.top),gx=parseFloat(girl.style.left),gy=parseFloat(girl.style.top);
 // She walks behind Mira along the floor; keep a gap and avoid the kitchen table.
 if(![x,y,gx,gy].every(Number.isFinite)||gy<65||girl.matches('.bathing,.sleep,.swinging,.seatedPrincess,.trueSeat,.jumping')||actionState?.ride||actionState?.jumping||partyData||toyRoom?.circle)return;
 const heroPoint=node.ellaHeroPoint;
 if(heroWalk||heroPoint&&Math.hypot(gx-heroPoint[0],gy-heroPoint[1])>2)node.ellaFollowUntil=performance.now()+3500;
 node.ellaHeroPoint=[gx,gy];if(!heroWalk&&performance.now()>=(node.ellaFollowUntil||0))return;
 let tx=limit(gx+(x<=gx?-10:10),10,90),ty=limit(gy+2,74,room.id==='courtyard'?89:94);
 if(Math.hypot(tx-x,ty-y)<3)return;
 if(room.id==='kitchen'){
  const route=kitchenRoute(x,y,tx,ty);if(route.length<1)return;[tx,ty]=walkLinePoint(route,Math.min(1,5/route.length));
 }else{const d=Math.hypot(tx-x,ty-y);if(d>7){tx=x+(tx-x)*7/d;ty=y+(ty-y)*7/d;}}
 positionBaby(node,tx,ty);node.classList.add('babyWalking');clearTimeout(node.ellaWalkTimer);node.ellaWalkTimer=setTimeout(()=>node.classList.remove('babyWalking'),900);
}
function syncEllaTravel(){
 if(room.id==='nursery')return;
 const b=story.baby,node=ellaTravelNode();
 if(!ellaFollowing(b)||visiting()||!storyOpen(room.id)||ellaPrivateScene()){ellaClearPose(node);node?.remove();return;}
 if(!node){mountEllaTravel();return;}
 if(ellaPoseBusy(node))return;
 const age=stageOf(b,nowSafe()),asset=spriteFor(b,age),im=node.querySelector('img');
 if(im.dataset.asset!==asset){im.dataset.asset=asset;im.reactionKey='';im.src=STORY_ASSETS[asset];}
 const needs=babyNeedState(b,nowSafe()),happy=performance.now()<babyFeelUntil,mo=happy?babyFeelKind:needs.hungry||needs.dirty?'sad':null;
 const wish=babyWish(b,nowSafe());node.setAttribute('aria-label',wish?'Элла. '+babyLabels[wish]:'Элла');
 node.classList.toggle('babyPout',mo==='sad');renderBabyEmotion(node,asset,mo,needs.dirty);
 // Only a subtle transient bubble next to the child, never a permanent name label.
 let hint=node.querySelector('.ellaTravelWish');const shown=wish&&!happy&&!prefs.speech&&Date.now()%45000<4200;
 if(shown){if(!hint){hint=el('span','ellaTravelWish');node.append(hint);}hint.textContent=babyIcons[wish]+' '+babyLabels[wish];}else hint?.remove();
 ellaMoveTravel(node);
}
function openEllaMenu(){
 const b=story.baby;if(!storySafe()||!ellaCanTravel(b))return;
 if(room.id==='nursery'&&b.asleep){babyCare('sleep');return;}
 openPanel('ellaTravel','Элла');const wish=babyWish(b,nowSafe());
 if(wish){const intro=el('p','hint');intro.textContent=babyIcons[wish]+' '+babyLabels[wish];panel.append(intro);}
 const box=el('div','ellaTravelChoices');panel.append(box);
 const add=(icon,title,fn)=>{const a=makeButton('ellaChoice',title);const pic=el('span');pic.textContent=icon;const label=el('strong');label.textContent=title;a.append(pic,label);a.onclick=()=>{if(visiting()||story.baby!==b)return;closePanel();fn();};box.append(a);};
 for(const [kind,title,icon] of [['food','Угостить','🍎'],['hug','Обнять','💗'],['clean','Умыть','🫧'],['play','Поиграть','🧸'],['wear','Наряды','👗'],['sleep','Спать','🌙']])add(icon,title,()=>room.id==='nursery'?babyCare(kind):ellaTravelCare(kind));
 if(room.id==='nursery')add(ellaFollowing(b)?'🏠':'👣',ellaFollowing(b)?'Остаться здесь':'Гулять вместе',ellaToggleFollow);
 else {
  const node=ellaTravelNode(),current=node?.ellaPose?.kind;const pose=({kitchen:['chair','🪑','Сесть за стол'],courtyard:['swing','🎠','На качели'],bathroom:['bath','🛁','Искупаться'],living:['sofa','📖','На диван']})[room.id];
  if(pose&&ellaPoseURL(pose[0],b))add(pose[1],current===pose[0]?'Встать':pose[2],()=>ellaStartPose(pose[0]));
  if(room.id==='pillows')add('🪶','Прыгать на подушках',()=>ellaTravelCare('jump'));
  if(room.id==='home')add('🎵','Танцевать',()=>ellaTravelCare('dance'));
  add('🏠','В детскую вместе',()=>ellaReturn(false));
 }
}
function ellaReturn(sleep){
 const b=story.baby;if(!storySafe()||!ellaFollowing(b)||!storyOpen('nursery'))return;
 b.following=false;if(sleep){recordCare(b,'sleep',nowSafe());b.asleep=true;b.sleepAt=nowSafe();}writeStory();
 const target=rooms.find(r=>r.id==='nursery');if(target)travelRoom(target);
}
function ellaTravelCare(kind){
 const b=story.baby,node=ellaTravelNode();
 if(!storySafe()||!ellaFollowing(b)||!node)return;
 if(kind==='wear'){ellaClearPose(node);return openBabyWardrobe();}
 if(kind==='sleep')return ellaReturn(true);
 if(!['food','hug','clean','play','jump','dance'].includes(kind))return;
 if(kind==='jump'||kind==='dance'){
  if(kind==='jump'&&room.id!=='pillows'||kind==='dance'&&room.id!=='home')return;
  ellaClearPose(node);recordCare(b,'play',nowSafe());writeStory();careParticles('play',node);
  if(kind==='jump'){
   const pads=[...stage.querySelectorAll('.softPad')].filter(p=>p.getClientRects().length);
   const pad=pads.find(p=>{const r=p.getBoundingClientRect(),g=girl?.getBoundingClientRect();return !g||Math.abs(r.left+r.width/2-(g.left+g.width/2))>r.width*.62;})||pads[0];
   if(pad){const r=fitImage(pad);positionBaby(node,...normalized(r.left+r.width*.5,r.top+r.height*.46));node.style.zIndex='105';}
   node.classList.add('ellaJumping');fromNode(node,'feather');if(prefs.fx)tone('land');
  }else node.classList.add('ellaDancing');
  clearTimeout(node.ellaPlayTimer);node.ellaPlayTimer=setTimeout(()=>{if(node.isConnected){node.classList.remove('ellaJumping','ellaDancing');if(kind==='jump')fromNode(node,'feather');}},kind==='jump'?1450:4500);return;
 }
 recordCare(b,kind,nowSafe());writeStory();careParticles(kind,node);node.classList.add('babyHappy');
 clearTimeout(node.ellaHappyTimer);node.ellaHappyTimer=setTimeout(()=>node.classList.remove('babyHappy'),1200);
 if(kind==='play'&&room.id==='pillows')fromNode(node,'feather');
 syncEllaTravel();
}
'''
repl("function mountStory(){",js+"\nfunction mountStory(){")
repl("const originalPaint=paint,originalRoomNow=roomNow","const ellaOriginalPickDrop=pickDrop;pickDrop=function(x,y){const q=ellaTravelNode(),r=q?.getBoundingClientRect();if(room.id==='kitchen'&&ellaFollowing(story.baby)&&!visiting()&&r&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom)return q;return ellaOriginalPickDrop(x,y);};\nconst originalPaint=paint,originalRoomNow=roomNow")
repl('const originalPaint=paint,originalRoomNow=roomNow',"const ellaOriginalSitActor=sitActor,ellaOriginalSeatButtons=seatButtons;\nseatButtons=function(...a){const result=ellaOriginalSeatButtons(...a),p=ellaTravelNode()?.ellaPose;if(p?.kind==='chair'){const button=stage.querySelector('.seatBar')?.children[p.slot];button?.setAttribute('aria-pressed','true');}return result;};\nsitActor=function(slot,chair){const b=story.baby,node=ellaTravelNode();\n if(!visiting()&&room.id==='kitchen'&&ellaFollowing(b)&&node&&ellaPoseURL('chair',b)&&slot<4){\n  if(node.ellaPose?.kind==='chair'&&node.ellaPose.slot===slot){ellaClearPose(node);syncEllaTravel();return;}\n  if(!actionState.seats[slot]){const result=ellaOriginalSitActor(slot,chair);if(currentPanel==='seat'){const holder=panel.querySelector('.choices')||choices();const c=choice(holder,'Элла','',()=>{closePanel();ellaStartPose('chair',slot)});c.append(useArt(spriteFor(b),'Элла'));const label=el('span');label.textContent='Элла';c.append(label);}return result;}\n }\n return ellaOriginalSitActor(slot,chair);\n};\nconst originalPaint=paint,originalRoomNow=roomNow")
repl("givePortion=async function(slot,p,actor){const portion=","givePortion=async function(slot,p,actor){if(actor?.classList.contains('ellaTravel'))return ellaEatPortion(slot,actor);const portion=")
css=r'''
/* Companion Ella: local sprite, unobtrusive name-free character and small action grid. */
.ellaTravel{max-width:22%;transition:left .7s linear,top .7s linear,height .25s ease;filter:drop-shadow(0 4px 3px #69506932)}
.ellaTravel img{max-width:22vw}
#stage[data-bath-private] .ellaTravel{display:none!important}
.ellaTravel.ellaPosed{transition:none}
.ellaTravel.ellaPosed img{animation:none}
.ellaTravel.ellaSwinging{transform-origin:50% var(--ellaPivot,-55%);animation:ellaSwingArc 2.4s ease-in-out infinite}
@keyframes ellaSwingArc{0%,100%{transform:translate(-50%,-100%) rotate(0)}25%{transform:translate(-50%,-100%) rotate(6deg)}75%{transform:translate(-50%,-100%) rotate(-6deg)}}
.ellaTravel.ellaJumping img{animation:ellaBounce .72s ease-in-out 2}
.ellaTravel.ellaDancing img{animation:ellaDance .9s ease-in-out 5}
@keyframes ellaBounce{0%,100%{transform:translateY(0)}45%{transform:translateY(-42%)}}
@keyframes ellaDance{0%,100%{transform:translate(0,0)}25%{transform:translate(-9%,-4%)}75%{transform:translate(9%,-4%)}}
.ellaTravel.ellaBathing{overflow:hidden}
.ellaTravel.ellaBathing:after{content:'';position:absolute;left:8%;right:8%;bottom:0;height:27%;border-radius:50%;background:radial-gradient(circle at 20% 35%,#fff 0 15%,transparent 16%),radial-gradient(circle at 45% 45%,#fff 0 23%,transparent 25%),radial-gradient(circle at 72% 45%,#fff 0 20%,transparent 22%),#f7ffffde;pointer-events:none}

.ellaTravelWish{position:absolute;bottom:101%;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:clamp(10px,1.3vw,13px);padding:4px 7px;border-radius:12px;background:#fff9f2ee;color:#795570;pointer-events:none;box-shadow:0 2px 6px #79557021}
.ellaTravelChoices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.ellaChoice{display:grid;justify-items:center;gap:4px;min-height:74px;padding:8px 4px;border:1px solid #e7c2d8;border-radius:15px;background:#fff6fa;color:#805370;font:inherit}
.ellaChoice span{font-size:26px}.ellaChoice strong{font-size:12px;line-height:1.2}
.babyCareButton[data-baby-action=travel][aria-pressed=true]{background:#e2f5e6;border-color:#95c3aa}
@media(max-width:480px){.ellaChoice{min-height:66px}.ellaTravel{max-width:26%}.ellaTravel img{max-width:26vw}}
@media(prefers-reduced-motion:reduce){.ellaTravel{transition:none}}
'''
repl('</style></head>',css+'\n</style></head>')
p.write_text(s)
