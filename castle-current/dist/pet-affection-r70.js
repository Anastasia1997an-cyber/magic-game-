/* R70: pet-led affection, real whole-pet cels, tactile grooming, independent of hero wardrobe. */
(()=>{
'use strict';
if(!window.CastlePlaytestR34||!window.CastleLifeR39)return;
const ui=window.CastleLifeR39,nav=window.CastleTestNavR36,clock=()=>performance.now(),root='./assets/pet-affection-r70/';
const pool=new Map(),lastSeen=new Map(),KEY='playtest.pet-affection.r70',data=(()=>{try{const d=json(KEY,{});return {groomed:d.groomed||{},bonds:d.bonds||{},likes:d.likes||{}}}catch{return {groomed:{},bonds:{},likes:{}}}})();
const persist=()=>{try{putJSON(KEY,data)}catch{}};
const idPair=(a,b)=>[a,b].sort().join('|');
function bond(a,b){return Number(data.bonds[idPair(a,b)])||0}
function rememberPair(a,b,delta){data.bonds[idPair(a,b)]=limit(bond(a,b)+delta,-3,8);persist()}
function key(a){let p=a?.p;if(!p)return null;
 if(p.id==='dragon'){const age=window.CastleAdultDragonR55?.age();return ({2:'baby-dragon',3:'teen-dragon',4:'adult-dragon'})[age]||null;}
 const k=p.id==='corgi'?'corgi':p.id==='cloud-kitten'?'white':p.id==='snow-kitten'?null:['cat','dog','rabbit','sheep','horse','pony','unicorn'].includes(p.look)?p.look:null;
 const frameId=k==='corgi'?'_corgi':k==='white'?'_cloudKitten':k;
 return k&&(k==='corgi'||!petPackThemeR18())&&castlePetFrames(p)===castleOrdinaryRefsR18[frameId]?k:null;
}
function load(k,pose){if(!pool.has(k+'-'+pose)){let im=new Image();im.decoding="async";im.fetchPriority="low";im.src=root+k+'-'+pose+'.webp';pool.set(k+'-'+pose,im)}return pool.get(k+'-'+pose)}
const okArt=(k,pose)=>{const a=load(k,pose);return a.complete&&a.naturalWidth>0};
let job=null,scene='',next=clock()+7000;
const busy=id=>job?.a.p.id===id;
function ready(a,needs=false){let n=a?.node;return !!n?.isConnected&&actors.get(a.p.id)===a&&!a.p.bellySleep&&!a.p.tummySad&&!petIsSleeping(a.p.id)&&a.seat==null&&a.storyBed==null&&
 !['nap','sleep'].includes(a.state)&&!n.matches('.held,.full,.bellySleeping,.inPetTub,.r38Paired,.r38Laugh,.r38Embrace,.tummySad,[data-weather-feeling="scared"],[data-weather-feeling="cold"]')&&!petTouchR16Active.has(n)&&
 !window.CastlePetJealousyR40?.waiting(a.p.id)&&(needs||!window.CastleNeeds?.request(a.p.id))}
function safe(){return !window.CastleFurnitureLifeR71?.active()&&ui.safe()&&!window.CastlePlatformEmbedPaused?.()&&!document.querySelector('dialog[open]')&&!weatherPetMode()&&!move?.active&&!ui.isMenuOpen?.()&&!window.CastlePetJealousyR40?.busy()}
function ordinaryHero(){return girl?.isConnected&&!girl.matches('.seatedPrincess,.trueSeat,.vanitySeated,.nurseryHolding,.sleep,.bathing,.ridingSwing,.ridingSlide,.storySitting,.onPartyFloor,.patting,.r38Embrace')}
function sprite(j,pose){const k=key(j.a);if(!k||!okArt(k,pose))return false;
 const a=j.a,im=load(k,pose);if(!j.art){window.CastlePetLifeR38?.clearMood(a.node);if(isDragon(k)){const piece=a.node.querySelector('.piece');if(piece){j.piece=piece;j.oldTransform=piece.style.getPropertyValue('transform');j.oldPriority=piece.style.getPropertyPriority('transform');piece.style.setProperty('transform','none','important')}}j.art=el('img','r70PetArt');j.art.draggable=false;j.art.alt='';a.node.querySelector('.piece')?.append(j.art)}
 if(j.art.src!==im.src)j.art.src=im.src;
 j.art.style.setProperty('--pet70Flip',String((j.flip||1)*(isDragon(k)?-1:1)));a.node.classList.add('r70PetPose');return true}
function stop(){const j=job;job=null;if(!j)return;
 if(j.a.node?.isConnected){if(j.walk&&j.a.walking===j.walk)pauseAnimal(j.a.p.id);j.a.node.classList.remove('r70PetPose');j.a.until=clock()+1400;}
 if(j.piece){if(j.oldTransform)j.piece.style.setProperty('transform',j.oldTransform,j.oldPriority);else j.piece.style.removeProperty('transform')}j.art?.remove();j.pad?.remove();j.guide?.remove();j.brush?.remove();next=clock()+12000;lastSeen.set(j.a.p.id,clock());}
const isDragon=k=>!!k?.endsWith('-dragon');
const large=k=>equine(k)||k==='adult-dragon';
const equine=k=>['horse','pony','unicorn'].includes(k);
function pathToHero(a){
 const m=nav.petMap(),st=stage.getBoundingClientRect(),hr=girl.getBoundingClientRect(),pr=a.node.getBoundingClientRect(),gx=parseFloat(girl.style.left),gy=parseFloat(girl.style.top);
 // The contact is at the feet; the pet remains on its own grounded anchor.
 const big=large(key(a)),gap=limit((hr.width*(big?.55:['corgi','dog','sheep'].includes(key(a))?.52:.46)+pr.width*(big?.49:.43))/st.width*100,6,big?25:21);
 const near=a.x<=gx?-1:1;
 for(const side of [near,-near]){
  const x=gx+side*gap,y=limit(gy+.5,m.min,m.max);
  if(!nav.clear(m,x,y)||Math.abs(y-gy)>3)continue;
  if([...actors.values()].some(b=>b!==a&&b.node?.isConnected&&Math.hypot(b.x-x,b.y-y)<(big?10:7)))continue;
  const r=(nav.routePetOnMap?nav.routePetOnMap(m,a.x,a.y,x,y):nav.routePet(a.x,a.y,x,y));
  if(!r?.end||Math.hypot(r.end[0]-x,r.end[1]-y)>1.2||r.length>36||!r.segments.every(s=>nav.lineClear(m,s.a,s.b)))continue;
  return {x,y,flip:-side,gx,gy};
 }return null
}
function startAffection(a){if(job||!safe()||heroWalk||isDragon(key(a))||!ordinaryHero()||!key(a)||!ready(a)||window.CastlePetSocialR53?.busy(a.p.id))return false;
 const k=key(a);if(!['hello0','hello1','hello2'].every(p=>okArt(k,p)))return false;
 const dest=pathToHero(a);if(!dest)return false;
 pauseAnimal(a.p.id);animalWalk(a,dest.x,dest.y,clock(),'idle',false);
 job={a,room:room.id,kind:'hello',phase:'approach',walk:a.walking,deadline:clock()+9000,...dest};
 a.until=job.deadline;return true
}
function greet(j){if(Math.hypot(j.a.x-j.x,j.a.y-j.y)>1.5)return stop();
 pauseAnimal(j.a.p.id);j.phase='contact';j.started=clock();j.deadline=j.started+(['corgi','dog'].includes(key(j.a))?2000:1600);j.a.until=j.deadline+200;
 window.CastlePetDirectionR39?.faceHero(j.a,2200);sprite(j,'hello0');
 window.CastlePetVoiceR44?.play(j.a,'stroke',null,true);
}
function startSelf(a){if(job||!safe()||heroWalk||!key(a)||isDragon(key(a))||!ready(a)||a.walking||window.CastlePetSocialR53?.busy(a.p.id)||!okArt(key(a),'self'))return false;
 pauseAnimal(a.p.id);job={a,room:room.id,kind:'self',deadline:clock()+2100,flip:a.x<50?1:-1};a.until=job.deadline+100;sprite(job,'self');return true}
function guide(j){const n=j.guide=el('div','r70GroomGuide'),line=el('span');line.textContent=isDragon(key(j.a))?'Мягко протри чешуйки салфеткой':equine(key(j.a))?'Проведи щёткой по гриве и шерсти':'Проведи щёткой по шерсти';n.append(line);const b=makeButton('r70GroomClose','Закончить груминг','×',stop);for(const ev of ['pointerdown','pointerup','click'])b.addEventListener(ev,e=>e.stopPropagation());n.append(b);stage.append(n);j.label=line;}
function artBrush(k){const n=el('span','r70RealBrush');n.setAttribute('aria-hidden','true');n.innerHTML='<svg viewBox="0 0 70 42"><g stroke="#875648" stroke-width="1.5"><rect x="4" y="12" width="38" height="22" rx="10" fill="#d99866"/><path d="M37 18 H64 Q69 18 67 24 Q67 28 62 28 H37" fill="#e6ab79"/><rect x="6" y="6" width="33" height="20" rx="9" fill="#c47d56"/><path d="M12 9v20 M18 9v22 M24 9v22 M30 9v20" stroke="#fff0d3" stroke-width="3" stroke-linecap="round"/></g></svg>';if(isDragon(k))n.innerHTML='<svg viewBox="0 0 70 42"><path d="M9 10Q19 3 35 7L60 15Q64 23 54 32L19 37Q8 31 9 10Z" fill="#f8e0b0" stroke="#c69c6b" stroke-width="2"/><path d="M14 13Q30 18 54 18M16 26Q33 22 51 24" fill="none" stroke="#e7bd89" stroke-width="2" stroke-linecap="round"/></svg>';stage.append(n);return n}
function setBrush(j,x,y){const r=stage.getBoundingClientRect();j.brush.style.left=(x-r.left)/r.width*100+'%';j.brush.style.top=(y-r.top)/r.height*100+'%'}
function updatePad(j){const r=stage.getBoundingClientRect(),b=j.a.node.getBoundingClientRect();j.pad.style.cssText='left:'+((b.left-r.left)/r.width*100)+'%;top:'+((b.top-r.top)/r.height*100)+'%;width:'+(b.width/r.width*100)+'%;height:'+(b.height/r.height*100)+'%'}
function finishGroom(j){if(job!==j)return;data.groomed[j.a.p.id]=Date.now();data.likes[j.a.p.id]=Math.min(30,(Number(data.likes[j.a.p.id])||0)+1);persist();
 j.phase='done';j.deadline=clock()+1300;j.label.textContent='Как приятно!';j.pad.remove();j.brush.remove();sprite(j,(['rabbit','sheep','dog'].includes(key(j.a))||equine(key(j.a))||isDragon(key(j.a)))?'hello2':'groom');if(isDragon(key(j.a)))window.CastleNeeds?.care(j.a.p.id,'wash');window.CastlePetVoiceR44?.play(j.a,'stroke',null,true);fromNode(j.a.node,'heart')}
function mountGroom(j){if(job!==j||!ready(j.a,true))return stop();
 j.phase='brush';j.deadline=clock()+35000;j.a.until=j.deadline+300;j.progress=0;j.pointer=null;j.last=null;
 j.flip=parseFloat(girl.style.left)>j.a.x?1:-1;window.CastlePetDirectionR39?.faceHero(j.a,35000);sprite(j,'groom');guide(j);
 j.brush=artBrush(key(j.a));const pad=j.pad=el('div','r70GroomPad');pad.setAttribute('role','application');pad.setAttribute('aria-label',isDragon(key(j.a))?'Чистка чешуи: проведи салфеткой по телу дракона':'Расчёсывание: проведи щёткой по спине питомца');stage.append(pad);updatePad(j);
 const start=e=>{if(job!==j||j.phase!=='brush'||j.pointer!==null)return;e.preventDefault();e.stopImmediatePropagation();pad.setPointerCapture?.(e.pointerId);j.pointer=e.pointerId;j.last=[e.clientX,e.clientY];setBrush(j,e.clientX,e.clientY);};
 const move=e=>{if(job!==j||j.pointer!==e.pointerId)return;e.preventDefault();e.stopImmediatePropagation();let b=pad.getBoundingClientRect();let x=e.clientX,y=e.clientY;
  if(x<b.left||x>b.right||y<b.top+b.height*(isDragon(key(j.a))?.32:large(key(j.a))?.18:.15)||y>b.bottom-b.height*(isDragon(key(j.a))?.16:large(key(j.a))?.18:.08)){j.last=null;return;}
  if(j.last){const dx=Math.abs(x-j.last[0]),dy=Math.abs(y-j.last[1]);j.progress+=Math.min(dx+dy*.35,b.width*.35)/Math.max(30,b.width);}
  j.last=[x,y];setBrush(j,x,y);const progress=Math.min(100,Math.round(j.progress/2.5*100));j.label.textContent=(isDragon(key(j.a))?'Чистим чешуйки ':'Расчёсываем ')+progress+'%';if(j.progress>=2.5)finishGroom(j);
 };
 const end=e=>{e.preventDefault();e.stopImmediatePropagation();if(j.pointer===e.pointerId){j.pointer=null;j.last=null;}};
 pad.addEventListener('pointerdown',start);pad.addEventListener('pointermove',move);pad.addEventListener('pointerup',end);pad.addEventListener('pointercancel',end);pad.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation()});
 const b=pad.getBoundingClientRect();setBrush(j,b.left+b.width*(isDragon(key(j.a))?.52:.29),b.top+b.height*(isDragon(key(j.a))?.63:.48))
}
function groom(a){if(job||!safe()||!ready(a,true)||heroWalk||window.CastlePetSocialR53?.busy(a.p.id))return false;
 // Existing bathroom has actual soap/water/brush tools and is retained.
 if(room.id==='bathroom'&&!isDragon(key(a))){seatCarePet(a);careChoose('pet','brush');return true}
 if(!key(a)||!okArt(key(a),'groom'))return false;
 const j={a,room:room.id,kind:'groom',phase:'approach',deadline:clock()+14000};job=j;pauseAnimal(a.p.id);a.until=j.deadline+300;
 const sr=stage.getBoundingClientRect(),hr=girl.getBoundingClientRect(),pr=a.node.getBoundingClientRect(),gap=limit((hr.width*(large(key(a))?.45:.39)+pr.width*(large(key(a))?.51:.47))/sr.width*100,7,large(key(a))?26:17);
 const started=ui.approach(a.node,()=>mountGroom(j),{gap,x:a.x,y:a.y});if(!started){stop();return false}return true
}
function canGroom(a){const k=key(a);return !!a?.node?.isConnected&&(room.id==='bathroom'&&!isDragon(k)||!!k&&okArt(k,'groom')&&(!isDragon(k)||okArt(k,'hello2')))}
function tick(){
 if(scene!==room.id){scene=room.id;stop();pool.clear();next=clock()+6200;for(const a of actors.values()){const k=key(a);if(k)for(const p of (isDragon(k)?['hello2','groom']:['hello0','hello1','hello2','groom','self','rest']))load(k,p)}}
 if(document.hidden||window.CastlePlatformEmbedPaused?.()){stop();return}
 if(job){const j=job,t=clock();if(!safe()||!ready(j.a,j.kind==='groom')||t>j.deadline){if(j.kind==='hello'&&j.phase==='contact'&&t>=j.deadline){data.likes[j.a.p.id]=Math.min(30,(Number(data.likes[j.a.p.id])||0)+1);persist()}stop();return;}
 if(j.kind==='hello'){
  if(heroWalk||!ordinaryHero()||Math.hypot(parseFloat(girl.style.left)-j.gx,parseFloat(girl.style.top)-j.gy)>1.4){stop();return}
  if(j.phase==='approach'&&!j.a.walking)greet(j);
  else if(j.phase==='contact'){const elapsed=t-j.started,p=['corgi','dog'].includes(key(j.a))?(elapsed<1350?'hello'+Math.floor(elapsed/220)%2:'hello2'):elapsed<430?'hello0':elapsed<1230?'hello1':'hello2';sprite(j,p)}
 }else if(j.kind==='groom'&&j.phase==='brush'){if(heroWalk){stop();return}updatePad(j)}
 return;}
 for(const a of actors.values()){const k=key(a);if(k&&!pool.has(k+'-groom'))for(const p of (isDragon(k)?['hello2','groom']:['hello0','hello1','hello2','groom','self','rest']))load(k,p)}
 if(!safe()||heroWalk||clock()<next||window.CastlePetSocialR53?.state?.())return;
 next=clock()+7000;
 const candidates=[...actors.values()].filter(a=>key(a)&&ready(a)&&clock()-(lastSeen.get(a.p.id)||-1e9)>25000).sort((a,b)=>(lastSeen.get(a.p.id)||0)-(lastSeen.get(b.p.id)||0));
 for(const a of candidates){if(startAffection(a))return}
 for(const a of candidates){if(startSelf(a))return}
}
stage.addEventListener('pointerdown',e=>{if(job&&!(e.target.closest('.r70GroomPad,.r70GroomGuide'))){stop()}},true);
addEventListener('pagehide',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
(window.CastleRuntimeR108?.every||setInterval)(tick,180,{heavy:true,label:"pet affection"});
window.CastlePetAffectionR70={busy,active:()=>!!job,start:id=>startAffection(actors.get(id)),groom,canGroom,bond,rememberPair,stop,state:()=>job&&{id:job.a.p.id,kind:job.kind,phase:job.phase},recordDragonGroom:()=>{data.groomed.dragon=Date.now();data.likes.dragon=Math.min(30,(Number(data.likes.dragon)||0)+1);persist()},groomed:id=>data.groomed[id]||null};
})();
