"""Use native scrolling, explicit touch drag gestures, and no page selection on iOS."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
repl('Нажми на звук или перетащи его за ручку <b aria-hidden="true">⠿</b> прямо на питомца.',
 'Нажми на звук или перетащи за ручку <b aria-hidden="true">⠿</b>. Можно также чуть удержать любую карточку.')
repl("b.addEventListener('pointerdown',dragStart);b.addEventListener('pointermove',dragMove);b.addEventListener('pointerup',dragUp);b.addEventListener('pointercancel',dragCancel);b.addEventListener('lostpointercapture',dragCancel);",
 "b.addEventListener('pointerdown',dragStart);")
a=s.index('let drag=null,lastDrop=null;')
b=s.index('async function assign(id,i){',a)
code=r"""
let drag=null,lastDrop=null;
function studioEditable(target){
 return !!target?.closest?.('input:not([type=range]):not([type=button]):not([type=checkbox]),textarea,[contenteditable=true]');
}
// The game canvas and text are never intended for selection or native image dragging.
// Keep editable recording/song name fields normal.
for(const ev of ['selectstart','contextmenu','dragstart'])document.addEventListener(ev,e=>{if(!studioEditable(e.target))e.preventDefault();},true);
function dragTarget(x,y){
 const hit=document.elementFromPoint(x,y)?.closest('.member');
 if(hit&&band.contains(hit))return hit;
 // Allow a small fingertip margin, never a drop in the scrolling sound panel.
 const bounds=band.getBoundingClientRect();
 if(x<bounds.left-12||x>bounds.right+12||y<bounds.top-12||y>bounds.bottom+12)return null;
 let best=null,dist=Infinity;
 for(const m of band.children){
  const r=m.getBoundingClientRect();
  if(!r.width||!r.height||x<r.left-12||x>r.right+12||y<r.top-12||y>r.bottom+12)continue;
  const d=Math.hypot(x-(r.left+r.right)/2,y-(r.top+r.bottom)/2);
  if(d<dist){best=m;dist=d;}
 }return best;
}
function dragBegin(b,id,x,y,touch,grip){
 lastDrop=null;
 drag={id,x,y,lastX:x,lastY:y,b,s:b.dataset.sound,ghost:null,touch,grip,timer:0,scrolling:false};
 return drag;
}
function dragShow(d,x,y){
 if(drag!==d)return;
 if(!d.ghost){
  d.ghost=d.b.cloneNode(true);d.ghost.classList.add('drag-ghost');d.ghost.setAttribute('aria-hidden','true');
  d.ghost.tabIndex=-1;d.ghost.disabled=true;d.ghost.querySelector('.drag-grip')?.remove();document.body.append(d.ghost);
  document.body.classList.add('studioDragging');d.b.classList.add('draggingSource');
 }
 d.lastX=x;d.lastY=y;Object.assign(d.ghost.style,{left:x+'px',top:y+'px'});
 const m=dragTarget(x,y);for(const n of band.children)n.classList.toggle('over',n===m);
}
function clearDrag(){
 if(drag){clearTimeout(drag.timer);drag.ghost?.remove();drag.b?.classList.remove('draggingSource');}
 drag=null;document.body.classList.remove('studioDragging');for(const m of band.children)m.classList.remove('over');
}
function dragFinish(x,y,manualTap=false){
 const d=drag;if(!d)return;
 const m=d.ghost?dragTarget(x,y):null,hadGhost=!!d.ghost,scrolled=d.scrolling;
 clearDrag();
 if(hadGhost||scrolled||manualTap)lastDrop={button:d.b,time:Date.now()};
 if(m){const i=Number(m.dataset.pet);if(Number.isInteger(i)&&i>=0&&i<rows.length){assign(d.s,i);return;}}
 if(manualTap&&!hadGhost&&!scrolled)assign(d.s,selected);
 if(hadGhost&&!m)status('Перетащи звук прямо на питомца.');
}
function dragCancel(e){
 if(!drag||(e&&drag.id!==e.pointerId))return;const d=drag;
 clearDrag();if(d.ghost||d.scrolling||d.grip)lastDrop={button:d.b,time:Date.now()};
}
// Mouse and pen can grab the entire sound card. Touch has a separate native
// touch-events path, because Safari may cancel pointer capture mid-gesture.
function dragStart(e){
 if(e.pointerType==='touch'||e.isPrimary===false||e.button!==0||drag)return;
 const b=e.currentTarget,d=dragBegin(b,e.pointerId,e.clientX,e.clientY,false,!!e.target.closest?.('.drag-grip'));
 try{b.setPointerCapture(e.pointerId)}catch{}
}
function dragMove(e){
 const d=drag;if(!d||d.touch||d.id!==e.pointerId)return;
 if(!d.ghost&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return;
 if(e.cancelable)e.preventDefault();dragShow(d,e.clientX,e.clientY);
}
function dragUp(e){
 const d=drag;if(!d||d.touch||d.id!==e.pointerId)return;
 if(d.ghost&&e.cancelable)e.preventDefault();dragFinish(e.clientX,e.clientY);
}
document.addEventListener('pointermove',dragMove,{passive:false});
document.addEventListener('pointerup',dragUp,{passive:false});
document.addEventListener('pointercancel',e=>{if(drag&&!drag.touch)dragCancel(e);},true);
document.addEventListener('lostpointercapture',e=>{if(drag&&!drag.touch)dragCancel(e);},true);
function studioTouchStart(e){
 if(e.touches.length!==1){if(drag?.touch)dragCancel();return;}
 const b=e.target.closest?.('.pad');if(!b||!pads.contains(b)||drag)return;
 const t=e.changedTouches[0];if(!t)return;
 const grip=!!e.target.closest?.('.drag-grip'),d=dragBegin(b,t.identifier,t.clientX,t.clientY,true,grip);
 if(grip){if(e.cancelable)e.preventDefault();return;}
 // A quick vertical swipe is native scrolling; after a brief hold, any direction is a drag.
 d.timer=setTimeout(()=>{if(drag===d&&!d.scrolling)dragShow(d,d.lastX,d.lastY);},240);
}
function studioTouchMove(e){
 const d=drag;if(!d?.touch)return;
 if(e.touches.length!==1){dragCancel();return;}
 const t=Array.from(e.changedTouches).find(a=>a.identifier===d.id);if(!t)return;
 const x=t.clientX,y=t.clientY,dx=x-d.x,dy=y-d.y;
 d.lastX=x;d.lastY=y;
 if(d.scrolling)return;
 if(!d.ghost&&!d.grip&&Math.hypot(dx,dy)>8){
  clearTimeout(d.timer);
  // A sideways gesture is also a drag; a quick vertical swipe stays native.
  if(Math.abs(dx)>Math.abs(dy)*1.25){if(e.cancelable)e.preventDefault();dragShow(d,x,y);return;}
  d.scrolling=true;return;
 }
 if(!d.ghost&&d.grip&&Math.hypot(dx,dy)>=4)dragShow(d,x,y);
 if(d.ghost||d.grip){if(e.cancelable)e.preventDefault();if(d.ghost)dragShow(d,x,y);}
}
function studioTouchEnd(e){
 const d=drag;if(!d?.touch)return;
 const t=Array.from(e.changedTouches).find(a=>a.identifier===d.id);if(!t)return;
 if(d.ghost||d.grip){if(e.cancelable)e.preventDefault();}
 dragFinish(t.clientX,t.clientY,d.grip);
}
function studioTouchCancel(e){
 const d=drag;if(!d?.touch)return;
 if(Array.from(e.changedTouches).some(t=>t.identifier===d.id)||!e.touches.length)dragCancel();
}
document.addEventListener('touchstart',studioTouchStart,{passive:false,capture:true});
document.addEventListener('touchmove',studioTouchMove,{passive:false,capture:true});
document.addEventListener('touchend',studioTouchEnd,{passive:false,capture:true});
document.addEventListener('touchcancel',studioTouchCancel,{passive:false,capture:true});
window.addEventListener('blur',()=>dragCancel());window.addEventListener('resize',()=>dragCancel());window.addEventListener('pagehide',()=>dragCancel());
document.addEventListener('visibilitychange',()=>{if(document.hidden)dragCancel();});
"""
s=s[:a]+code+s[b:]
css=r"""
/* V53.3: prevent iOS long-press copy/select on the game, preserve native scroll and editable text. */
html,body,body *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
input:not([type=range]):not([type=checkbox]):not([type=button]),textarea,[contenteditable=true]{
 -webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important
}
img,svg,.pad,.drag-grip{-webkit-user-drag:none}
.studio-desk .pad{touch-action:pan-y;-webkit-tap-highlight-color:transparent}
.studio-desk .pad>.drag-grip{touch-action:none;-webkit-user-select:none;user-select:none}
.studio-desk .pad.draggingSource{opacity:.52}
.drag-ghost{z-index:10000!important;pointer-events:none!important;opacity:.97!important;transform:translate(-50%,-88%)!important}
.member.over .animal::before{display:block!important;outline:2px solid #fff4b7}
.member.over .animal{outline:2px dashed #c99c5c;border-radius:20px;outline-offset:-3px}
@media (pointer:coarse), (max-width:620px){
 .studio-desk .pad{grid-template-rows:auto auto 44px!important;min-height:119px}
 .studio-desk .pad>.drag-grip{height:44px!important;min-height:44px;font-size:19px}
 .studio-desk .pad>.drag-grip small{font-size:12px}
}
"""
repl('</style></head><body>',css+'\n</style></head><body>')
p.write_text(s)
