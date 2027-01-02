/* R53 replaces manual avatar control with autonomous play, personal space, and safe floor routes. */
(()=>{'use strict';
if(!window.CastlePlaytestR34||!window.CastleTestNavR36)return;
const ui=window.CastleLifeR39,nav=window.CastleTestNavR36,clock=()=>performance.now();
let scene='',job=null,next=clock()+6500,round=0,nanny=null,settleAt=0,trip=null,nextTrip=clock()+25000;
const lastPlayed=new Map(),lastTravel=new Map(),arrivals=new Map();let otherTrip=null,nextSpread=0;
let weatherTrip=null,weatherKind=null,weatherSince=0,nextWeather=0;
const corridor={bedroom:['wardrobe','living','nursery'],wardrobe:['bedroom','bathroom','living'],bathroom:['wardrobe','nursery','kitchen'],nursery:['bathroom','bedroom','pillows'],art:['living','sound','school'],sound:['art','school','home'],school:['sound','pillows','art'],pillows:['school','nursery','home','living'],living:['home','art','bedroom','fireplace','courtyard','wardrobe'],home:['living','kitchen','sound','pillows','courtyard'],kitchen:['home','bathroom','courtyard'],fireplace:['living','courtyard'],courtyard:['living','home','kitchen','fireplace']};
const roomy=new Set(['living','courtyard','home','pillows','fireplace']);
const nowRoom=()=>room.id;
function ready(a){
 return !!a?.node?.isConnected&&!a.p.bellySleep&&!a.p.tummySad&&!petIsSleeping(a.p.id)&&a.seat==null&&a.storyBed==null&&
 !['nap','sleep'].includes(a.state)&&!a.node.matches('.held,.full,.bellySleeping,.inPetTub,.r38Paired,.r38Laugh,.r38Embrace,.nannyPetHappy,.tummySad,[data-weather-feeling="scared"],[data-weather-feeling="cold"]');
}
function needs(a){return !!window.CastleNeeds?.request(a.p.id)||!!window.CastlePetJealousyR40?.waiting(a.p.id)}
function safe(){return !!ui?.safe()&&!document.hidden&&!roomTransition&&!window.CastlePlatformEmbedPaused?.()&&!document.querySelector('dialog[open]')&&!weatherPetMode()&&!heroWalk&&!move?.active&&!ui.isMenuOpen?.()&&!window.CastlePetJealousyR40?.busy()}
function cat(p){return p.look==='cat'||['cloud-kitten','snow-kitten'].includes(p.id)}
function incompatible(a,b){return cat(a.p)&&b.p.look==='dog'||cat(b.p)&&a.p.look==='dog'}
function busy(id){return weatherTrip?.id===id||trip?.a.p.id===id||!!job?.actors.some(a=>a.p.id===id)||!!window.CastlePetAffectionR70?.busy(id)||!!window.CastleFurnitureLifeR71?.busy(id)}
function quarreling(id){return job?.phase==='quarrel'&&busy(id)}
function directWalk(a,x,y,t=clock(),after='idle',run=false,free=false){
 const big=window.CastleAdultDragonR55?.big(a.p),extra=free&&!big?crowdBoxes(a):[];
 const route=big?window.CastleAdultDragonR55.route(a,x,y):nav.routePet(a.x,a.y,x,y,extra);
 // A crowded route may not silently snap to the nearest grid point. A
 // free actor can pick a different destination on its next natural tick.
 if(free&&route&&(Math.hypot(route.start[0]-a.x,route.start[1]-a.y)>1.1||Math.hypot(route.end[0]-x,route.end[1]-y)>1.5)){a.walking=null;setAction(a,'idle',t,1200);return false}
 if(!route||route.length<.35){a.walking=null;setAction(a,after||'idle',t,activityLength[after]||1400);return false}
 // Never commit a route that crosses occupied furniture. Every segment is checked.
 const base=nav.petMap(),m=extra.length?{...base,boxes:[...base.boxes,...extra]}:base;if(!route.segments.every(s=>nav.lineClear(m,s.a,s.b))){a.walking=null;setAction(a,'idle',t,1800);return false}
 [a.x,a.y]=route.start;at(a.node,a.x,a.y);
 const ms=run?limit(550+60*route.length,750,5000):limit(600+94*route.length,750,7500);
 a.walking={line:route,start:t,ms,after,run};faceAnimalMotion(a.node,route,walkLinePoint(route,.06)[0]-a.x,true);setAction(a,'walk',t,ms);window.CastlePetDirectionR39?.begin(a,a.walking);
 if(run)petRoutineSound(a.p.id,'run');return true;
}
// Soft personal space at floor anchors. Do not teleport an actor from an occupied point.
function floorOccupant(a){return !!a?.node?.isConnected&&a.seat==null&&a.storyBed==null&&!a.node.matches('.held,.inPetTub,.r74PairHidden,.r38Paired,.trueSeat,.seatedPet')}
function spaceRadii(a,b){
 if(!a?.node?.isConnected||!b?.node?.isConnected)return [6,4.5];
 const st=stage.getBoundingClientRect(),ar=a.node.getBoundingClientRect(),br=b.node.getBoundingClientRect();
 const dragon=window.CastleAdultDragonR55?.big(a.p)||window.CastleAdultDragonR55?.big(b.p);
 // The old tiny 0.13-height ellipse ignored a large amount of visible
 // overlap between two differently-placed tall pets. Use measured body
 // widths and deeper foot zone, reserving extra space for adult dragon.
 const gx=limit((ar.width*(dragon?.48:.43)+br.width*(dragon?.48:.43))/Math.max(1,st.width)*100,6,dragon?35:18);
 const gy=limit((ar.height*(dragon?.25:.24)+br.height*(dragon?.25:.24))/Math.max(1,st.height)*100,4.5,dragon?16:11);
 return [gx,gy];
}
function spacing(a,b,x,y,bx=b.x,by=b.y){if(!a?.node?.isConnected||!b?.node?.isConnected)return false;const [gx,gy]=spaceRadii(a,b);return Math.hypot((x-bx)/gx,(y-by)/gy)<1;}
function crowdBoxes(a){
 const boxes=[];for(const b of actors.values()){
  if(b===a||!floorOccupant(b))continue;const [gx,gy]=spaceRadii(a,b);
  for(const [x,y] of [[b.x,b.y],...(Array.isArray(b.walking?.line?.end)?[b.walking.line.end]:[])]){
   const q={l:x-gx*.72,r:x+gx*.72,t:y-gy*.68,b:y+gy*.68,tag:'pet-reserve'};
   // A pet already overlapping its neighbour can walk OUT of that area;
   // the route planner may not teleport it to a new start grid cell.
   if(a.x>=q.l&&a.x<=q.r&&a.y>=q.t&&a.y<=q.b)continue;
   boxes.push(q);
  }
 }
 return boxes;
}
function heroCrowd(a,x,y){
 if(!girl?.isConnected||heroWalk||girl.matches('.seatedPrincess,.vanitySeated,.trueSeat,.storySitting,.sleep,.bathing,.nurseryHolding,.r38Paired,.r38Embrace,.r36PetContact,.r46CozyHero,.bodyInvisible'))return false;
 const st=stage.getBoundingClientRect(),ar=a.node.getBoundingClientRect(),hr=girl.getBoundingClientRect(),gx=(hr.left+hr.width/2-st.left)/Math.max(1,st.width)*100,gy=(hr.bottom-st.top)/Math.max(1,st.height)*100;
 const big=window.CastleAdultDragonR55?.big(a.p),dx=limit((hr.width*.31+ar.width*(big?.42:.34))/Math.max(1,st.width)*100,5,big?25:15),dy=limit((hr.height*.14+ar.height*(big?.22:.18))/Math.max(1,st.height)*100,3.8,big?13:9);
 return Math.hypot((x-gx)/dx,(y-gy)/dy)<1;
}
function clearPersonal(a,x,y){return !heroCrowd(a,x,y)&&![...actors.values()].some(b=>{
 if(b===a||!floorOccupant(b))return false;
 const blocked=(bx,by)=>spacing(a,b,x,y,bx,by)||incompatible(a,b)&&Math.hypot(x-bx,y-by)<16;
 // Reserve moving pets' destinations in addition to the current foot
 // anchors so concurrent free walks do not choose the same last point.
 const end=b.walking?.line?.end;
 return blocked(b.x,b.y)||(Array.isArray(end)&&end.length===2&&blocked(end[0],end[1]));
})}
function spaceTarget(a,x,y){
 if(clearPersonal(a,x,y))return [x,y];
 const m=nav.petMap(),candidates=[];
 for(const dist of [8,12,17,24,31])for(const [dx,dy] of [[dist,0],[-dist,0],[0,dist*.55],[0,-dist*.55],[dist,dist*.45],[-dist,dist*.45],[dist,-dist*.45],[-dist,-dist*.45]]){
  const u=limit(x+dx,9,91),v=limit(y+dy,m.min,m.max);
  if(nav.clear(m,u,v)&&clearPersonal(a,u,v))candidates.push([u,v])
 }
 candidates.sort((u,v)=>Math.hypot(u[0]-x,u[1]-y)-Math.hypot(v[0]-x,v[1]-y));
 for(const q of candidates){const r=nav.routePetOnMap(m,a.x,a.y,...q);if(r?.end&&Math.hypot(r.end[0]-q[0],r.end[1]-q[1])<1.5)return q}
 return [a.x,a.y]
}
const oldWalk=animalWalk;
animalWalk=function(a,x,y,t,after,run=false){
 if(!a?.node?.isConnected||!Number.isFinite(a.x+a.y+x+y))return oldWalk(a,x,y,t,after,run);
 if(busy(a.p.id))return;
 if(job?.phase?.startsWith('groom')&&!job.actors.includes(a)&&Math.abs(x-job.pos.x)<job.pos.half+7&&Math.abs(y-job.pos.y)<8){[x,y]=[a.x,a.y]}
 const reserve=window.CastleFurnitureLifeR71?.reserved?.();if(reserve&&reserve.id!==a.p.id&&(Math.hypot(x-reserve.point[0],y-reserve.point[1])<9||reserve.seat&&Math.hypot(x-reserve.seat[0],y-reserve.seat[1])<13)){[x,y]=[a.x,a.y]}
 // A cat and a dog may live in the same courtyard, but do not pile on top of one another.
 const other=[...actors.values()].find(b=>b!==a&&ready(b)&&incompatible(a,b)&&Math.hypot(x-b.x,y-b.y)<16);
 if(other){const far=a.x<other.x?-1:1;x=limit(other.x+far*18,9,91);y=Math.max(y,other.y)}
 [x,y]=spaceTarget(a,x,y);return directWalk(a,x,y,t,after,run,true);
};
function removeMark(a){a?.node?.querySelector('.r53SocialBadge')?.remove();a?.node?.classList.remove('r53SocialPlay','r53SocialQuarrel','r53SocialWait');}
function mark(a,label,mood){
 removeMark(a);if(!a?.node?.isConnected)return;a.node.classList.add('r53Social'+mood);
 const badge=el('span','r53SocialBadge');badge.textContent=label;badge.setAttribute('role','status');a.node.append(badge);
}
function cancel(resetMood=true){
 const j=job;job=null;if(nanny){nanny.remove();nanny=null;}
 if(!j)return;
 j.art?.remove();for(const a of j.actors)a.node?.classList.remove('r74PairHidden');
 for(const a of j.actors){removeMark(a);if(resetMood)window.CastlePetLifeR38?.clearMood(a.node);
 if(a.node?.isConnected&&a.walking&&j.walks?.includes(a.walking))pauseAnimal(a.p.id);
 if(a.node?.isConnected&&ready(a))a.until=clock()+1400;}
 next=clock()+13000+Math.random()*8000;
}
function choosePair(a,b){
 const map=nav.petMap(),gap=window.CastleAdultDragonR55?.big(a.p)||window.CastleAdultDragonR55?.big(b.p)?34:['pony','horse','unicorn'].includes(a.p.look)||['pony','horse','unicorn'].includes(b.p.look)?21:15;
 const left=a.x<=b.x?a:b,right=left===a?b:a;
 const middles=[(a.x+b.x)/2,25,48,72,61];const ys=[map.max-1,Math.max(map.min+1,map.max-5)];
 for(const y of ys)for(const x of middles){
  const px=x-gap/2,qx=x+gap/2;if(!nav.clear(map,px,y)||!nav.clear(map,qx,y))continue;
  if([...actors.values()].some(o=>o!==a&&o!==b&&ready(o)&&(Math.hypot(o.x-px,o.y-y)<7||Math.hypot(o.x-qx,o.y-y)<7)))continue;
  const route=(a,x,y)=>window.CastleAdultDragonR55?.big(a.p)?window.CastleAdultDragonR55.route(a,x,y):nav.routePetOnMap(map,a.x,a.y,x,y);const r1=route(left,px,y),r2=route(right,qx,y);
  if(!r1?.end||!r2?.end||Math.hypot(r1.end[0]-px,r1.end[1]-y)>2||Math.hypot(r2.end[0]-qx,r2.end[1]-y)>2)continue;
  return {left,right,px,qx,y};
 }return null
}
// R74: the two original kittens may groom each other with a single authored
// two-body animation, after BOTH real floor walks have reached their anchors.
// Individual actors retain their identities, hitboxes, needs, and save records.
const groomFrames=['sniff','gray','white','cuddle'],groomImages=new Map();
function groomKey(a){
 const p=a?.p;if(!p||petPackThemeR18())return null;
 const k=p.id==='cloud-kitten'?'white':p.id!=='snow-kitten'&&p.look==='cat'?'gray':['horse','pony','rabbit','sheep'].includes(p.look)?p.look:null;
 const ref=k==='white'?'_cloudKitten':k==='gray'?'cat':k;
 return k&&castlePetFrames(p)===castleOrdinaryRefsR18[ref]?k:null;
}
function groomImage(k,variant='small'){const key=variant+'-'+k;if(!groomImages.has(key)){const im=new Image();const name=variant.startsWith('equine')?variant+'-'+({gray:'horse',white:'pony'}[k]||k):variant==='fluffy'?'fluffy-'+({gray:'rabbit',white:'sheep'}[k]||k):(variant==='small'?'small-':'')+k;im.src='./assets/pet-pair-r74/'+name+'.webp';groomImages.set(key,im)}return groomImages.get(key)}
function groomingPair(a,b){const k=[groomKey(a),groomKey(b)].sort().join('|');return k==='gray|white'||k==='horse|pony'||k==='rabbit|sheep'}
function warmGroom(variant='small'){return groomFrames.map(k=>groomImage(k,variant)).every(im=>im.complete&&im.naturalWidth>0)}
function pairVariant(a,b){if(!a?.node||!b?.node||!groomingPair(a,b))return null;const equine=['horse','pony'].includes(groomKey(a)),fluffy=['rabbit','sheep'].includes(groomKey(a)),first=equine?'horse':fluffy?'rabbit':'gray',second=equine?'pony':fluffy?'sheep':'white';const ratio=(groomKey(a)===first?a:b).node.getBoundingClientRect().height/(groomKey(a)===second?a:b).node.getBoundingClientRect().height;return equine?(ratio>=.80&&ratio<.99?'equine-small':ratio>=.99&&ratio<=1.32?'equine':null):fluffy?(ratio>=.69&&ratio<=1.16?'fluffy':null):ratio>=1.15&&ratio<=1.56?'small':ratio>=.85&&ratio<1.15?'same':null}
function pairFloor(a,b){
 const map=nav.petMap(),st=stage.getBoundingClientRect(),ar=a.node.getBoundingClientRect(),br=b.node.getBoundingClientRect();
 const left=a.x<=b.x?a:b,right=left===a?b:a;
 const variant=pairVariant(a,b);if(!variant||!warmGroom(variant))return null;const im=groomImage('sniff',variant),height=Math.max(ar.height,br.height)*(variant.startsWith('equine')?1.04:1.07),width=height*im.naturalWidth/im.naturalHeight;
 const gap=width*(variant.startsWith('equine')?.49:variant==='fluffy'?.52:variant==='small'?.55:.59)/st.width*100;
 const half=width*.5/st.width*100;
 if(!Number.isFinite(gap)||gap<5||gap>23)return null;
 const x0=(a.x+b.x)/2,g=girl.getBoundingClientRect(),gx=(g.left+g.width/2-st.left)/st.width*100,gy=(g.bottom-st.top)/st.height*100;
 const lo=Math.max(7,(Math.max(st.left,0)-st.left)/st.width*100+2),hi=Math.min(93,(Math.min(st.right,innerWidth)-st.left)/st.width*100-2);
 const ys=[Math.max(a.y,b.y),map.max-1,Math.max(map.min+1,map.max-5),map.min+2,Math.max(map.min+1,map.max-10)];
 for(const y of ys)for(const x of [x0,27,50,73,39,62,18,33,67,82]){
  const px=x-gap/2,qx=x+gap/2;
  if(x-half<lo||x+half>hi||![-.5,0,.5].every(n=>nav.clear(map,x+n*gap,y)))continue;
  if(Math.abs(x-gx)<half+g.width/st.width*45&&Math.abs(y-gy)<height/st.height*55+g.height/st.height*20)continue;
  if([...actors.values()].some(o=>o!==a&&o!==b&&o.node?.isConnected&&Math.abs(o.x-x)<half+o.node.getBoundingClientRect().width/st.width*45&&Math.abs(o.y-y)<height/st.height*50+o.node.getBoundingClientRect().height/st.height*20))continue;
  const r1=nav.routePet(left.x,left.y,px,y),r2=nav.routePet(right.x,right.y,qx,y);
  if(!r1?.end||!r2?.end||Math.hypot(r1.start[0]-left.x,r1.start[1]-left.y)>1.1||Math.hypot(r2.start[0]-right.x,r2.start[1]-right.y)>1.1||r1.length>52||r2.length>52||Math.hypot(r1.end[0]-px,r1.end[1]-y)>1||Math.hypot(r2.end[0]-qx,r2.end[1]-y)>1||![r1,r2].every(r=>r.segments.every(s=>nav.lineClear(map,s.a,s.b))))continue;
  return {left,right,px,qx,y,x,width:width/st.width*100,half,variant};
 }return null
}
function pairClear(j){
 const {x,y,half}=j.pos,st=stage.getBoundingClientRect(),g=girl.getBoundingClientRect(),gx=(g.left+g.width/2-st.left)/st.width*100,gy=(g.bottom-st.top)/st.height*100;
 if(Math.abs(x-gx)<half+g.width/st.width*45&&Math.abs(y-gy)<10)return false;
 return ![...actors.values()].some(o=>!j.actors.includes(o)&&o.node?.isConnected&&Math.abs(o.x-x)<half+o.node.getBoundingClientRect().width/st.width*45&&Math.abs(o.y-y)<8);
}
function startGroom(a,b){
 if(job||trip||window.CastlePetAffectionR70?.active()||window.CastleFurnitureLifeR71?.active()||!safe()||!roomy.has(nowRoom())||!ready(a)||!ready(b)||!groomingPair(a,b)||needs(a)||needs(b)||!pairVariant(a,b)||!warmGroom(pairVariant(a,b)))return false;
 const pos=pairFloor(a,b);if(!pos)return false;
 for(const p of [a,b]){pauseAnimal(p.p.id);lastPlayed.set(p.p.id,clock());}
 job={actors:[pos.left,pos.right],room:nowRoom(),phase:'groomApproach',pos,deadline:clock()+9000,walks:[]};
 directWalk(pos.left,pos.px,pos.y,clock(),'idle');directWalk(pos.right,pos.qx,pos.y,clock(),'idle');job.walks=job.actors.map(x=>x.walking).filter(Boolean);
 for(const p of job.actors)p.until=job.deadline+200;return true;
}
function showGroom(j,frame){
 if(!j.art){const im=j.art=el('img','r74PairArt');im.alt='';im.draggable=false;stage.append(im);
  const flip=groomKey(j.actors[0])===(j.pos.variant.startsWith('equine')?'horse':j.pos.variant==='fluffy'?'rabbit':'gray')?1:-1;const cx=j.pos.x-(j.pos.variant==='small'?.035*flip*j.pos.width:0);im.style.cssText='left:'+cx+'%;top:'+j.pos.y+'%;width:'+j.pos.width+'%;z-index:'+Math.max(1,Math.round(j.pos.y))+';--pairFlip:'+flip;
  for(const a of j.actors){window.CastlePetLifeR38?.clearMood(a.node);a.node.classList.add('r74PairHidden')}}
 const src=groomImage(frame,j.pos.variant).src;if(j.art.src!==src)j.art.src=src;j.art.dataset.pose=frame;
}
function canGroomPair(a){return !!groomKey(a)&&roomy.has(nowRoom())&&ready(a)&&!needs(a)&&[...actors.values()].some(b=>b!==a&&groomingPair(a,b)&&ready(b)&&!needs(b)&&pairVariant(a,b)&&warmGroom(pairVariant(a,b)))}
function requestGroom(a){const b=[...actors.values()].find(b=>b!==a&&groomingPair(a,b)&&ready(b)&&!needs(b)&&pairVariant(a,b)&&warmGroom(pairVariant(a,b)));if(b&&ready(a)&&!needs(a)){if(job&&!job.conflict)cancel();if(trip)cancelTrip();window.CastlePetAffectionR70?.stop();window.CastleFurnitureLifeR71?.stop();if(startGroom(a,b))return true;}if(a?.node?.isConnected)ui.bubble(a.node,'Поиграем чуть позже!',1800);return false}
function startPair(a,b,conflict=false){
 if(job||window.CastlePetAffectionR70?.active()||window.CastleFurnitureLifeR71?.active()||!safe()||!roomy.has(nowRoom())||!ready(a)||!ready(b)||a===b||incompatible(a,b)||needs(a)||needs(b))return false;
 const pos=choosePair(a,b);if(!pos)return false;
 lastPlayed.set(a.p.id,clock());lastPlayed.set(b.p.id,clock());
 pauseAnimal(a.p.id);pauseAnimal(b.p.id);window.CastlePetLifeR38?.prewarm();
 job={actors:[pos.left,pos.right],room:nowRoom(),phase:'approach',conflict,deadline:clock()+9000,walks:[]};
 directWalk(pos.left,pos.px,pos.y,clock(),'idle',false);directWalk(pos.right,pos.qx,pos.y,clock(),'idle',false);
 job.walks=job.actors.map(x=>x.walking).filter(Boolean);for(const x of job.actors)x.until=clock()+10000;
 return true
}
function matchFacing(a,b){window.CastlePetDirectionR39?.facePoint(a,b.x,b.y);window.CastlePetDirectionR39?.facePoint(b,a.x,a.y)}
function celebrate(){
 if(!job)return;const [a,b]=job.actors,t=clock();job.phase='friends';job.deadline=t+3300;window.CastlePetAffectionR70?.rememberPair(a.p.id,b.p.id,1);
 for(const p of [a,b]){pauseAnimal(p.p.id);p.until=t+3600;mark(p,'Снова друзья! ♡','Play');window.CastlePetLifeR38?.happy?.(p,2600);fromNode(p.node,'heart')}
 window.CastlePetVoiceR44?.play(a,'hug',null,true);
}
function reconcile(byNanny=false){
 if(!job||job.phase!=='quarrel'||!job.actors.every(ready))return false;
 closePanel();ui.closeMenu();const own=job;job.phase='reconcile';job.deadline=clock()+9500;
 const [a,b]=job.actors;
 if(byNanny){
  nanny=el('div','r53SocialNanny');const im=directImg('./assets/nanny-idle-v50.webp');im.alt='Няня Агата';nanny.append(im);stage.append(nanny);
  const x=(a.x+b.x)/2,m=nav.petMap(),target=nav.routePet(x<50?9:91,m.max-1,x,Math.max(a.y,b.y));
  const dst=target?.end||[x,Math.max(a.y,b.y)],start=clock(),duration=limit((target?.length||0)*35,700,2450);
  const node=nanny;node.classList.add('r53NannyArrival');
  const advance=()=>{if(job!==own||nanny!==node||!node.isConnected)return;const u=limit((clock()-start)/duration,0,1),pt=target?.length?walkLinePoint(target,u):dst;node.style.left=pt[0]+'%';node.style.top=pt[1]+'%';
   if(u<1)requestAnimationFrame(advance);else{node.classList.remove('r53NannyArrival');im.src='./assets/nanny-kneel-v50.webp';celebrate()}};advance();
 }else{
  const x=(a.x+b.x)/2,y=Math.max(a.y,b.y);
  const ok=ui.approach(a.node,actor=>{if(job!==own)return;animate(actor,'patting',1200);celebrate()},{gap:3,x,y});
  if(!ok){job.phase='quarrel';job.deadline=clock()+15000;return false;}
 }
 return true
}
function opened(id){try{
 // Story gate lives inside its own module; use its exported API, not the
 // private storyOpen function (undefined here in a real browser).
 const unlocked=window.CastleStory?.opened?.();
 return allRooms().some(r=>r.id===id)&&Array.isArray(unlocked)&&unlocked.includes(id);
 }catch{return false}}
function canTravel(p){try{return !!p&&opened(p.room)&&!!corridor[p.room]&&!(p.room==='courtyard'&&wetOutside())&&!window.CastleAdultDragonR55?.big(p)&&!window.CastleAdultDragonR55?.grown(p)&&!p.bellySleep&&!p.tummySad&&!(p.fullUntil>Date.now())&&!petIsSleeping(p.id)&&!window.CastleNeeds?.request(p.id)&&!window.CastlePetJealousyR40?.waiting(p.id)}catch{return false}}
function optionsFor(p,avoid){const adjacent=corridor[p.room]||[],valid=id=>id!==p.room&&id!==avoid&&!(id==='courtyard'&&wetOutside())&&opened(id)&&pets.filter(q=>q.room===id).length<(id==='fireplace'?2:5)&&!pets.some(q=>q.room===id&&incompatible({p},{p:q}));
 // Prefer an actual neighbouring room. No closed room is traversed to reach another.
 return adjacent.filter(valid).sort((a,b)=>pets.filter(q=>q.room===a).length-pets.filter(q=>q.room===b).length||Math.random()-.5);
}
function cancelTrip(){const q=trip;trip=null;if(q?.a?.node?.isConnected){removeMark(q.a);if(q.a.walking===q.walk)pauseAnimal(q.a.p.id)}nextTrip=clock()+22000+Math.random()*18000}
function startTrip(){
 if(!safe()||job||trip||otherTrip||window.CastlePetAffectionR70?.active()||window.CastleFurnitureLifeR71?.active()||!corridor[scene])return false;
 const list=[...actors.values()].filter(a=>ready(a)&&canTravel(a.p)&&!a.walking&&!needs(a)&&!petTouchR16Active.has(a.node)).sort((a,b)=>(lastTravel.get(a.p.id)||0)-(lastTravel.get(b.p.id)||0));
 // Friendly pets may go exploring even if they happen to be alone. The visible
 // departure always walks to an accessible edge of the room before saving.
 for(const a of list){const options=optionsFor(a.p);if(!options.length)continue;const target=options[0],m=nav.petMap();
  for(const x of [a.x<50?9:91,a.x<50?91:9]){const y=m.max-1,r=nav.routePet(a.x,a.y,x,y);if(!r?.length||Math.abs(r.end[0]-x)>1.5||Math.abs(r.end[1]-y)>1.5)continue;
   if(!directWalk(a,x,y,clock(),'idle'))continue;trip={a,target,from:scene,walk:a.walking,deadline:clock()+9000,at:[x,y]};mark(a,'Иду гулять','Wait');return true;}
 }return false
}
async function finishTrip(q){
 if(q.finishing)return;q.finishing=true;
 try{const a=q.a,fresh=await db('pets','get',a.p.id);if(trip!==q||!fresh||fresh.room!==q.from||room.id!==q.from||!ready(a)||!canTravel(fresh)||!optionsFor(fresh).includes(q.target)||!safe()){cancelTrip();return}
  fresh.room=q.target;delete fresh.position;await db('pets','put',fresh);Object.assign(a.p,fresh);delete a.p.position;
  const p=pets.find(p=>p.id===fresh.id);if(p){Object.assign(p,fresh);delete p.position}
  lastTravel.set(fresh.id,clock());arrivals.set(fresh.id,{target:q.target,start:clock()});
  if(a.node?.isConnected&&actors.get(a.p.id)===a){a.node.remove();actors.delete(a.p.id);if(typeof artElements!=="undefined")artElements.delete("pet:"+a.p.id);stage.toggleAttribute?.("data-crowded",actors.size>4)}
  window.CastleNeeds?.refresh();
 }catch{}finally{if(trip===q)cancelTrip()}
}
function backgroundSafe(){try{const map=document.querySelector('#castleMapDialogR46[open]');return (safe()||!!map)&&!document.hidden&&!roomTransition&&!visiting()&&!window.CastlePlatformEmbedPaused?.()&&!document.querySelector('dialog[open]:not(.castleMapDialogR46)')&&!window.CastlePetJealousyR40?.busy()&&!job&&!trip&&!window.CastleFurnitureLifeR71?.active()}catch{return false}}
function startOtherTrip(){if(otherTrip||!backgroundSafe())return false;
 const candidates=pets.filter(p=>p.room!==room.id&&canTravel(p)&&optionsFor(p,room.id).length).sort((a,b)=>(lastTravel.get(a.id)||0)-(lastTravel.get(b.id)||0));
 const p=candidates[0];if(!p)return false;
 otherTrip={id:p.id,from:p.room,target:optionsFor(p,room.id)[0],start:clock(),duration:5000};return true;
}
async function finishOther(q){if(q.finishing)return;q.finishing=true;
 try{const fresh=await db('pets','get',q.id);if(otherTrip!==q||!backgroundSafe()||!fresh||fresh.room!==q.from||room.id===q.from||room.id===q.target||!canTravel(fresh)||!optionsFor(fresh,room.id).includes(q.target))return;
  fresh.room=q.target;delete fresh.position;await db('pets','put',fresh);
  const p=pets.find(p=>p.id===q.id);if(p&&p.room===q.from){Object.assign(p,fresh);delete p.position}
  lastTravel.set(q.id,clock());arrivals.set(q.id,{target:q.target,start:clock()});window.CastleNeeds?.refresh();
 }catch{}finally{if(otherTrip===q)otherTrip=null;nextTrip=clock()+22000+Math.random()*18000;}
}
// Weather is a separate, higher-priority journey; the normal play guard
// deliberately excludes wet weather and must not trap animals outside.
function wetOutside(){try{const k=castleWeatherNow();return k==='rain'||k==='storm'?k:null}catch{return null}}
function weatherAwake(p){return !!p&&p.room==='courtyard'&&!p.bellySleep&&!p.tummySad&&!(p.fullUntil>Date.now())&&!petIsSleeping(p.id)&&!window.CastleAdultDragonR55?.grown(p)&&!window.CastleAdultDragonR55?.big(p)}
function weatherDest(p,avoid=null){
 const rooms=['living','home','kitchen','fireplace'].filter(id=>id!==avoid&&opened(id));
 const cost=id=>pets.filter(q=>q.room===id).length+12*Number(pets.some(q=>q.room===id&&incompatible({p},{p:q})));
 return rooms.sort((a,b)=>cost(a)-cost(b))[0]||null;
}
function weatherSafe(){try{return !document.hidden&&!roomTransition&&!visiting()&&!window.CastlePlatformEmbedPaused?.()&&!document.querySelector('dialog[open]')&&!weatherPetBusy()&&!window.CastlePetAffectionR70?.active()&&!window.CastleFurnitureLifeR71?.active()&&!job&&!trip&&!otherTrip}catch{return false}}
function weatherMapSafe(){try{return !document.hidden&&!visiting()&&!roomTransition&&!window.CastlePlatformEmbedPaused?.()&&!!document.querySelector('#castleMapDialogR46[open]')&&!document.querySelector('dialog[open]:not(.castleMapDialogR46)')&&!job&&!trip&&!otherTrip}catch{return false}}
function cancelWeather(stop=true){
 const q=weatherTrip;weatherTrip=null;if(q?.a){
  delete q.a.weatherEvac;removeMark(q.a);
  if(stop&&q.a.node?.isConnected&&q.a.walking===q.walk){q.a.walking=null;q.a.after=null;setAction(q.a,'idle',clock(),500)}
 }
 nextWeather=clock()+1000;
}
function startWeatherTrip(){
 if(weatherTrip||!wetOutside()||!(weatherSafe()||weatherMapSafe()))return false;
 if(room.id==='courtyard'){
  if(!weatherSafe())return false;
  const list=[...actors.values()].filter(a=>weatherAwake(a.p)&&weatherPetAwake(a)&&!a.walking&&!petTouchR16Active.has(a.node)).sort((a,b)=>a.index-b.index);
  for(const a of list){
   const target=weatherDest(a.p);if(!target)continue;const m=nav.petMap();
   for(const x of [a.x<50?9:91,a.x<50?91:9])for(const y of [m.max-1,m.max-3,m.max-5]){
    const r=nav.routePetOnMap(m,a.x,a.y,x,y);if(!r?.end||Math.hypot(r.end[0]-x,r.end[1]-y)>1.5||Math.hypot(r.start[0]-a.x,r.start[1]-a.y)>1.2)continue;
    if(!directWalk(a,x,y,clock(),'idle',true))continue;
    a.weatherEvac=true;weatherTrip={id:a.p.id,a,from:'courtyard',target,walk:a.walking,at:[x,y],start:clock(),duration:a.walking?.ms||1000,deadline:clock()+9000};
    mark(a,'Домой, в тепло!','Wait');return true;
   }
  }return false;
 }
 // A pet out of view follows the same timed room transition; map markers
 // report movement, and no departure is committed until the timer ends.
 const options=pets.filter(p=>weatherAwake(p)&&weatherDest(p)).sort((a,b)=>(lastTravel.get(a.id)||0)-(lastTravel.get(b.id)||0));
 const p=options[0];if(!p)return false;
 const target=weatherDest(p,room.id)||weatherDest(p);if(!target)return false;
 weatherTrip={id:p.id,from:'courtyard',target,start:clock(),duration:4600,deadline:clock()+9000};return true;
}
async function finishWeather(q){
 if(q.finishing)return;q.finishing=true;
 try{
  const fresh=await db('pets','get',q.id);
  if(weatherTrip!==q||!wetOutside()||!weatherAwake(fresh)||!opened(q.target)||!(weatherSafe()||weatherMapSafe()))return;
  if(q.a&&(!q.a.node?.isConnected||room.id!=='courtyard'||Math.hypot(q.a.x-q.at[0],q.a.y-q.at[1])>2))return;
  if(!q.a&&room.id==='courtyard')return;
  fresh.room=q.target;delete fresh.position;await db('pets','put',fresh);
  const p=pets.find(p=>p.id===q.id);if(p){Object.assign(p,fresh);delete p.position}
  if(q.a){Object.assign(q.a.p,fresh);delete q.a.p.position;q.a.weatherBadge?.remove();q.a.node.remove();actors.delete(q.id);if(typeof artElements!=="undefined")artElements.delete("pet:"+q.id);stage.toggleAttribute?.("data-crowded",actors.size>4)}
  lastTravel.set(q.id,clock());arrivals.set(q.id,{target:q.target,start:clock()});window.CastleNeeds?.refresh();
  if(q.target===room.id&&!q.a&&weatherSafe()&&!document.querySelector('dialog[open]')){if(typeof r108MountArrivingPet==='function')r108MountArrivingPet(p||fresh);else await loadWorld();}
 }catch{}finally{if(weatherTrip===q)cancelWeather(false)}
}
function weatherJourneys(){
 const k=wetOutside(),t=clock();
 if(k!==weatherKind){
  weatherKind=k;weatherSince=t;nextWeather=t;
  if(!k&&weatherTrip)cancelWeather();
  if(k){if(trip&&(trip.from==='courtyard'||trip.target==='courtyard'))cancelTrip();if(otherTrip&&(otherTrip.from==='courtyard'||otherTrip.target==='courtyard'))otherTrip=null;if(room.id==='courtyard'&&job)cancel();}
 }
 if(!k)return false;
 if(weatherTrip){const q=weatherTrip;if(q.finishing)return true;
  if(!(weatherSafe()||weatherMapSafe())||t>q.deadline||q.a&&(!q.a.node?.isConnected||room.id!=='courtyard'||!weatherPetAwake(q.a))||!q.a&&room.id==='courtyard'){cancelWeather();return false}
  if(q.a?!q.a.walking:t-q.start>=q.duration){if(q.a&&Math.hypot(q.a.x-q.at[0],q.a.y-q.at[1])>2)cancelWeather();else void finishWeather(q)}return true;
 }
 // First give animals time to reach the playground cover, then leave
 // by a real footpath. During severe thunder the wait is shorter.
 if(t-weatherSince>=(k==='storm'?8000:25000)&&t>=nextWeather){
  nextWeather=t+2200;if(startWeatherTrip())return true;
 }return room.id==='courtyard';
}
function routeStatus(id){const q=weatherTrip?.id===id?weatherTrip:otherTrip,t=clock();if(q?.id===id&&!q.finishing)return{phase:'depart',from:q.from,target:q.target,progress:limit((t-q.start)/q.duration,0,1)};
 const a=arrivals.get(id);if(a&&t-a.start<2200)return{phase:'arrive',target:a.target,progress:limit((t-a.start)/2200,0,1)};return null}
function tick(){
 if(scene!==nowRoom()){cancelTrip();
  scene=nowRoom();cancel();next=clock()+6200;settleAt=clock()+1000;
 }
 if(document.hidden||window.CastlePlatformEmbedPaused?.())return;
 if(weatherJourneys())return;
 if(trip){const q=trip;if(q.from!==scene||!ready(q.a)||needs(q.a)||clock()>q.deadline||!safe()){cancelTrip()}else if(!q.a.walking){if(Math.hypot(q.a.x-q.at[0],q.a.y-q.at[1])<2)void finishTrip(q);else cancelTrip()}}
 else if(otherTrip){const q=otherTrip,p=pets.find(p=>p.id===q.id);if(!backgroundSafe()||!p||p.room!==q.from||room.id===q.from||room.id===q.target||!canTravel(p)){otherTrip=null;nextTrip=clock()+12000}else if(clock()-q.start>=q.duration)void finishOther(q)}
 else if(clock()>nextTrip){nextTrip=clock()+18000;const preferMap=!!document.querySelector('#castleMapDialogR46[open]');if(!(preferMap?startOtherTrip():startTrip()))startOtherTrip()}
 for(const [id,a] of arrivals)if(clock()-a.start>2200)arrivals.delete(id);
 // Correct an inherited or dragged foot anchor only while it is a free pet.
 if(clock()>settleAt&&!roomTransition&&shade.hidden){
  settleAt=clock()+1300;const m=nav.petMap();
  for(const a of actors.values()){if(!ready(a)||a.walking||busy(a.p.id)||petTouchR16Active.has(a.node)||move?.active)continue;
   if(nav.clear(m,a.x,a.y))continue;const line=nav.routePet(a.x,a.y,a.x,a.y);if(line&&nav.clear(m,...line.start)){[a.x,a.y]=line.start;at(a.node,a.x,a.y);a.baseX=a.x;a.baseY=a.y;}}
 }
 if(!job&&!trip&&safe()&&!window.CastlePetAffectionR70?.active()&&!window.CastleFurnitureLifeR71?.active()&&clock()>nextSpread){
  nextSpread=clock()+3200;
  const occupied=[...actors.values()].filter(floorOccupant),list=occupied.filter(a=>ready(a)&&!a.walking&&!busy(a.p.id)&&!petTouchR16Active.has(a.node)).sort((a,b)=>Number(needs(a))-Number(needs(b)));
  for(const a of list){const other=occupied.find(b=>b!==a&&!b.walking&&(spacing(a,b,a.x,a.y)||incompatible(a,b)&&Math.hypot(a.x-b.x,a.y-b.y)<16)),nearHero=heroCrowd(a,a.x,a.y);if(!other&&!nearHero)continue;
   // A pet asking for care remains an obstacle, not an invisible point.
   // Move the unoccupied/less needy neighbour first, with a real safe walk.
   // Deliberate hugs and greetings are guarded by safe()/busy().
   const ox=nearHero?(parseFloat(girl.style.left)||50):other.x,oy=nearHero?a.y:other.y,side=a.x<=ox?-1:1,pt=spaceTarget(a,limit(a.x+side*12,9,91),Math.max(a.y,oy));
   if(Math.hypot(pt[0]-a.x,pt[1]-a.y)>2){directWalk(a,...pt,clock(),'idle',false,true);break;}
  }
 }
 if(job){
  const t=clock(),[a,b]=job.actors;
  if(job.room!==room.id||!job.actors.every(ready)||job.actors.some(needs)){cancel();return}
  if(job.phase==='groomApproach'||job.phase==='groomContact'){
   const j=job;if(!safe()||!pairClear(j)||!groomingPair(a,b)){cancel();return}
   if(j.phase==='groomApproach'){
    if(a.walking||b.walking){if(t>j.deadline)cancel();return}
    if(Math.hypot(a.x-j.pos.px,a.y-j.pos.y)>1.3||Math.hypot(b.x-j.pos.qx,b.y-j.pos.y)>1.3){cancel();return}
    matchFacing(a,b);j.phase='groomContact';j.started=t;j.deadline=t+4400;for(const p of [a,b]){pauseAnimal(p.p.id);p.until=j.deadline+300}
    showGroom(j,'sniff');window.CastlePetVoiceR44?.play(a,'stroke',null,true);
   }else if(t>j.deadline){window.CastlePetAffectionR70?.rememberPair(a.p.id,b.p.id,2);cancel(false);ui.bubble(a.node,'Как приятно вместе!',1500)}
   else {const u=t-j.started;showGroom(j,u<750?'sniff':u<1800?'gray':u<2550?'white':u<3600?'cuddle':'sniff');}
   return
  }
  if(job.phase==='approach'){
   if(!a.walking&&!b.walking){matchFacing(a,b);const quarrel=job.conflict;job.phase=quarrel?'quarrel':'play';job.deadline=t+(quarrel?26000:4500);
    for(const p of [a,b]){pauseAnimal(p.p.id);p.until=job.deadline;
     if(quarrel){mark(p,'Давай помиримся?','Quarrel');window.CastlePetLifeR38?.grumpy(p,3700)}
     else{mark(p,'Поиграем!','Play');window.CastlePetLifeR38?.happy?.(p,2800);fromNode(p.node,'heart')}}
    window.CastlePetVoiceR44?.play(a,quarrel?'grumpy':'tickle',null,true);
    // Real short parallel chase, then they turn towards each other again. The
    // two destinations must preserve space and both routes must be traversable.
    if(!quarrel){const owner=job;setTimeout(()=>{if(job!==owner||!safe()||!owner.actors.every(ready))return;
      const m=nav.petMap();for(const delta of [13,-13,8,-8]){const ax=a.x+delta,bx=b.x+delta;
       if(!nav.clear(m,ax,a.y)||!nav.clear(m,bx,b.y))continue;
       const ra=nav.routePet(a.x,a.y,ax,a.y),rb=nav.routePet(b.x,b.y,bx,b.y);
       if(!ra?.length||!rb?.length||Math.abs(ra.end[0]-ax)>2||Math.abs(rb.end[0]-bx)>2)continue;
       window.CastlePetLifeR38?.clearMood(a.node);window.CastlePetLifeR38?.clearMood(b.node);
       directWalk(a,ax,a.y,clock(),'idle',true);directWalk(b,bx,b.y,clock(),'idle',true);
       owner.walks=owner.actors.map(x=>x.walking).filter(Boolean);owner.phase='chase';owner.deadline=clock()+6500;break;}
     },1200)}
   }else if(t>job.deadline)cancel();
  }else if(job.phase==='chase'){if(!a.walking&&!b.walking){matchFacing(a,b);job.phase='play';job.deadline=t+2000;window.CastlePetAffectionR70?.rememberPair(a.p.id,b.p.id,1);for(const p of [a,b]){p.until=t+2200;window.CastlePetLifeR38?.happy?.(p,1800)}}else if(t>job.deadline)cancel()}
  else if(job.phase==='quarrel'&&t>job.deadline){celebrate()}
  else if(job.phase==='reconcile'&&t>job.deadline){cancel()}
  else if(t>job.deadline){cancel()}
  return
 }
 if([...actors.values()].some(a=>groomKey(a)==='gray')&&[...actors.values()].some(a=>groomKey(a)==='white')){warmGroom('small');warmGroom('same');}
 if([...actors.values()].some(a=>groomKey(a)==='horse')&&[...actors.values()].some(a=>groomKey(a)==='pony')){warmGroom('equine');warmGroom('equine-small');}
 if([...actors.values()].some(a=>groomKey(a)==='rabbit')&&[...actors.values()].some(a=>groomKey(a)==='sheep'))warmGroom('fluffy');
 if(trip||window.CastlePetAffectionR70?.active()||window.CastleFurnitureLifeR71?.active()||!safe()||!roomy.has(scene)||clock()<next)return;
 next=clock()+9000;
 const list=[...actors.values()].filter(a=>ready(a)&&!a.walking&&!needs(a)).sort((a,b)=>(lastPlayed.get(a.p.id)||0)-(lastPlayed.get(b.p.id)||0));
 for(const a of list)for(const b of list){if(a===b||incompatible(a,b))continue;
  if(groomingPair(a,b)&&round%3===0&&startGroom(a,b)){round++;return}const bond=window.CastlePetAffectionR70?.bond(a.p.id,b.p.id)||0;if(startPair(a,b,round%4===3&&bond<3)){round++;return}}
}
function guests(){const out=[];const consider=p=>{if(window.CastleAdultDragonR55?.grown(p))return;const a=actors.get(p.id);if(a?(!ready(a)||needs(a)):p.room!=='courtyard'||p.bellySleep||p.tummySad||petIsSleeping(p.id)||window.CastleNeeds?.request(p.id)||window.CastlePetJealousyR40?.waiting(p.id))return;if(out.some(q=>q.id===p.id||incompatible({p:q},{p})))return;out.push(p)};for(const a of actors.values()){consider(a.p);if(out.length>=3)return out}for(const p of pets){consider(p);if(out.length>=3)break}return out}
const oldUpdate=updateAnimal;updateAnimal=function(a,t){
 if(busy(a.p.id)&&!a.walking)return;
 const w=a.walking,result=oldUpdate(a,t);
 // Recovery only after a real corgi walk remains stuck beyond its own full
 // deadline. Intentional naps, needs, seat, and every owned scene are untouched.
 if(a.p.id==='corgi'&&w&&a.walking===w&&Number.isFinite(w.start+w.ms)&&t>w.start+w.ms+1800&&!busy(a.p.id)&&ready(a)&&!needs(a)){
  a.walking=null;a.after=null;delete a.node.dataset.r40Turning;at(a.node,a.x,a.y);setAction(a,'idle',t,500);
 }
 return result;
};
const oldSave=savePosition;savePosition=function(n,x,y,...rest){
 if(n?.dataset?.pet){const a=actors.get(n.dataset.pet);if(a&&ready(a)){if(busy(a.p.id))cancel();const l=window.CastleAdultDragonR55?.big(a.p)?window.CastleAdultDragonR55.route(a,x,y):nav.routePet(a.x,a.y,x,y);if(l){[x,y]=l.end;at(n,x,y)}}}
 return oldSave(n,x,y,...rest)
};
new MutationObserver(()=>{
 if(currentPanel!=='nanny'||!job||job.phase!=='quarrel'||panel.querySelector('.r53NannyReconcile'))return;
 const b=makeButton('plain r53NannyReconcile','Помирить питомцев','Помирить питомцев ♡',()=>reconcile(true));panel.append(b)
}).observe(panel,{childList:true});
stage.addEventListener('pointerdown',e=>{if(job?.phase?.startsWith('groom'))cancel();if(e.target.closest('.pet')){if(weatherTrip?.a)cancelWeather();if(trip)cancelTrip();if(job?.phase==='play'||job?.phase==='approach'||job?.phase==='chase')cancel()}},true);
addEventListener('resize',()=>{if(job?.phase?.startsWith('groom'))cancel()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&job?.phase?.startsWith('groom'))cancel()});
addEventListener('pagehide',()=>{cancel();cancelTrip();cancelWeather();otherTrip=null});
(window.CastleRuntimeR108?.every||setInterval)(tick,420,{heavy:true,label:"pet social/travel"});
window.CastlePetSocialR53={weatherWalk:(a,x,y,t)=>directWalk(a,x,y,t,'idle',false,false),canGroomPair,requestGroom,busy,quarreling,reconcile,guests,frames:p=>castlePetFrames(p),start:(a,b,conflict)=>startPair(actors.get(a),actors.get(b),conflict),journey:()=>startTrip()||startOtherTrip(),routeStatus,state:()=>job&&{phase:job.phase,ids:job.actors.map(a=>a.p.id),room:job.room}};
})();
