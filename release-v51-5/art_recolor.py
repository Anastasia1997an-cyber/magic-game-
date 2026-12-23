#!/usr/bin/env python3
"""Repair repeated touches and resilient collaboration in art studio."""
from pathlib import Path
import sys
p=Path(sys.argv[1])
s=p.read_text()
def replace(a,b):
 global s
 n=s.count(a)
 if n!=1: raise RuntimeError(f'Expected exactly one occurrence, got {n}: {a[:100]}')
 s=s.replace(a,b)
# Never briefly display a solo next-sheet control while a network edit is being sent.
replace("n.hidden=!art||pos<0||pos+1>=seq.length;","n.hidden=!!artVisit||!art||pos<0||pos+1>=seq.length;")
# A deliberate one-shot eyedropper keeps sampling accessible during a timed game
# while every touch/long touch otherwise applies the selected pigment, including
# previously painted regions.
replace('<button id="moreColors" aria-expanded="false"','<button id="visitColorPick" type="button" aria-pressed="false" hidden>Пипетка</button><button id="moreColors" aria-expanded="false"')
replace("function sampleArtColor(p){","""let visitColorPick=false;
function setVisitColorPick(on){visitColorPick=!!on;$('visitColorPick').setAttribute('aria-pressed',String(visitColorPick));}
$('visitColorPick').onclick=()=>{if(!artVisit||artVisit.locked)return;cancelArtGesture();setVisitColorPick(!visitColorPick);$('status').textContent=visitColorPick?'Коснись раскрашенной детали, чтобы взять цвет.':'Снова можно раскрашивать.';};
function exactArtTarget(p){
 const hit=document.elementFromPoint(...p)?.closest?.('#board [data-part]');
 if(hit&&art?.paint[+hit.dataset.part]===hit)return hit;
 // WebKit can report the SVG/pattern or overlay instead of its owning path.
 // Test actual SVG geometry only as a fallback; never choose a nearby cell.
 const svg=art?.svg;
 if(!svg||!pointOnArt(...p))return null;
 const pt=svg.createSVGPoint();pt.x=p[0];pt.y=p[1];
 for(let i=art.paint.length-1;i>=0;i--){
  const part=art.paint[i];if(part.dataset.part==null)continue;
  const r=part.getBoundingClientRect();if(p[0]<r.left||p[0]>r.right||p[1]<r.top||p[1]>r.bottom)continue;
  try{const m=part.getScreenCTM();if(m&&part.isPointInFill?.(pt.matrixTransform(m.inverse())))return part;}catch{}
 }
 return null;
}
function sampleArtColor(p){""")
replace("const hit=document.elementFromPoint(...p)?.closest?.('#board [data-part]');\n  if(hit){const entry=clean(st[hit.dataset.part]);","const hit=exactArtTarget(p);\n  if(hit){const entry=clean(st[hit.dataset.part]);")
replace("if(!erase&&!zoomArmed&&effect!=='starStamp'&&!overlay&&(!isDraw()||bucket))ArtColorHold.watch(g,e,sampleArtColor);","if(!artVisit&&!erase&&!zoomArmed&&effect!=='starStamp'&&!overlay&&(!isDraw()||bucket))ArtColorHold.watch(g,e,sampleArtColor);")
replace("if(valid&&pickArtColor(ArtColorHold.pickup(s,e,p))){","if(valid&&artVisit&&visitColorPick){const sampled=sampleArtColor(p);if(pickArtColor(sampled))setVisitColorPick(false);else $('status').textContent='Коснись детали, которая уже раскрашена.';return;}\n if(valid&&!artVisit&&pickArtColor(ArtColorHold.pickup(s,e,p))){")
replace("""const target=document.elementFromPoint(...p)?.closest?.('#board [data-part]');
   const i=target?.dataset?.part;
   apply(i!=null&&art?.paint[+i]===target?target:null,p);""","apply(exactArtTarget(p),p);")
replace("artVisit={onPaint:options.onPaint,onLeave:options.onLeave,locked:false};","artVisit={onPaint:options.onPaint,onLeave:options.onLeave,locked:false};\n  setVisitColorPick(false);$('visitColorPick').hidden=false;")
replace("artVisit.locked=locked;\n  for(const p of art.paint)","artVisit.locked=locked;\n  if(locked)setVisitColorPick(false);$('visitColorPick').disabled=locked;\n  for(const p of art.paint)")
replace("cancelArtGesture();current=null;artVisit=null;erase=false;st={};","cancelArtGesture();current=null;artVisit=null;erase=false;st={};setVisitColorPick(false);$('visitColorPick').hidden=true;$('visitColorPick').disabled=false;")
replace("function addFx([k,t,ch]){\n const b=btn(t,()=>{effect=k;","function addFx([k,t,ch]){\n const b=btn(t,()=>{cancelArtGesture();if(artVisit)setVisitColorPick(false);effect=k;")
replace("color=c;erase=false;selectPaint();});b.dataset.color=c;","color=c;erase=false;if(artVisit)setVisitColorPick(false);selectPaint();});b.dataset.color=c;")
replace("color=e.target.value;erase=false;selectPaint();}};$('palette').append(custom);","color=e.target.value;erase=false;if(artVisit)setVisitColorPick(false);selectPaint();}};$('palette').append(custom);")
replace("const b=btn(title,()=>{paintTab=id;effect=chosenFx[id];","const b=btn(title,()=>{if(artVisit)setVisitColorPick(false);paintTab=id;effect=chosenFx[id];")
replace("$('erase').onclick=()=>{erase=!erase;","$('erase').onclick=()=>{if(artVisit)setVisitColorPick(false);erase=!erase;")
# Ensure the first response cannot replace a newer pending repaint of that region,
# and preserve pending edits on transient network failures including retryable 429.
replace("pending=new Map(),flushing=null,liveStamp=0","pending=new Map(),flushing=null,flushRetry=0,liveStamp=0")
replace("++opEpoch;pending.set(part,val);if(!flushing)flushing=flush().finally(()=>{flushing=null;schedule(180);});","++opEpoch;pending.set(part,val);startFlush();")
replace("""async function flush(){
 const id=round?.id;
 while(pass&&round?.id===id&&pending.size&&!round.revealed){
  const [region,entry]=pending.entries().next().value;
  try{
   const a=await request('artFill',{round:id,region,entry});
   if(pending.get(region)===entry)pending.delete(region);
   absorb(a);
  }catch(e){
   if([401,410].includes(e.status)){invalid();return;}
   // Do not loop rapidly during connection loss; restore authoritative colors.
   network=words(e);pending.clear();if(applicable())E.apply(round.board);paint();return;
  }
 }
}""","""function startFlush(){
 if(flushing||!pending.size||!pass||!round||round.revealed||remaining()===0)return;
 clearTimeout(flushRetry);flushRetry=0;
 flushing=flush().finally(()=>{
  flushing=null;schedule(180);
  if(pending.size&&pass&&round&&!round.revealed&&remaining()!==0)flushRetry=setTimeout(startFlush,850);
 });
}
async function flush(){
 const id=round?.id;let failures=0;
 while(pass&&round?.id===id&&pending.size&&!round.revealed){
  if(remaining()===0){schedule(20);return;}
  const [region,entry]=pending.entries().next().value;
  try{
   const a=await request('artFill',{round:id,region,entry});
   if(round?.id!==id)return;
   if(pending.get(region)===entry)pending.delete(region);
   failures=0;network='';absorb(a);
  }catch(e){
   if(round?.id!==id)return;
   if([401,404,410].includes(e.status)){invalid();return;}
   if([400,403].includes(e.status)){
    // Invalid material/permission: discard only this particular request,
    // never a newer edit or the other pending paints.
    if(pending.get(region)===entry)pending.delete(region);
    network=words(e);if(applicable())E.apply(boardWithPending());paint();continue;
   }
   network='Сохраняем новые цвета. Восстанавливаем связь…';paint();
   if(e.status===409){
    try{const a=await request('artLobby');absorb(a);}catch{}
    if(!pass||round?.id!==id||round.revealed||ownReady())return;
   }
   if(++failures>=3)return;
   await new Promise(resolve=>setTimeout(resolve,Math.min(1600,350*2**failures)));
  }
 }
}""")
# Finish only after already-queued paints have been transmitted. If a slow link
# persists, keep editing enabled rather than silently discard pending changes.
replace("try{await flushing;if(applicable()&&!round.revealed)await mutate('artReady',{round:round.id});}","try{await flushing;if(pending.size&&applicable()&&!round.revealed&&remaining()!==0){network='Ещё сохраняем краски. Нажми «Готово», когда связь восстановится.';startFlush();return;}if(applicable()&&!round.revealed)await mutate('artReady',{round:round.id});}")
# An ended visit must be recognisable even if the castle iframe is absent.
replace('<div id="artLobbySolo" hidden>', '<div id="artVisitBye" hidden style="text-align:center"><div aria-hidden="true" style="font-size:2rem;margin:.5rem">👋 💗 👋</div><p>До новой встречи, подружка!</p><a id="artByeReturn" href="game.html" class="artAction">Вернуться в свой замок</a></div><div id="artLobbySolo" hidden>')
replace("show('artLobbySolo',!pass);","show('artLobbySolo',!pass&&ui('artVisitBye').hidden);")
replace("network='Этот визит закончился. За новой ссылкой можно вернуться в замок.';paint();","network='Визит закончился. Спасибо, что порисовали вместе!';dialog(exhibit,false);show('artVisitBye',true);set('artLobbyTitle','До свидания!');paint();dialog(lobby,true);")
p.write_text(s)
