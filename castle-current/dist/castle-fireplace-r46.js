/* Независимая каминная: живой огонёк Лучик. */
(()=>{
'use strict';
const assets='./assets/fireplace-r46/', roomId='fireplace';
const stageNode=document.getElementById('stage');
if(!stageNode||window.CastleFireplaceR46)return;
const KEY='fireplaceLucikR46';
const frames={calm:'flame-calm.webp',eat:'flame-eat.webp',joy:'flame-joy.webp',sleep:'flame-sleep.webp'};
Object.values(frames).forEach(f=>{let i=new Image();i.src=assets+f;});
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const MIN_HEAT=.18,MAX_HEAT=4,BURN_MS=3*60*1000,LOG_HEAT=1.35;
const defaults={warmth:1.28,sleep:false,lastFeed:0,feedCount:0};
let state={...defaults};
try{const s=typeof json==='function'?json(KEY,defaults):JSON.parse(localStorage.getItem(KEY)||'null');if(s&&typeof s==='object')state={warmth:clamp(Number(s.warmth)||defaults.warmth,MIN_HEAT,MAX_HEAT),sleep:s.sleep===true,lastFeed:Number(s.lastFeed)||0,feedCount:Math.max(0,Number(s.feedCount)||0)};}catch{}
let node=null,flame=null,status=null,feedButton=null,sleepButton=null,menu=null,glow=null,log=null,pile=null,hit=null,hint=null,adult=null;
let selected=false,drag=null,blinkInterval=null;
let timers=[],busy=false,mode='calm',paintedHeat=null;
let ambientSource=null,ambientGain=null,ambientContext=null,ambientBuffer=null,ambientLoading=null,ambientFailed=false,ambientInterval=null,pageInactive=false;
function roomSoundAllowed(){return stageNode.dataset.room===roomId&&!pageInactive&&!document.hidden&&window.CastlePlatformEmbedPaused?.()!==true&&(typeof prefs==='undefined'||prefs.fx!==false);}
function crackleBuffer(ctx){
 if(ambientContext!==ctx){stopAmbient();ambientContext=ctx;ambientBuffer=null;ambientLoading=null;ambientFailed=false}
 if(ambientBuffer||ambientLoading||ambientFailed)return ambientBuffer;
 // A real, CC0 recording of burning wood. Bundled locally; no external runtime network.
 ambientLoading=fetch(assets+'campfire-r56.wav').then(r=>{if(!r.ok)throw Error('campfire audio');return r.arrayBuffer()})
  .then(bytes=>ctx.decodeAudioData(bytes))
  .then(buffer=>{if(ambientContext!==ctx)return;ambientLoading=null;ambientBuffer=buffer;syncAmbient()})
  .catch(()=>{if(ambientContext===ctx){ambientLoading=null;ambientFailed=true}});
 return null;
}
function stopAmbient(){
 const src=ambientSource,gain=ambientGain;ambientSource=null;ambientGain=null;
 if(src){try{src.stop();}catch{}try{src.disconnect();gain?.disconnect();}catch{}}
}
function syncAmbient(){
 if(!roomSoundAllowed()||!node?.isConnected){stopAmbient();return;}
 let ctx;try{ctx=typeof getAudio==='function'?getAudio():null;}catch{}
 if(!ctx||ctx.state!=='running'){stopAmbient();return;}
 try{
  const buffer=crackleBuffer(ctx);if(!buffer)return;
  if(!ambientSource){
   const src=ctx.createBufferSource(), gain=ctx.createGain();
   src.buffer=buffer;src.loop=true;gain.gain.value=0;src.connect(gain);gain.connect(ctx.destination);
   src.start();ambientSource=src;ambientGain=gain;
   src.onended=()=>{try{src.disconnect();gain.disconnect();}catch{}if(ambientSource===src){ambientSource=null;ambientGain=null}};
  }
  // Heat controls recorded fire only: a tiny quiet ember through a warm steady blaze.
  ambientGain.gain.setTargetAtTime(state.sleep?.12:.16+warmth()*.14,ctx.currentTime,.45);
 }catch{stopAmbient();}
}
function startAmbient(){if(!ambientInterval)ambientInterval=setInterval(()=>{refreshHeat();syncAmbient();},450);refreshHeat();syncAmbient();}
function haltAmbient(){clearInterval(ambientInterval);ambientInterval=null;stopAmbient();}
document.addEventListener('visibilitychange',()=>{refreshHeat();syncAmbient();});
window.addEventListener('pagehide',()=>{pageInactive=true;haltAmbient()});
window.addEventListener('pageshow',()=>{pageInactive=false;if(node?.isConnected)startAmbient()});
document.addEventListener('pointerup',()=>{if(stageNode.dataset.room===roomId)syncAmbient();},{capture:true,passive:true});

const save=()=>{try{if(typeof putJSON==='function')putJSON(KEY,state);else localStorage.setItem(KEY,JSON.stringify(state));}catch{}};
const later=(fn,ms)=>{let id=setTimeout(()=>{timers=timers.filter(t=>t!==id);if(node?.isConnected)fn();},ms);timers.push(id);};
function clearTimers(){timers.forEach(clearTimeout);timers=[];busy=false;mode='calm';if(node){delete node.dataset.greeting;delete node.dataset.adult;}}
function sound(kind){
 // Never overlay artificial crackles; the live campfire recording itself responds to the heat.
 syncAmbient();
}
// The hearth never dies or punishes a child. It settles gently to a small, cheerful ember-flame.
function warmth(){const decay=state.lastFeed?Math.max(0,Date.now()-state.lastFeed)/BURN_MS:0;return clamp(state.warmth-decay,MIN_HEAT,MAX_HEAT);}
function refreshHeat(){
 if(!node?.isConnected||document.hidden||window.CastlePlatformEmbedPaused?.()===true)return;
 const heat=warmth(),value=(Math.round(heat*20)/20).toFixed(2);
 const band=heat<.9?'embers':heat<2.1?'warm':'bright';
 if(paintedHeat===value&&node.dataset.heat===band)return;paintedHeat=value;
 stageNode.style.setProperty('--lucik-room-warmth',value);node.style.setProperty('--lucik-warmth',value);
 stageNode.dataset.lucikHeat=band;
 node.dataset.heat=stageNode.dataset.lucikHeat;
}

function say(s,show=false){if(status)status.textContent=s;if(hint&&show){hint.textContent=s;hint.hidden=false;}}
function unhint(){if(hint)hint.hidden=true;}
function draw(frame=mode){
 if(!node?.isConnected)return;
 mode=frame;stageNode.dataset.lucikState=state.sleep?'sleep':'awake';flame.src=assets+frames[state.sleep?'sleep':frame];node.dataset.state=state.sleep?'sleep':frame;node.dataset.busy=busy?'yes':'no';refreshHeat();
 feedButton.disabled=busy||state.sleep;
 sleepButton.disabled=busy;
 pile.disabled=busy;
 sleepButton.textContent=state.sleep?'Разбудить':'Уложить спать';
 syncAmbient();flame.alt=state.sleep?'Лучик спит':frame==='eat'?'Лучик кушает дрова':'Огонёк Лучик';
}
function toggleMenu(show){
 if(!menu)return;menu.hidden=typeof show==='boolean'?!show:!menu.hidden;
 node.dataset.menu=menu.hidden?'closed':'open';pile?.setAttribute('aria-expanded',String(!menu.hidden));if(!menu.hidden)status.textContent=state.sleep?'Лучик тихонько спит…':busy?'Няня добавляет дрова…':warmth()>=.9?'Смотри на огонёк издалека.':'Лучик стал маленьким. Дрова в камин добавляет взрослый.';
}
function localPoint(clientX,clientY){const r=node.getBoundingClientRect();return {x:clamp((clientX-r.left)/r.width*100,0,100),y:clamp((clientY-r.top)/r.height*100,0,100)};}
function middle(el,ratioY=.5){const r=el.getBoundingClientRect();return localPoint(r.left+r.width*.5,r.top+r.height*ratioY);}
function atLog(point){log.style.left=point.x+'%';log.style.top=point.y+'%';log.hidden=false;}
function cancelCarry(){selected=false;if(log)log.hidden=true;if(node)node.dataset.carry='no';unhint();}
function feed(){
 if(!node?.isConnected||state.sleep||busy)return;
 if(typeof nannyBusy!=='undefined'&&nannyBusy){say('Няня сейчас помогает питомцу. Попробуй чуть позже.',true);return;}
 clearTimers();toggleMenu(false);busy=true;selected=false;node.dataset.feeding='yes';node.dataset.adult='yes';
 say('Няня добавляет дрова. Смотри издалека!',true);draw('calm');sound('wake');
 const arrival=370;
 later(()=>{
  const from=middle(pile,.35), to=middle(hit,.66);
  const width=node.clientWidth,height=node.clientHeight;
  const dx=(to.x-from.x)*width/100,dy=(to.y-from.y)*height/100;
  const duration=Math.hypot(dx,dy)<height*.14?300:610;
  atLog(from);log.style.setProperty('--lucik-log-dx',dx+'px');log.style.setProperty('--lucik-log-dy',dy+'px');
  log.style.setProperty('--lucik-log-duration',duration+'ms');log.classList.remove('lucik-log-fly');void log.offsetWidth;log.classList.add('lucik-log-fly');
  later(()=>draw('eat'),Math.floor(duration*.52));
  later(()=>{log.hidden=true;state.warmth=clamp(warmth()+LOG_HEAT,MIN_HEAT,MAX_HEAT);state.lastFeed=Date.now();state.feedCount++;save();draw('eat');say('Дровишки уложены.',true);sound('eat');},duration);
  later(()=>{delete node.dataset.adult;draw('calm')},duration+220);
  later(()=>draw('eat'),duration+400);later(()=>draw('calm'),duration+620);later(()=>draw('eat'),duration+780);
  later(()=>{busy=false;node.dataset.feeding='no';draw('joy');say('Лучик улыбается. Как тепло и уютно!',true);sound('wake');},duration+1080);
  later(()=>{draw('calm');unhint();},duration+2700);
 },arrival);
}
function waveFromDistance(){
 if(state.sleep||busy||!node?.isConnected)return;
 clearTimers();toggleMenu(false);draw('joy');
 node.dataset.greeting='yes';say('Лучик подмигивает! Любоваться огнём можно издалека.',true);
 later(()=>{if(node)delete node.dataset.greeting;draw('calm');unhint()},1900);
}
function sleepOrWake(){
 if(busy||!node?.isConnected)return;clearTimers();cancelCarry();state.sleep=!state.sleep;save();
 draw(state.sleep?'calm':'joy');sound(state.sleep?'sleep':'wake');say(state.sleep?'Спокойной ночи, Лучик!':'Доброе утро! Я снова горю!');
 if(!state.sleep)later(()=>draw('calm'),1800);
}
function stop(e){e.stopPropagation();}
function bind(btn,fn){for(const event of ['pointerdown','pointerup','touchstart','touchend'])btn.addEventListener(event,stop,{passive:true});btn.addEventListener('click',e=>{stop(e);fn();});}
function make(){
 clearTimers();paintedHeat=null;selected=false;drag=null;node=document.createElement('section');node.className='lucik-r46';node.setAttribute('aria-label','Живой камин');
 glow=document.createElement('div');glow.className='lucik-glow';glow.setAttribute('aria-hidden','true');
 hit=document.createElement('div');hit.className='lucik-hit';hit.setAttribute('aria-hidden','true');for(const event of ['pointerdown','pointerup','touchstart','touchend','click'])hit.addEventListener(event,stop,{passive:true});
 flame=document.createElement('img');flame.className='lucik-flame';flame.draggable=false;hit.append(flame);
 const embers=document.createElement('span');embers.className='lucik-embers';embers.setAttribute('aria-hidden','true');hit.append(embers);
 const sparks=document.createElement('span');sparks.className='lucik-sparks';sparks.setAttribute('aria-hidden','true');for(let i=0;i<5;i++){const spark=document.createElement('i');spark.style.setProperty('--spark-i',i);sparks.append(spark);}hit.append(sparks);
 const sleepy=document.createElement('span');sleepy.className='lucik-zzz';sleepy.setAttribute('aria-hidden','true');sleepy.textContent='z z z';hit.append(sleepy);
 log=document.createElement('div');log.className='lucik-log';log.setAttribute('aria-hidden','true');log.hidden=true;const logArt=document.createElement('img');logArt.src=assets+'log.webp';logArt.alt='';logArt.className='lucik-carried-log';const tongs=document.createElement('img');tongs.src=assets+'tongs-r56.svg';tongs.alt='';tongs.className='lucik-tongs';log.append(logArt,tongs);
 pile=document.createElement('button');pile.className='lucik-pile';pile.type='button';pile.setAttribute('aria-label','Камин — помощь взрослого и приветствие');pile.setAttribute('aria-expanded','false');pile.title='Позвать няню к камину';const wood=document.createElement('img');wood.src=assets+'woodpile.webp';wood.alt='';wood.draggable=false;pile.append(wood);const toolArt=document.createElement('img');toolArt.src=assets+'tongs-r56.svg';toolArt.alt='';toolArt.className='lucik-pile-tongs';pile.append(toolArt);
 hint=document.createElement('div');hint.className='lucik-hint';hint.setAttribute('role','status');hint.hidden=true;
 menu=document.createElement('div');menu.className='lucik-menu';menu.hidden=true;
 const heading=document.createElement('div');heading.className='lucik-heading';heading.textContent='Лучик';
 status=document.createElement('p');status.className='lucik-status';status.setAttribute('role','status');
 feedButton=document.createElement('button');feedButton.type='button';feedButton.textContent='Позвать няню с дровами';
 sleepButton=document.createElement('button');sleepButton.type='button';
 const close=document.createElement('button');close.type='button';close.className='lucik-close';close.setAttribute('aria-label','Закрыть меню Лучика');close.textContent='×';
 adult=document.createElement('img');adult.className='lucik-nanny';adult.src='./assets/nanny-idle-v50.webp';adult.alt='';adult.setAttribute('aria-hidden','true');
 const waveButton=document.createElement('button');waveButton.type='button';waveButton.textContent='Помахать Лучику издалека';const heart=document.createElement('span');heart.className='lucik-heart';heart.setAttribute('aria-hidden','true');heart.textContent='♥';hit.append(heart);
 bind(pile,()=>{if(!busy)toggleMenu()});bind(feedButton,()=>feed());bind(waveButton,waveFromDistance);bind(sleepButton,sleepOrWake);bind(close,()=>toggleMenu(false));menu.append(heading,status,feedButton,waveButton,sleepButton,close);node.append(glow,pile,hit,adult,log,hint,menu);
 if(!state.lastFeed){state.lastFeed=Date.now();save();}stageNode.append(node);draw('calm');startAmbient();clearInterval(blinkInterval);blinkInterval=setInterval(()=>{if(!node?.isConnected||document.hidden||state.sleep||busy||selected||mode!=='calm'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;flame.src=assets+frames.sleep;later(()=>{if(!state.sleep&&!busy&&mode==='calm')flame.src=assets+frames.calm;},125);},5300);
}
function refresh(){
 if(stageNode.dataset.room!==roomId){if(node){clearTimers();haltAmbient();clearInterval(blinkInterval);blinkInterval=null;selected=false;drag=null;node.remove();node=null;delete stageNode.dataset.lucikState;delete stageNode.dataset.lucikHeat;stageNode.style.removeProperty('--lucik-room-warmth');}return;}
 if(!node?.isConnected){haltAmbient();clearInterval(blinkInterval);blinkInterval=null;make();}
}
const observer=new MutationObserver(refresh);observer.observe(stageNode,{attributes:true,attributeFilter:['data-room'],childList:true});
refresh();
window.CastleFireplaceR46={refresh,getState:()=>({...state,visible:!!node?.isConnected,effectiveWarmth:warmth(),heatBand:stageNode.dataset.lucikHeat||null,mode,busy,selected,ambientPlaying:!!ambientSource})};
})();
