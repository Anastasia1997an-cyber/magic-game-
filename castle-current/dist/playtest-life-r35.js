/* Owner requested: test-only object interaction, never modifies normal story or production. */
(()=>{'use strict';if(!window.CastlePlaytestR34)return;
let menu=null,menuAnchor=null,menuRoom='',menuArgs=null,resizeMenuTimer=0,seat=null,token=0,lastPet='',lastCare=0,streak=0,attentionUntil=0,relationUntil=0,sceneId='',mirrorHot=null,reflection=null,reflectionTimer=0,attentionNode=null,attentionTimer=0,studioSeat=null,deskFront=null,busyEntry=null;
const icon={stroke:'✋',hug:'♡',kiss:'💋',tickle:'🪶',sit:'🪑',pet:'🐾',talk:'💬',five:'✋',more:'…',play:'🧸',dance:'♫'};
const safe=()=>!!girl?.isConnected&&shade.hidden&&!roomTransition&&!visiting()&&!prefs.speech&&!document.hidden&&!partyData&&!toyRoom?.circle&&!toyRoom?.reading&&!toyRoom?.rider&&!pillowRoom?.flight&&!actionState?.inBath&&!actionState?.carePet&&!actionState?.ride&&!actionState?.jumping&&!foodDrag&&!careGesture&&!Number.isInteger(actionState?.food)&&!stage.hasAttribute('data-bath-private');
const canTouch=a=>{const n=a?.node,pet=a?.p,request=pet&&window.CastleNeeds?.request(pet.id);return !!pet&&!!n?.isConnected&&safe()&&petTouchR16Enabled()&&!weatherPetMode()&&a.seat==null&&a.storyBed==null&&!pet.tummySad&&!pet.bellySleep&&!petIsSleeping(pet.id)&&(!request||request==='hug')&&!n.matches('.held,.full,.bellySleeping,.inPetTub,.trueSeat,.storyPetSit,.seatedPet,.tummySad,.nannyPetHappy,[data-hungry-face],[data-weather-feeling="scared"],[data-weather-feeling="cold"]')};
function petPose(a,kind){if(petTouchR16Okay(a)&&petTouchR16Pose(a,kind))return true;if(kind==='tickle'&&!a.node.querySelector('.pose-belly'))return false;pauseAnimal(a.p.id);setAction(a,kind==='tickle'?'idle':'pose',performance.now(),kind==='tickle'?2350:1450);animate(a.node,kind==='tickle'?'life35PetTickle':'life35PetJoy',kind==='tickle'?2200:1350);return true}
const p=()=>performance.now();
const visible=()=>{const r=stage.getBoundingClientRect();return [limit((Math.max(r.left,0)+22-r.left)/r.width*100,9,83),limit((Math.min(r.right,innerWidth)-22-r.left)/r.width*100,17,91)]};
function stopPointer(n){for(const k of ['pointerdown','pointerup','pointermove','click'])n.addEventListener(k,e=>e.stopPropagation())}
function unmenu(){menu?.remove();menu=null;menuAnchor=null;menuRoom='';menuArgs=null;clearTimeout(resizeMenuTimer);petTouchR16HideHint()}
function removeAttention(){attentionNode?.remove();attentionNode=null;clearTimeout(attentionTimer)}
function bubble(n,text,ms=2200){if(!n?.isConnected)return;removeAttention();const b=stage.getBoundingClientRect(),r=n.getBoundingClientRect(),[lo,hi]=visible();const x=limit((r.left+r.width/2-b.left)/b.width*100,Math.max(14,lo),Math.min(86,hi));const y=limit((r.top-b.top)/b.height*100,25,90);const node=el('div','life35Emotion');node.textContent=text;node.setAttribute('role','status');node.style.cssText=`--lifeX:${x}%;--lifeY:${y}%`;stage.append(node);attentionNode=node;attentionTimer=setTimeout(()=>{if(attentionNode===node)removeAttention()},ms)}
function radial(n,title,items){
 unmenu();removeAttention();const s=stage.getBoundingClientRect(),r=n.getBoundingClientRect(),v=world.getBoundingClientRect();
 const lo=Math.max(s.left,v.left,0)+5,hi=Math.min(s.right,v.right,innerWidth)-5,top=Math.max(s.top,v.top,0)+5,bottom=Math.min(s.bottom,v.bottom,innerHeight)-5;
 const mid=limit((r.left+r.right)/2,lo+20,hi-20),cy=limit((r.top+r.bottom)/2,top+24,bottom-24),d=el('section','life35Menu r38Radial');
 d.setAttribute('aria-label',title);stage.append(d);menu=d;menuAnchor=n;menuRoom=room.id;menuArgs=[n,title,items];
 const failed=[];
 // The bottom dock, navigation arrows and top HUD are above the stage in
 // the document stacking order. Reserve their visible geometry, not just
 // the visible viewport, so every radial button can actually be tapped.
 const used=[...document.querySelectorAll('.toolbar,.nav,#dots,button')].filter(q=>!stage.contains(q)&&!q.hidden&&getComputedStyle(q).pointerEvents!=='none'&&getComputedStyle(q).visibility!=='hidden').map(q=>q.getBoundingClientRect()).filter(q=>q.width>1&&q.height>1&&q.right>lo&&q.left<hi&&q.bottom>top&&q.top<bottom).map(q=>({x:(q.left+q.right)/2,y:(q.top+q.bottom)/2,w:q.width,h:q.height})),clamp=(n,a,b)=>a>b?(a+b)/2:limit(n,a,b),place=(btn,desired,close=false)=>{
  const sx=s.width/Math.max(1,stage.clientWidth),sy=s.height/Math.max(1,stage.clientHeight),w=Math.max(close?35:100,btn.offsetWidth*sx),h=Math.max(close?35:44,btn.offsetHeight*sy);
  const xMin=lo+w/2,xMax=hi-w/2,yMin=top+h/2,yMax=bottom-h/2,choices=[];
  const add=(x,y)=>{x=clamp(x,xMin,xMax);y=clamp(y,yMin,yMax);const b={x,y,w,h};if(!used.some(z=>Math.abs(x-z.x)<(w+z.w)/2+7&&Math.abs(y-z.y)<(h+z.h)/2+7))choices.push(b)};
  add(...desired);for(const dy of [0,-54,54,-108,108,-162,162])for(const dx of [0,-140,140,-75,75])add(desired[0]+dx,desired[1]+dy);
  for(let y=yMin;y<=yMax+.1;y+=50)for(let x=xMin;x<=xMax+.1;x+=Math.max(58,w*.75))add(x,y);add(xMax,yMax);
  if(!choices.length){failed.push(btn);return}
  choices.sort((a,b)=>{const score=z=>Math.hypot(z.x-desired[0],z.y-desired[1])+((z.x>r.left-10&&z.x<r.right+10&&z.y>r.top-10&&z.y<r.bottom+10)?170:0);return score(a)-score(b)});
  const q=choices[0];used.push(q);btn.style.cssText='left:'+((q.x-s.left)/s.width*100)+'%;top:'+((q.y-s.top)/s.height*100)+'%';
 };
 const dist=Math.max(87,r.width/2+68),above=r.top-36,below=r.bottom+36,desired=[[mid-dist,cy],[mid+dist,cy],[mid,above>=top+22?above:below]];
 for(let i=0;i<items.length;i++){const[kind,label,fn,reason]=items[i],btn=makeButton('',label,'',()=>{if(reason){unmenu();bubble(n,reason,2400);return}unmenu();fn()});const sym=el('span');sym.textContent=icon[kind]||'✦';btn.append(sym,document.createTextNode(label));if(kind==='hug'&&!reason&&n.dataset.pet&&window.CastlePetJealousyR40?.waiting(n.dataset.pet)){btn.classList.add('r45HugNeeded');sym.textContent='♥';btn.title='Питомец ждёт именно объятий'}if(reason){btn.setAttribute('aria-disabled','true');btn.title=reason;btn.classList.add('r42Unavailable')}stopPointer(btn);d.append(btn);place(btn,desired[i]||[mid,cy-110])}
 const close=makeButton('r38Close','Закрыть','×',unmenu);stopPointer(close);d.append(close);place(close,[mid,r.bottom+24],true);
 if(failed.length){d.classList.add('r42Compact');const row=el('div','r42CompactRow');for(const b of [...d.querySelectorAll('button')]){b.style.cssText='';row.append(b)}d.append(row);const w=Math.min(hi-lo-8,360);row.style.cssText='width:'+w+'px;left:'+((clamp(mid,lo+w/2,hi-w/2)-s.left)/s.width*100)+'%;top:'+((clamp(cy,top+90,bottom-90)-s.top)/s.height*100)+'%'}
 const a=actors.get(n.dataset.pet);if(a)a.until=p()+9000;
}
function dialog(n,title,items){if(n.dataset.pet){radial(n,title,items);return}unmenu();const s=stage.getBoundingClientRect(),r=n.getBoundingClientRect(),[lo,hi]=visible();const x=limit((r.left+r.width/2-s.left)/s.width*100,Math.max(18,lo+7),Math.min(82,hi-7)),y=limit((r.top-s.top)/s.height*100,35,90);const d=el('section','life35Menu');d.setAttribute('aria-label',title);d.style.cssText=`--lifeX:${x}%;--lifeY:${y}%`;const head=el('strong');head.textContent=title;const row=el('div','life35Actions');for(const [kind,label,fn] of items){const b=makeButton('',label,'',()=>{unmenu();fn()});const sym=el('span');sym.textContent=icon[kind]||'✦';b.append(sym,document.createTextNode(label));stopPointer(b);row.append(b)}const close=makeButton('life35Close','Закрыть','×',unmenu);d.append(head,row,close);stopPointer(d);stage.append(d);menu=d}
function clearSeat(){deskFront?.remove();deskFront=null;const s=seat;seat=null;if(!s)return;s.node?.removeAttribute('data-life35-seated');if(s.label)s.node?.setAttribute('aria-label',s.label);const n=s.actor;if(n?.isConnected){n.classList.remove('seatedPrincess');releaseSeat(n,4);if(s.room===room.id)at(n,...s.stand)} }
function standIfNeeded(){clearSeat();if(room.id==='living'&&storyState.seat)stopStorySitting();if(room.id==='wardrobe'&&stage.classList.contains('vanityFocus')){stage.querySelector('.standHotspot')?.click();return false}return true}
const walkOld=walkPrincess;walkPrincess=function(x,y,end){clearSeat();unmenu();const n=girl,body=n?.querySelector('.paintedCharacter'),a=body?.querySelector('.pose-walkA'),b=body?.querySelector('.pose-walkB'),i=body?.querySelector('.pose-idle');if(n){const frames=body&&heroFrameMeta.get(body),exact=!!a&&!!b&&frames?.get('walkA')?.[1]?.url!==frames?.get('walkB')?.[1]?.url;n.classList.toggle('life35ExactWalk',exact);n.classList.toggle('life35ClothWalk',!exact&&!!i)}return walkOld(x,y,end)};
function approach(n,after,{gap=9,y=null,x=null,contact=false,quietFail=false}={}){if(!safe()||!n?.isConnected||!standIfNeeded())return false;const roomAt=room.id,actor=girl,serial=++token,[lo,hi]=visible(),r=stage.getBoundingClientRect(),b=n.getBoundingClientRect(),nx=x??((b.left+b.width*.5-r.left)/r.width*100),ny=y??((b.bottom-r.top)/r.height*100),gx=parseFloat(actor.style.left)||50;let side=gx<nx?1:-1;let tx=limit(nx-side*gap,lo,hi);if(Math.abs(nx-tx)<gap*.4)tx=limit(nx+side*gap,lo,hi);let ty=limit(ny,62,room.id==='courtyard'?87:92);
 if(contact&&window.CastleTestNavR36){const nav=window.CastleTestNavR36,m=nav.map(),fromY=parseFloat(actor.style.top)||82;let selected=null;
  search:for(const dy of [0,1.8,-1.8,3,-3])for(const d of [side,-side])for(const scale of [1,.88,1.12]){const xx=limit(nx-d*gap*scale,lo,hi),yy=limit(ty+dy,m.min,m.max);
   if(Math.abs(nx-xx)<gap*.45||!nav.clear(m,xx,yy))continue;const rr=nav.routePetOnMap(m,gx,fromY,xx,yy);
   if(!rr?.end||Math.hypot(rr.end[0]-xx,1.45*(rr.end[1]-yy))>1.5)continue;selected=[xx,yy,d];break search}
  if(!selected){if(!quietFail)bubble(n,'Подойди ко мне поближе, пожалуйста.',1700);return false}
  [tx,ty,side]=selected
 }
 abortHero();walkPrincess(tx,ty,()=>{if(serial!==token||room.id!==roomAt||girl!==actor||!n.isConnected||!safe())return;if(contact&&Math.hypot(parseFloat(actor.style.left)-tx,1.45*(parseFloat(actor.style.top)-ty))>3)return;face(actor,nx-tx);after(actor,side)});return true}
function sitHere(n){if(!safe()||!n?.isConnected)return;if(seat?.node===n){clearSeat();tone('fabric');return}if(!standIfNeeded())return;const roomAt=room.id,actor=girl,[x,y]=floorPercent(n,.5,1.01),stand=[limit(x,9,91),limit(y+4,62,94)];abortHero();const own=++token;walkPrincess(...stand,()=>{if(own!==token||room.id!==roomAt||girl!==actor||!safe()||!n.isConnected)return;if(n.dataset.seat!=null&&actionState.seats[+n.dataset.seat])return;seat={node:n,actor,room:roomAt,stand,label:n.getAttribute('aria-label')};n.dataset.life35Seated='1';n.setAttribute('aria-label','Встать');actor.classList.add('seatedPrincess');seatAnchor(null,actor,n,4,true);if(n.dataset.life35Desk==='1')schoolDeskFront();tone('fabric');bubble(actor,'Как удобно!');window.CastleActionVoiceR40?.event('object:'+(n.dataset.word||'chair'))})}
function addPetMemory(id,kind){window.CastlePetJealousyR40?.onCare(id,kind);
 const pair=[...actors.values()].filter(a=>a.p.look==='cat'||a.p.look==='dog');if(pair.some(a=>a.p.id===id)&&pair.some(a=>a.p.look==='dog')&&pair.some(a=>a.p.look==='cat')){try{const key='playtest.pet-friendship.r35',f=json(key,{cat:0,dog:0}),a=actors.get(id);f[a.p.look]=Math.min(4,(f[a.p.look]||0)+1);putJSON(key,f)}catch{}}
}
const tickleOld=petTouchR16Tickle;
let r109Meeting=null;
function cancelMeetingR109(){const j=r109Meeting;r109Meeting=null;if(j){clearTimeout(j.timer);if(j.a.walking===j.walk)pauseAnimal(j.a.p.id)}}
stage.addEventListener('pointerdown',cancelMeetingR109,true);addEventListener('pagehide',cancelMeetingR109);
function meetPetR109(a,gap,after){const nav=window.CastleTestNavR36;if(!nav||!canTouch(a)||!girl?.isConnected)return false;cancelMeetingR109();
 const hm=nav.map(),pm=nav.petMap(),[lo,hi]=visible(),gx=parseFloat(girl.style.left),gy=parseFloat(girl.style.top),origin=[a.x,a.y],candidates=[];
 for(const dy of [0,3,-3,6,-6])for(const dx of [0,-5,5,-10,10,-16,16,-24,24]){const x=limit(origin[0]+dx,9,91),y=limit(origin[1]+dy,pm.min,Math.min(pm.max,room.id==='pillows'?84:room.id==='courtyard'?87:91));
  if(x<lo+2||x>hi-2||!nav.clear(pm,x,y)||[...actors.values()].some(b=>b!==a&&b.node?.isConnected&&Math.hypot(b.x-x,1.4*(b.y-y))<8))continue;
  for(const side of [gx<x?1:-1,gx<x?-1:1]){const tx=x-side*gap;if(tx<lo||tx>hi||!nav.clear(hm,tx,y))continue;candidates.push({x,y,tx,side,score:Math.hypot(x-origin[0],1.45*(y-origin[1]))+Math.hypot(gx-tx,gy-y)*.25})}}
 candidates.sort((a,b)=>a.score-b.score);let q=null;for(const c of candidates.slice(0,16)){const pr=nav.routePetOnMap(pm,a.x,a.y,c.x,c.y),hr=nav.routePetOnMap(hm,gx,gy,c.tx,c.y);if(pr?.end&&hr?.end&&Math.hypot(pr.end[0]-c.x,pr.end[1]-c.y)<1.5&&Math.hypot(hr.end[0]-c.tx,hr.end[1]-c.y)<1.5){q=c;break}}
 if(!q)return false;const actor=girl,here=room.id;pauseAnimal(a.p.id);animalWalk(a,q.x,q.y,p(),'idle',false);const j={a,actor,here,walk:a.walking,timer:0,deadline:p()+7500};r109Meeting=j;const step=()=>{if(r109Meeting!==j)return;if(!a.node.isConnected||girl!==actor||room.id!==here||!canTouch(a)||p()>j.deadline){cancelMeetingR109();return;}if(a.walking){j.timer=setTimeout(step,110);return;}r109Meeting=null;pauseAnimal(a.p.id);a.until=p()+12500;if(!approach(a.node,after,{gap,x:a.x,y:a.y,contact:true,quietFail:true}))bubble(a.node,'Подойди чуть ближе, пожалуйста.',1800);};j.timer=setTimeout(step,110);return true;
}
function touchPet(a,kind){if(!safe()||!canTouch(a)){if(a?.node?.isConnected)bubble(a.node,'Сейчас лучше отдохнуть.');return false}if(kind==='tickle'&&!a.node.querySelector('.pose-belly'))return false;unmenu();window.CastlePetJealousyR40?.onStart(a.p.id);pauseAnimal(a.p.id);a.until=p()+12500;window.CastlePetDirectionR39?.faceHero(a,12500);
 const h=girl.getBoundingClientRect(),b=a.node.getBoundingClientRect(),sr=stage.getBoundingClientRect(),gap=(kind==='hug'?window.CastlePetLifeR38?.hugGap?.(girl,a):null)??limit((h.width*.27+b.width*.29)/sr.width*100,4,12);
 const finish=(actor,side)=>{const other=actors.get(a.p.id);if(other!==a||!canTouch(a))return;face(actor,side*5);window.CastlePetDirectionR39?.faceHero(a,3600);
 const result=window.CastlePetLifeR38?.interact(actor,a,kind,side);
 if(result==='grumpy'){bubble(a.node,'Хватит щекотать, пожалуйста!',2400);return}
 if(kind!=='hug'&&kind!=='kiss'&&!result){animate(actor,'patting',kind==='tickle'?1950:1400);animate(actor,'r36PetContact',kind==='tickle'?1950:1400)}
 if(kind==='hug'&&result!=='hug'){bubble(a.node,'Давай поглажу тебя. Для этого наряда пока нет подходящей позы объятий.',2300);return}
 if(!result&&kind!=='kiss'){petPose(a,kind==='tickle'?'tickle':'stroke');petGreetingSound(a.p,kind==='tickle')}
 if(kind==='tickle'){if(window.CastleNeeds?.request(a.p.id)==='hug')window.CastleNeeds?.care(a.p.id,'hug');bubble(a.node,'Хи-хи! Щекотно!',2000)}else{window.CastleNeeds?.care(a.p.id,'hug');fromNode(a.node,'heart');if(kind==='hug'&&result!=='hug')bubble(a.node,'Мне так хорошо!',1800)}
 window.CastleActionVoiceR40?.event('pet.'+kind);addPetMemory(a.p.id,kind)
 };if(approach(a.node,finish,{gap,x:a.x,y:a.y,contact:true,quietFail:kind==='hug'}))return true;if(kind==='hug'&&meetPetR109(a,gap,finish))return true;if(kind==='hug')bubble(a.node,'Подойди ко мне поближе, пожалуйста.',1700);return false}
petTouchR16Tickle=function(a){return touchPet(a,'tickle')};
// Always present the same action menu on an ordinary pet tap, even if a need
// makes a particular action unavailable. Never silently perform a cuddle.
const oldPet=petWithPrincess;
const needMessage={food:'Сначала хочу покушать.',wash:'Сначала хочу помыться.',yard:'Сначала хочу погулять.',sleep:'Сначала хочу поспать.'};
function petMenuReason(a){
 const pet=a.p,request=window.CastleNeeds?.request(pet.id);
 if(pet.tummySad)return 'У меня болит животик. Нужно отдохнуть.';
 if(pet.bellySleep||petIsSleeping(pet.id))return 'Я сплю. Можно меня разбудить.';
 if(a.storyBed!=null||a.seat!=null)return 'Сначала дай мне встать.';
 if(needMessage[request])return needMessage[request];
 if(weatherPetMode())return 'На улице дождь. Давай укроемся.';
 if(!petTouchR16Enabled())return 'Игры с питомцами выключены в настройках.';
 return canTouch(a)?null:'Сейчас я занят. Попробуй чуть позже.';
}
function openPetActions(a){
 if(!a?.node?.isConnected||!safe())return false;
 const n=a.node,pet=a.p,reason=petMenuReason(a);window.CastlePetVoiceR44?.prewarm(a);if(window.CastlePetJealousyR40?.waiting(pet.id))window.CastlePetVoiceR44?.ask(a);
 if(!reason){window.CastlePetLifeR38?.prewarm();pauseAnimal(pet.id);window.CastlePetDirectionR39?.faceHero(a,9000)}
 const items=[['stroke','Погладить',()=>touchPet(a,'stroke'),reason],['hug','Обнять',()=>touchPet(a,'hug'),reason]];
 if(window.CastleFullPoseR57?.hasPose(girl,'kiss'))items.push(['kiss','Воздушный поцелуй',()=>touchPet(a,'kiss'),reason]);
 if(window.CastlePetSocialR53?.quarreling(a.p.id))items.unshift(['talk','Помирить друзей',()=>window.CastlePetSocialR53.reconcile(false)],['talk','Позвать няню',()=>window.CastlePetSocialR53.reconcile(true)]);
 if(n.querySelector('.pose-belly'))items.push(['tickle','Пощекотать',()=>touchPet(a,'tickle'),reason]);
 if(window.CastlePetAffectionR70?.canGroom(a))items.push(['stroke',pet.id==='dragon'?'Почистить чешую':'Расчесать',()=>{if(!window.CastlePetAffectionR70.groom(a))bubble(n,'Попробуем чуть позже!',2200)},(pet.id==='dragon'&&window.CastleNeeds?.request(pet.id)==='wash'?null:reason)||(window.CastlePetJealousyR40?.waiting(pet.id)?'Сначала обними меня.':null)]);
 if(window.CastlePetSocialR53?.canGroomPair(a))items.push(['stroke',['horse','pony'].includes(pet.look)?'Почистить гривы вместе':['rabbit','sheep'].includes(pet.look)?'Прижаться к другу':'Умыться с другом',()=>window.CastlePetSocialR53.requestGroom(a)]);
 if(window.CastleFurnitureLifeR71?.canPlay(a))items.push(['play','Пошалить с диваном',()=>window.CastleFurnitureLifeR71.start(a.p.id)]);
 if(window.CastleFurnitureLifeR71?.canMirror(a))items.push(['play','Поиграть с отражением',()=>window.CastleFurnitureLifeR71.startMirror(a.p.id)]);
 if(window.CastleFurnitureLifeR71?.canCabinet(a))items.push(['play','Постучать в шкафчик',()=>window.CastleFurnitureLifeR71.startCabinet(a.p.id)]);
 if(window.CastleFurnitureLifeR71?.canChair(a))items.push(['play','Пощекотать кресло',()=>window.CastleFurnitureLifeR71.startChair(a.p.id)]);
 if(window.CastleFurnitureLifeR71?.canRug(a))items.push(['play','Поиграть с ковром',()=>window.CastleFurnitureLifeR71.startRug(a.p.id)]);
 if(reason){
  if(pet.bellySleep)items.push(['more','Разбудить',()=>wakeBelly(pet).catch(()=>stat('Не удалось разбудить питомца'))]);
  else if(a.storyBed!=null)items.push(['more','Встать',()=>{unseatStoryPet(a.storyBed);tone('tap')}]);
  else if(a.seat!=null&&room.id==='kitchen')items.push(['more','Встать со стула',()=>{const seat=a.seat,chair=artElements.get('chair:'+seat);if(seat!=null&&chair?.isConnected&&actionState.seats[seat]===a.p.id){sitActor(seat,chair);tone('tap')}}]);
  else if(petIsSleeping(pet.id)){const bed=bedtime(),slot=Object.keys(bed.pets).find(k=>bed.pets[k]===pet.id);if(slot!=null&&room.id==='bedroom')items.push(['more','Разбудить',()=>wakePet(Number(slot))]);else if(bed.yard.includes(pet.id))items.push(['more','Разбудить',()=>wakeYardSleeper(pet.id)])}
  else {const request=window.CastleNeeds?.request(pet.id),short={food:'Хочу кушать',wash:'Хочу помыться',yard:'Хочу гулять',sleep:'Хочу спать'}[request]||'Хочу отдохнуть';items.push(['more',short,()=>bubble(n,reason,2800)])}
 }
 dialog(n,word(pet.id),items);return true;
}
petWithPrincess=function(pet,n){const a=actors.get(pet.id);if(openPetActions(a))return;return oldPet(pet,n)};
const oldPlay=playWith;playWith=function(n){if(n?.dataset?.pet&&safe()&&openPetActions(actors.get(n.dataset.pet)))return;if(!safe()||!n?.isConnected||n===girl||n.dataset.pet)return oldPlay(n);const k=n.dataset.word;if(!k||n.dataset.wallLamp!=null||n.dataset.storyBed!=null||n.dataset.sleepIndex!=null||n.dataset.nest!=null||n.dataset.portion!=null)return oldPlay(n);
 if(k==='kchair'&&+n.dataset.seat!==4&&!actionState.seats[+n.dataset.seat]){dialog(n,'Стул',[['sit','Сесть',()=>sitHere(n)],['pet','Посадить питомца',()=>oldPlay(n)]]);return}
 if((k==='chair'||k==='sofa')&&!(k==='sofa'&&room.id==='living')){sitHere(n);return}
 if(['flowers','vase','plant'].includes(k)){const br=n.getBoundingClientRect(),st=stage.getBoundingClientRect(),g=girl.getBoundingClientRect(),touchY=(br.top+br.height*.38-st.top)/st.height*100;const foot=touchY+.66*g.height/st.height*100,gap=limit(.43*g.width/st.width*100,6,14);approach(n,(actor,side)=>{actor.style.setProperty('--lifeLean',(side>0?4:-4)+'deg');animate(actor,'life35Sniff',1650);fromNode(n,'heart');bubble(actor,'Как приятно пахнет!');tone('tap');window.CastleActionVoiceR40?.event('object:'+k)},{gap,y:foot});return}
 if(['clock','books','table','fountain','drum','birdhouse','mobile','pond','teapot','jam','tree','grass','lamp'].includes(k)&&!(room.id==='bedroom'&&k==='lamp')){const gap=k==='fountain'?limit((n.getBoundingClientRect().width*.39+girl.getBoundingClientRect().width*.36)/Math.max(1,stage.getBoundingClientRect().width)*100,7,17):7;approach(n,(actor)=>{if(k==='fountain')window.CastleCostumeR55?.contact(actor,n,'reach',880);animate(actor,'r36ObjectTouch',850);oldPlay(n);window.CastleActionVoiceR40?.event('object:'+k)},{gap});return}
 return oldPlay(n)};
function mirrorAction(){if(!safe()||stage.classList.contains('vanityFocus'))return;unmenu();const n=mirrorHot;if(!n)return;approach(n,actor=>{const img=actor.querySelector('.paintedCharacter>.pose-idle');reflection?.remove();if(img?.src){reflection=el('img','life35Reflection');reflection.alt='';reflection.src=img.src;stage.append(reflection);clearTimeout(reflectionTimer);reflectionTimer=setTimeout(()=>{reflection?.remove();reflection=null},3000)}animate(actor,'r36ObjectTouch',800);animate(actor,'life35Admire',1500);animate(actor,'life35MirrorFacing',2100);tone('fabric');window.CastleFurnitureLifeR71?.heroMirror?.();bubble(actor,'Вот это наряд!');window.CastleActionVoiceR40?.event('object:mirror')},{gap:3,x:39.5,y:68})}
/* Actual cushion hitpoints on the original room illustration. The stool's feet
   must never be treated as its seat surface; all three themed room variants
   have the same furniture positions. */
const studioGeometry={art:{box:[.328,.612,.138,.134],contact:[.395,.632],scale:{maxW:1.55,maxH:1.72},label:'Сесть у мольберта'},sound:{box:[.572,.539,.165,.112],contact:[.655,.562],scale:{maxW:1.46,maxH:2.05},label:'Сесть у рояля'},school:{box:[.402,.474,.153,.283],contact:[.474,.659],scale:{maxW:1.52,maxH:1.06},label:'Сесть за стол'}};
function sceneryRect(){const im=stage.querySelector('.paintBackdrop'),r=stage.getBoundingClientRect();if(!im?.naturalWidth||!im.naturalHeight||!r.width||!r.height)return null;const b=im.getBoundingClientRect(),css=getComputedStyle(im),fit=css.objectFit,w=im.naturalWidth,h=im.naturalHeight,sc=fit==='contain'?Math.min(b.width/w,b.height/h):Math.max(b.width/w,b.height/h),dw=fit==='fill'?b.width:w*sc,dh=fit==='fill'?b.height:h*sc,parts=css.objectPosition.split(' '),offset=(v,free)=>['left','top'].includes(v)?0:['right','bottom'].includes(v)?free:v?.endsWith('%')?free*parseFloat(v)/100:v?.endsWith('px')?parseFloat(v):free*.5;return{im,w:dw,h:dh,x:b.left-r.left+offset(parts[0],b.width-dw),y:b.top-r.top+offset(parts[1],b.height-dh)}}
function studioSeatGeometry(node){if(!node?.classList.contains('life35BackdropSeat'))return null;const d=studioGeometry[room.id],g=sceneryRect(),r=stage.getBoundingClientRect();if(!d||!g)return null;const [x,y,w,h]=d.box;return{bounds:{left:r.left+g.x+g.w*x,top:r.top+g.y+g.h*y,width:g.w*w,height:g.h*h},contact:{x:r.left+g.x+g.w*d.contact[0],y:r.top+g.y+g.h*d.contact[1]},...d.scale}}
function positionStudioSeat(){if(!studioSeat?.isConnected)return;const d=studioGeometry[room.id],g=sceneryRect();if(!d||!g)return;const [x,y,w,h]=d.box;studioSeat.style.cssText=`left:${g.x+g.w*x}px;top:${g.y+g.h*y}px;width:${g.w*w}px;height:${g.h*h}px;--ar:${g.w*w/(g.h*h)}`;studioSeat.hidden=g.x+g.w*(x+w)<0||g.x+g.w*x>stage.clientWidth}
function schoolDeskFront(){deskFront?.remove();const g=sceneryRect();if(!g||room.id!=='school')return;const sw=stage.clientWidth,sh=stage.clientHeight;if(!sw||!sh)return;const top=limit((g.y+g.h*.57)/sh*100,0,100),left=limit((g.x+g.w*.23)/sw*100,0,100),right=limit(100-(g.x+g.w*.73)/sw*100,0,100),bottom=limit(100-(g.y+g.h*.80)/sh*100,0,100);deskFront=el('img','life35DeskFront');deskFront.src=g.im.src;deskFront.alt='';deskFront.style.cssText=`object-fit:${getComputedStyle(g.im).objectFit};clip-path:inset(${top}% ${right}% ${bottom}% ${left}%)`;stage.append(deskFront)}
function mountStudioSeat(){const d=studioGeometry[room.id];if(!d)return;if(!studioSeat?.isConnected){studioSeat=makeButton('life35BackdropSeat',d.label,'<span aria-hidden="true">✦</span>',()=>sitHere(studioSeat));if(room.id==='school')studioSeat.dataset.life35Desk='1';stopPointer(studioSeat);stage.append(studioSeat)}positionStudioSeat()}
stage.addEventListener('click',e=>{const target=e.target.closest('.castleStudioEntry');if(!target||target===busyEntry||!safe())return;e.preventDefault();e.stopImmediatePropagation();approach(target,()=>{busyEntry=target;try{target.click()}finally{busyEntry=null}},{gap:6,y:75})},true);
function sync(){if(!stage?.isConnected)return;if(sceneId!==room.id||!girl?.isConnected){sceneId=room.id;token++;unmenu();removeAttention();clearSeat();reflection?.remove();reflection=null;mirrorHot?.remove();mirrorHot=null;studioSeat?.remove();studioSeat=null;lastPet='';streak=0}if(!girl?.isConnected)return;if(document.querySelector('#castleRestorePrompt,#castleRestoreDialog,.castleRestoreMat')){studioSeat?.remove();studioSeat=null;mirrorHot?.remove();mirrorHot=null;unmenu();return}if(room.id==='wardrobe'&&!mirrorHot?.isConnected){mirrorHot=makeButton('life35MirrorHot','Посмотреться в зеркало','<span aria-hidden="true">✦</span>',mirrorAction);stopPointer(mirrorHot);stage.append(mirrorHot)}mountStudioSeat();if(menu&&(!safe()||!menu.isConnected||(menuAnchor&&!menuAnchor.isConnected)))unmenu();if(menuAnchor&&menuRoom===room.id){const a=actors.get(menuAnchor.dataset.pet);if(a&&a.until<p()+2400)a.until=p()+2800}}
const normalFloor=walkOnFloor;walkOnFloor=function(x,y){if(room.id==='wardrobe'&&stage.classList.contains('clothesOpen')&&safe()&&!stage.classList.contains('vanityFocus')){const b=stage.getBoundingClientRect(),rx=(x-b.left)/b.width*100,ry=(y-b.top)/b.height*100;if(ry>=58){abortHero();walkPrincess(rx,ry)}return}return normalFloor(x,y)};
// Gentle cat/dog relationship: initially leave personal space rather than fight. Familiarity grows only via care to both.
function relationship(){sync();if(window.CastlePetSocialR53)return;if(window.CastlePetJealousyR40?.busy()||!safe()||menu||heroWalk||move||p()<relationUntil||weatherPetMode())return;const cat=[...actors.values()].find(a=>a.p.look==='cat'&&canTouch(a)),dog=[...actors.values()].find(a=>a.p.look==='dog'&&canTouch(a));if(!cat||!dog||cat===dog||cat.walking||dog.walking||petTouchR16Active.has(cat.node)||petTouchR16Active.has(dog.node))return;const data=json('playtest.pet-friendship.r35',{cat:0,dog:0});if(data.cat>=3&&data.dog>=3)return;if(Math.hypot(cat.x-dog.x,cat.y-dog.y)>13)return;const [lo,hi]=visible(),side=cat.x<dog.x?-1:1;relationUntil=p()+18000;animalWalk(cat,limit(cat.x+side*13,lo,hi),limit(cat.y-4,63,88),p(),'idle');if(!attentionNode)bubble(cat,'Мне нужно немного места.',2000)}
window.CastleLifeR39={radial,approach,bubble,safe,canTouch,hugPet:id=>{const a=actors.get(id);if(!a?.node?.isConnected)return false;if(!canTouch(a))return openPetActions(a);return touchPet(a,'hug')},studioSeatGeometry,isMenuOpen:()=>!!menu,closeMenu:unmenu};
new MutationObserver(sync).observe(stage,{attributes:true,attributeFilter:['data-room'],childList:true});stage.addEventListener('pointerdown',e=>{if(menu&&!e.target.closest('.life35Menu button'))unmenu()},true);function reflowMenu(){if(menuArgs&&menuAnchor?.isConnected&&menuRoom===room.id){clearTimeout(resizeMenuTimer);resizeMenuTimer=setTimeout(()=>{if(menuArgs&&menuAnchor?.isConnected&&safe())radial(...menuArgs)},100)}else if(menu)unmenu()}window.visualViewport?.addEventListener('resize',reflowMenu,{passive:true});addEventListener('resize',()=>{reflowMenu();positionStudioSeat();if(seat?.node?.isConnected){seatAnchor(null,seat.actor,seat.node,4,true);if(seat.node.dataset.life35Desk==='1')schoolDeskFront()}});setInterval(relationship,1400);setTimeout(sync,0);setTimeout(sync,900);
})();
