#!/usr/bin/env python3
"""Install the optional real-guest travel illustrations into the existing castle."""
from pathlib import Path
import sys

ROOT = Path(sys.argv[1]) if len(sys.argv)>1 else Path('_site')
P = ROOT / 'game.html'
s = P.read_text()
MARKER = '/* Visit journey: only after a real first-time guest is approved. */'
if MARKER in s:
    raise SystemExit('visit journey already installed')

def replace_once(old, new):
    global s
    if s.count(old) != 1:
        raise SystemExit(f'Expected exactly one visit hook, found {s.count(old)}: {old[:130]}')
    s = s.replace(old, new, 1)

STYLE = r'''<style id="visitJourneyStyle">
/* A short local picture story. It does not own or change the network session. */
.visitJourney{position:fixed;inset:0;z-index:2147483647;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;margin:0;padding:max(8px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));border:0;background:radial-gradient(ellipse at 50% 25%,#f3d9ee 0,#e5cdea 48%,#bca9d8 100%);color:#5a365f;box-sizing:border-box;overflow:auto;overscroll-behavior:contain}
.visitJourney[open],div.visitJourney{display:grid;place-items:center}.visitJourney::backdrop{background:#3f285c66}
.visitJourneyCard{width:min(100%,780px);max-height:100%;overflow:auto;box-sizing:border-box;padding:clamp(10px,2vw,20px);background:#fffaf6;border:2px solid #e8c1d9;border-radius:20px;box-shadow:0 12px 40px #27143b42;display:flex;flex-direction:column;gap:8px;align-items:stretch}
.visitJourneyTop,.visitJourneyControls{display:flex;align-items:center;justify-content:space-between;gap:8px}.visitJourneyProgress{font-size:.87rem;font-weight:700;color:#795776}.visitJourney h2{color:#5a365f;font-size:clamp(1.05rem,3.8vw,1.55rem);line-height:1.2;text-align:center;margin:0}.visitJourneyCaption{margin:0;text-align:center;line-height:1.35;min-height:1.4em;font-size:clamp(.85rem,2.7vw,1rem)}
.visitJourneyPicture{display:grid;place-items:center;position:relative;width:100%;padding:0;max-height:min(68dvh,520px);aspect-ratio:3/2;overflow:hidden;border:1px solid #efd9e7;border-radius:14px;cursor:pointer;background:linear-gradient(145deg,#fbdcec,#eae6ff);color:#785179}
.visitJourneyImage{display:block;width:100%;height:100%;object-fit:contain;position:absolute;inset:0}.visitJourneyImage[hidden]{display:none}.visitJourneyPlaceholder{font-size:clamp(2rem,10vw,4rem);line-height:1.15;text-align:center;pointer-events:none}.visitJourneyPlaceholder[hidden]{display:none}
.visitJourneySkip,.visitJourneyNext{min-height:44px;padding:8px 14px;border:1px solid #dcb4d3;border-radius:20px;font:700 .94rem system-ui;color:#5a365f;background:#fff2fb;cursor:pointer;touch-action:manipulation}.visitJourneyNext{background:#eed4ee;border-color:#c49bc9;min-width:110px}.visitJourney button:focus-visible{outline:3px solid #a477bf;outline-offset:3px}.visitJourneyDots{color:#af8bb6;letter-spacing:2px;white-space:nowrap;line-height:1}
@media (max-height:500px) and (orientation:landscape){.visitJourneyCard{padding:8px;gap:4px;width:min(100%,580px)}.visitJourneyPicture{max-height:44dvh}.visitJourneyCaption{font-size:.82rem}.visitJourneySkip,.visitJourneyNext{min-height:40px;padding:6px 12px}}
@media(prefers-reduced-motion:reduce){.visitJourney *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style>'''
replace_once('</head>', STYLE+'\n</head>')

JS = r'''/* Visit journey: only after a real first-time guest is approved. */
const visitJourneyFrames=Object.freeze([
 {title:"Собираемся в гости",caption:"Нарядное зимнее пальто — и пора отправляться в путь!",icon:"❄️ 🧥",image:"assets/visit-journey-1.webp"},
 {title:"Сказочная дорога",caption:"Карета с лошадками мчится по заснеженному облачному королевству.",icon:"🐎 ❄️",image:"assets/visit-journey-2.webp"},
 {title:"Стук в дверь",caption:"Тук-тук! Подружка уже рядом.",icon:"🏰 🚪",image:"assets/visit-journey-3.webp"}
]);
let visitJourneyView=null;
function visitJourneyWarm(session){
 // Image loading is optional and completely separate from join/sync.
 if(!session?.journeyPending)return;
 try{session.journeyPictures=visitJourneyFrames.map(frame=>{const img=new Image();img.decoding='async';img.src=frame.image;return img})}catch{}
}
function visitJourneyClose(session=null,restoreFocus=true){
 const v=visitJourneyView;if(!v||session&&v.session!==session)return;
 visitJourneyView=null;clearTimeout(v.timer);v.timer=0;
 document.removeEventListener('visibilitychange',v.visibility);
 for(const source of v.knockSources||[])try{source.stop();source.disconnect()}catch{}
 if(v.native&&v.dialog.open)try{v.dialog.close()}catch{}
 v.dialog.remove();
 if(v.session)delete v.session.journeyPictures;
 if(restoreFocus&&visit===v.session&&visiting()&&v.session.self?.status==='approved'){
  // Keep the original queued real greeting; show it now, not during the pictures.
  try{$('#visitEntry')?.focus({preventScroll:true})}catch{}
  visitFriendRenderScene();
 }
}
function visitJourneySchedule(v){
 clearTimeout(v.timer);v.timer=0;
 if(visitJourneyView!==v||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 v.timer=setTimeout(()=>visitJourneyAdvance(v),3100);
}
function visitJourneyKnock(v){
 // A tiny original wooden two-knock sound, not an external recording.
 // The same switch as all other castle effects, never loud or repeated.
 if(!prefs.fx||document.hidden)return;
 try{
  const a=getAudio();if(!a||a.state==='closed')return;
  const start=a.currentTime+.015;
  v.knockSources=[];
  for(let i=0;i<2;i++)for(const [freq,level,type] of [[170,.065,'triangle'],[285,.018,'sine']]){
   const time=start+i*.19,o=a.createOscillator(),g=a.createGain();
   o.type=type;o.frequency.setValueAtTime(freq*(i===0?1:.92),time);o.frequency.exponentialRampToValueAtTime(freq*.61,time+.085);
   g.gain.setValueAtTime(.0001,time);g.gain.linearRampToValueAtTime(level,time+.004);g.gain.exponentialRampToValueAtTime(.0001,time+.112);
   o.connect(g);g.connect(a.destination);o.onended=()=>{try{o.disconnect();g.disconnect()}catch{}};
   v.knockSources.push(o);o.start(time);o.stop(time+.125);
  }
 }catch{}
}
function visitJourneyRender(v){
 if(visitJourneyView!==v||visit!==v.session||!visiting())return visitJourneyClose(v.session,false);
 const frame=visitJourneyFrames[v.step],last=v.step===visitJourneyFrames.length-1;
 v.progress.textContent=`История ${v.step+1} из ${visitJourneyFrames.length}`;
 v.title.textContent=frame.title;v.caption.textContent=frame.caption;v.placeholder.textContent=frame.icon;
 v.dots.textContent=visitJourneyFrames.map((_,i)=>i===v.step?'●':'○').join(' ');
 v.next.textContent=last?'Войти в замок':'Дальше';
 v.picture.setAttribute('aria-label',last?'Войти в замок':'Следующая картинка');
 const token=++v.imageToken,img=new Image();img.className='visitJourneyImage';img.alt='';img.draggable=false;img.decoding='async';
 img.hidden=true;v.placeholder.hidden=false;v.picture.replaceChildren(v.placeholder,img);
 img.onload=()=>{if(visitJourneyView!==v||token!==v.imageToken||!img.naturalWidth)return;img.hidden=false;v.placeholder.hidden=true};
 img.onerror=()=>{if(visitJourneyView===v&&token===v.imageToken){img.hidden=true;v.placeholder.hidden=false}};
 img.src=frame.image;if(img.complete&&img.naturalWidth)img.onload();
 // Existing sound respects the game's sound toggle. Failure never pauses the story.
 if(v.step===2&&!v.knocked){v.knocked=true;visitJourneyKnock(v)}
 visitJourneySchedule(v);
}
function visitJourneyAdvance(v){
 if(visitJourneyView!==v)return;
 if(v.step+1===visitJourneyFrames.length)return visitJourneyClose(v.session);
 v.step++;visitJourneyRender(v);
}
function visitJourneyStart(session){
 // Never show on create, restore, pending approval, denial or duplicate sync.
 if(visit!==session||!session?.journeyPending||session.journeyShown||session.self?.role!=='guest'||session.self?.status!=='approved'||!session.members?.some(m=>m.role==='host'&&m.status==='approved'))return false;
 session.journeyPending=false;
 let v=null;
 try{
  const native=typeof HTMLDialogElement!=='undefined'&&typeof HTMLDialogElement.prototype.showModal==='function',dialog=el(native?'dialog':'div','visitJourney'),card=el('section','visitJourneyCard'),topRow=el('div','visitJourneyTop'),progress=el('span','visitJourneyProgress'),skip=el('button','visitJourneySkip'),title=el('h2'),caption=el('p','visitJourneyCaption'),picture=el('button','visitJourneyPicture'),placeholder=el('span','visitJourneyPlaceholder'),controls=el('div','visitJourneyControls'),dots=el('span','visitJourneyDots'),next=el('button','visitJourneyNext');
  dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','Путешествие в гости');dialog.setAttribute('aria-describedby','visit-journey-caption');caption.id='visit-journey-caption';caption.setAttribute('aria-live','polite');
  skip.type=next.type=picture.type='button';skip.textContent='Пропустить';dots.setAttribute('aria-hidden','true');placeholder.setAttribute('aria-hidden','true');
  topRow.append(progress,skip);controls.append(dots,next);card.append(topRow,title,picture,caption,controls);dialog.append(card);
  v={session,dialog,native,progress,title,caption,picture,placeholder,dots,next,skip,step:0,timer:0,imageToken:0,knocked:false,knockSources:[]};
  v.visibility=()=>visitJourneySchedule(v);
  skip.onclick=()=>visitJourneyClose(session);next.onclick=picture.onclick=()=>visitJourneyAdvance(v);
  dialog.addEventListener('cancel',e=>{e.preventDefault();visitJourneyClose(session)});
  dialog.addEventListener('close',()=>{if(visitJourneyView===v)visitJourneyClose(session)});
  for(const type of ['pointerdown','pointermove','pointerup','click'])dialog.addEventListener(type,e=>e.stopPropagation());
  dialog.addEventListener('keydown',e=>{
   e.stopPropagation();
   if(e.key==='Escape'){e.preventDefault();visitJourneyClose(session);return}
   if(e.key!=='Tab')return;
   const order=[skip,picture,next],i=order.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();next.focus()}else if(!e.shiftKey&&i===order.length-1){e.preventDefault();skip.focus()}
  });
  document.body.append(dialog);visitJourneyView=v;
  if(native)dialog.showModal();
  visitJourneyRender(v);
  session.journeyShown=true;
  document.addEventListener('visibilitychange',v.visibility);
  try{next.focus({preventScroll:true})}catch{}
  return true;
 }catch{
  if(v&&visitJourneyView===v)visitJourneyClose(session,false);else v?.dialog?.remove();
  return false;
 }
}
addEventListener('pagehide',()=>visitJourneyClose(null,false));
'''
replace_once('function visitFriendPortrait(member){', JS+'\nfunction visitFriendPortrait(member){')
# Mark only an explicit join, never creation or same-tab art restore. Preload
# pictures after successful join (but still do not display/claim admission).
replace_once('lastAction:0,party:0,fail:0,n:0},"join"===e&&(readVisitInvite()',
             'lastAction:0,party:0,fail:0,n:0,journeyPending:"join"===e},"join"===e&&(visitJourneyWarm(visit),readVisitInvite()')
# Modal appears before the courtyard transition; the original visitPoll and
# requests remain active under it, so real approval, events and presence persist.
replace_once('"waiting"===o&&visiting()&&(e.after=Math.max(e.after,...(t.events||[]).map(e=>Number(e.id)||0)),visitMoveRoom("courtyard")',
             '"waiting"===o&&visiting()&&(e.after=Math.max(e.after,...(t.events||[]).map(e=>Number(e.id)||0)),visitJourneyStart(e),visitMoveRoom("courtyard")')
# Defer rendering the real greeting already queued by the existing sync logic.
# No change to its approval/deduplication checks; play once when the trip closes.
replace_once('if(visitFriendSceneNode||!visitFriendSceneQueue.length)return;',
             'if(visitJourneyView||visitFriendSceneNode||!visitFriendSceneQueue.length)return;')
# Remote closure/kick/time limit must not leave the modal over a finished visit.
replace_once('function endVisit(e,reason=null,priorStatus=null,priorMembers=null){const t=visit;if(t){',
             'function endVisit(e,reason=null,priorStatus=null,priorMembers=null){const t=visit;if(t){if(visitJourneyView?.session===t)visitFriendSceneQueue=[];visitJourneyClose(t,false);')
P.write_text(s)
print('Installed guest-only approved travel story in game.html')
