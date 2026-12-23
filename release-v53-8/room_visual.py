from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b,1)
css="""<style id="castleRoomVisualContinuityV538">
#stage>.roomVisualCarry{position:absolute;inset:0;display:block;overflow:hidden;border-radius:inherit;z-index:0;pointer-events:none;user-select:none;}
#stage>.roomVisualCarry>img,#stage>.roomVisualCarry>svg{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none;}
#stage>.art>.roomVisualFallback{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;}
</style>"""
repl("</head>",css+"</head>")
repl('function stageArt(e){const t=BUILTIN.paint?.rooms[e];return t?.url?paintedImage(t.url,"paintBackdrop"):null}',
'''function stageArt(e){const scene=generatedScenery(e,displayCastleTheme()),t=scene||BUILTIN.paint?.rooms[e];if(!t?.url)return null;const img=paintedImage(t.url,"paintBackdrop");img.decoding="sync";img.fetchPriority="high";return img}''')
repl('if(url){backdrop.src=url;backdrop.dataset.generatedScenery=after;}',
'''if(url){if(backdrop.getAttribute('src')!==artURL(url))backdrop.src=artURL(url);backdrop.dataset.generatedScenery=after;}''')
js=r"""
// ROOM_VISUAL_CONTINUITY_V538: retain only the last *decoded* artwork, not old entities or hitboxes.
let roomVisualCarry=null,roomVisualGeneration=0,roomVisualCancel=null,roomVisualWarmTimer=0,roomVisualWarmImage=null;
const roomVisualWarmed=new Set();
function roomVisualRelease(){
 const old=roomVisualCarry;roomVisualCarry=null;
 if(old){old.node.remove();if(old.ownedURL)URL.revokeObjectURL(old.ownedURL);}
}
function roomVisualCapture(){
 roomVisualGeneration++;roomVisualCancel?.();roomVisualCancel=null;
 clearTimeout(roomVisualWarmTimer);
 const art=stage.querySelector(':scope > .art');
 const image=art?.querySelector(':scope > img.paintBackdrop,:scope > img.custom');
 const vector=(!image&&art?.querySelector(':scope > svg'))||art?.querySelector(':scope > .roomVisualFallback > svg');
 const old=(image?.complete&&image.naturalWidth>0)?image:vector;
 if(!old)return; // A rapid second transition keeps the last usable room image.
 const computed=getComputedStyle(old),fit=computed.objectFit,filter=computed.filter;
 const src=image?.getAttribute('src'),ownedURL=src&&picURLs.includes(src)?src:null;
 roomVisualRelease();
 const box=el('div','roomVisualCarry');box.setAttribute('aria-hidden','true');
 old.removeAttribute('id');old.setAttribute('class','roomVisualCarryImage');
 old.style.cssText='';old.style.objectFit=fit||'fill';old.style.filter=filter||'none';
 box.append(old);roomVisualCarry={node:box,ownedURL};
}
function roomVisualPutCarry(){if(roomVisualCarry)stage.prepend(roomVisualCarry.node);}
function roomVisualWarmNext(token){
 clearTimeout(roomVisualWarmTimer);
 if(document.hidden||navigator.connection?.saveData||/^(slow-)?2g$/.test(navigator.connection?.effectiveType||''))return;
 roomVisualWarmTimer=setTimeout(()=>{
  if(token!==roomVisualGeneration||document.hidden||roomVisualWarmImage||rooms.length<2)return;
  const i=rooms.findIndex(x=>x.id===room.id),next=rooms[(i+1+rooms.length)%rooms.length];
  if(!next||next.id===room.id||pictures.some(x=>x.id==='room:'+next.id&&x.blob?.size))return;
  const url=generatedScenery(next.id,displayCastleTheme())?.url||BUILTIN.paint?.rooms[next.id]?.url;
  if(!url||roomVisualWarmed.has(url))return;
  const img=new Image();roomVisualWarmImage=img;roomVisualWarmed.add(url);
  const done=ok=>{if(roomVisualWarmImage===img)roomVisualWarmImage=null;if(!ok)roomVisualWarmed.delete(url);};
  img.onload=()=>done(true);img.onerror=()=>done(false);img.decoding='async';img.fetchPriority='low';img.src=artURL(url);
 },650);
}
function roomVisualPrepareTravel(target,commit){
 // Network visits can depend on immediate room state; leave their existing path unchanged.
 if(visit||visiting()||document.hidden||!stage.querySelector(':scope > .art'))return commit();
 const startRoom=room.id;
 const stillLoading=[];
 try{
 const paint=BUILTIN.paint,theme=displayCastleTheme(),variants=effectiveFurnitureChoices();
 const urls=new Set(),add=url=>{if(typeof url==='string'&&/^(?:\.\/)?assets\//.test(url))urls.add(url);};
 if(!pictures.some(x=>x.id==='room:'+target.id&&x.blob?.size))add(generatedScenery(target.id,theme)?.url||paint.rooms[target.id]?.url);
 const outfit=dressingOutfit(),hero=wearAssets(outfit.id)?.idle||paint.hero?.idle;
 add(hero?.url);
 for(const pet of pets)if(pet.room===target.id)add(castlePetFrames(pet)?.idle?.url);
 function addProp(key,source=null){
  key=key==='kettle'?'teapot':key==='swing'?'swingFrame':key;
  const url=source||paint.props[key]?.url;if(!url)return;
  const k=furnitureAssetKey(url),v=k&&variants[furnitureGroup(k)];
  if(v&&k){
    if(k==='table'&&target.id==='kitchen')add('./assets/royal-dining-table-'+v+'.webp');
    else add(furnitureArtwork[/^storybed[0-2]$/.test(k)?'petbed':k]?.[String(v)]||url);
  }else add(url);
 }
 for(const spec of target.props||[])if(Array.isArray(spec)){
  const key=spec[0];
  if(paint.rooms[target.id]&&(target.id==='courtyard'&&['castle','tree','flowers','bridge','birdhouse'].includes(key)||target.id==='home'&&['castle','tree','clouds','flowers'].includes(key)))continue;
  addProp(key);
 }
 if(target.id==='courtyard'){addProp('swingRopes');}
 if(target.id==='kitchen'){addProp('chair');add(cabinetServiceURL('closed'));}
 if(target.id==='bathroom')for(const k of ['heroCab','petCab','petTub'])add(paint.care?.[k]?.url);
 if(target.id==='living'){add(paint.story?.vase?.url);for(let i=0;i<3;i++)addProp('storybed'+i,paint.story?.['bed'+i]?.url);for(const row of ownedFurniture)addProp(row.prop);}
 if(target.id==='bedroom'){addProp('dreamBed');addProp('cloudNest');}
 if(target.id==='pillows')for(let i=0;i<3;i++)add(paint.playCorners?.['cushion'+i]?.url);
 let n=0;
 for(const url of [...urls].slice(0,16)){
  const img=new Image();img.decoding='async';img.fetchPriority=n++?'auto':'high';img.src=artURL(url);
  if(img.complete&&img.naturalWidth>0)continue;
  stillLoading.push(new Promise(resolve=>{
   let done=false;
   const complete=()=>{if(done)return;done=true;img.onload=img.onerror=null;resolve();};
   img.onerror=complete;
   img.onload=()=>typeof img.decode==='function'?img.decode().then(complete,complete):complete();
   if(img.complete){if(img.naturalWidth&&typeof img.decode==='function')img.decode().then(complete,complete);else complete();}
  }));
 }
 }catch{return commit();}
 if(!stillLoading.length)return commit();
 roomTransition=true;let done=false,timer=0;
 const finish=()=>{if(done)return;done=true;clearTimeout(timer);if(room.id!==startRoom){roomTransition=false;return;}commit();};
 timer=setTimeout(finish,1250);
 Promise.allSettled(stillLoading).then(finish);
}
function roomVisualFinish(){
 const token=roomVisualGeneration;
 queueMicrotask(()=>{
  if(token!==roomVisualGeneration)return;
  const art=stage.querySelector(':scope > .art');
  const img=art?.querySelector(':scope > img.paintBackdrop,:scope > img.custom');
  if(!img){roomVisualRelease();roomVisualWarmNext(token);return;}
  let finished=false,timer=0,fallback=null;
  const valid=()=>!finished&&token===roomVisualGeneration&&img.isConnected;
  const cancel=()=>{
   clearTimeout(timer);img.removeEventListener('load',ready);img.removeEventListener('error',failed);
   finished=true;
  };
  roomVisualCancel=cancel;
  function showFallback(){
   if(!valid())return;
   if(img.complete&&img.naturalWidth>0){ready();return;}
   if(!fallback){fallback=el('span','roomVisualFallback');fallback.setAttribute('aria-hidden','true');fallback.innerHTML=illustratedRoom(room.theme||room.id);art.prepend(fallback);}
   roomVisualRelease(); // current-room vector scene remains playable if a file fails
  }
  function failed(){if(valid())showFallback();}
  function ready(){
   if(!valid()||!img.complete||!img.naturalWidth)return;
   const source=img.getAttribute('src');
   const reveal=()=>requestAnimationFrame(()=>{
    if(!valid()||img.getAttribute('src')!==source||!img.naturalWidth)return;
    cancel();fallback?.remove();roomVisualRelease();roomVisualWarmNext(token);
   });
   if(typeof img.decode==='function'){img.decode().then(reveal,()=>{if(img.complete&&img.naturalWidth)reveal();});}
   else reveal();
  }
  img.addEventListener('load',ready);img.addEventListener('error',failed);
  timer=setTimeout(showFallback,10000);
  if(img.complete){if(img.naturalWidth)ready();else showFallback();}
 });
}
"""
repl("function paint(){",js+"\nfunction paint(){")
repl('artElements.clear(),stage.replaceChildren(),stage.removeAttribute("data-bath-private");for(const e of picURLs)URL.revokeObjectURL(e);',
'''artElements.clear(),roomVisualCapture(),stage.replaceChildren(),roomVisualPutCarry(),stage.removeAttribute("data-bath-private");for(const e of picURLs)if(e!==roomVisualCarry?.ownedURL)URL.revokeObjectURL(e);''')
repl('refreshGlobalSky(),markDirt(),animate(e,"fade",380),speakerIcon(),runLife()',
'''refreshGlobalSky(),markDirt(),speakerIcon(),runLife(),roomVisualFinish()''')
repl('a=()=>{roomTransition=!1,room=e,visiting()&&"host"!==visit.self.role||putJSON("room",room.id),paint(),visitAfterPaint(),stat(room.title)};',
'''a=()=>roomVisualPrepareTravel(e,()=>{roomTransition=!1,room=e,visiting()&&"host"!==visit.self.role||putJSON("room",room.id),paint(),visitAfterPaint(),stat(room.title)});''')
p.write_text(s)
print('Room visual continuity installed')
