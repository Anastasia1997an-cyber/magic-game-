"""Cloud castle nursery: lower cradle, carry/rock Ella and small interactive cabinet."""
from pathlib import Path
import sys
p=Path(sys.argv[1]); s=p.read_text()
def repl(old,new):
 global s
 if s.count(old)!=1: raise SystemExit(f'Expected exactly one occurrence of {old[:85]!r}, got {s.count(old)}')
 s=s.replace(old,new,1)
repl("function babyPos(i,sleep){return sleep||i===0?[14.4,54]", "function babyPos(i,sleep){return sleep||i===0?[14.4,66]")
repl("const stageActivities=['Погремушка'",r"""// The nursery is a separate transient interaction state; it never changes Ella's saved outfit or age.
let nurseryHeld=false,nurseryHoldFrame=0,nurseryHoldTicket=0,nurseryCabinetOpen=false,nurseryAccessory=null,nurseryAccessoryUntil=0,nurseryToolDrag=null,nurseryCryAt=0,nurseryCryUntil=0;
function nurseryCanHold(b){return !!b&&stageOf(b,nowSafe())<=2&&!b.asleep;}
function nurseryRemapY(y){return y<=23?y:y<=37?23+(y-23)*26/14:y<=58?y+12:y<=82?70+(y-58)*12/24:y;}
function lowerNurseryCradle(){
 const art=stage.querySelector('.art');if(!art||art.querySelector('.nurseryCradleLowered')||art.querySelector('.custom'))return;
 // Remap only the illustrated left alcove. Original colors, texture, window glass and all other objects remain intact.
 const NS='http://www.w3.org/2000/svg',node=(name,attrs={})=>{const e=document.createElementNS(NS,name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;};
 const root=node('svg',{viewBox:'0 0 1000 1000',preserveAspectRatio:'none','aria-hidden':'true',class:'nurseryCradleLowered'});
 const defs=node('defs'),gradient=node('linearGradient',{id:'nurseryLowerBlend',x1:'0%',x2:'100%',y1:'0%',y2:'0%'});
 for(const [offset,color] of [['0%','white'],['24.5%','white'],['26.3%','black'],['100%','black']])gradient.append(node('stop',{offset,'stop-color':color}));
 const mask=node('mask',{id:'nurseryLowerMask',maskUnits:'userSpaceOnUse',x:0,y:0,width:1000,height:1000});mask.append(node('rect',{x:0,y:0,width:1000,height:1000,fill:'url(#nurseryLowerBlend)'}));defs.append(gradient,mask);root.append(defs);
 const group=node('g',{mask:'url(#nurseryLowerMask)'});
 const slices=[[0,23,0,23],[23,37,23,49],[37,58,49,70],[58,82,70,82],[82,100,82,100]];
 for(const [i,[sy,ey,dy,fy]] of slices.entries()){const id='nurserySlice'+i,clip=node('clipPath',{id,clipPathUnits:'userSpaceOnUse'});clip.append(node('rect',{x:0,y:dy*10,width:1000,height:(fy-dy)*10+.15}));defs.append(clip);const strip=node('g',{'clip-path':'url(#'+id+')'});strip.append(node('image',{href:STORY_ASSETS.nursery,x:0,y:0,width:1000,height:1000,preserveAspectRatio:'none',transform:'translate(0 '+(dy*10)+') scale(1 '+((fy-dy)/(ey-sy))+') translate(0 '+(-sy*10)+')'}));group.append(strip);}
 root.append(group);art.append(root);
}
function nurseryRim(rim){
 // The foreground lip uses the same source and downward translation as the basket.
 const poly=[[5.5,43],[8.6,44],[10.3,42],[12.1,43.1],[14,45],[16.2,46.7],[17.5,43.9],[20.3,42],[22.5,42.8],[24.1,45],[22.8,49.7],[19.1,54],[15.5,54],[10,53],[6.3,50]];
 rim.style.clipPath='polygon('+poly.map(([x,y])=>x+'% '+y+'%').join(',')+')';
 rim.style.transform='translateY(12%)';
}
function nurseryResetAccessory(){nurseryAccessory=null;nurseryAccessoryUntil=0;stage.querySelector('.nurseryAccessory')?.remove();}
function nurseryResetCarry(){nurseryHoldTicket++;nurseryHeld=false;cancelAnimationFrame(nurseryHoldFrame);nurseryHoldFrame=0;nurseryCabinetOpen=false;nurseryToolDrag?.ghost?.remove();nurseryToolDrag=null;nurseryResetAccessory();girl?.classList.remove('nurseryHolding','nurseryRocking');stage.querySelector('.nurseryBaby')?.classList.remove('babyHeld');}
function nurseryCarryPosition(){
 if(!nurseryHeld||room.id!=='nursery')return;
 const q=babyElement(),b=babyState();if(!q||!girl?.isConnected||!nurseryCanHold(b)){nurseryDrop();return;}
 const g=girl.getBoundingClientRect(),r=stage.getBoundingClientRect();
 if(g.width&&r.width&&r.height){
  const small=stageOf(b,nowSafe())<2,heroX=(g.left+g.width*.51-r.left)/r.width*100,
        heroY=(g.top+g.height*(small?.68:.72)-r.top)/r.height*100;
  q.style.left=heroX+'%';q.style.top=heroY+'%';q.style.setProperty('--babyH',g.height/r.height*(small?.40:.46)*100+'%');q.style.width=(g.width/r.width*(small?.76:.84)*100)+'%';
  q.style.zIndex=String((parseInt(girl.style.zIndex,10)||85)+2);
  q.style.setProperty('--heldTilt',small?'-18deg':'-4deg');
 }
 nurseryAccessoryPosition();
 if(nurseryHeld)nurseryHoldFrame=requestAnimationFrame(nurseryCarryPosition);
}
function nurseryDrop(){
 nurseryHeld=false;nurseryHoldTicket++;cancelAnimationFrame(nurseryHoldFrame);nurseryHoldFrame=0;
 girl?.classList.remove('nurseryHolding','nurseryRocking');
 const q=babyElement(),b=babyState();if(!q||!b)return;
 q.classList.remove('babyHeld');q.style.removeProperty('width');q.style.removeProperty('--heldTilt');positionBaby(q,...babyPos(stageOf(b,nowSafe()),b.asleep));syncBaby();
}
function nurseryTake(callback=null){
 const b=babyState(),q=babyElement();if(room.id!=='nursery'||!shade.hidden||roomTransition||nurseryBusy||!q||!girl||!nurseryCanHold(b))return;
 if(nurseryHeld){callback?.();return;}
 abortHero();nurseryBusy=true;const ticket=++nurseryHoldTicket,x=parseFloat(q.style.left)||14.4,y=parseFloat(q.style.top)||66;
 let finished=false;const finish=()=>{if(finished)return;finished=true;if(ticket!==nurseryHoldTicket||room.id!=='nursery'||!q.isConnected||!nurseryCanHold(b)){nurseryBusy=false;return;}
  nurseryBusy=false;nurseryHeld=true;girl.classList.remove('needsRest','patting','walking');girl.classList.add('nurseryHolding');q.classList.add('babyHeld');q.classList.remove('babyWalking');babyFeelUntil=performance.now()+2400;babyFeelKind='coo';babyFeelText='♡ Агу!';nurseryCryUntil=0;syncBaby();nurseryCarryPosition();
  if(prefs.fx)playReaction('ella','coo');callback?.();
 };
 walkPrincess(limit(x+(parseFloat(girl.style.left)<x?-8:8),12,88),limit(y+9,69,92),finish);
 setTimeout(()=>{if(!finished&&ticket===nurseryHoldTicket){finished=true;nurseryBusy=false;}},4500);
}
function nurseryRock(){
 if(!nurseryHeld){nurseryTake(nurseryRock);return;}
 const b=babyState(),q=babyElement();if(!q||!nurseryCanHold(b)||nurseryBusy||!shade.hidden)return;
 nurseryCryUntil=0;recordCare(b,'hug',nowSafe());writeStory();girl.classList.add('nurseryRocking');q.classList.add('babyRocking');
 babyCareEmotion('hug');setTimeout(()=>{girl?.classList.remove('nurseryRocking');q.classList.remove('babyRocking');},2200);
}
function nurseryIcon(k){
 if(k==='pacifier')return '<svg viewBox="0 0 96 96" aria-hidden="true"><defs><linearGradient id="pacRose" x2="0" y2="1"><stop stop-color="#fff5ed"/><stop offset="1" stop-color="#f0a9c5"/></linearGradient></defs><path d="M22 34Q48 18 74 34Q83 43 70 58Q48 72 26 58Q13 43 22 34Z" fill="url(#pacRose)" stroke="#b87791" stroke-width="2.5"/><path d="M42 37Q48 30 54 37L56 48Q48 56 40 48Z" fill="#ffd7a3" stroke="#ce9d71" stroke-width="2"/><ellipse cx="48" cy="65" rx="14" ry="12" fill="none" stroke="#da9eb6" stroke-width="10"/><ellipse cx="48" cy="65" rx="14" ry="12" fill="none" stroke="#ffe2ed" stroke-width="5"/><path d="M26 41l6 1M63 41l6-1" stroke="#fff9f5" stroke-width="4" stroke-linecap="round"/></svg>';
 return '';
}
function nurseryToolArt(k){
 const n=el('span','nurseryToolArt');if(k==='pacifier')n.innerHTML=nurseryIcon(k);else if(k==='food'||k==='toy')n.append(useArt(k==='food'?'tool-food':'tool-play',''));else n.textContent='♡';return n;
}
function nurseryFacePoint(q){
 const img=q?.querySelector('img');if(!img?.naturalWidth)return null;
 const br=q.getBoundingClientRect(),r=stage.getBoundingClientRect(),anchor=babyFaceAnchors[img.dataset.asset];if(!anchor||!br.width||!br.height)return null;
 const ir=img.naturalWidth/img.naturalHeight,h=Math.min(br.height,br.width/ir),w=h*ir,x=br.left+(br.width-w)/2,y=br.bottom-h;
 let fx=x+w*anchor[0],fy=y+h*anchor[1];
 if(nurseryHeld){const a=(parseFloat(q.style.getPropertyValue('--heldTilt'))||0)*Math.PI/180,ox=br.left+br.width*.5,oy=br.top+br.height*.7,dx=fx-ox,dy=fy-oy;fx=ox+dx*Math.cos(a)-dy*Math.sin(a);fy=oy+dx*Math.sin(a)+dy*Math.cos(a);}
 return{x:fx-r.left,y:fy-r.top,w,h,d:anchor[2]*w};
}
function nurseryAccessoryPosition(){
 const n=stage.querySelector('.nurseryAccessory'),q=babyElement();if(!n||!q)return;
 if(performance.now()>nurseryAccessoryUntil||!nurseryAccessory){nurseryResetAccessory();return;}
 const f=nurseryFacePoint(q);if(!f)return;
 n.style.left=f.x+(nurseryAccessory==='toy'?f.w*.43:0)+'px';n.style.top=f.y+(nurseryAccessory==='toy'?f.h*.12:0)+'px';
 n.style.width=(nurseryAccessory==='pacifier'?Math.max(14,f.d*.95):Math.max(23,f.w*.45))+'px';
 n.style.zIndex=String((parseInt(q.style.zIndex,10)||90)+3);
}
function nurseryShowAccessory(k,ms){
 nurseryResetAccessory();nurseryAccessory=k;nurseryAccessoryUntil=performance.now()+ms;const n=el('span','nurseryAccessory nurseryAccessory-'+k);n.append(nurseryToolArt(k));stage.append(n);
 const follow=()=>{if(!n.isConnected||nurseryAccessory!==k)return;nurseryAccessoryPosition();if(n.isConnected)requestAnimationFrame(follow);};follow();
}
function nurseryUseTool(k){
 const b=babyState(),q=babyElement();if(!b||!q||room.id!=='nursery'||!shade.hidden||roomTransition||nurseryBusy||b.asleep||prefs.speech)return;
 const small=stageOf(b,nowSafe())<=2;
 if(k==='food'){nurseryResetAccessory();if(small&&!nurseryHeld)nurseryTake(()=>babyCare('food'));else babyCare('food');return;}
 if(k==='pacifier'&&!small)return;
 nurseryCryUntil=0;
 if(k==='pacifier'){nurseryShowAccessory('pacifier',10000);babyFeelUntil=performance.now()+2800;babyFeelKind='coo';babyFeelText='♡ Агу!';playReaction('ella','coo');syncBaby();return;}
 nurseryShowAccessory('toy',2000);recordCare(b,'play',nowSafe());writeStory();babyCareEmotion('play');q.classList.add('babyHappy');setTimeout(()=>q.classList.remove('babyHappy'),1000);
}
function nurseryDragTool(btn,k){
 let last=0;
 btn.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.button!==0&&e.pointerType==='mouse')return;if(prefs.speech)return;const ghost=el('div','nurseryToolGhost');ghost.append(nurseryToolArt(k));stage.append(ghost);nurseryToolDrag={id:e.pointerId,x:e.clientX,y:e.clientY,k,ghost,moved:false};try{btn.setPointerCapture(e.pointerId)}catch{}nurseryMoveTool(e);});
 btn.addEventListener('pointermove',e=>{e.stopPropagation();nurseryMoveTool(e);});
 const end=e=>{e.stopPropagation();const d=nurseryToolDrag;if(!d||d.id!==e.pointerId)return;last=performance.now();nurseryToolDrag=null;d.ghost.remove();if(e.type==='pointercancel')return;const r=babyElement()?.getBoundingClientRect();const near=r&&e.clientX>=r.left-24&&e.clientX<=r.right+24&&e.clientY>=r.top-24&&e.clientY<=r.bottom+24;if(!d.moved||near)nurseryUseTool(k);};
 btn.addEventListener('pointerup',end);btn.addEventListener('pointercancel',end);
 btn.addEventListener('click',e=>{e.stopPropagation();if(prefs.speech)return void educationalTap(null,k==='food'?'bottle':k==='toy'?'toys':'pacifier');if(performance.now()-last>450)nurseryUseTool(k);});
}
function nurseryMoveTool(e){
 const d=nurseryToolDrag;if(!d||d.id!==e.pointerId)return;const r=stage.getBoundingClientRect();if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>6)d.moved=true;
 d.ghost.style.left=(e.clientX-r.left)+'px';d.ghost.style.top=(e.clientY-r.top)+'px';
 if(d.k==='toy'&&d.moved&&!d.encouraged){const q=babyElement(),b=babyState(),f=nurseryFacePoint(q);if(b&&!b.asleep&&f&&Math.hypot(e.clientX-r.left-f.x,e.clientY-r.top-f.y)<Math.max(28,f.w*.6)){d.encouraged=true;nurseryCryUntil=0;babyFeelUntil=performance.now()+2400;babyFeelKind='happy';babyFeelText='✧ Хи-хи!';playReaction('ella','giggle');syncBaby();}}
}
function nurseryToggleCabinet(){
 if(prefs.speech)return void educationalTap(null,'cupboard');
 nurseryCabinetOpen=!nurseryCabinetOpen;const b=stage.querySelector('.nurseryCabinetButton');b?.setAttribute('aria-expanded',String(nurseryCabinetOpen));b?.classList.toggle('open',nurseryCabinetOpen);
 stage.querySelector('.nurseryToolTray')?.remove();if(!nurseryCabinetOpen)return;
 const tray=el('div','nurseryToolTray');tray.setAttribute('role','toolbar');tray.setAttribute('aria-label','Вещи в шкафчике Эллы');
 for(const [k,title] of [['food','Бутылочка'],['pacifier','Соска'],['toy','Погремушка']]){if(k==='pacifier'&&stageOf(babyState(),nowSafe())>2)continue;const btn=makeButton('nurseryToolButton',title);btn.append(nurseryToolArt(k));btn.title=title;nurseryDragTool(btn,k);tray.append(btn);}
 stage.append(tray);
}
function mountNurseryCabinet(){
 const b=makeButton('nurseryCabinetButton','Открыть шкафчик Эллы');b.title='Шкафчик Эллы';b.setAttribute('aria-expanded','false');
 for(const ev of ['pointerdown','pointermove','pointerup'])b.addEventListener(ev,e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();nurseryToggleCabinet();});stage.append(b);
}
function nurseryCry(b,q,needs){
 const now=performance.now(),hungry=needs.hungry&&!b.asleep&&!nurseryHeld&&!nurseryBusy&&now>=babyFeelUntil&&room.id==='nursery'&&shade.hidden&&!prefs.speech;
 if(!needs.hungry||b.asleep||nurseryHeld||nurseryBusy)nurseryCryUntil=0;
 if(hungry&&now>=nurseryCryAt){
  nurseryCryAt=now+180000;nurseryCryUntil=now+3100;playReaction('ella','sigh');
  const tick=()=>{if(q.isConnected&&room.id==='nursery')syncBaby();};setTimeout(tick,3200);
 }
 const crying=hungry&&now<nurseryCryUntil;q.classList.toggle('babyCrying',crying);
 let tear=stage.querySelector('.nurseryTears');
 if(!crying){tear?.remove();return;}
 const f=nurseryFacePoint(q);if(!f)return;
 if(!tear){tear=el('span','nurseryTears');tear.innerHTML='<i></i><i></i>';stage.append(tear);}
 tear.style.left=f.x+'px';tear.style.top=(f.y-f.d*.43)+'px';tear.style.width=(f.d*1.35)+'px';tear.style.zIndex=String((parseInt(q.style.zIndex,10)||90)+3);
}
const stageActivities=['Погремушка'""")
# Reposition on any stage/sleep change, even if growth/new outfit assets have loaded, while respecting hold.
repl("q.style.setProperty('--babyH',(b.asleep||i===0?20:growth[i].size)+'%');const wish=", "if(!nurseryHeld)q.style.setProperty('--babyH',(b.asleep||i===0?20:growth[i].size)+'%');else if(!nurseryCanHold(b))nurseryDrop();q.classList.toggle('babyHeld',nurseryHeld);const hold=stage.querySelector('[data-baby-action=hold]');if(hold){hold.hidden=i>2;hold.title=nurseryHeld?'Положить Эллу':'Взять Эллу на руки';hold.setAttribute('aria-label',hold.title);hold.setAttribute('aria-pressed',String(nurseryHeld));}const hug=stage.querySelector('[data-baby-action=hug]');if(hug){hug.title=nurseryHeld?'Покачать Эллу':'Обнять';hug.setAttribute('aria-label',hug.title);}const wish=")
repl("babyCare(b.asleep?'sleep':'hug');});stage.append(baby);", "babyCare(b.asleep?'sleep':stageOf(b,nowSafe())<=2?'hold':'hug');});stage.append(baby);")
repl("stage.append(rim);nurseryHot(5,25,19,30,'Колыбелька','sleep');nurseryHot(78,36,19,25,'Гардероб Эллы','wear');nurseryHot(73,45,12,17,'Игрушки','play');", "stage.append(rim);lowerNurseryCradle();nurseryRim(rim);nurseryHot(5,45,19,25,'Колыбелька','sleep');nurseryHot(79,20,19,23,'Гардероб Эллы','wear');mountNurseryCabinet();")
repl("for(const k of ['food','hug','clean','play','sleep','wear'])bar.append(babyButton(k,{food:'Накормить',hug:'Обнять',clean:'Умыть и переодеть',play:'Поиграть',sleep:'Уложить или разбудить',wear:'Открыть гардероб'}[k],babyIcons[k]));", "for(const k of ['food','hold','hug','clean','play','sleep','wear'])bar.append(babyButton(k,{food:'Накормить',hold:'Взять Эллу на руки',hug:'Обнять',clean:'Умыть и переодеть',play:'Поиграть',sleep:'Уложить или разбудить',wear:'Открыть гардероб'}[k],babyIcons[k]||'🤲'));")
repl("function clearNursery(){if(typeof quietReaction", "function clearNursery(){nurseryResetCarry();if(typeof quietReaction")
# Preserve held mode across care (and sleep will put Ella back into cradle).
repl("if(k==='wear')return openBabyWardrobe();if(!careKinds.includes(k))return;if(b.asleep)", "if(k==='wear')return openBabyWardrobe();if(k==='hold'){if(stageOf(b,nowSafe())>2)return;if(b.asleep){b.asleep=false;writeStory();syncBaby();}if(!nurseryCanHold(b))return;if(nurseryHeld)nurseryDrop();else nurseryTake();return;}if(k==='hug'&&nurseryHeld)return nurseryRock();if(k==='food'&&nurseryCanHold(b)&&!nurseryHeld)return nurseryTake(()=>babyCare('food'));if(!careKinds.includes(k))return;if(b.asleep)")
repl("if(k==='sleep'){b.asleep=true;b.sleepAt=nowSafe();}writeStory();syncBaby();", "if(k==='sleep'){if(nurseryHeld)nurseryDrop();b.asleep=true;b.sleepAt=nowSafe();}if(k==='food'){nurseryResetAccessory();nurseryCryUntil=0;}writeStory();syncBaby();")
repl("};walkPrincess(limit(x+(parseFloat(girl.style.left)<x?-12:12),12,88),limit(y+18,75,92),complete);setTimeout(()=>{if(ticket===nurseryRun&&!done)", "};if(nurseryHeld){if(k==='food'){nurseryShowAccessory('food',1150);setTimeout(complete,1000);}else if(k==='sleep'){nurseryDrop();walkPrincess(23,75,complete);}else setTimeout(complete,430);}else walkPrincess(limit(x+(parseFloat(girl.style.left)<x?-12:12),12,88),limit(y+18,75,92),complete);setTimeout(()=>{if(ticket===nurseryRun&&!done)")
repl("if(!storySafe()||room.id!=='nursery'||nurseryBusy||!b||!child||b.asleep||!magicReady(b,nowSafe()))return;\n nurseryBusy=true;", "if(!storySafe()||room.id!=='nursery'||nurseryBusy||!b||!child||b.asleep||!magicReady(b,nowSafe()))return;\n if(nurseryHeld)nurseryDrop();nurseryResetAccessory();nurseryBusy=true;")
repl("return ['courtyard','living','home','pillows','nursery'].includes(room.id)&&!heroWalk", "return !nurseryHeld&&['courtyard','living','home','pillows','nursery'].includes(room.id)&&!heroWalk")
repl("q.classList.toggle('babyPout',mo==='sad');renderBabyEmotion(q,asset,mo,needs.dirty);", "q.classList.toggle('babyPout',mo==='sad');renderBabyEmotion(q,asset,mo,needs.dirty);nurseryCry(b,q,needs);")
# A gentler compact mobile tray and body animation; no facial blocking or extra hands.
css=r"""
<style>
#stage[data-room=nursery] .nurseryCradleRim{z-index:72}
#stage[data-room=nursery] .nurseryCradleLowered{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
#stage[data-room=nursery] .nurseryBaby.babyHeld{transition:none!important;filter:drop-shadow(1px 3px 4px #65476355)}
#stage[data-room=nursery] .nurseryBaby.babyHeld>img{animation:nurseryHeldBreathe 3s ease-in-out infinite!important;transform-origin:50% 70%;object-position:center bottom}
@keyframes nurseryHeldBreathe{0%,100%{transform:rotate(var(--heldTilt,-12deg)) scale(1)}50%{transform:rotate(calc(var(--heldTilt,-12deg) + 2deg)) scale(1.015)}}
#stage[data-room=nursery] .nurseryBaby.babyHeld.babyRocking>img{animation:nurseryRock 1.1s ease-in-out 2!important}
@keyframes nurseryRock{0%,100%{transform:translateX(-2%) rotate(calc(var(--heldTilt,-12deg) - 6deg))}50%{transform:translateX(2%) rotate(calc(var(--heldTilt,-12deg) + 5deg))}}
#stage[data-room=nursery] .girl.nurseryRocking>.piece{animation:nurseryHeroRock 1.1s ease-in-out 2!important}
@keyframes nurseryHeroRock{0%,100%{translate:-1.5% 0}50%{translate:1.5% 0}}
#stage[data-room=nursery] .nurseryCabinetButton{position:absolute;z-index:100;left:78.5%;top:44.5%;width:19%;height:15.5%;padding:0;border:0;background:transparent;border-radius:12px;touch-action:manipulation;}
#stage[data-room=nursery] .nurseryCabinetButton:after{content:'✧';position:absolute;right:5%;top:0;color:#e3ba70;filter:drop-shadow(0 1px 2px #fff);font-size:clamp(14px,2.1vmin,22px)}
#stage[data-room=nursery] .nurseryCabinetButton.open{background:linear-gradient(90deg,#c2947955,#eed5bfa0 12%,#a87a67c7 15%,#70515a9c 50%,#a87a67c7 85%,#eed5bfa0 88%,#c2947955);box-shadow:inset 0 0 0 1px #e6bb86;border-radius:5px}
#stage[data-room=nursery] .nurseryToolTray{position:absolute;z-index:119;left:76%;top:28%;width:22%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;padding:4px;border:1px solid #fff4d8;border-radius:11px;background:linear-gradient(145deg,#fff1dce8,#f2d3e9ee);box-shadow:0 3px 10px #986d9144;touch-action:none}
#stage[data-room=nursery] .nurseryToolButton{height:clamp(25px,6vmin,54px);min-width:0;min-height:0;padding:2px;border:1px solid #fff7e4;border-radius:10px;background:#ffeef2;touch-action:none}
.nurseryToolArt{width:100%;height:100%;display:grid;place-items:center;pointer-events:none}
.nurseryToolArt img,.nurseryToolArt svg{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}
.nurseryToolGhost{position:absolute;z-index:180;width:clamp(36px,8vmin,76px);height:clamp(36px,8vmin,76px);transform:translate(-50%,-50%);pointer-events:none;filter:drop-shadow(0 3px 4px #7f58774f)}
.nurseryAccessory{position:absolute;height:auto;aspect-ratio:1;transform:translate(-50%,-50%);pointer-events:none;filter:drop-shadow(0 1px 2px #7a57742f)}
.nurseryAccessory-food{transform:translate(-50%,-50%) rotate(54deg)}.nurseryAccessory-toy{animation:nurseryWiggle .6s ease-in-out 3}
@keyframes nurseryWiggle{0%,100%{transform:translate(-70%,-60%) rotate(-12deg)}50%{transform:translate(-32%,-78%) rotate(12deg)}}
.nurseryTears{pointer-events:none;position:absolute;transform:translate(-50%,-12%);height:18px;display:flex;justify-content:space-between}
.nurseryTears i{display:block;width:clamp(3px,.5vmin,7px);height:clamp(5px,.9vmin,11px);background:#8ccee9;border:1px solid #d5faff;border-radius:70% 30% 65% 35%;rotate:-35deg;animation:nurseryTear 1.15s ease-in infinite}
.nurseryTears i+ i{animation-delay:.3s}@keyframes nurseryTear{0%{opacity:0;translate:0 0}25%{opacity:1}90%,100%{opacity:0;translate:0 12px}}
#stage[data-room=nursery] .babyCareButton[hidden]{display:none!important}
#stage[data-room=nursery] .babyCareButton[data-baby-action=hold][aria-pressed=true]{border:2px solid #ba86ac;background:#ffdded}
@media(max-width:480px){#stage[data-room=nursery] .babyCareBar{gap:2px!important;padding:3px!important;}
#stage[data-room=nursery] .babyCareButton{width:clamp(36px,12vw,41px)!important;height:41px!important;min-width:36px!important;min-height:41px!important}
#stage[data-room=nursery] .nurseryToolTray{left:65%;width:33%;top:28%}
#stage[data-room=nursery] .nurseryToolButton{height:32px}
}
@media(prefers-reduced-motion:reduce){.nurseryBaby.babyHeld>img,.girl.nurseryRocking>.piece,.nurseryAccessory-toy,.nurseryTears i{animation:none!important}}
</style>
"""
repl("</head>",css+"</head>")
p.write_text(s)
