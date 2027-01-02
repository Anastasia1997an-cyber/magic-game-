/* R103: reversible comic pet scenes, original castle cels; no persisted data. */
(()=>{'use strict';
const ui=window.CastleLifeR39,nav=window.CastleTestNavR36,furn=window.CastleFurnitureLifeR71;
if(!window.CastlePlaytestR34||!ui||!nav||!furn)return;
const old={active:furn.active,busy:furn.busy,reserved:furn.reserved,stop:furn.stop},clock=()=>performance.now(),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),ease=n=>{n=clamp(n,0,1);return n*n*(3-2*n)},mix=(a,b,u)=>a+(b-a)*ease(u);
const defaultWardrobe='e1766cfbc533bc637f273f2c324e3e44292fe028f6342e01d9af2f75292cb0ca.webp',openWardrobe='fc745cc7faa03405e0f06c64bd253574f7134561d2b1f804afa125a27c999a09.webp';
const asset='./assets/furniture-life-r71/',frames=['mischief0','mischief1','crouch','jump','surprise','happy'],images=new Map(),filename=n=>(n?.getAttribute('src')||'').split('/').pop().split('?')[0];let job=null,raf=0,next=clock()+7500,lastRoom='',cue=null,lastStop='';
function get(path){if(!images.has(path)){const im=new Image();im.src=path;images.set(path,im)}return images.get(path)}
function ready(path){const im=get(path);return im.complete&&im.naturalWidth>0}
function path(k,c){return asset+k+'-'+c+'.webp'}
function key(a){const p=a?.p,k=p?.id==='corgi'?'corgi':p?.id==='cloud-kitten'?'white':p?.id==='snow-kitten'?null:p?.look==='cat'?'cat':null;return k&&(k==='corgi'||!petPackThemeR18())&&castlePetFrames(p)===castleOrdinaryRefsR18[k==='corgi'?'_corgi':k==='white'?'_cloudKitten':k]?k:null}
function wardrobe(){
 if(room.id!=='wardrobe'||filename(stage.querySelector('.paintBackdrop'))!==defaultWardrobe)return null;
 const n=[...stage.querySelectorAll('.vanityRoomOverlay')].find(x=>filename(x)===openWardrobe);
 const hot=stage.querySelector('.closetHotspot'),st=stage.getBoundingClientRect();
 if(!n||!hot||!st.width||!st.height)return null;
 const b={left:parseFloat(n.style.left),top:parseFloat(n.style.top),width:parseFloat(n.style.width),height:parseFloat(n.style.height)};
 if(!Object.values(b).every(Number.isFinite)||b.width<90||b.left+b.width*.9<45||b.left+b.width*.35>st.width-10)return null;
 return {n,hot,b};
}
function mode(){return wardrobe()?'closet':['living','pillows','fireplace'].includes(room.id)?'slip':null}
function safe(){
 return !!ui.safe()&&!visiting()&&!weatherPetMode()&&!document.hidden&&!heroWalk&&!move?.active&&!storyState?.seat&&!roomTransition&&!window.CastlePlatformEmbedPaused?.()&&!document.querySelector('#castleRestorePrompt,#castleRestoreDialog,.castleRestoreMat,dialog[open]')&&!ui.isMenuOpen?.()&&!old.active?.()&&!window.CastlePetJealousyR40?.busy()&&!window.CastlePetAffectionR70?.active()&&!window.CastlePetSocialR53?.state?.()&&!stage.classList.contains('vanityFocus')&&!stage.querySelector('.closetHotspot[aria-expanded=true],.drawerHotspot[aria-expanded=true],.vanitySeated,.r38Paired,.r38Embrace')&&!actionState?.inBath&&!actionState?.carePet&&!actionState?.ride&&!actionState?.jumping;
}
function awake(a){const n=a?.node;return !!n?.isConnected&&actors.get(a.p.id)===a&&!a.p.bellySleep&&!a.p.tummySad&&!petIsSleeping(a.p.id)&&a.seat==null&&a.storyBed==null&&!['nap','sleep'].includes(a.state)&&!n.matches('.held,.full,.bellySleeping,.inPetTub,.r38Paired,.r38Laugh,.r38Embrace,.tummySad,[data-weather-feeling="scared"],[data-weather-feeling="cold"]')&&!petTouchR16Active.has(n)&&!window.CastleAdultDragonR55?.big(a.p)&&!window.CastleNeeds?.request(a.p.id)&&!window.CastlePetJealousyR40?.waiting(a.p.id)&&!old.busy?.(a.p.id)&&!window.CastlePetSocialR53?.routeStatus?.(a.p.id)}
function route(a,xy,m=nav.petMap()){
 if(!nav.clear(m,...xy))return null;
 const r=(nav.routePetOnMap?nav.routePetOnMap(m,a.x,a.y,...xy):nav.routePet(a.x,a.y,...xy));
 return r?.end&&dist(r.start,[a.x,a.y])<1.1&&dist(r.end,xy)<1.15&&r.length<=34&&r.segments.every(s=>nav.lineClear(m,s.a,s.b))?r:null;
}
function space(a,xy){
 const st=stage.getBoundingClientRect(),ar=a.node.getBoundingClientRect(),g=girl.getBoundingClientRect(),gx=(g.left+g.width/2-st.left)/st.width*100,gy=(g.bottom-st.top)/st.height*100;
 if(Math.abs(xy[0]-gx)*st.width/100<(g.width+ar.width)*.42&&Math.abs(xy[1]-gy)*st.height/100<(g.height+ar.height)*.24)return false;
 return ![...actors.values()].some(b=>b!==a&&b.node?.isConnected&&Math.abs(xy[0]-b.x)*st.width/100<(ar.width+b.node.getBoundingClientRect().width)*.43&&Math.abs(xy[1]-b.y)*st.height/100<(ar.height+b.node.getBoundingClientRect().height)*.24)
}
function choose(a,k){
 const m=nav.petMap(),st=stage.getBoundingClientRect(),p=a.node.getBoundingClientRect(),w=wardrobe(),options=[];
 if(k==='closet'&&!w)return null;
 const tx=w?(w.b.left+w.b.width*.56)/st.width*100:a.x,ty=w?(w.b.top+w.b.height)/st.height*100:a.y;
 const xs=k==='closet'?[tx,tx+6,tx-6,tx+12,tx-10]:[tx+4,tx-4,tx+7,tx-7,tx];
 const ys=k==='closet'?[ty+9,ty+13,ty+17,ty+5]:[ty+3,ty-3,ty,ty+6];
 for(const x of xs)for(const y0 of ys){
  const y=clamp(y0,m.min,m.max),q=[x,y];
  if(x<8||x>92||!space(a,q))continue;
  const r=route(a,q,m);if(!r)continue;
  if(k==='closet'&&(Math.abs(x-tx)*st.width/100>p.width*.75||Math.abs(y-ty)*st.height/100>p.height*.95))continue;
  for(const s of [1,-1]){
   const retreat=[clamp(x+s*(k==='closet'?11:8),9,91),clamp(y+2,m.min,m.max)];
   if(dist(q,retreat)<3||!nav.clear(m,...retreat)||!nav.lineClear(m,q,retreat)||!space(a,retreat))continue;
   options.push({q,r,retreat,flip:k==='closet'?(tx<x?-1:1):s,dx:k==='closet'?(tx-x)*st.width/100:0,dy:k==='closet'?(ty-y)*st.height/100:0,score:r.length+(k==='closet'?Math.abs(x-tx)*2+Math.abs(y-ty):0)})
  }
 }
 return options.sort((a,b)=>a.score-b.score)[0]||null
}
function walk(j,r,run=false){
 if(!r||r.length<.35)return false;
 const a=j.a,t=clock(),ms=run?clamp(550+60*r.length,750,5000):clamp(600+94*r.length,750,7500);
 a.walking={line:r,start:t,ms,after:'idle',run};j.walk=a.walking;faceAnimalMotion(a.node,r,walkLinePoint(r,.06)[0]-a.x,true);setAction(a,'walk',t,ms);window.CastlePetDirectionR39?.begin(a,a.walking);return true
}
function layer(j){
 if(j.kind!=='closet')return;
 const w=wardrobe();if(!w)return;
 j.patch=w.n.cloneNode(false);j.patch.className='r103ClosetPatch';j.patch.hidden=false;j.patch.removeAttribute('id');j.patch.alt='';j.patch.draggable=false;stage.append(j.patch);
 const f=document.createElementNS('http://www.w3.org/2000/svg','svg');
 f.setAttribute('viewBox','0 0 100 48');f.setAttribute('class','r103ClosetFace');f.setAttribute('aria-hidden','true');
 f.innerHTML='<g class="r103Eyes" fill="#79513d" stroke="#fff1d2" stroke-width="1.5"><ellipse cx="22" cy="21" rx="4" ry="6"/><ellipse cx="78" cy="21" rx="4" ry="6"/></g><g class="r103Squint" fill="none" stroke="#79513d" stroke-width="3" stroke-linecap="round"><path d="M17 21q5-5 10 0M73 21q5-5 10 0"/></g><path d="M42 35Q50 42 58 35" fill="none" stroke="#79513d" stroke-width="2.4" stroke-linecap="round"/>';
 f.style.left=w.b.left+w.b.width*.28+'px';f.style.top=w.b.top+w.b.height*.16+'px';f.style.width=w.b.width*.43+'px';f.style.height=w.b.height*.18+'px';stage.append(f);j.face=f
}
function sprite(j,c,angle=0,x=0,y=0,opacity=1){
 const src=get(c==='fall'&&j.fallPath&&ready(j.fallPath)?j.fallPath:path(j.key,c==='fall'?'crouch':c));if(!src.complete||!src.naturalWidth)return;
 if(!j.art){const n=j.a.node.querySelector('.piece');if(!n)return;j.art=document.createElement('img');j.art.alt='';j.art.draggable=false;j.art.className='r103ComicPetArt';j.a.node.classList.add('r103ComicPet');n.append(j.art)}
 if(j.art.src!==src.src)j.art.src=src.src;
 j.art.style.transform='translate('+x+'px,'+y+'px) rotate('+angle+'deg) scaleX('+j.flip+')';j.art.style.opacity=opacity
}
function stop(reason='stop'){
 const j=job;job=null;if(raf){cancelAnimationFrame(raf);raf=0}lastStop=reason;if(!j)return;
 j.patch?.remove();j.face?.remove();j.art?.remove();j.a.node.classList.remove('r103ComicPet');
 if(actors.get(j.a.p.id)===j.a&&j.a.node.isConnected&&j.walk&&j.a.walking===j.walk){j.a.walking=null;j.a.after=null;delete j.a.node.dataset.r40Turning;setAction(j.a,'idle',clock(),900)}
 next=clock()+32000;
}
function finish(j){
 j.patch?.remove();j.face?.remove();j.art?.remove();j.a.node.classList.remove('r103ComicPet');j.art=null;j.phase='retreat';
 const r=route(j.a,j.retreat);
 if(!r||!space(j.a,j.retreat)||!walk(j,r,true)){stop('complete');return}
}
function frame(t){
 const j=job;if(!j)return;
 if(t>j.hardEnd){stop('timeout');return}
 if(!safe()||!awake(j.a)||room.id!==j.room||mode()!==j.kind){stop('interrupted');return}
 if(j.phase==='approach'){
  if(j.a.walking&&j.a.walking!==j.walk){stop('new-motion');return}
  if(!j.a.walking){if(dist([j.a.x,j.a.y],j.q)>1.5||!space(j.a,j.q)){stop('blocked');return}
   j.phase='play';j.start=t;j.walk=null;layer(j);if(j.kind==='closet'&&!j.patch){stop('no-closet');return}
  }
 }else if(j.phase==='retreat'){if(j.a.walking&&j.a.walking!==j.walk){stop('new-motion');return}if(!j.a.walking){stop('complete');return}}
 else if(j.phase==='play'){
  if(j.a.walking||!space(j.a,j.q)){stop('new-motion');return}
  const age=t-j.start,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(j.kind==='closet'){
   const peek=age<700,enter=age>=700&&age<1300,inside=age>=1300&&age<1900,release=age>=1900&&age<2450;
   j.face.dataset.sneeze=String(age>=1600&&age<2130);
   j.patch.style.opacity=peek?String(ease(age/450)):inside?String(1-ease((age-1300)/260)):'1';
   if(peek)sprite(j,'mischief0');
   else if(enter){const u=(age-700)/600;sprite(j,'crouch',0,reduce?0:mix(0,j.dx,u),reduce?0:mix(0,j.dy,u),1-ease((u-.35)/.65))}
   else if(inside)sprite(j,'crouch',0,0,0,0);
   else if(release){if(!j.spoke){j.spoke=true;window.CastlePetVoiceR44?.play(j.a,'grumpy',null,true)}const u=(age-1900)/550;sprite(j,'surprise',reduce?0:Math.sin(u*Math.PI)*8,reduce?0:mix(j.dx,0,u),reduce?0:mix(j.dy,0,u),ease(u*2));}
   else {j.patch.style.opacity=String(1-ease((age-2450)/350));j.face.style.opacity=j.patch.style.opacity;sprite(j,age<3200?'surprise':'mischief1')}
   if(age>3600){finish(j);if(!job)return}
  }else{
   if(age<500)sprite(j,'mischief0');
   else if(age<1150){const u=(age-500)/650,d=stage.clientWidth*(j.retreat[0]-j.q[0])/100*.24;sprite(j,'surprise',reduce?0:Math.sin(u*Math.PI)*32*j.flip,reduce?0:d*Math.sin(u*Math.PI),0)}
   else if(age<1800)sprite(j,'fall');
   else if(age<2250)sprite(j,'crouch',reduce?0:Math.sin((age-1800)/450*Math.PI)*-8*j.flip);
   else sprite(j,'happy');
   if(age>2850){finish(j);if(!job)return}
  }
 }
 raf=requestAnimationFrame(frame)
}
function start(id){
 const k=mode();if(job||!k||!safe())return false;
 const candidates=[...actors.values()].filter(a=>(!id||a.p.id===id)&&!a.walking&&awake(a)&&!window.CastlePetSocialR53?.busy?.(a.p.id)&&key(a));
 for(const a of candidates){
  const pk=key(a);for(const fr of frames)get(path(pk,fr));if(k==='closet')get('./assets/'+openWardrobe);
  if(!frames.every(fr=>ready(path(pk,fr)))||k==='closet'&&!ready('./assets/'+openWardrobe))continue;
  const target=choose(a,k);if(!target)continue;
  const f=k==='slip'?a.node.querySelector('.paintedBeast .pose-belly')?.getAttribute('src'):null;const fallPath=f&&/^\.\/assets\/[A-Za-z0-9._/-]+$/.test(f)?f:null;if(fallPath)get(fallPath);
  job={a,key:pk,kind:k,room:room.id,phase:'approach',hardEnd:clock()+16000,fallPath,...target};if(!walk(job,target.r))job.walk=null;
  raf=requestAnimationFrame(frame);return true;
 }return false;
}
function tick(){
 if(lastRoom!==room.id){stop('room');images.clear();lastRoom=room.id;next=clock()+7500}
 const k=mode(),available=!!k&&safe()&&!job;
 if(!k){cue?.remove();cue=null;return}
 if(k==='closet'&&available){
  if(!cue||!cue.isConnected){cue=document.createElement('button');cue.type='button';cue.className='r103ClosetCue';cue.title='Шкаф шутит';cue.setAttribute('aria-label','Посмотреть шутку живого шкафа');cue.textContent='✦ Шкаф';cue.addEventListener('pointerdown',e=>e.stopPropagation());cue.addEventListener('pointerup',e=>e.stopPropagation());cue.addEventListener('click',e=>{e.stopPropagation();if(!start()){next=clock()+500;const eligible=[...actors.values()].some(a=>awake(a)&&key(a));if(typeof stat==='function')stat(eligible?'Шкаф немного подождёт...':'Позови маленького питомца к шкафу.')}});stage.append(cue)}
  const w=wardrobe();if(w){cue.style.left=clamp(w.b.left+w.b.width*.37,58,stage.clientWidth-58)+'px';cue.style.top=clamp(w.b.top+w.b.height*.09,24,stage.clientHeight-24)+'px'}
 }else{cue?.remove();cue=null}
 if(available&&clock()>=next){
  next=clock()+1200;if(start())next=clock()+42000
 }
}
furn.busy=id=>job?.a.p.id===id||old.busy?.(id);
furn.active=()=>!!job||old.active?.();
furn.reserved=()=>job?{id:job.a.p.id,point:job.phase==='retreat'?job.retreat:job.q,seat:null}:old.reserved?.();
furn.stop=(...args)=>{stop('furniture-stop');return old.stop?.(...args)};
document.addEventListener('pointerdown',e=>{if(job&&!e.target?.closest?.('.r103ClosetCue'))stop('manual')},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop('hidden')});
addEventListener('pagehide',()=>stop('pagehide'));addEventListener('resize',()=>stop('resize'));
(window.CastleRuntimeR108?.every||setInterval)(tick,700,{heavy:true,label:"comic furniture"});
window.CastleComicR103=Object.freeze({start,stop,state:()=>job&&{kind:job.kind,phase:job.phase,id:job.a.p.id},lastStop:()=>lastStop});
})();
