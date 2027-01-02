/* Fireplace room only: two genuine independent pet sleeping slots, shared armchair. */
(()=>{'use strict';
if(!window.CastlePlaytestR34)return;
const ROOM='fireplace', B='r46-cozy-bed', C='r46-cozy-chair';
const cozyPath='assets/fireplace-cozy-r47/';
const bedAR=1.686,chairAR=.941;
const slots=[null,null]; let bed=null,chair=null,seated=null,pending=false,sceneGirl=null,restoreTimer=0,rim=null,soundTimer=0,chairForeground=null,autoTimer=0,autoJob=null,autoSince=0;
const autoCooldown=new Map();
const soundSources=new Map(),soundBuffers=new Map();
const storage='cozyFireplaceSleep.r46';
function saveSleep(){putJSON(storage,slots.map(a=>a?.p?.id||null))}
const active=()=>room?.id===ROOM&&!visiting()&&!!girl?.isConnected;
const live=()=>active()&&shade.hidden&&!roomTransition&&!prefs.speech;
const bySlot=k=>typeof k==='string'&&k.startsWith('r46-cozy-')?Number(k.slice(-1)):-1;
const key=i=>'r46-cozy-'+i;
const lookKey=p=>p.id==='corgi'?'corgi':['cloud-kitten','snow-kitten'].includes(p.id)?'white':p.look;
function installNapArt(a){
 const n=a.node,part=n.querySelector('.piece');if(!part||!n.querySelector('.paintedBeast')||pic('pet',a.p.id)||typeof petPackThemeR18==='function'&&petPackThemeR18())return;
 const id=lookKey(a.p);if(!['cat','white','dog','dragon','rabbit','sheep','pony','horse','unicorn','corgi'].includes(id))return;
 const src=id==='corgi'?window.CastleCorgiR58?.asset('nap'):cozyPath+'sleep-'+id+'.webp';if(!src)return;const img=directImg(src);img.className='r46NapArt';img.alt='';
 img.addEventListener('load',()=>{if(!n.isConnected||!n.matches('.r46CozySleeping'))return;n.style.setProperty('--r46SleepAR',img.naturalWidth/img.naturalHeight);n.classList.add('r46NapLoaded');anchorPet(slots.indexOf(a))},{once:true});
 img.addEventListener('error',()=>img.remove(),{once:true});part.append(img);
}
function clearNapArt(n){n?.classList.remove('r46NapLoaded');n?.style.removeProperty('--r46SleepAR');n?.querySelector('.r46NapArt')?.remove()}
function removeHumanArt(n){n?.classList.remove('r46SideHero','r46SideFriend','r46SideHeroArt');n?.querySelector('.r46SeatedArt')?.remove()}
function sideHuman(n,hero){
 removeHumanArt(n);
 if(hero){const exact=n.querySelector('.pose-sitSide');const outfit=n.dataset.outfit||'rose';if(exact&&(outfit==='rose'||wearAssets(outfit)?.sitSide?.url)){n.classList.add('r46SideHero');return}
  // Default heroine has her original three-quarter pose, otherwise keep the chosen outfit intact.
  if(outfit==='rose'){const part=n.querySelector('.piece');if(!part)return;const img=directImg(cozyPath+'sit-hero.webp');img.className='r46SeatedArt';img.alt='';img.addEventListener('load',()=>{if(seated?.n===n){n.classList.add('r46SideHeroArt');chairLayout()}},{once:true});img.addEventListener('error',()=>img.remove(),{once:true});part.append(img)}
  return;
 }
 const id=n.dataset.id;if(!['prince0','lady1','lady2','prince1','prince2'].includes(id))return;
 const img=directImg(cozyPath+'sit-'+id+'.webp');img.className='r46SeatedArt';img.alt='';img.addEventListener('load',()=>{if(seated?.n===n){n.classList.add('r46SideFriend');chairLayout()}},{once:true});img.addEventListener('error',()=>img.remove(),{once:true});n.append(img);
}
function audioBuffer(ctx,type){
 const cacheKey=ctx.sampleRate+':'+type;if(soundBuffers.has(cacheKey))return soundBuffers.get(cacheKey);
 const rate=ctx.sampleRate,len=Math.floor(rate*12),b=ctx.createBuffer(1,len,rate),out=b.getChannelData(0);let seed=0x5df13,low=0,mid=0;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/2147483648-1}
 for(let j=0;j<len;j++){const t=j/rate,w=rnd();low=.996*low+.004*w;mid=.942*mid+.058*w;const phase=(t/3)%1;
  if(type==='purr'){const breath=.65+.35*Math.sin(2*Math.PI*t/3);const trem=.42+.58*Math.pow(.5+.5*Math.sin(2*Math.PI*26*t+.23*Math.sin(2*Math.PI*t/3)),2);out[j]=(low*3.1+(mid-low)*.38)*trem*breath}
  else{const a=phase<.45?Math.sin(Math.PI*phase/.45)*.7:Math.sin(Math.PI*(phase-.45)/.55)*.34;out[j]=(mid-low)*.45*a*a}
 }
 const n=Math.floor(rate*.025);for(let j=0;j<n;j++){const a=j/n,x=out[j]*a+out[len-n+j]*(1-a);out[j]=x;out[len-n+j]=x}
 soundBuffers.set(cacheKey,b);return b;
}
function stopSound(i){const q=soundSources.get(i);if(!q)return;try{q.src.stop();q.src.disconnect();q.gain.disconnect()}catch{}soundSources.delete(i)}
function syncSleepSound(){
 const allowed=active()&&stage.dataset.room===ROOM&&!document.hidden&&window.CastlePlatformEmbedPaused?.()!==true&&prefs.fx!==false&&!prefs.speech;
 for(let i=0;i<2;i++){if(!allowed||!slots[i]?.node?.isConnected||slots[i].state!=='nap'){stopSound(i);continue}if(soundSources.has(i))continue;
  try{const ctx=getAudio();if(!ctx||ctx.state!=='running')continue;const src=ctx.createBufferSource(),gain=ctx.createGain(),type=['cat','white'].includes(lookKey(slots[i].p))?'purr':'breath';src.buffer=audioBuffer(ctx,type);src.loop=true;src.playbackRate.value=i===0?1:1.04;gain.gain.value=type==='purr'?.12:.08;src.connect(gain);gain.connect(ctx.destination);src.start(0,i*1.6);soundSources.set(i,{src,gain})}catch{}
 }
}
function setSleepSoundTimer(on){clearInterval(soundTimer);soundTimer=0;if(on){soundTimer=setInterval(syncSleepSound,300);syncSleepSound()}else{stopSound(0);stopSound(1)}}
const positionAt=(n,x,y)=>{const a=fitImage(n);return normalized(a.left+x*a.width,a.top+y*a.height)};
function resetPet(i,restore=true){
 const a=slots[i];slots[i]=null;stopSound(i);if(!a)return;
 if(restore)autoCooldown.set(a.p.id,performance.now()+60000);
 if(a.storyBed===key(i))a.storyBed=null;
 a.node?.classList.remove('r46CozySleeping');clearNapArt(a.node);
 a.node?.style.removeProperty('--r46SleepH');
 a.node?.removeAttribute('data-r46-sleep-slot');
 if(restore&&a.node?.isConnected&&active()){
  const [x,y]=positionAt(bed,i===0?.19:.80,1.12);
  parkAnimal(a.p.id,limit(x,9,91),limit(y,68,94));
  at(a.node,a.x,a.y);
  a.node.setAttribute('aria-label',word(a.p.id));
 }
 if(restore)saveSleep();
}
const unseatOld=unseatStoryPet;
unseatStoryPet=function(k,...args){const i=bySlot(k);if(i===0||i===1){resetPet(i);return}return unseatOld(k,...args)};
function anchorPet(i){
 const a=slots[i];if(!a?.node?.isConnected||!bed?.isConnected)return;
 const b=fitImage(bed),st=stage.getBoundingClientRect();
 const ratio=parseFloat(a.node.style.getPropertyValue('--r46SleepAR'))||parseFloat(a.node.style.getPropertyValue('--ar'))||1;
 const h=Math.min(b.width*.50/Math.max(.78,ratio),b.height*.64,st.height*.15);
 const spot=positionAt(bed,i===0?.36:.65,i===0?.69:.76);
 a.x=spot[0];a.y=spot[1];
 a.node.style.setProperty('--r46SleepH',h+'px');at(a.node,...spot);
 a.node.style.zIndex=String(+(bed.style.zIndex||80)+2+i);
}
function assignPet(a,i,restoring=false){
 if(!live()||!a?.node?.isConnected||slots[i]||a.p.bellySleep||a.p.tummySad||petIsSleeping(a.p.id)||a.seat!=null||a.storyBed!=null)return false;
 pauseAnimal(a.p.id);a.walking=null;a.after=null;a.storyBed=key(i);
 slots[i]=a;setAction(a,'nap',performance.now(),86400000);
 if(!restoring)window.CastleNeeds?.care(a.p.id,'sleep');
 a.node.classList.add('r46CozySleeping');a.node.dataset.r46SleepSlot=i;
 a.node.setAttribute('aria-label',word(a.p.id)+' спит у камина');
 face(a.node,-1);installNapArt(a);anchorPet(i);syncSleepSound();if(!restoring){saveSleep();tone('fabric')}
 return true;
}
async function bringPet(p,i){
 if(pending)return; pending=true;autoCooldown.delete(p.id);
 try{
  let a=actors.get(p.id);
  if(!a){
   const [x,y]=positionAt(bed,.5,1.1),next={...p,room:ROOM,position:[limit(x,9,91),limit(y,68,94)]};
   await db('pets','put',next);Object.assign(p,next);
   if(!live()||!bed?.isConnected)return;
   a=mountLocalPet(p,actors.size,actors.size+1);
  }
  assignPet(a,i);
 }catch(e){stat('Не удалось позвать питомца. Попробуй ещё раз.')}finally{pending=false}
}
function cozyChoice(list,label,markup,fn){const n=choice(list,label,markup,fn);const t=el('span','r46CozyChoiceText');t.textContent=label;n.append(t);return n}
function panelBed(){
 if(!live())return;
 openPanel('cozyBedR46','Лежанка у камина · '+slots.filter(Boolean).length+' из 2');
 const desc=el('p');desc.className='r46CozyDesc';desc.textContent='Два мягких места. Питомцы сами укладываются у огня. Можно позвать или разбудить любимца.';panel.append(desc);
 const list=choices();
 for(const [i,a] of slots.entries())if(a)cozyChoice(list,word(a.p.id)+' — разбудить',pickerPet(a.p),()=>{closePanel();resetPet(i);tone('tap')});
 const index=slots.findIndex(a=>!a);
 if(index<0)return;
 const kitchen=new Set(Object.values(json('kitchenSeats',{})));
 for(const p of pets.filter(p=>!p.bellySleep&&!p.tummySad&&!petIsSleeping(p.id)&&!kitchen.has(p.id)&&!slots.some(a=>a?.p?.id===p.id)&&(!actors.get(p.id)||(actors.get(p.id).storyBed==null&&actors.get(p.id).seat==null)))){
  cozyChoice(list,word(p.id)+' — уложить спать',pickerPet(p),()=>{closePanel();bringPet(p,index)});
 }
 if(!list.children.length){const p=el('p');p.textContent='Сейчас нет свободных питомцев.';panel.append(p)}
}
function clearChair(restore=true){
 const q=seated;seated=null;chairForeground?.remove();chairForeground=null;if(chair){chair.setAttribute('aria-label','Сесть в красное кресло');chair.title='Сесть в кресло'}if(!q)return;removeHumanArt(q.n);window.CastleSeatAnchorsR49?.clear(q.n);
 if(q.hero){
  q.n.classList.remove('r46CozyHero','seatedPrincess');
  releaseSeat(q.n,46);
  if(restore&&q.n.isConnected&&active()){const [x,y]=q.from;at(q.n,limit(x+18,9,91),limit(y+7,68,94))}
 }else{
  q.n.classList.remove('r46CozyFriend','toyGuestSeated','friendLifeResting');
  q.n.style.removeProperty('--friendSeatH');q.n.style.removeProperty('--friendSeatW');
  if(restore&&q.n.isConnected&&active())friendLifePos(q.n,...q.from);
 }
}
function chairFront(){
 if(!chair?.isConnected||!seated)return;
 if(!chairForeground?.isConnected){chairForeground=directImg(cozyPath+'chair-red.webp');chairForeground.className='r49ChairArmFront';chairForeground.alt='';stage.append(chairForeground)}
 const f=fitImage(chair),st=stage.getBoundingClientRect();Object.assign(chairForeground.style,{left:(f.left-st.left)/st.width*100+'%',top:(f.top-st.top)/st.height*100+'%',width:f.width/st.width*100+'%',height:f.height/st.height*100+'%'});
}
function chairLayout(){
 if(!seated?.n?.isConnected||!chair?.isConnected)return;
 chair.setAttribute('aria-label','Встать с красного кресла');chair.title='Встать с кресла';
 const {n,hero}=seated;
 if(hero){
  seatAnchor(null,n,chair,46,true);
  removeSeatFront(46);n.classList.add('seatedPrincess','r46CozyHero');face(n,1);
  if(!n.classList.contains('r46SideHero')&&!n.querySelector('.r46SeatedArt'))sideHuman(n,true);
  const api=window.CastleSeatAnchorsR49;
  if(api){const g=api.geometry(n,chair,{cx:.61,cy:.57,heroScale:.82,maxH:.89,maxW:1.04});api.apply(n,g,100)}
  else{at(n,...positionAt(chair,.59,.87));n.style.zIndex='100'}
 }else{
  const f=fitImage(chair),meta=BUILTIN.paint?.casualGuests?.[n.dataset.id]?.sit,art=n.querySelector('.r46SeatedArt');
  const ratio=art?.naturalWidth&&art?.naturalHeight?art.naturalWidth/art.naturalHeight:paintedRatio(meta,.82);
  const h=Math.min(.87*f.height,.80*f.width/ratio,friendStandingPixels()*.80);
  n.style.setProperty('--friendSeatH',h+'px');n.style.setProperty('--friendSeatW',h*ratio+'px');
  friendLifePos(n,...normalized(f.left+f.width*.61,f.top+f.height*.57+h*.33));n.style.zIndex='100';
  n.classList.add('toyGuestSeated','friendLifeResting','r46CozyFriend');if(!n.querySelector('.r46SeatedArt'))sideHuman(n,false);
  if(!n.dataset.r49ChairBound){n.dataset.r49ChairBound='1';n.addEventListener('pointerdown',()=>{delete n.dataset.r49ChairBound;if(seated?.n===n)clearChair(true)},{once:true,capture:true})}
 }
 chairFront();
}
function sitHero(){
 if(!live()||seated)return;const actor=girl;
 const near=positionAt(chair,.5,1.11).map((v,i)=>limit(v,i?68:9,i?94:91));
 abortHero();walkPrincess(...near,()=>{if(!active()||seated||girl!==actor)return;
  seated={hero:true,n:actor,from:near};chairLayout();tone('fabric');
 });
}
function sitFriend(n){
 if(!live()||seated||!n?.isConnected)return;friendLifeClearJob(n);
 const origin=guestSpot(n),near=positionAt(chair,.5,1.12).map((v,i)=>limit(v,i?68:9,i?94:91));
 const done=()=>{if(!live()||seated||!n.isConnected)return;seated={hero:false,n,from:guestSpot(n)};chairLayout();tone('fabric')};
 if(!friendLifeWalk(n,[near,[limit(near[0]+7,9,91),near[1]],[limit(near[0]-7,9,91),near[1]]],done,chair)){
  if(Math.hypot(origin[0]-near[0],origin[1]-near[1])<10)done();
  else {
   // The chair may block the native straight line. Walk around it on the open floor.
   const start=guestSpot(n),end=[limit(near[0]+3,9,91),limit(Math.max(near[1],86),68,94)];
   const line=walkLine([start,[start[0],Math.max(start[1],91)],[end[0],91],end]);
   const job={kind:'walk',from:start,raf:0,timer:0},t0=performance.now(),ms=limit(line.length*55,700,2450);
   friendLifeJobs.set(n,job);n.classList.add('npcGuestWalking');
   const tick=now=>{if(!live()||seated||!n.isConnected||friendLifeJobs.get(n)!==job){friendLifeClearJob(n,false);return}const t=limit((now-t0)/ms,0,1);friendLifePos(n,...walkLinePoint(line,t));if(t<1)job.raf=requestAnimationFrame(tick);else{friendLifeClearJob(n,false);done()}};job.raf=requestAnimationFrame(tick);
  }
 }
}
const walkOld=walkPrincess;
walkPrincess=function(...args){if(seated?.hero)clearChair(false);return walkOld(...args)};
function inviteToChair(id){
 if(!live()||!friendIsKnown(id))return;
 friendEncounterPresence={id,room:ROOM};friendLifeMount();
 // Friends remain standing and use their usual autonomous life loop.
}
function panelChair(){
 if(!live())return;
 // One tap on the armchair; no panel or invitations. Friends continue autonomous play.
 if(seated){clearChair();tone('fabric');return}
 sitHero();
}
const playOld=playWith;
playWith=function(n,...args){
 if(active()&&n===bed){panelBed();return}
 if(active()&&n===chair){panelChair();return}
 return playOld(n,...args);
};
function furniture(wordId,id,x,y,height,ratio,url,label){
 const img=directImg(url);img.className='paintProp';img.alt='';
 const n=makeEntity(wordId,id,x,y,height,ratio,img,'r46CozyFurniture');
 n.setAttribute('aria-label',label);n.title=label;
 return n;
}
function layoutFurniture(){
 if(!active()||!bed?.isConnected||!chair?.isConnected)return;
 const st=stage.getBoundingClientRect(),vw=world.getBoundingClientRect(),phone=innerWidth<601;
 if(!st.width||!st.height)return;
 const inset=phone?7:0,lo=Math.max(0,vw.left,st.left)+inset,hi=Math.min(innerWidth,vw.right,st.right)-inset;
 const bedH=phone?23:24,chairH=phone?28:29;
 const bedHalf=st.height*bedH/100*bedAR/2,chairHalf=st.height*chairH/100*chairAR/2;
 const bX=phone?limit((hi-bedHalf-st.left)/st.width*100,54,78):78;
 const cX=phone?limit((lo+chairHalf-st.left)/st.width*100,23,39):23;
 bed.style.setProperty('--h',bedH+'%');chair.style.setProperty('--h',chairH+'%');
 at(bed,bX,phone?90:90);at(chair,cX,phone?83:82);
 if(rim?.isConnected){const f=fitImage(bed);Object.assign(rim.style,{left:(f.left-st.left)/st.width*100+'%',top:(f.top-st.top)/st.height*100+'%',width:f.width/st.width*100+'%',height:f.height/st.height*100+'%',zIndex:String(Number(bed.style.zIndex)+4)})}
 anchorPet(0);anchorPet(1);chairLayout();
}
function autoEligible(a){
 if(!a?.node?.isConnected||window.CastlePetSocialR53?.busy(a.p.id)||slots.includes(a)||a.storyBed!=null||a.seat!=null||a.p.bellySleep||a.p.tummySad||petIsSleeping(a.p.id))return false;
 if((autoCooldown.get(a.p.id)||0)>performance.now())return false;
 if(a.node.matches('.held,.full,.bellySleeping,.inPetTub,.r38Paired,.r38Face,.r38Laugh,.trueSeat,.seatedPet'))return false;
 const need=window.CastleNeeds?.request(a.p.id);
 return !need||need==='sleep';
}
function autoSettle(){
 if(!live()||document.hidden||window.CastlePlatformEmbedPaused?.()===true||pending||!bed?.isConnected||move?.active||careGesture||foodDrag||heroWalk||window.CastleLifeR39?.isMenuOpen?.())return;
 const now=performance.now();if(now<autoSince)return;
 if(autoJob){
  const {a,i,target,until}=autoJob;
  if(!autoEligible(a)||slots[i]||now>until){autoJob=null;return}
  if(!a.walking){
   autoJob=null;
   if(Math.hypot(a.x-target[0],a.y-target[1])<4){assignPet(a,i);autoSince=now+1200}
  }
  return;
 }
 const i=slots.findIndex(a=>!a);if(i<0)return;
 const a=[...actors.values()].filter(autoEligible).sort((a,b)=>(window.CastleNeeds?.request(b.p.id)==='sleep'?1:0)-(window.CastleNeeds?.request(a.p.id)==='sleep'?1:0))[0];
 if(!a)return;
 const [x,y]=positionAt(bed,i===0?.30:.65,1.08),target=[limit(x,9,91),limit(y,68,91)];
 pauseAnimal(a.p.id);animalWalk(a,...target,now,'idle');
 autoJob={a,i,target,until:now+8500};
}
function setAuto(on){clearInterval(autoTimer);autoTimer=0;autoJob=null;if(on){autoSince=performance.now()+3500;autoTimer=setInterval(autoSettle,420)}}
function restoreSleep(actor,attempt=0){
 clearTimeout(restoreTimer);
 if(!active()||sceneGirl!==actor||girl!==actor)return;
 if(!live()||!bed?.isConnected){if(attempt<30)restoreTimer=setTimeout(()=>restoreSleep(actor,attempt+1),120);return}
 const saved=json(storage,[]);if(!Array.isArray(saved))return;
 for(let i=0;i<2;i++){const a=actors.get(saved[i]);if(a&&!slots[i])assignPet(a,i,true)}
 saveSleep();
}
function mount(){
 let changed=false;
 if(!active()||sceneGirl!==girl){
  clearTimeout(restoreTimer);setSleepSoundTimer(false);setAuto(false);changed=true;
  if(sceneGirl){for(let i=0;i<2;i++)resetPet(i,false);clearChair(false);bed=null;chair=null;rim?.remove();rim=null}
  sceneGirl=active()?girl:null;
 }
 if(!active())return;
 if(seated&&!seated.n?.isConnected)clearChair(false);
 if(!bed?.isConnected){bed=furniture('petbed',B,78,90,24,bedAR,cozyPath+'bed-round-r48.webp','Круглая уютная лежанка для двух питомцев');rim=directImg(cozyPath+'bed-round-r48.webp');rim.className='r46BedRim';rim.alt='';stage.append(rim)}
 if(!chair?.isConnected)chair=furniture('chair',C,23,82,29,chairAR,cozyPath+'chair-red.webp','Сесть в красное кресло');
 if(changed){setSleepSoundTimer(true);setAuto(true);layoutFurniture();requestAnimationFrame(layoutFurniture);restoreTimer=setTimeout(()=>restoreSleep(sceneGirl),350);}
}
if(Array.isArray(friendLifeRooms)&&!friendLifeRooms.includes(ROOM))friendLifeRooms.push(ROOM);
let queued=false;const obs=new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;mount()})}});
obs.observe(stage,{childList:true,attributes:true,attributeFilter:['data-room']});
addEventListener('resize',()=>requestAnimationFrame(layoutFurniture));
if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(()=>requestAnimationFrame(layoutFurniture));observer.observe(stage)}
document.addEventListener('visibilitychange',syncSleepSound);document.addEventListener('pointerup',()=>{if(active())syncSleepSound()},{capture:true,passive:true});addEventListener('pagehide',()=>{setSleepSoundTimer(false);setAuto(false)});
window.CastleCozySeatsR46={mount,slots:()=>slots.map(a=>a?.p?.id||null),soundCount:()=>soundSources.size};
mount();
})();
