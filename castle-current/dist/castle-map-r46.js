/* Shared map navigation. Story locks activate only in a release build with CastlePlaytestR34 explicitly false. */
(()=>{'use strict';const storyMode=window.CastlePublicR96===true||window.CastlePlaytestR34===false;if((!window.CastlePlaytestR34&&!storyMode)||window.CastleMapR46)return;
const W=1672,H=941,DIR='./assets/castle-map-r46/';
const LOCS=[
 {id:'bedroom',name:'Спальня',r:[434,120,321,161],pic:'bedroom'},
 {id:'wardrobe',name:'Гардеробная',r:[755,120,243,162],pic:'wardrobe'},
 {id:'bathroom',name:'Ванная',r:[998,120,229,162],pic:'bathroom'},
 {id:'nursery',name:'Детская Эллы',r:[1227,120,261,162],pic:'nursery'},
 {id:'art',name:'Арт-студия',r:[409,294,271,170],pic:'art'},
 {id:'sound',name:'Музыкальная',label:'Музыка',r:[680,294,261,170],pic:'sound'},
 {id:'school',name:'Учебный кабинет',label:'Класс',r:[941,294,261,170],pic:'school'},
 {id:'pillows',name:'Игровая',r:[1202,294,288,170],pic:'pillows'},
 {id:'living',name:'Гостиная',r:[317,480,346,230],pic:'living'},
 {id:'home',name:'Бальный зал',r:[663,480,555,230],pic:'home'},
 {id:'kitchen',name:'Кухня',r:[1218,480,370,230],pic:'kitchen'},
 {id:'courtyard',name:'Облачный двор',r:[411,748,1187,190],pic:'courtyard'},
 {id:'dragon-garden',name:'Сад дракона',r:[48,153,227,233],pic:'dragon',special:true},
 {id:'fireplace',name:'Каминная',r:[611,732,110,113],pic:'fireplace',special:true}
];
let dialog,viewport,scene,list,toast,mapLaunch,tx=0,ty=0,scale=1,fit=1,wasDragged=false,resizeObserver,showTimer,toastTimer, labels=false;
const chapterRooms=new Set(['living','courtyard','art','kitchen','bathroom','bedroom','sound','pillows','wardrobe','school','home','nursery']);
const pointers=new Map();let start=null,pinch=null;
function n(tag,cla,txt){let e=document.createElement(tag);if(cla)e.className=cla;if(txt!=null)e.textContent=txt;return e}
function b(text,fn,cla='cmButton'){let e=n('button',cla,text);e.type='button';e.addEventListener('click',fn);return e}
function safe(){try{return !visiting()&&!!stage?.isConnected&&!roomTransition&&document.getElementById('shade').hidden&&!document.querySelector('dialog[open]:not(.castleMapDialogR46)') }catch{return false}}
function info(t){if(!toast)return;toast.hidden=false;toast.textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,3500)}
// The book and travel code already own the progression. Never invent or write a second gate.
function availableLocations(){return storyMode?LOCS.filter(x=>x.id==='dragon-garden'||allRooms().some(r=>r.id===x.id)):LOCS}
function storyStatus(){
 let opened=new Set();try{opened=new Set(window.CastleStory?.opened?.()||['living'])}catch{opened.add('living')}
 const available=new Set(allRooms().map(r=>r.id));
 return {opened,available};
}
function allowed(id,s){
 if(id==='dragon-garden')return !!window.CastleDragonQuest?.gardenUnlocked&&typeof window.CastleDragonQuest?.openGarden==='function';
 if(!s.available.has(id))return false;
 if(!chapterRooms.has(id))return true;
 return s.opened.has(id);
}
function padlock(){
 const badge=n('span','cmChapterLock');badge.setAttribute('aria-hidden','true');
 badge.innerHTML='<svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><rect x="4.5" y="10" width="15" height="11" rx="3" fill="#daaa55" stroke="#794d37" stroke-width="1.5"/><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="#794d37" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="14.8" r="1.5" fill="#794d37"/><path d="M12 16v2" stroke="#794d37" stroke-width="1.5" stroke-linecap="round"/></svg>';
 return badge;
}
function refreshLocks(s=storyMode?storyStatus():null){
 if(!storyMode||!scene||!list)return;
 for(const room of availableLocations()){
  const locked=!allowed(room.id,s);
  for(const [container,attr] of [[scene,'data-room-target'],[list,'data-room-target-list']]){
   const btn=container.querySelector('['+attr+'="'+room.id+'"]');if(!btn)continue;
   btn.dataset.locked=String(locked);
   if(locked)btn.setAttribute('aria-disabled','true');else btn.removeAttribute('aria-disabled');
   btn.setAttribute('aria-label',room.name+(locked?' — закрыто до следующей главы':' — открыто'));
   btn.title=locked?room.name+' — откроется по сказке':room.name;
   const badge=btn.querySelector('.cmChapterLock');if(badge)badge.hidden=!locked;
  }
 }
}
/* The original painting stays untouched. Pets are one-to-one live markers for
   saved pet records, never random demo creatures. Floor strips are explicit
   authored positions in the painting's native 1672×941 map coordinates. */
const MINI_FLOOR={
 bedroom:[[480,722,269]],wardrobe:[[780,964,267]],bathroom:[[1030,1198,270]],nursery:[[1254,1458,271]],
 art:[[443,654,437]],sound:[[716,917,439]],school:[[972,1178,439]],pillows:[[1232,1462,439]],
 living:[[350,625,694]],home:[[700,820,693],[1045,1179,693]],kitchen:[[1248,1558,703]],
 courtyard:[[480,790,910],[1083,1460,907]],'dragon-garden':[[94,225,314]],fireplace:[[641,693,832]]
};
let miniLayer=null,miniTimer=0,miniLastSync=0;const miniMarkers=new Map();
const miniKeys=new Set(['cat','dog','rabbit','sheep','pony','horse','unicorn','dragon','white']);
const miniClamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function miniLayout(id,count){const floor=MINI_FLOOR[id];if(!floor||!count)return[];
 // Never make another row above the painted floor: that made crowded rooms float.
 // Reduce size only in crowded places, and use the exact same ground baseline.
 const lengths=floor.map(f=>Math.max(1,f[1]-f[0])),total=lengths.reduce((sum,k)=>sum+k,0),res=[];
 for(let i=0;i<count;i++){let u=(i+.5)*total/count,j=0;
  while(j<floor.length-1&&u>lengths[j]){u-=lengths[j];j++}
  const [lo,hi,y]=floor[j],gap=total/count,width=miniClamp(gap*.68,24,44),pad=Math.min((hi-lo)/2,width*.65),x=miniClamp(lo+u,lo+pad,hi-pad);
  res.push({x,y,lo,hi,amp:Math.min(9,Math.max(1,gap*.17)),width,phase:i*1.67});
 }return res;
}
function miniLivePets(){try{return Array.isArray(pets)?pets.filter(p=>p&&typeof p.id==='string'&&typeof p.room==='string'):[]}catch{return[]}}
function miniAsset(p,key){try{const f=castlePetFrames(p);return f?.[key]?.url||f?.idle?.url||null}catch{return null}}
function miniSleeping(p){try{return !!p.bellySleep||petIsSleeping(p.id)||!!actors.get(p.id)?.node?.matches('.r46CozySleeping,.bellySleeping')}catch{return !!p.bellySleep}}
function miniProfile(p){const idle=miniAsset(p,'idle');if(!idle)return null;
 const nap=miniAsset(p,'nap')||idle,sleep=miniSleeping(p);let a=miniAsset(p,'walk')||idle,b=miniAsset(p,'walk2')||a,canWalk=a!==idle||b!==idle;
 // Use integrated side drawings on ordinary animals. User-painted and themed
 // pets keep their own actual artwork rather than briefly displaying Bonya.
 try{const k=p.id==='corgi'?'corgi':p.id==='cloud-kitten'?'white':p.id==='snow-kitten'?null:p.look;
  const ref=p.id==='corgi'?'_corgi':p.id==='cloud-kitten'?'_cloudKitten':p.id==='snow-kitten'?'_snowKitten':p.look;
  if(k==='corgi'){a=window.CastleCorgiR58?.asset('side0')||a;b=window.CastleCorgiR58?.asset('side1')||b;canWalk=a!==idle||b!==idle}
  else if(miniKeys.has(k)&&!petPackThemeR18()&&castlePetFrames(p)===castleOrdinaryRefsR18[ref]){a='./assets/playtest-pet-direction-r39/'+k+'-side0.webp';b='./assets/playtest-pet-direction-r39/'+k+'-side1.webp';canWalk=true}
 }catch{}
 return {idle,nap,sleep,a,b,canWalk};
}
function miniRemove(id){const m=miniMarkers.get(id);if(m){m.btn.remove();miniMarkers.delete(id)}}
function miniClear(){clearInterval(miniTimer);miniTimer=0;miniLastSync=0;for(const id of [...miniMarkers.keys()])miniRemove(id)}
function miniButton(p,loc){const btn=b('',()=>go(loc.id),'cmMiniPet');btn.dataset.petId=p.id;btn.dataset.petRoom=loc.id;
 const img=n('img','cmMiniPetArt');img.draggable=false;img.alt='';img.decoding='async';btn.append(img);miniLayer.append(btn);
 const m={btn,img,loc:loc.id,slot:null,profile:null,src:''};miniMarkers.set(p.id,m);return m;
}
function miniSync(){if(!miniLayer||!dialog?.open)return;
 const shown=new Set(),groups=new Map(),status=storyMode?storyStatus():null;
 for(const p of miniLivePets()){if(shown.has(p.id))continue;shown.add(p.id);const loc=LOCS.find(l=>l.id===p.room);
  if(!loc||storyMode&&!allowed(loc.id,status)||loc.id==='dragon-garden'&&!window.CastleDragonQuest?.gardenUnlocked)continue;
  if(!groups.has(loc.id))groups.set(loc.id,[]);groups.get(loc.id).push({p,loc});
 }
 const keep=new Set();for(const [id,items] of groups){items.sort((a,b)=>a.p.id.localeCompare(b.p.id));const slots=miniLayout(id,items.length);
  items.forEach(({p,loc},i)=>{const slot=slots[i],profile=miniProfile(p);if(!profile||!slot)return;keep.add(p.id);
   let m=miniMarkers.get(p.id);if(m&&m.loc!==id){miniRemove(p.id);m=null}if(!m)m=miniButton(p,loc);
   m.slot=slot;m.profile=profile;const species=String(p.look||''),size=species==='horse'||species==='pony'||species==='unicorn'?1.13:species==='dragon'?1.15:1;
   m.btn.style.setProperty('--mini-width',slot.width*size+'px');m.btn.style.setProperty('--mini-height',Math.min(42,slot.width*.90*size)+'px');
   let name;try{const saved=JSON.parse(localStorage.getItem('cloudCastle.characterNames.v1')||'{}')[p.id];if(typeof saved==='string'&&saved.trim()&&saved.length<=50)name=saved.trim();else name=p.id==='corgi'?'Булочка':word(p.id)}catch{}name=name||p.title||p.id;
   const desc=name+' — '+loc.name+(profile.sleep?' · спит':'');m.btn.setAttribute('aria-label',desc);m.btn.title=desc;
  });
 }
 for(const id of [...miniMarkers.keys()])if(!keep.has(id))miniRemove(id);
}
function miniTick(){if(!dialog?.open){miniClear();return}if(document.hidden)return;
 const t=performance.now();if(t-miniLastSync>900||!miniLastSync){miniSync();miniLastSync=t}
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 for(const m of miniMarkers.values()){const q=m.slot,f=m.profile;if(!q||!f)continue;const moving=!f.sleep&&!reduce,phase=t/1300+q.phase;
  const journey=reduce?null:window.CastlePetSocialR53?.routeStatus?.(m.btn.dataset.petId);const departing=journey?.phase==='depart'&&journey.from===m.loc;const arriving=journey?.phase==='arrive'&&journey.target===m.loc;
  const edge=q.x<(q.lo+q.hi)/2?q.lo+q.width*.60:q.hi-q.width*.60;
  const x=departing?q.x+(edge-q.x)*journey.progress:arriving?edge+(q.x-edge)*journey.progress:moving?q.x+Math.sin(phase)*q.amp:q.x;
  m.btn.style.opacity=departing?String(1-.8*Math.max(0,(journey.progress-.65)/.35)):arriving?String(.25+.75*journey.progress):'1';
  const floorPad=Math.min((q.hi-q.lo)/2,Math.max(6,q.width*.60));m.btn.style.left=miniClamp(x,q.lo+floorPad,q.hi-floorPad)+'px';m.btn.style.top=q.y+'px';
  const src=f.sleep?f.nap:moving&&f.canWalk?(Math.floor(t/280+q.phase)%2?f.b:f.a):f.idle;
  if(m.src!==src){m.src=src;m.img.src=src}
  m.img.style.setProperty('--mini-flip',moving&&f.canWalk&&(departing?edge<q.x:arriving?q.x<edge:Math.cos(phase)<0)?'-1':'1');
 }
}
function miniStart(){if(!miniLayer)return;miniClear();miniSync();miniTick();if(!miniTimer)miniTimer=setInterval(miniTick,220)}
function constrain(){let w=viewport.clientWidth,h=viewport.clientHeight,mw=W*scale,mh=H*scale;tx=mw<=w?(w-mw)/2:Math.min(0,Math.max(w-mw,tx));ty=mh<=h?(h-mh)/2:Math.min(0,Math.max(h-mh,ty))}
function apply(){constrain();scene.style.setProperty('--mini-target',Math.min(110,Math.max(36,28/scale))+'px');scene.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`;viewport.dataset.labels=labels&&scale>=.43?'on':'off';if(storyMode)scene.style.setProperty('--cmLockSize',Math.max(24,Math.min(135,26/scale))+'px');for(const e of scene.querySelectorAll('.cmLabel')){e.style.fontSize=Math.max(16,Math.min(27,14/scale))+'px';e.style.padding=`${Math.max(3,4/scale)}px ${Math.max(7,8/scale)}px`;}}
function fitMap(auto=false){if(!viewport.clientWidth||!viewport.clientHeight)return;fit=Math.min(viewport.clientWidth/W,viewport.clientHeight/H);scale=fit;const w=viewport.clientWidth,h=viewport.clientHeight;if(auto===true&&w<h){scale=Math.max(fit,Math.min(fit*(w<600?2.12:1.35),h/H*.88));}tx=(viewport.clientWidth-W*scale)/2;ty=(viewport.clientHeight-H*scale)/2;apply()}
function zoomTo(value,cx=viewport.clientWidth/2,cy=viewport.clientHeight/2){let newScale=Math.max(fit,Math.min(2.1,Math.max(fit*3.2,1.05),value));if(newScale===scale)return;let x=(cx-tx)/scale,y=(cy-ty)/scale;scale=newScale;tx=cx-x*scale;ty=cy-y*scale;apply()}
function close(){if(dialog?.open)dialog.close();clearTimeout(toastTimer);if(list)list.hidden=true}
function go(id){if(wasDragged){wasDragged=false;return}if(!safe()){info('Сначала закончи текущее действие.');return}if(storyMode){const status=storyStatus();refreshLocks(status);if(!allowed(id,status)){info(id==='dragon-garden'?'Сад дракона откроется после находки яйца.':'Эта дверь открывается по сказке. Продолжай играть в открытых комнатах.');return}}if(id==='dragon-garden'){
 if(!window.CastleDragonQuest?.gardenUnlocked||typeof window.CastleDragonQuest?.openGarden!=='function'){info('Сад дракона откроется после находки яйца.');return}
 close();requestAnimationFrame(()=>window.CastleDragonQuest.openGarden());return}
 const target=allRooms().find(r=>r.id===id);if(!target){info('Комната пока готовится.');return}
 if(typeof storyOpen==='function'&&!storyOpen(id)){info('Эта комната откроется по сказке.');return}
 close();if(room.id!==id){travelRoom(target)}
}
function build(){
 dialog=n('dialog','castleMapDialogR46');dialog.setAttribute('aria-label','Большая карта облачного замка');dialog.id='castleMapDialogR46';
 const head=n('header','cmHeader'),back=b('Закрыть',close),title=n('h2','', 'Облачный замок');const roomList=b('Комнаты',()=>{list.hidden=!list.hidden});roomList.setAttribute('aria-expanded','false');roomList.addEventListener('click',()=>roomList.setAttribute('aria-expanded',String(!list.hidden)));head.append(back,title,roomList);
 viewport=n('div','cmViewport');scene=n('div','cmScene');const art=n('img','cmImage');art.src=DIR+'map.jpg';art.alt='Единая карта трёхэтажного замка, двора и сада дракона';art.draggable=false;scene.append(art);
 for(const room of availableLocations()){const hit=b('',()=>go(room.id),'cmRegion');hit.dataset.roomTarget=room.id;hit.dataset.special=room.special?'true':'false';hit.setAttribute('aria-label',room.name);const [x,y,w,h]=room.r;Object.assign(hit.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});if(storyMode)hit.append(padlock());scene.append(hit)}
 miniLayer=n('div','cmMiniPets');scene.append(miniLayer);viewport.append(scene);
 const foot=n('footer','cmFooter'),hint=n('span','cmHint','Коснись комнаты. Передвигай карту пальцем и приближай двумя пальцами или кнопкой +.');const z=n('div','cmZoom'),minus=b('−',()=>zoomTo(scale/1.35)),fitB=b('Весь замок',fitMap);fitB.dataset.cmFit='1';const plus=b('+',()=>zoomTo(scale*1.35));minus.setAttribute('aria-label','Отдалить карту');plus.setAttribute('aria-label','Приблизить карту');z.append(minus,fitB,plus);foot.append(z);
 list=n('div','cmList');list.hidden=true;list.append(n('h3','','Все комнаты'));for(const room of availableLocations()){const row=b('',()=>go(room.id),'cmRoomRow');row.dataset.roomTargetList=room.id;row.setAttribute('aria-label','Открыть '+room.name);const im=n('img');im.alt='';im.src=DIR+'thumb-'+room.pic+'.webp'+(room.pic==='fireplace'?'?v=47':'');im.loading='lazy';row.append(im,n('span','',room.name));if(storyMode)row.append(padlock());list.append(row)}
 toast=n('div','cmToast');toast.hidden=true;toast.setAttribute('role','status');dialog.append(head,viewport,foot,list,toast);document.body.append(dialog);refreshLocks();
 dialog.addEventListener('cancel',e=>{e.preventDefault();close()});dialog.addEventListener('close',()=>{miniClear();pointers.clear();start=null;pinch=null;wasDragged=false;mapLaunch?.focus({preventScroll:true})});
 viewport.addEventListener('pointerdown',e=>{pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});wasDragged=false;if(pointers.size===1){start={id:e.pointerId,x:e.clientX,y:e.clientY,tx,ty};pinch=null}else if(pointers.size===2){const [a,b]=[...pointers.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:scale};start=null;wasDragged=true}});
 viewport.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;const old=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2&&pinch){const [a,b]=[...pointers.values()];let r=viewport.getBoundingClientRect(),d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch.d>0)zoomTo(pinch.s*d/pinch.d,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);e.preventDefault();return}if(start&&start.id===e.pointerId){let dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.hypot(dx,dy)>8){wasDragged=true;try{viewport.setPointerCapture(e.pointerId)}catch{}tx=start.tx+dx;ty=start.ty+dy;apply();e.preventDefault()}}});
 const end=e=>{pointers.delete(e.pointerId);start=null;pinch=null;if(wasDragged)setTimeout(()=>wasDragged=false,200)};viewport.addEventListener('pointerup',end);viewport.addEventListener('pointercancel',end);viewport.addEventListener('wheel',e=>{e.preventDefault();const r=viewport.getBoundingClientRect();zoomTo(scale*Math.exp(-e.deltaY*.0015),e.clientX-r.left,e.clientY-r.top)},{passive:false});
 resizeObserver=new ResizeObserver(()=>{if(dialog.open)fitMap(true)});resizeObserver.observe(viewport);
}
function open(){if(!safe())return;if(!dialog)build();refreshLocks();if(!dialog.open){dialog.showModal();requestAnimationFrame(()=>{fitMap(true);miniStart()})}}
function initialize(){
 if(storyMode){
  // The map has a dedicated, separately laid-out button. Chapters remain chapters.
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&dialog?.open)refreshLocks()});window.addEventListener('storage',()=>{if(dialog?.open)refreshLocks()});
 }
 mapLaunch=b('',open,'castleMapLaunchR46');mapLaunch.id='castleMapButtonR46';mapLaunch.setAttribute('aria-label','Карта замка');mapLaunch.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 26V9l9-4 5 5 8-4v18l-8 4-6-4-8 2Z" fill="#f3d9ad" stroke="#996b80" stroke-width="1.6" stroke-linejoin="round"/><path d="M13 5v19m6-14v18" stroke="#b48b6e" stroke-width="1.4"/><path d="m8 16 6-2 5 7 6-5" fill="none" stroke="#bb6e8a" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 3"/></svg><span>Карта</span>';document.body.append(mapLaunch);
 const ensure=()=>{try{const hide=visiting()||!stage.isConnected||!document.getElementById('shade')?.hidden||stage.hasAttribute('data-bath-private');if(mapLaunch.hidden!==hide)mapLaunch.hidden=hide;}catch{}clearTimeout(showTimer);if(!storyMode&&!sessionStorage.getItem('castle-map-seen-r46')&&stage?.dataset?.room&&window.CastleLoading?.isReady?.()&&safe()){showTimer=setTimeout(()=>{if(safe()&&!sessionStorage.getItem('castle-map-seen-r46')){sessionStorage.setItem('castle-map-seen-r46','1');open()}},180)}};
 const observer=new MutationObserver(ensure);observer.observe(stage,{attributes:true,attributeFilter:['data-room','data-bath-private']});const shadeEl=document.getElementById('shade');if(shadeEl)observer.observe(shadeEl,{attributes:true,attributeFilter:['hidden']});observer.observe(document.body,{attributes:true,attributeFilter:['data-visiting']});let timer=0;if(!storyMode)timer=setInterval(()=>{ensure();if(sessionStorage.getItem('castle-map-seen-r46'))clearInterval(timer)},450);ensure();
 // Map only blocks input while its own modal is open. No mutation to game saves.
}
window.CastleMapR46=Object.freeze({open,close,rooms:availableLocations().map(x=>({id:x.id,name:x.name})),go,miniPets:()=>[...miniMarkers].map(([id,m])=>({id,room:m.loc}))});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialize,{once:true});else initialize();
})();
