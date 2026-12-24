from pathlib import Path
import sys
root=Path(sys.argv[1]); f=root/'game.html'; s=f.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:140],s.count(a));s=s.replace(a,b,1)
def section(a,b,c):
 global s
 i=s.index(a);j=s.index(b,i);s=s[:i]+c+s[j:]
section('function bellMenu(){','let buying=!1;',r'''/* PET_BELL_PLAYROOM_REST_V551 */
function clearPetAssignments(ids,bed=bedtime()){
 for(const k of Object.keys(bed.pets))if(ids.has(bed.pets[k]))delete bed.pets[k];
 bed.yard=bed.yard.filter(id=>!ids.has(id));
 bed.yardAwake=[...new Set([...bed.yardAwake,...ids])];writeBedtime(bed);
 for(const key of ['kitchenSeats','storyLoungers']){
  const seats=json(key,{})||{};let changed=false;
  for(const k of Object.keys(seats))if(ids.has(seats[k])){delete seats[k];changed=true}
  if(changed)putJSON(key,seats);
 }
}
async function callCastlePets(list,target){
 if(calling||roomTransition||visiting()||!rooms.some(r=>r.id===target)||room.id!==target||target==='bathroom'&&actionState?.inBath)return;
 calling=true;
 try{
  const fresh=(await db('pets','getAll'))||[], byId=new Map(fresh.map(p=>[p.id,p]));
  const recruited=list.map(p=>byId.get(p.id)||p), ids=new Set(recruited.map(p=>p.id));
  if(!ids.size)return;
  // An explicit bell request wakes even sleeping pets, freeing reserved furniture first.
  for(const p of recruited){const next={...p,room:target};delete next.position;delete next.bellySpot;
   if(next.bellySleep){next.bellySleep=false;next.mealCount=0;next.mealAt=0;}
   await db('pets','put',next);
  }
  clearPetAssignments(ids);closePanel();await loadWorld();
  if(recruited.length===1)petGreetingSound(recruited[0],false);else tone('hello');
  for(const p of recruited){const n=artElements.get('pet:'+p.id);if(n){animate(n,'bounce',650);if(recruited.length<3)fromNode(n,'heart')}}
  const arrived=recruited.filter(p=>actors.get(p.id)?.node?.isConnected).length;
  if(arrived!==recruited.length)stat('Пришли: '+arrived+' из '+recruited.length);else stat(recruited.length===1?'Питомец пришёл!':'Все питомцы пришли!');
 }catch{stat('Не удалось позвать питомцев. Попробуй ещё раз.')}finally{calling=false}
}
function bellMenu(){
 if(calling||roomTransition||visiting())return;
 if(room.id==='bathroom'&&actionState?.inBath){stat('Сначала выйди из ванны');return void tone('tap')}
 openPanel('bell','Позвать питомцев');const target=room.id,list=[...pets],g=choices();
 const all=choice(g,'Позвать всех · '+list.length,icon('all'),()=>callCastlePets(list,target));all.classList.add('bellCallAll');const count=el('small');count.textContent='Все · '+list.length;all.append(count);
 for(const p of list){const tile=choice(g,word(p.id),pickerPet(p),()=>callCastlePets([p],target));
  tile.setAttribute('aria-current',String(p.room===target&&!petIsSleeping(p.id)&&!p.bellySleep));
  if(petIsSleeping(p.id)||p.bellySleep){const badge=el('small');badge.textContent='🌙';tile.append(badge)}
 }
}
''')
# Keep old saved overflow (yard key) compatible; represent its physical location as playroom when unlocked.
replace('"courtyard"===room.id&&mountYardSleepers(),refreshGlobalSky()', '(room.id===overflowRestRoom()||room.id==="pillows")&&mountYardSleepers(),refreshGlobalSky()')
section('function settleOverflow(){','const apertures=',r'''function overflowRestRoom(){return window.CastleStory?.opened?.().includes('pillows')?'pillows':'courtyard'}
function settleOverflow(){
 if(visiting()||overflowRestRoom()!=='pillows'||!window.CastleNeeds)return false;
 const bed=bedtime(),assigned=new Set(Object.values(bed.pets));
 if(assigned.size<nestPoints.length)return false;
 let changed=false;
 for(const p of pets){
  if(assigned.has(p.id)||bed.yard.includes(p.id)||p.bellySleep||seatedInKitchen(p.id)||window.CastleNeeds.request(p.id)!=='sleep')continue;
  const a=actors.get(p.id);if(a?.node?.matches('.held,.inPetTub,.trueSeat,.onStoryBed'))continue;
  bed.yard.push(p.id);bed.yardAwake=bed.yardAwake.filter(id=>id!==p.id);changed=true;
 }
 if(changed){writeBedtime(bed);for(const id of bed.yard)window.CastleNeeds.care(id,'sleep')}
 return changed;
}
function playRestPoints(count){const per=count<=4?count:Math.ceil(count/2),out=[];
 for(let i=0;i<count;i++){const row=Math.floor(i/per),col=i%per;out.push([34+(per===1?23:53*col/(per-1)),65+row*10]);}return out;
}
function mountYardSleepers(){
 const bed=bedtime(),list=bed.yard.filter(id=>pets.some(p=>p.id===id));
 if(room.id==='pillows'){
  const count=Math.max(4,list.length),points=playRestPoints(count),width=Math.min(15,55/Math.max(4,Math.ceil(count/2)));
  points.forEach(([x,y],i)=>{
   const src=makeBedGraphic('cloudNest'),nest=makeEntity('petbed','play-rest:'+i,x,y,12,src.ar,src.markup,'playRestNest');
   nest.dataset.playRestSlot=String(i);nest.style.setProperty('--playNestWidth',width+'%');nest.setAttribute('aria-label',list[i]?'Лежанка: '+word(list[i]):'Свободная лежанка '+(i+1));
   const p=pets.find(p=>p.id===list[i]);if(!p)return;
   const art=castlePetFrames(p)?.nap||castlePetFrames(p)?.idle;
   const sleeper=makeEntity(p.id,'yardSleep:'+p.id,x,y-1.6,8,paintedRatio(art,1.56),art?.url?paintedImage(art.url,'sleepFigure'):petArt(p),'yardSleeper sleepActor sleepPet playRestSleeper');
   sleeper.dataset.yardPet=p.id;sleeper.setAttribute('aria-label','Разбудить: '+word(p.id));sleeper.style.setProperty('--dreamHeight','8%');sleeper.style.setProperty('--dreamWidth',Math.min(13,width*.77)+'%');
   const z=el('span','playRestDream');z.textContent='z z';z.setAttribute('aria-hidden','true');sleeper.append(z);
  });return;
 }
 // Before the story opens the playroom, old saved sleepers remain reachable outdoors.
 if(room.id!=='courtyard')return;
 list.forEach((id,i)=>{const p=pets.find(p=>p.id===id),a=castlePetFrames(p)?.nap||castlePetFrames(p)?.idle,[x,y]=[11+i%5*19,86-Math.floor(i/5)%3*8],n=makeEntity(id,'yardSleep:'+id,x,y,13,paintedRatio(a,1.56),a?.url?paintedImage(a.url,'sleepFigure'):petArt(p),'yardSleeper sleepActor sleepPet');n.dataset.yardPet=id;n.setAttribute('aria-label','Разбудить: '+word(id));n.style.setProperty('--dreamHeight','13%');n.style.setProperty('--dreamWidth','17%')});
}
async function wakeYardSleeper(id){if(calling||visiting())return;const bed=bedtime();if(!bed.yard.includes(id))return;
 calling=true;try{const p=await db('pets','get',id);if(!p)return;const next={...p,room:overflowRestRoom()};delete next.position;await db('pets','put',next);bed.yard=bed.yard.filter(x=>x!==id);bed.yardAwake=[...new Set([...bed.yardAwake,id])];writeBedtime(bed);await loadWorld();tone('hello')}catch{stat('Не удалось разбудить питомца')}finally{calling=false}}
function playRestChoose(index){const bed=bedtime();if(bed.yard[index])return void wakeYardSleeper(bed.yard[index]);
 openPanel('playRest','Кого уложить спать?');const g=choices();for(const p of pets.filter(p=>!petIsSleeping(p.id)&&!p.bellySleep))choice(g,word(p.id),pickerPet(p),async()=>{
  if(calling||room.id!=='pillows')return;calling=true;try{const next={...(await db('pets','get',p.id)||p),room:'pillows'};delete next.position;await db('pets','put',next);const b=bedtime();clearPetAssignments(new Set([p.id]),b);b.yard.push(p.id);writeBedtime(b);window.CastleNeeds?.care(p.id,'sleep');closePanel();await loadWorld();tone('petbed')}catch{stat('Не удалось уложить питомца')}finally{calling=false}
 });
}
// Requests to sleep are checked quietly; do not interrupt a dance, meal or active gesture.
setInterval(()=>{
 if(document.hidden||visiting()||calling||!shade.hidden||roomTransition||foodDrag||careGesture||move?.active||toyRoom?.circle||toyRoom?.reading||pillowRoom?.flight||partyData||actionState?.inBath||actionState?.carePet||actionState?.bedBusy||girl?.classList.contains('walking'))return;
 if(settleOverflow())paint();
},4500);
''')
# The previous playroom spawn line at y=64 would sit inside new beds. Keep awake pets on the floor in front of sleeping nook.
replace('if("pillows"===room.id)return[22+e%5*14,64+3*Math.floor(e/5)];','if("pillows"===room.id)return[14+e%5*18,78+Math.min(11,8*Math.floor(e/5))];')
replace('"pillows"===room.id?71:91','"pillows"===room.id?84:91')
# Viewports use the existing visual assets; keep beds behind the central jumping/playing zone.
replace('const location=assigned?\'bedroom\':yardSleep?\'courtyard\':p.room||\'courtyard\';',"const location=assigned?'bedroom':yardSleep?overflowRestRoom():p.room||'courtyard';")
replace("return {room:'courtyard',slot:'yard'};}\nfunction readStory", "return {room:overflowRestRoom(),slot:'yard'};}\nfunction readStory")
replace('if(bedroomOpen&&!resident){for(let i=0;i<nestCount;i++)','if(bedroomOpen){for(let i=0;i<nestCount;i++)')
# Don't silently block the pet resident category in the feature designed to call them.
replace('if(courtyardResidents.has(e)&&!["courtyard","kitchen"].includes(t))throw Error("Этого питомца можно позвать во двор или на кухню.");','')
replace("(!courtyardResidents.has(p.id)||['courtyard','kitchen'].includes(target))&&rooms.some(r=>r.id===target)","rooms.some(r=>r.id===target)")
# Legacy bedroom wake must not send awake pets back to the automatic overflow.
replace('delete t.pets[e],t.yardAwake=[],writeBedtime(t)', 'delete t.pets[e],t.yardAwake=[...new Set([...t.yardAwake,o])],writeBedtime(t)')
# Handle bed taps using the same game gesture dispatcher; education mode speaks "лежанка".
replace('if("wardrobe"===room.id)return;if(visitReceivePlay(e))return;', 'if(!visiting()&&room.id==="pillows"&&e?.dataset?.playRestSlot!==undefined&&!toyRoom?.circle&&!pillowRoom?.flight)return void playRestChoose(+e.dataset.playRestSlot);if("wardrobe"===room.id)return;if(visitReceivePlay(e))return;')
# No random hunger or cheer is added; sleeping pose uses existing silent breathing.
style='''<style id="petBellPlayroomRestV551">
#stage[data-room=pillows] .playRestNest{width:var(--playNestWidth,17%)!important;height:12%!important;max-width:var(--playNestWidth,17%)!important;max-height:12%!important;z-index:72!important;aspect-ratio:auto!important}
#stage[data-room=pillows] .playRestNest .piece{filter:drop-shadow(0 3px 4px #61445745)}
#stage[data-room=pillows] .playRestSleeper{z-index:73!important;animation:none}
#stage[data-room=pillows] .playRestSleeper .piece{animation:none}
.playRestDream{position:absolute;right:4%;top:0;color:#7a6096;font-size:clamp(9px,1.8vmin,16px);font-weight:bold;filter:drop-shadow(0 0 3px #fff);animation:littleSleep 3.4s ease-in-out infinite;pointer-events:none}
@media(prefers-reduced-motion:reduce){.playRestDream{animation:none}}
</style>'''
replace('</body></html>',style+'\n</body></html>')
f.write_text(s)
