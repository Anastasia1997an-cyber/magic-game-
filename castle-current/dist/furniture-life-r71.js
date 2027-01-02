/* R71: the familiar living-room sofa is a character. Real floor route + authored reaction cels.
   Pet play never changes inventory, feeding, location or the heroine's normal seat. */
(()=>{
'use strict';
if(!window.CastlePlaytestR34||!window.CastleLifeR39)return;
const ui=window.CastleLifeR39,nav=window.CastleTestNavR36,clock=()=>performance.now(),root='./assets/furniture-life-r71/';
const cache=new Map(),seen=new Map();let job=null,gentle=null,cabinetGentle=null,mirrorGentle=null,cabinetWasOpen=false,scene='',next=clock()+12000,raf=0,turn=0;let roomGreeting=null,greetAt=clock()+1800,roomCue=null;
const sofaArt={cream:'fb038e63058dee3a648dc7b98a70f9787539619a211ec80d4c504a39abf368b3.webp',purple:'furniture-v52-sofa-1.webp',lilac:'furniture-v52-sofa-2.webp'};
const chairFile='chair-red.webp',cabinetFile='d1fc6080ee97216f3355463e4a51da5d81179965169f54b32f595691791c7227.webp';
const mirrorFile='e1766cfbc533bc637f273f2c324e3e44292fe028f6342e01d9af2f75292cb0ca.webp';
const rugFile='c0ad10731461f74431c1aac004c31c749bf6adc0d84c7d7176093ef5bf5748eb.webp';
const file=n=>n?.getAttribute('src')?.split('/').pop()?.split('?')[0];
function sofa(){if(room.id!=='living')return null;const n=itemNode('sofa'),im=n?.querySelector('.paintProp');const kind=Object.keys(sofaArt).find(k=>file(im)===sofaArt[k]);return n?.isConnected&&kind?{n,im,kind}:null}
function rug(){if(room.id!=='living')return null;const n=itemNode('rug'),im=n?.querySelector('.paintProp');return n?.isConnected&&file(im)===rugFile?{n,im,kind:'rug'}:null}
function chair(){if(room.id!=='fireplace')return null;const n=stage.querySelector('[data-key="r46-cozy-chair"]'),im=n?.querySelector('.paintProp');return n?.isConnected&&file(im)===chairFile?{n,im,kind:'chair'}:null}
function cabinet(){if(room.id!=='kitchen')return null;const n=itemNode('kitchencab'),im=n?.querySelector('.cup-closed');return n?.isConnected&&file(im)===cabinetFile?{n,im,kind:'cabinet'}:null}
function mirror(){if(room.id!=='wardrobe')return null;const n=stage.querySelector('.life35MirrorHot'),im=stage.querySelector('.paintBackdrop');return n?.isConnected&&file(im)===mirrorFile?{n,im,kind:'mirror'}:null}
function mirrorBusy(){return !!(stage.querySelector('.life35Reflection')||stage.classList.contains('vanityFocus')||stage.querySelector('.mirrorTrack')?.getBoundingClientRect().width>0)}
function cabinetOpen(s){return !!(s?.n?.classList.contains('cabOpen')||actionState?.cabinet)}
function chairOccupied(s){return !!s?.n?.isConnected&&(s.n.getAttribute('aria-label')||'').startsWith('Встать')}
function sourceFor(s){return s.kind==='mirror'?mirrorFile:s.kind==='cabinet'?cabinetFile:s.kind==='rug'?rugFile:s.kind==='chair'?chairFile:sofaArt[s.kind]}
function petKey(a){const p=a?.p,k=p?.id==='corgi'?'corgi':p?.id==='cloud-kitten'?'white':p?.id==='snow-kitten'?null:p?.look==='cat'?'cat':null;
 const frame=k==='corgi'?'_corgi':k==='white'?'_cloudKitten':k;
 return k&&(k==='corgi'||!petPackThemeR18())&&castlePetFrames(p)===castleOrdinaryRefsR18[frame]?k:null}
function get(key){if(!cache.has(key)){const im=new Image();im.decoding="async";im.fetchPriority="low";im.src=root+key+'.webp';cache.set(key,im)}return cache.get(key)}
function loaded(key){const im=get(key);return im.complete&&im.naturalWidth>0}
const sofaFrames=['welcome','open','squint','release','grumpy','tug','pillow'],petFrames=['mischief0','mischief1','crouch','jump','surprise','happy'];
const rugFrames=['glance','wave','curl','ride','left','smile'];const chairFrames=['welcome','duck','lift','smile'];const cabinetFrames=['welcome','left','right','smile'];const mirrorFrames=['welcome','wink','surprise','smile'];const framesFor=s=>s?.kind==='mirror'?mirrorFrames:s?.kind==='cabinet'?cabinetFrames:s?.kind==='chair'?chairFrames:s?.kind==='rug'?rugFrames:sofaFrames;
function warm(s,a){if(s)for(const p of framesFor(s))get(s.kind+'-'+p);const k=petKey(a);if(k)for(const p of petFrames)get(k+'-'+p)}
const busy=id=>job?.a?.p.id===id;
function safe(){return !document.querySelector('#castleRestorePrompt,#castleRestoreDialog,.castleRestoreMat')&&!window.CastleLivingRoomsR94?.active()&&!!ui?.safe()&&!heroWalk&&!move?.active&&!storyState?.seat&&!document.hidden&&!roomTransition&&!window.CastlePlatformEmbedPaused?.()&&!document.querySelector('dialog[open]')&&!ui.isMenuOpen?.()&&!window.CastlePetJealousyR40?.busy()&&!window.CastlePetAffectionR70?.active()&&!window.CastlePetSocialR53?.state?.()}
function awake(a){const n=a?.node;return !!n?.isConnected&&actors.get(a.p.id)===a&&!a.p.bellySleep&&!a.p.tummySad&&!petIsSleeping(a.p.id)&&a.seat==null&&a.storyBed==null&&!['nap','sleep'].includes(a.state)&&!n.matches('.held,.full,.bellySleeping,.inPetTub,.r38Paired,.r38Laugh ,.tummySad,[data-weather-feeling="scared"],[data-weather-feeling="cold"]')&&!petTouchR16Active.has(n)&&!window.CastleNeeds?.request(a.p.id)&&!window.CastlePetJealousyR40?.waiting(a.p.id)}
function showMirror(j,k,src){
 if(!j.pane){j.pane=el('span','r83MirrorPane');j.pane.setAttribute('aria-hidden','true');j.furn=el('img','r83MirrorGlass');j.furn.alt='';j.furn.draggable=false;j.pane.append(j.furn);
 if(j.a){j.reflect=el('img','r83MirrorPet');j.reflect.alt='';j.reflect.draggable=false;j.pane.append(j.reflect);}
 stage.append(j.pane)}
 if(j.furn.src!==src.src)j.furn.src=src.src;j.s.n.dataset.r71Emotion=k;j.pane.dataset.r83Emotion=k;return true
}
function showSofa(j,k){const src=get(j.s.kind+'-'+k);if(!src.complete||!src.naturalWidth)return false;if(j.s.kind==='mirror')return showMirror(j,k,src);
 if(!j.furn){j.furn=el('img','r71SofaArt');j.furn.alt='';j.furn.draggable=false;j.s.n.querySelector('.piece')?.append(j.furn);j.s.n.classList.add('r71LivingSofa')}
 if(j.furn.src!==src.src)j.furn.src=src.src;j.s.n.dataset.r71Emotion=k;return true}
function showPet(j,k,flip=j.flip){const src=get(j.key+'-'+k);if(!src.complete||!src.naturalWidth)return false;if(!j.art){window.CastlePetLifeR38?.clearMood(j.a.node);j.art=el('img','r71PetArt');j.art.draggable=false;j.art.alt='';j.a.node.querySelector('.piece')?.append(j.art);j.a.node.classList.add('r71FurniturePet')}
 if(j.art.src!==src.src)j.art.src=src.src;j.art.style.setProperty('--pet71Flip',String(flip));j.art.classList.toggle('r71Raised',j.key!=='corgi'&&k.startsWith('mischief')&&j.kind!=='mirror');
 if(j.reflect){j.reflect.src=src.src;j.reflect.style.setProperty('--r83Flip',String(-flip));}return true}
// The old red fireplace chair has its own game: paws tickle its rolled arm;
// it ducks that arm, then lifts the other, while staying planted on the floor.
// No pet leaps onto the armchair, and no contact occurs if a human sits there.
function chairPlace(s,a){
 const st=stage.getBoundingClientRect(),r=fitImage(s.n),p=a.node.getBoundingClientRect(),g=girl.getBoundingClientRect(),m=nav.petMap(),k=petKey(a);
 if(!st.width||!r.width||chairOccupied(s)||r.width<p.width*.9)return null;
 const hero=normalized(g.left+g.width/2,g.bottom),lo=Math.max(9,(Math.max(st.left,0)-st.left)/st.width*100+2),hi=Math.min(91,(Math.min(st.right,innerWidth)-st.left)/st.width*100-2);
 const candidates=[];
 for(const side of [-1,1])for(const offset of [.0,.055,-.035,.10])for(const fy of [.88,.95,1.02,1.08]){
  // Pet faces the touched side, both paws at one arm's curved front, on the actual floor.
  const touch=[r.left+r.width*(side<0?.12:.94),r.top+r.height*(k==='corgi'?.83:.62)];
  const dst=normalized(touch[0]+side*(p.width*.43+r.width*offset),r.top+r.height*fy);
  if(dst[0]<lo||dst[0]>hi||dst[1]<m.min||dst[1]>m.max||!nav.clear(m,...dst))continue;
  if(Math.abs(dst[0]-hero[0])*st.width/100<g.width*.43+p.width*.46&&Math.abs(dst[1]-hero[1])*st.height/100<g.height*.37+p.height*.16)continue;
  if([...actors.values()].some(b=>b!==a&&b.node?.isConnected&&Math.abs(b.x-dst[0])*st.width/100<(b.node.getBoundingClientRect().width+p.width)*.36&&Math.abs(b.y-dst[1])*st.height/100<(p.height+b.node.getBoundingClientRect().height)*.22))continue;
  const route=(nav.routePetOnMap?nav.routePetOnMap(m,a.x,a.y,...dst):nav.routePet(a.x,a.y,...dst));
  if(!route?.end||Math.hypot(route.start[0]-a.x,route.start[1]-a.y)>1.3||Math.hypot(route.end[0]-dst[0],route.end[1]-dst[1])>1.3||route.length>48||!route.segments.every(q=>nav.lineClear(m,q.a,q.b)))continue;
  const pawY=r.top+r.height*fy-p.height*(k==='corgi'?.19:.51),cost=route.length+Math.abs(pawY-touch[1])/st.height*100*2+Math.abs(offset)*20;
  candidates.push({dst,seat:normalized(...touch),flip:-side,side,cost});
 }
 return candidates.sort((a,b)=>a.cost-b.cost)[0]||null;
}
// The cupboard never opens its real pantry during pet play. The paw presses its
// lower door edge, it playfully cracks one door and shuts it, then the pet answers.
function cabinetPlace(s,a){
 const st=stage.getBoundingClientRect(),b=s.im.getBoundingClientRect(),p=a.node.getBoundingClientRect(),g=girl.getBoundingClientRect(),m=nav.petMap(),k=petKey(a);
 if(!b.width||!b.height||!s.im.naturalWidth||cabinetOpen(s))return null;
 const h=Math.min(b.height,b.width*s.im.naturalHeight/s.im.naturalWidth),w=h*s.im.naturalWidth/s.im.naturalHeight;
 const r={left:b.left+(b.width-w)/2,top:b.bottom-h,width:w,height:h};
 const hero=normalized(g.left+g.width/2,g.bottom),lo=Math.max(9,(Math.max(st.left,0)-st.left)/st.width*100+2),hi=Math.min(91,(Math.min(st.right,innerWidth)-st.left)/st.width*100-2);
 const choices=[];
 for(const side of [-1,1])for(const x of [-.08,-.04,.0,.06])for(const y of [1.04,1.10,1.16,1.22,1.28]){
  const touch=[r.left+r.width*(side<0?.28:.72),r.top+r.height*.87];
  const dst=normalized(touch[0]+side*(p.width*.43+r.width*x),r.top+r.height*y);
  if(dst[0]<lo||dst[0]>hi||dst[1]<m.min||dst[1]>m.max||!nav.clear(m,...dst))continue;
  if(Math.abs(dst[0]-hero[0])*st.width/100<g.width*.43+p.width*.46&&Math.abs(dst[1]-hero[1])*st.height/100<g.height*.37+p.height*.16)continue;
  if([...actors.values()].some(q=>q!==a&&q.node?.isConnected&&Math.abs(q.x-dst[0])*st.width/100<(q.node.getBoundingClientRect().width+p.width)*.36&&Math.abs(q.y-dst[1])*st.height/100<(p.height+q.node.getBoundingClientRect().height)*.22))continue;
  const route=(nav.routePetOnMap?nav.routePetOnMap(m,a.x,a.y,...dst):nav.routePet(a.x,a.y,...dst));
  if(!route?.end||Math.hypot(route.start[0]-a.x,route.start[1]-a.y)>1.3||Math.hypot(route.end[0]-dst[0],route.end[1]-dst[1])>1.3||route.length>48||!route.segments.every(q=>nav.lineClear(m,q.a,q.b)))continue;
  const pawY=r.top+r.height*y-p.height*(k==='corgi'?.24:.70),cost=route.length+Math.abs(pawY-touch[1])/st.height*200+Math.abs(x)*20;
  // Don't mimic knocking from an inaccessible distance.
  if(Math.abs(pawY-touch[1])>p.height*.45)continue;
  choices.push({dst,seat:normalized(...touch),flip:-side,side,cost});
 }
 return choices.sort((a,b)=>a.cost-b.cost)[0]||null;
}
// The mirror is built into the original wardrobe backdrop. Its glass is at
// x 40.8..59.2%, y 13.9..51.9%; do not change the original frame or room.
function mirrorPlace(s,a){
 const st=stage.getBoundingClientRect(),p=a.node.getBoundingClientRect(),g=girl.getBoundingClientRect(),m=nav.petMap();
 if(!st.width||!st.height||mirrorBusy())return null;
 const hero=normalized(g.left+g.width/2,g.bottom),choices=[];
 for(const side of [-1,1])for(const x of [50+side*7,50+side*11,50+side*14])for(const y of [64,68,72,76]){
  if(y<m.min||y>m.max||!nav.clear(m,x,y))continue;
  if(Math.abs(x-hero[0])*st.width/100<g.width*.43+p.width*.46&&Math.abs(y-hero[1])*st.height/100<g.height*.37+p.height*.16)continue;
  if([...actors.values()].some(b=>b!==a&&b.node?.isConnected&&Math.abs(b.x-x)*st.width/100<(b.node.getBoundingClientRect().width+p.width)*.36&&Math.abs(b.y-y)*st.height/100<(p.height+b.node.getBoundingClientRect().height)*.22))continue;
  const route=(nav.routePetOnMap?nav.routePetOnMap(m,a.x,a.y,x,y):nav.routePet(a.x,a.y,x,y));if(!route?.end||Math.hypot(route.start[0]-a.x,route.start[1]-a.y)>1.3||Math.hypot(route.end[0]-x,route.end[1]-y)>1.3||route.length>46||!route.segments.every(q=>nav.lineClear(m,q.a,q.b)))continue;
  const cost=route.length+(y-64)*1.3+Math.abs(x-50)*.5;choices.push({dst:[x,y],seat:[50,55],flip:-side,side,cost});
 }return choices.sort((a,b)=>a.cost-b.cost)[0]||null
}
function floorPlace(s,a,kind){
 if(kind==='mirror')return mirrorPlace(s,a);if(kind==='chair')return chairPlace(s,a);if(kind==='cabinet')return cabinetPlace(s,a);
 const st=stage.getBoundingClientRect(),r=fitImage(s.n),p=a.node.getBoundingClientRect(),g=girl.getBoundingClientRect(),m=nav.petMap();
 if(!st.width||!r.width||r.width<p.width*1.25)return null;
 const hero=normalized(g.left+g.width/2,g.bottom),center=normalized(r.left+r.width*.5,r.top+r.height*.66);
 // Walk to an unobstructed floor point near the front or a side; only the actual jump may cross seat plane.
 const candidates=kind==='rug'?[-.22,1.22,.13,.87,.36,.64]:kind==='hide'?[.36,.64,.19,.81]:kind==='pillow'?[-.17,.08,.23]:[-.17,1.17,.23,.77];
 let best=null,score=Infinity;
 for(const f of candidates)for(const offset of (kind==='rug'?[-.10,.01,.15,.25]:[.08,.17,.28])){
  const dst=normalized(r.left+r.width*f,r.top+r.height*(1+offset));
  dst[1]=Math.min(m.max,dst[1]);if(!nav.clear(m,...dst)||Math.abs(dst[1]-center[1])>32||(Math.abs(dst[0]-hero[0])*st.width/100<(g.width*.45+p.width*.40)&&Math.abs(dst[1]-hero[1])*st.height/100<g.height*.37))continue;
  if([...actors.values()].some(b=>b!==a&&b.node?.isConnected&&Math.hypot(b.x-dst[0],1.45*(b.y-dst[1]))<12))continue;
  let route=(nav.routePetOnMap?nav.routePetOnMap(m,a.x,a.y,...dst):nav.routePet(a.x,a.y,...dst));if(!route?.end||Math.hypot(route.end[0]-dst[0],route.end[1]-dst[1])>1.3||route.length>44||!route.segments.every(q=>nav.lineClear(m,q.a,q.b)))continue;
  const cost=route.length+(kind==='hide'?Math.abs(f-.5)*8:Math.abs(f-.5)<.5?6:0);
  if(cost<score){score=cost;best={dst,seat:center,flip:center[0]>=dst[0]?1:-1}}
 }return best
}
function cleanup(j,back=true){if(!j)return;
 if(raf){cancelAnimationFrame(raf);raf=0}
 const a=j.a,n=a.node;if(n?.isConnected){n.classList.remove('r71FurniturePet','r71PetHidden');if(j.walk&&a.walking===j.walk&&actors.get(a.p.id)===a)pauseAnimal(a.p.id);
  if(j.jumped&&back){[a.x,a.y]=j.dst;at(n,...j.dst)}
  // Release only this scene's action and z-order. Other care actions keep their own state.
  if(actors.get(a.p.id)===a){if(Number.isFinite(a.x+a.y))at(n,a.x,a.y);if(!a.walking&&!a.p.bellySleep&&!petIsSleeping(a.p.id)&&a.seat==null&&a.storyBed==null&&!n.matches('.held,.inPetTub,.full,.bellySleeping,.r38Paired,.tummySad')){setAction(a,'idle',clock(),900);}}
  n.classList.remove('r93PetExcited');delete n.dataset.r40Turning;}
 j.art?.remove();j.pillow?.remove();j.furn?.remove();j.pane?.remove();j.s.n?.classList.remove('r71LivingSofa');if(j.s.n)delete j.s.n.dataset.r71Emotion;
}
function clearCabinetGentle(){if(!cabinetGentle)return;cabinetGentle.furn?.remove();cabinetGentle.s.n.classList.remove('r71LivingSofa');delete cabinetGentle.s.n.dataset.r71Emotion;cabinetGentle=null}
function gentleCabinet(){const s=cabinet();if(!s){cabinetWasOpen=false;clearCabinetGentle();return}warm(s,null);const open=cabinetOpen(s);if(open||job||!ui.safe()||document.hidden){clearCabinetGentle();cabinetWasOpen=open;return}if(cabinetWasOpen&&!open){clearCabinetGentle();warm(s,null);if(loaded('cabinet-smile')){cabinetGentle={s,until:clock()+1250};showSofa(cabinetGentle,'smile')}}cabinetWasOpen=open;if(cabinetGentle&&(clock()>cabinetGentle.until||cabinetGentle.s.n!==s.n||cabinetGentle.s.im!==s.im))clearCabinetGentle()}
function clearMirrorGentle(){if(!mirrorGentle)return;mirrorGentle.pane?.remove();if(mirrorGentle.s?.n)delete mirrorGentle.s.n.dataset.r71Emotion;mirrorGentle=null}
function gentleMirror(){
 if(!mirrorGentle)return;const j=mirrorGentle,s=mirror(),t=clock();
 if(!s||s.n!==j.s.n||document.hidden||job||!ui.safe()||t>j.until){clearMirrorGentle();return}
 // The existing real heroine reflection comes first; only when it vanishes
 // does the glass send a gentle smile. No unsolicited contact or actor move.
 if(t>=j.after&&!stage.querySelector('.life35Reflection')&&loaded('mirror-smile'))showSofa(j,'smile');
}
function heroMirror(){const s=mirror();if(!s||job)return;clearRoomGreeting();clearMirrorGentle();warm(s,null);mirrorGentle={s,after:clock()+3080,until:clock()+4350}}
function clearGentle(){if(!gentle)return;gentle.furn?.remove();gentle.s.n.classList.remove('r71LivingSofa');delete gentle.s.n.dataset.r71Emotion;gentle=null}
function gentleSeat(){const c=chair(),s=storyState?.seat?sofa():girl?.classList.contains('r46CozyHero')&&chairOccupied(c)?c:null;if(!s||job){clearGentle();return}
 if(gentle?.s.n===s.n&&gentle.s.im===s.im)return;clearGentle();warm(s,null);
 if(!loaded(s.kind+'-welcome'))return;
 gentle={s};showSofa(gentle,'welcome');
}
function stop(){const j=job;job=null;if(!j)return;cleanup(j);seen.set(j.a.p.id,clock());next=clock()+12000+Math.random()*6000;}
function begin(a,requested=null){
 clearRoomGreeting();
 if(job||!safe()||!awake(a)||!petKey(a)||window.CastlePetSocialR53?.busy(a.p.id))return false;
 const s=requested==='mirror'?mirror():requested==='cabinet'?cabinet():requested==='chair'?chair():requested==='rug'?rug():sofa(),key=petKey(a);if(!s||s.kind==='mirror'&&(mirrorBusy()||mirrorGentle)||s.kind==='chair'&&chairOccupied(s)||s.kind==='cabinet'&&(cabinetOpen(s)||cabinetGentle))return false;warm(s,a);if(!framesFor(s).every(k=>loaded(s.kind+'-'+k))||!petFrames.every(k=>loaded(key+'-'+k)))return false;
 const kind=requested||(key==='corgi'?'pillow':turn++%2?'hide':'scratch'),pos=floorPlace(s,a,kind);if(!pos)return false;
 pauseAnimal(a.p.id);animalWalk(a,...pos.dst,clock(),'idle',false);
 // The social walker can reject or redirect a crowded endpoint. Do not lock an actor on a route it did not actually receive.
 const actual=a.walking?.line?.end||[a.x,a.y];if(Math.hypot(actual[0]-pos.dst[0],actual[1]-pos.dst[1])>1.5){if(!a.walking)setAction(a,'idle',clock(),500);return false;}
 job={s,a,key,kind,...pos,room:room.id,phase:'approach',deadline:clock()+Math.max(1800,(a.walking?.ms||0)+900),walk:a.walking,jumped:false,hardEnd:clock()+21000};a.until=job.deadline+200;if(kind!=='mirror')showSofa(job,kind==='rug'?'glance':'welcome');return true;
}
function positionPet(j,x,y){j.visual=[x,y];at(j.a.node,x,y);j.a.node.style.zIndex='113'}
function transition(j,to,ms){j.phase=to;j.started=clock();j.deadline=j.started+ms;j.a.until=j.deadline+400}
function hopping(j,returning=false){
 if(returning){
  const occupied=[...actors.values()].some(b=>b!==j.a&&b.node?.isConnected&&Math.hypot(b.x-j.dst[0],b.y-j.dst[1])<8);
  if(occupied){const alt=floorPlace(j.s,j.a,j.kind==='rug'?'rug':'hide');if(alt)j.dst=alt.dst}
 }
 j.jumped=true;j.a.node.classList.remove('r71PetHidden');showSofa(j,j.kind==='rug'?(returning?'left':'wave'):(returning?'release':'open'));showPet(j,'jump',returning?-j.flip:j.flip);transition(j,returning?'out':'in',returning?650:570);window.CastleContactSoundR53?.play('hug');
 const start=returning?(j.visual||j.seat):j.dst,end=returning?j.dst:j.seat;
 const loop=t=>{if(job!==j||!j.a.node.isConnected||!j.s.n.isConnected)return;let u=limit((t-j.started)/(j.deadline-j.started),0,1);positionPet(j,start[0]+(end[0]-start[0])*u,start[1]+(end[1]-start[1])*u-Math.sin(Math.PI*u)*6);
 if(u<1)raf=requestAnimationFrame(loop);else{raf=0;if(returning){j.a.x=j.dst[0];j.a.y=j.dst[1];at(j.a.node,...j.dst);j.jumped=false;showPet(j,'surprise');transition(j,'react',1000);window.CastlePetVoiceR44?.play(j.a,'tickle',null,true)}else if(j.kind==='rug'){if(j.key==='corgi')rideRug(j);else{showSofa(j,'curl');showPet(j,'crouch');j.a.node.classList.add('r71PetHidden');transition(j,'rugHide',620);}}else{j.a.node.classList.add('r71PetHidden');showSofa(j,'squint');transition(j,'inside',950)}}};
 raf=requestAnimationFrame(loop)
}
// The rug answers a pet's paw with a billowing edge, then rocks the willing rider.
// The rig remains on its original floor; only a short in-rug excursion is animated.
function rugSafeRide(j){
 const m=nav.petMap(),st=stage.getBoundingClientRect(),r=fitImage(j.s.n),box=j.a.node.getBoundingClientRect(),w=box.width/st.width*100,h=box.height/st.height*100;
 // Test centre, the actual short excursion and the occupied furniture plane.
 const amp=Math.min(3,r.width/st.width*100*.11),lift=Math.min(2.2,r.height/st.height*100*.23),cx=j.seat[0],cy=j.seat[1];
 if(![[-amp,0],[0,0],[amp,0],[-amp,-lift],[amp,-lift]].every(([dx,dy])=>nav.clear(m,cx+dx,cy+dy)))return false;
 const g=girl?.getBoundingClientRect(),hero=g?normalized(g.left+g.width/2,g.bottom):null;
 if(hero&&Math.abs(hero[0]-cx)<w*.5+g.width/st.width*50+amp&&Math.abs(hero[1]-cy)<h*.48+g.height/st.height*28)return false;
 return ![...actors.values()].some(a=>{if(a===j.a||!a.node?.isConnected)return false;const b=a.node.getBoundingClientRect();return Math.abs(a.x-cx)<w*.48+b.width/st.width*48+amp&&Math.abs(a.y-cy)<h*.45+b.height/st.height*35})
}
function rideRug(j){
 showSofa(j,'ride');showPet(j,'crouch');transition(j,'rugRide',1750);
 const start=j.seat,st=stage.getBoundingClientRect(),r=fitImage(j.s.n);
 const amplitude=Math.min(3.0,r.width/st.width*100*.11),lift=Math.min(2.2,r.height/st.height*100*.23);
 const loop=t=>{if(job!==j||!j.a.node.isConnected||!j.s.n.isConnected)return;
  const u=limit((t-j.started)/(j.deadline-j.started),0,1),v=Math.sin(u*Math.PI*2);
  positionPet(j,start[0]+amplitude*v,start[1]-Math.abs(v)*lift);
  showSofa(j,u<.33?'ride':u<.66?'curl':'left');
  showPet(j,u<.45?'crouch':'happy',j.flip);
  if(u<1)raf=requestAnimationFrame(loop);else{raf=0;hopping(j,true)}
 };raf=requestAnimationFrame(loop);
}
function placePillow(j,t){if(!j.pillow)return;const b=j.a.node.getBoundingClientRect(),r=stage.getBoundingClientRect(),s=fitImage(j.s.n);
 const u=limit((t-j.started)/1550,0,1),ar=j.art?.naturalWidth/j.art?.naturalHeight||1,ah=Math.min(b.height,b.width/ar),aw=ah*ar,ax=b.left+(b.width-aw)/2,ay=b.bottom-ah;
 const muzzleY=file(j.art)?.includes('mischief1') ? .60 : .48,mouth=[ax+aw*(j.flip===1?.86:.14),ay+ah*muzzleY],home=[s.left+s.width*.22,s.top+s.height*.46];
 const hold=u<.22?u/.22:u>.83?(1-u)/.17:1,blend=hold*hold*(3-2*hold),side=j.flip===1?1:-1;
 const x=home[0]+(mouth[0]-home[0])*blend+Math.sin(u*Math.PI*4)*6*side*blend,y=home[1]+(mouth[1]-home[1])*blend-Math.sin(blend*Math.PI)*8;
 j.pillow.style.left=(x-r.left)/r.width*100+'%';j.pillow.style.top=(y-r.top)/r.height*100+'%';j.pillow.style.width=Math.max(24,Math.min(s.width*.21,b.width*.42))+'px';j.pillow.style.transform='translate(-50%,-50%) rotate('+Math.round(Math.sin(u*Math.PI*4)*12*blend)+'deg)'
}
// R93: the sofa tempts Bulочка with a real loose cushion. The dog races
// on two collision-checked floor routes using the genuine six direction cels.
// This special route belongs to the furniture job, so R52's generic busy lock
// must not discard it; if routes become obstructed, the scene closes safely.
function clearPetArt(j){j.art?.remove();j.art=null;j.a.node.classList.remove('r71FurniturePet','r93PetExcited');}
function pillowHome(j){const b=fitImage(j.s.n);return normalized(b.left+b.width*.22,b.top+b.height*.46);}
function pillowAt(j,xy,tilt=0){if(!j.pillow)return;const s=fitImage(j.s.n),b=j.a.node.getBoundingClientRect();j.pillow.style.left=xy[0]+'%';j.pillow.style.top=xy[1]+'%';j.pillow.style.width=Math.max(24,Math.min(s.width*.21,b.width*.55))+'px';j.pillow.style.transform='translate(-50%,-50%) rotate('+tilt+'deg)';}
function pillowMuzzle(j){const b=j.a.node.getBoundingClientRect(),ar=j.art?.naturalWidth/j.art?.naturalHeight||1,ah=Math.min(b.height,b.width/ar),aw=ah*ar;return normalized(b.left+(b.width-aw)/2+aw*(j.flip===1?.83:.17),b.bottom-ah+ah*.55);}
function chaseCrowded(j,x,y){const st=stage.getBoundingClientRect(),r=j.a.node.getBoundingClientRect(),g=girl.getBoundingClientRect(),hp=normalized(g.left+g.width/2,g.bottom);if(Math.abs(x-hp[0])*st.width/100<(g.width+r.width)*.37&&Math.abs(y-hp[1])*st.height/100<(g.height+r.height)*.23)return true;return [...actors.values()].some(b=>b!==j.a&&b.node?.isConnected&&Math.abs(b.x-x)*st.width/100<(b.node.getBoundingClientRect().width+r.width)*.38&&Math.abs(b.y-y)*st.height/100<(b.node.getBoundingClientRect().height+r.height)*.25)}
function chaseRoute(j){const a=j.a,m=nav.petMap(),st=stage.getBoundingClientRect(),lo=Math.max(m.minX||9,(Math.max(st.left,0)-st.left)/st.width*100+8),hi=Math.min(m.maxX||91,(Math.min(st.right,innerWidth)-st.left)/st.width*100-8);const side=a.x<50?1:-1;for(const dx of [side*14,-side*14,side*10,-side*10])for(const dy of [0,4,-3]){const x=limit(a.x+dx,lo,hi),y=limit(a.y+dy,m.min,m.max);if(Math.hypot(x-a.x,y-a.y)<7||!nav.clear(m,x,y)||chaseCrowded(j,x,y))continue;const route=(nav.routePetOnMap?nav.routePetOnMap(m,a.x,a.y,x,y):nav.routePet(a.x,a.y,x,y));if(!route||route.length<6||route.length>23||Math.hypot(route.start[0]-a.x,route.start[1]-a.y)>.9||Math.hypot(route.end[0]-x,route.end[1]-y)>1.1||!route.segments.every(q=>nav.lineClear(m,q.a,q.b)&&[.25,.5,.75,1].every(u=>!chaseCrowded(j,q.a[0]+(q.b[0]-q.a[0])*u,q.a[1]+(q.b[1]-q.a[1])*u))))continue;return route;}return null;}
function runPillow(j){const a=j.a,route=j.chase;clearPetArt(j);const t=clock(),ms=limit(400+route.length*56,850,1800);a.walking={line:route,start:t,ms,after:'idle',run:true};setAction(a,'walk',t,ms);window.CastlePetDirectionR39?.begin(a,a.walking);j.walk=a.walking;j.chaseEnd=route.end;transition(j,'pillowChase',a.walking.ms+700);window.CastlePetVoiceR44?.play(a,'tickle',null,true);}
function teasePillow(j){const route=chaseRoute(j);if(!route)return false;j.chase=route;j.chaseEnd=route.end;j.pillowFrom=j.pillowXY||pillowHome(j);j.pillowTo=[route.end[0],route.end[1]-2.2];showPet(j,'crouch');showSofa(j,'tug');transition(j,'pillowTease',680);return true;}
function catchPillow(j){const a=j.a;pauseAnimal(a.p.id);j.dst=[a.x,a.y];j.chaseEnd=null;j.flip=j.chase.end[0]>=j.chase.start[0]?1:-1;showPet(j,'mischief1');j.a.node.classList.add('r93PetExcited');j.pillowXY=pillowMuzzle(j);pillowAt(j,j.pillowXY,5);transition(j,'pillowCatch',780);}
function startMischief(j){pauseAnimal(j.a.p.id);window.CastlePetDirectionR39?.facePoint(j.a,...j.seat);
 if(j.kind==='mirror'){showSofa(j,'welcome');showPet(j,'mischief0');transition(j,'mirrorPeek',2000);return}
 if(j.kind==='cabinet'){showPet(j,'mischief0');showSofa(j,'welcome');transition(j,'cabinetKnock',2050);return}
 if(j.kind==='chair'){showPet(j,'mischief0');showSofa(j,j.side<0?'duck':'lift');transition(j,'chairTickle',1900);window.CastleContactSoundR53?.play('hug');return}
 if(j.kind==='rug'){showPet(j,'mischief0');showSofa(j,'wave');transition(j,'rugTease',800);window.CastleContactSoundR53?.play('hug');return}
 if(j.kind==='hide'){showPet(j,'crouch');showSofa(j,'open');transition(j,'crouch',500);return}
 showPet(j,'mischief0');showSofa(j,'grumpy');transition(j,'tease',1550);
 if(j.kind==='pillow'){j.pillow=el('img','r71TugPillow');showSofa(j,'tug');j.pillow.src=get(j.s.kind+'-pillow').src;j.pillow.alt='';j.pillow.draggable=false;stage.append(j.pillow);j.pillowXY=pillowHome(j);pillowAt(j,j.pillowXY);j.pillowRound=0;if(!teasePillow(j))placePillow(j,clock())}
 window.CastlePetVoiceR44?.play(j.a,'tickle',null,true)
}
// The existing furniture should look alive even when there is no eligible pet.
// A quiet welcome, at most once per 20 seconds, uses only existing authored cels.
// It never changes pantry, seat, wardrobe, pet state or coordinates.
const greetFrames={rug:['glance','curl','smile'],chair:['welcome','duck','smile'],cabinet:['welcome','left','smile'],mirror:['welcome','wink','smile']};
function clearRoomGreeting(){const j=roomGreeting;roomGreeting=null;if(!j)return;j.furn?.remove();j.pane?.remove();j.s.n.classList.remove('r71LivingSofa');delete j.s.n.dataset.r71Emotion;}
function roomGreetingTarget(){return rug()||chair()||cabinet()||mirror();}
function canGreet(s){return !!s&&s.n.isConnected&&file(s.im)===sourceFor(s)&&!job&&!gentle&&!cabinetGentle&&!mirrorGentle&&safe()&&!(s.kind==='chair'&&chairOccupied(s))&&!(s.kind==='cabinet'&&cabinetOpen(s))&&!(s.kind==='mirror'&&mirrorBusy());}
// A small contextual invitation follows the original object, not the HUD.
// This also gives children a direct interaction when a pet covers the rug.
const cueName={rug:'Ковёр',chair:'Кресло',cabinet:'Шкафчик',mirror:'Зеркало'};
const cueAction={rug:'Оживить ковёр',chair:'Оживить кресло',cabinet:'Оживить шкафчик',mirror:'Оживить зеркало'};
function clearRoomCue(){roomCue?.remove();roomCue=null;}
function roomCueTick(){const s=roomGreetingTarget();if(!s||!canGreet(s)){clearRoomCue();return;}
 if(!roomCue||roomCue.dataset.kind!==s.kind){clearRoomCue();roomCue=el('button','r92LivingCue');roomCue.type='button';roomCue.dataset.kind=s.kind;roomCue.setAttribute('aria-label',cueAction[s.kind]);roomCue.textContent='✦ '+cueName[s.kind];roomCue.addEventListener('pointerdown',e=>e.stopPropagation());roomCue.addEventListener('pointerup',e=>e.stopPropagation());roomCue.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();clearRoomGreeting();const s=roomGreetingTarget(),a=[...actors.values()].find(a=>petKey(a)&&awake(a)&&!a.walking);if(a&&s&&begin(a,s.kind==='rug'?'rug':s.kind))return;greetAt=clock();roomGreetingTick();});stage.append(roomCue);}
 const sr=stage.getBoundingClientRect(),r=s.kind==='mirror'?s.n.getBoundingClientRect():fitImage(s.n);if(!sr.width||!sr.height||!r.width){clearRoomCue();return;}
 let x=(r.left+r.width-sr.left)/sr.width*100,y=(r.top+r.height*.12-sr.top)/sr.height*100;
 // Keep the label away from the face of the object and the wardrobe's existing invite button on compact screens.
 if(s.kind==='mirror'){x+=12;y=(r.top+r.height*.38-sr.top)/sr.height*100;}
 if(s.kind==='chair'&&sr.width<600){x=(r.left+r.width*.5-sr.left)/sr.width*100;y=(r.top-sr.top)/sr.height*100-7;}
 if(s.kind==='cabinet'&&sr.width<600){x+=9;y=(r.top+r.height*.62-sr.top)/sr.height*100;}
 const half=roomCue.offsetWidth/sr.width*50+1;roomCue.style.left=limit(x,Math.max(half,8),Math.min(100-half,92))+'%';roomCue.style.top=limit(y,10,87)+'%';
}
function roomGreetingTick(){const t=clock(),s=roomGreetingTarget();
 if(roomGreeting){const j=roomGreeting;if(!canGreet(s)||s.n!==j.s.n||s.im!==j.s.im||t>=j.until){clearRoomGreeting();return;}const f=greetFrames[s.kind][Math.min(2,Math.floor((t-j.started)/600))];if(j.frame!==f){showSofa(j,f);j.frame=f;}return;}
 if(t<greetAt||!canGreet(s))return;const frames=greetFrames[s.kind];warm(s,null);if(!frames.every(f=>loaded(s.kind+'-'+f)))return;
 roomGreeting={s,started:t,until:t+1800,frame:frames[0]};showSofa(roomGreeting,frames[0]);greetAt=t+22000;
}
function tick(){
 if(scene!==room.id){scene=room.id;clearRoomCue();clearRoomGreeting();greetAt=clock()+1800;clearGentle();clearCabinetGentle();clearMirrorGentle();cabinetWasOpen=false;stop();cache.clear();next=clock()+3500;}
 if(document.hidden||window.CastlePlatformEmbedPaused?.()||document.querySelector('#castleRestorePrompt,#castleRestoreDialog,.castleRestoreMat')){clearRoomCue();clearRoomGreeting();clearGentle();clearCabinetGentle();clearMirrorGentle();stop();return}
 if(!job&&!['living','fireplace','kitchen','wardrobe'].includes(room.id))return;
 // If the old/native interaction is about to draw its own art, remove only our preview first.
 if(roomGreeting&&(!canGreet(roomGreetingTarget())||storyState?.seat||chairOccupied(chair())||cabinetOpen(cabinet())||mirrorBusy()))clearRoomGreeting();
 gentleSeat();gentleCabinet();gentleMirror();roomGreetingTick();roomCueTick();
 if(job){const j=job,t=clock();
 if(t>j.hardEnd||j.room!==room.id||!j.a.node?.isConnected||!j.s.n?.isConnected||file(j.s.im)!==sourceFor(j.s)||!awake(j.a)||!safe()||j.kind==='chair'&&chairOccupied(j.s)||j.kind==='cabinet'&&cabinetOpen(j.s)||j.kind==='mirror'&&mirrorBusy()){stop();return}
 if(j.phase==='approach'){
  if(!j.a.walking){if(Math.hypot(j.a.x-j.dst[0],j.a.y-j.dst[1])>1.5){stop();return}startMischief(j)}else if(t>j.deadline)stop();
 }else if(j.phase==='mirrorPeek'){
   if([...actors.values()].some(a=>a!==j.a&&a.node?.isConnected&&Math.hypot(a.x-j.dst[0],1.45*(a.y-j.dst[1]))<8)){stop();return}
   const beat=Math.min(3,Math.floor((t-j.started)/500));
   // It first mirrors the real little paw, then winks and gives the reflected
   // pet a funny unexpected look. The real pet answers with surprise and joy.
   if(beat!==j.lastMirror){showSofa(j,beat===0?'welcome':beat===1?'wink':'surprise');showPet(j,beat%2?'mischief1':'mischief0');if(beat===1&&j.reflect)j.reflect.src=get(j.key+'-surprise').src;j.lastMirror=beat;if(beat===1)tone('fabric')}
   if(t>=j.deadline){showSofa(j,'surprise');showPet(j,'surprise');transition(j,'react',780);window.CastlePetVoiceR44?.play(j.a,'tickle',null,true)}
 }else if(j.phase==='cabinetKnock'){
   if([...actors.values()].some(a=>a!==j.a&&a.node?.isConnected&&Math.hypot(a.x-j.dst[0],1.45*(a.y-j.dst[1]))<8)){stop();return}
   const beat=Math.min(4,Math.floor((t-j.started)/410));
   showPet(j,beat%2?'mischief1':'mischief0');
   const frame=beat===1?(j.side<0?'left':'right'):beat===3?(j.side<0?'right':'left'):'welcome';
   if(frame!==j.lastCabinet){showSofa(j,frame);if(beat===1||beat===3)tone('cupboard');j.lastCabinet=frame;}
   if(t>=j.deadline){showSofa(j,'smile');showPet(j,'surprise');transition(j,'react',780);window.CastlePetVoiceR44?.play(j.a,'tickle',null,true)}
 }else if(j.phase==='pillowTease'){
 const u=limit((t-j.started)/(j.deadline-j.started),0,1),v=u*u*(3-2*u);j.pillowXY=[j.pillowFrom[0]+(j.pillowTo[0]-j.pillowFrom[0])*v,j.pillowFrom[1]+(j.pillowTo[1]-j.pillowFrom[1])*v-Math.sin(Math.PI*u)*3];pillowAt(j,j.pillowXY,Math.sin(Math.PI*u)*16);if(t>=j.deadline)runPillow(j);
 }else if(j.phase==='pillowChase'){
 const a=j.a;if(chaseCrowded(j,a.x,a.y)){stop();return}pillowAt(j,j.pillowTo,0);if(!a.walking){if(Math.hypot(a.x-j.chaseEnd[0],a.y-j.chaseEnd[1])>1.7){stop();return}catchPillow(j)}else if(t>j.deadline){stop();return}
 }else if(j.phase==='pillowCatch'){
 j.pillowXY=pillowMuzzle(j);pillowAt(j,j.pillowXY,Math.sin((t-j.started)/140)*5);if(t>=j.deadline){if(j.pillowRound++<1&&teasePillow(j))return;j.pillowFrom=j.pillowXY;j.pillowTo=pillowHome(j);showPet(j,'surprise');transition(j,'pillowReturn',760)}
 }else if(j.phase==='pillowReturn'){
 const u=limit((t-j.started)/(j.deadline-j.started),0,1),v=u*u*(3-2*u);pillowAt(j,[j.pillowFrom[0]+(j.pillowTo[0]-j.pillowFrom[0])*v,j.pillowFrom[1]+(j.pillowTo[1]-j.pillowFrom[1])*v-Math.sin(Math.PI*u)*2],-12*Math.sin(Math.PI*u));if(t>=j.deadline){j.pillow?.remove();j.pillow=null;showSofa(j,'release');showPet(j,'happy');j.a.node.classList.add('r93PetExcited');transition(j,'react',780);window.CastlePetVoiceR44?.play(j.a,'stroke',null,true)}
 }else if(j.phase==='chairTickle'){
   // Actual authored paw/bow cels exchange with full chair arm-and-foot poses.
   // If a third actor arrives at the contact point, cease without displacement.
   const crowded=[...actors.values()].some(a=>a!==j.a&&a.node?.isConnected&&Math.hypot(a.x-j.dst[0],1.45*(a.y-j.dst[1]))<8);
   if(crowded){stop();return}
   const beat=Math.floor((t-j.started)/360)%2;showPet(j,beat?'surprise':'mischief0');j.a.node.classList.toggle('r93PetExcited',!!beat);
   showSofa(j,(j.side<0?beat:!beat)?'lift':'duck');
   if(t>=j.deadline){showSofa(j,'smile');showPet(j,'surprise');transition(j,'react',780);window.CastlePetVoiceR44?.play(j.a,'tickle',null,true)}
 }else if(j.phase==='rugTease'){showPet(j,'mischief'+Math.floor((t-j.started)/260)%2);if(t>=j.deadline){showSofa(j,'curl');if(rugSafeRide(j)){showPet(j,'crouch');transition(j,'crouch',420)}else{showPet(j,'surprise');transition(j,'react',780);window.CastlePetVoiceR44?.play(j.a,'tickle',null,true)}}}else if(j.phase==='crouch'&&t>=j.deadline){if(j.kind==='rug'&&!rugSafeRide(j)){showPet(j,'surprise');transition(j,'react',780)}else hopping(j)}
 else if((j.phase==='inside'||j.phase==='rugHide')&&t>=j.deadline)hopping(j,true);
 else if(j.phase==='rugRide'&&!rugSafeRide(j)){if(raf){cancelAnimationFrame(raf);raf=0}hopping(j,true);}
 else if(j.phase==='tease'){
   showPet(j,'mischief'+Math.floor((t-j.started)/320)%2);placePillow(j,t);
   // Sofa frowns and then relaxes in response to the actual paw or tug.
   if(t>j.deadline){j.pillow?.remove();j.pillow=null;showSofa(j,j.kind==='pillow'?'grumpy':'release');showPet(j,'surprise');transition(j,'react',780);window.CastleContactSoundR53?.play('hug')}
 }else if(j.phase==='react'&&t>=j.deadline){showPet(j,'happy');showSofa(j,j.kind==='rug'||j.kind==='chair'||j.kind==='cabinet'||j.kind==='mirror'?'smile':'welcome');transition(j,'happy',1100);window.CastlePetVoiceR44?.play(j.a,'stroke',null,true);fromNode(j.a.node,'heart')}
 else if(j.phase==='happy'&&t>=j.deadline)stop();
 return}
 const s=sofa(),r=rug(),c=chair(),cab=cabinet(),mir=mirror();if((!s&&!r&&!c&&!cab&&!mir)||!safe())return;for(const f of [s,r,c,cab,mir])if(f&&!cache.has(f.kind+'-'+framesFor(f)[0]))warm(f,null);for(const a of actors.values()){const k=petKey(a);if(k&&!cache.has(k+'-'+petFrames[0]))warm(null,a)}if(clock()<next)return;next=clock()+3500;
 const candidates=[...actors.values()].filter(a=>petKey(a)&&awake(a)&&!a.walking&&clock()-(seen.get(a.p.id)||-1e9)>26000).sort((a,b)=>(seen.get(a.p.id)||0)-(seen.get(b.p.id)||0));
 // The kitten prefers a rug; Bulочка prefers the sofa's loose cushion. A nearby idle animal starts on its own, without interrupting care or roaming.
 for(const a of candidates){if(mir&&!mirrorBusy()&&begin(a,'mirror'))return;if(cab&&!cabinetOpen(cab)&&begin(a,'cabinet'))return;if(c&&!chairOccupied(c)&&begin(a,'chair'))return;if(r&&petKey(a)!=='corgi'&&turn++%2===0&&begin(a,'rug'))return;if(s&&begin(a))return;if(r&&begin(a,'rug'))return}
}
stage.addEventListener('pointerdown',e=>{clearRoomGreeting();if(job&&!e.target.closest('.life35Menu'))stop();if(cabinetGentle)clearCabinetGentle();if(mirrorGentle)clearMirrorGentle()},true);
// Let the floor rug answer a normal tap even with no awake pet; don't intercept native clicks/drags.
let rugTap=null;stage.addEventListener('pointerdown',e=>{const s=rug();if(e.isPrimary&&s?.n.contains(e.target))rugTap={x:e.clientX,y:e.clientY,id:e.pointerId};else rugTap=null},true);
stage.addEventListener('pointerup',e=>{const a=rugTap;rugTap=null;if(!a||e.pointerId!==a.id||Math.hypot(e.clientX-a.x,e.clientY-a.y)>12)return;if(rug()?.n.contains(e.target))greetAt=clock()+200;},true);
stage.addEventListener('pointercancel',()=>{rugTap=null},true);
addEventListener('pagehide',()=>{clearRoomCue();clearRoomGreeting();clearGentle();clearCabinetGentle();clearMirrorGentle();stop()});addEventListener('resize',()=>{clearRoomGreeting();if(job)stop()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearRoomCue();clearRoomGreeting();clearGentle();clearCabinetGentle();clearMirrorGentle();stop()}});
// Fast ticks only while a scene is active; a calm room needs no 6x/s scans.
let furnitureTimer=0;function scheduleFurniture(){const runtime=window.CastleRuntimeR108;if(furnitureTimer){if(runtime)runtime.cancel(furnitureTimer);else clearTimeout(furnitureTimer);}const run=()=>{furnitureTimer=0;tick();scheduleFurniture()};furnitureTimer=runtime?runtime.once(run,document.hidden?1600:(job||roomGreeting||gentle||cabinetGentle||mirrorGentle?160:['living','fireplace','kitchen','wardrobe'].includes(room.id)?320:900),{heavy:true,label:'living furniture'}):setTimeout(run,document.hidden?1600:(job||roomGreeting||gentle||cabinetGentle||mirrorGentle?160:['living','fireplace','kitchen','wardrobe'].includes(room.id)?320:900));}scheduleFurniture();
window.CastleFurnitureLifeR71={busy,reserved:()=>job&&{id:job.a.p.id,point:job.chaseEnd||job.dst,seat:job.kind==='rug'?job.seat:null},active:()=>!!job,start:id=>{const a=actors.get(id);const ok=begin(a);if(!ok&&a?.node?.isConnected)ui.bubble(a.node,'Поиграем чуть позже!',1800);return ok},hide:id=>begin(actors.get(id),'hide'),startRug:id=>{const a=actors.get(id);const ok=begin(a,'rug');if(!ok&&a?.node?.isConnected)ui.bubble(a.node,'Ковёр отдохнёт немного!',1800);return ok},startChair:id=>{const a=actors.get(id),ok=begin(a,'chair');if(!ok&&a?.node?.isConnected)ui.bubble(a.node,'Кресло пока отдыхает!',1800);return ok},heroMirror,startMirror:id=>{const a=actors.get(id),ok=begin(a,'mirror');if(!ok&&a?.node?.isConnected)ui.bubble(a.node,'Посмотримся чуть позже!',1800);return ok},canMirror:a=>{const s=mirror(),k=petKey(a);if(!s||mirrorBusy()||mirrorGentle||!k||!awake(a))return false;warm(s,a);return mirrorFrames.every(p=>loaded(s.kind+'-'+p))&&petFrames.every(p=>loaded(k+'-'+p))},startCabinet:id=>{const a=actors.get(id),ok=begin(a,'cabinet');if(!ok&&a?.node?.isConnected)ui.bubble(a.node,'Шкафчик пока отдыхает!',1800);return ok},canCabinet:a=>{const s=cabinet(),k=petKey(a);if(!s||cabinetOpen(s)||!k||!awake(a))return false;warm(s,a);return cabinetFrames.every(p=>loaded(s.kind+'-'+p))&&petFrames.every(p=>loaded(k+'-'+p))},canChair:a=>{const s=chair(),k=petKey(a);if(!s||chairOccupied(s)||!k||!awake(a))return false;warm(s,a);return chairFrames.every(p=>loaded(s.kind+'-'+p))&&petFrames.every(p=>loaded(k+'-'+p))},canRug:a=>{const r=rug(),k=petKey(a);if(!r||!k||!awake(a))return false;warm(r,a);return rugFrames.every(p=>loaded(r.kind+'-'+p))&&petFrames.every(p=>loaded(k+'-'+p))},canPlay:a=>{const s=sofa(),k=petKey(a);if(!s||!k||!awake(a))return false;warm(s,a);return sofaFrames.every(p=>loaded(s.kind+'-'+p))&&petFrames.every(p=>loaded(k+'-'+p))},state:()=>job&&{kind:job.kind,phase:job.phase,id:job.a.p.id},stop};
})();
