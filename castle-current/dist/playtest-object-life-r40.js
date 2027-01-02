/* Natural wall/window observation, raised hand and a correctly seated rocking pony. */
(()=>{'use strict';if(!window.CastlePlaytestR34||!window.CastleLifeR39)return;const ui=window.CastleLifeR39,root='./assets/playtest-object-life-r40/';
let token=0,job=null;const rocker=new Image();rocker.src=root+'rocker-rose.webp';
function exact(){try{const d=dressingData();return girl?.dataset.outfit==='rose'&&!worldPreviewId()&&d.eyes==='natural'&&d.lips==='natural'&&['glasses','necklace','earrings','clip'].every(x=>d[x]==='none')}catch{return false}}
function clear(){token++;if(job){clearTimeout(job.timer);clearTimeout(job.faceTimer);job.actor?.classList.remove('r40WallTouch','r40WindowLook','r40ReachUp','r40FrontLook');job=null}}
const windows={living:[[.018,.28],[.35,.65],[.72,.99]],bedroom:[[.02,.29],[.35,.72]],wardrobe:[[.76,.99]],art:[[.25,.72]],sound:[[.26,.69]],school:[[.28,.68]],kitchen:[[0,.16],[.84,1]],bathroom:[[0,.24],[.76,1]],pillows:[[.02,.3],[.35,.65],[.7,1]],nursery:[[.2,.7]],home:[[.08,.88]]};
function isWindow(x,y){return y<.55&&(windows[room.id]||[]).some(([l,r])=>x>=l&&x<=r)}
const oldFloor=walkOnFloor;walkOnFloor=function(cx,cy){
 if(!ui.safe()||!stage.isConnected)return oldFloor(cx,cy);
 const s=stage.getBoundingClientRect(),rx=(cx-s.left)/s.width,ry=(cy-s.top)/s.height;
 if(ry>=0&&ry<.56&&rx>=0&&rx<=1&&room.id!=='courtyard'&&!stage.classList.contains('clothesOpen')&&!stage.classList.contains('vanityFocus')&&!stage.classList.contains('inToyCircle')){
  clear();const actor=girl,here=room.id,own=++token,windowLook=isWindow(rx,ry),floor=window.CastleTestNavR36?.map();let y=limit((floor?.min??68)+1,66,91);
  abortHero();walkPrincess(limit(rx*100,10,90),y,()=>{if(own!==token||girl!==actor||room.id!==here||!ui.safe())return;const c=windowLook?'r40WindowLook':'r40WallTouch';actor.classList.add(c);job={actor,room:here,timer:0,faceTimer:0};
   if(exact())animate(actor,c,1800);else{actor.classList.add('life35MirrorFacing');setTimeout(()=>actor.classList.remove('life35MirrorFacing'),1600)}
   job.timer=setTimeout(()=>{if(!job||own!==token||!actor.isConnected||room.id!==here)return;actor.classList.remove(c);actor.classList.add('r40FrontLook');window.CastleActionVoiceR40?.event(windowLook?'window':'wall');ui.bubble(actor,windowLook?'Как красиво за окном!':'Какие красивые узоры!',2100);job.faceTimer=setTimeout(clear,2400)},1600)
  });return
 }
 const result=oldFloor(cx,cy);
 if(ry>=.56&&ui.safe()){const w=heroWalk;if(w){const done=w.end;w.end=()=>{done?.();window.CastleActionVoiceR40?.event('walk')}}else window.CastleActionVoiceR40?.event('walk')}return result
};
const oldPlay=playWith;let bypass=false;
playWith=function(n){if(!bypass&&ui.safe()&&n?.dataset?.word==='mobile'&&n.isConnected){
  const sr=stage.getBoundingClientRect(),r=n.getBoundingClientRect(),h=girl.getBoundingClientRect(),x=(r.left+r.width*.5-sr.left)/sr.width*100,y=limit((r.bottom+h.height*.82-sr.top)/sr.height*100,window.CastleTestNavR36?.map().min||68,90);const gap=limit(h.width*.33/sr.width*100,4,10);
  clear();if(ui.approach(n,(actor,side)=>{face(actor,side);animate(actor,'r40ReachUp',1450);n.classList.add('r40MobileSwing');setTimeout(()=>n.classList.remove('r40MobileSwing'),1550);tone('tap');ui.bubble(actor,'Какие красивые звёздочки!',1300);window.CastleActionVoiceR40?.event('object:mobile')},{gap,x,y}))return
 }const result=oldPlay(n);return result};
function mountRocker(o,id){window.CastleActionVoiceR40?.event('toy.horse');if(id!=='princess'||!exact()||!rocker.complete||!rocker.naturalWidth)return;const piece=o.querySelector('.piece');if(!piece)return;const im=el('img','r40RockerCombined');im.alt='';im.src=rocker.src;im.draggable=false;piece.append(im);o.classList.add('r40MountedRocker')}
function stopRocker(o){o?.querySelector('.r40RockerCombined')?.remove();o?.classList.remove('r40MountedRocker')}
stage.addEventListener('pointerdown',()=>{if(job)clear()},true);addEventListener('pagehide',clear);setInterval(()=>{if(job&&(!job.actor.isConnected||room.id!==job.room||heroWalk||roomTransition||!shade.hidden))clear()},250);
window.CastleObjectLifeR40={mountRocker,stopRocker};
})();
