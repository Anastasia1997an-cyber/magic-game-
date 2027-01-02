/* Whole illustrated musicians, drawn as two complete cels per instrument.
   Existing audio clock, mixing state, recordings and default faces remain intact. */
(() => {
 'use strict';
 const key='cloudCastle.studioInputMode.r59';
 const species=new Set(['cat','rabbit','dog','sheep','unicorn','dragon']);
 const styles={natKhomus:'khomus',jewsharp:'khomus',toyDrum:'drum',bongo:'drum',guitarR59:'guitar',ukulele:'guitar'};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const state=new WeakMap();
 let mode=matchMedia('(pointer:coarse)').matches||innerWidth<=700?'tap':'drag',pending=null;
 try { const saved=localStorage.getItem(key);if(saved==='tap'||saved==='drag')mode=saved; }catch{}
 function setup(onChange){
  const buttons=[...document.querySelectorAll('[data-r59-input]')],hint=document.querySelector('.studio-drag-hint');
  function refresh(){document.body.dataset.studioInput=mode;for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.r59Input===mode));if(hint)hint.textContent=mode==='tap'?'① Выбери звук  ② Нажми на зверька':'Перетащи инструмент прямо к зверьку или нажми на карточку';}
  for(const b of buttons)b.addEventListener('click',()=>{mode=b.dataset.r59Input;pending=null;try{localStorage.setItem(key,mode)}catch{}refresh();onChange?.();});
  refresh();
 }
 function render(card,pet,id){
  const kind=styles[id],old=state.get(card);
  if(old?.kind===kind&&old?.pet===pet)return;
  old?.wrap?.remove();delete card.dataset.r59Instrument;delete card.dataset.r59Frame;
  const entry={kind,pet,wrap:null};state.set(card,entry);
  if(!kind||!species.has(pet))return;
  const wrap=document.createElement('span');wrap.className='r59InstrumentPose';wrap.setAttribute('aria-hidden','true');entry.wrap=wrap;
  const imgs=['a','b'].map(frame=>{const img=document.createElement('img');img.alt='';img.draggable=false;img.className='r59Cel r59Cel-'+frame;img.src='./assets/studio-musicians-r59/'+pet+'-'+kind+'-'+frame+'.webp';wrap.append(img);return img;});
  card.querySelector('.animal').append(wrap);
  Promise.all(imgs.map(img=>img.decode())).then(()=>{if(state.get(card)!==entry)return;card.dataset.r59Instrument=kind;card.dataset.r59Frame='a';}).catch(()=>{wrap.remove();});
 }
 function phase(card,{id,amp,moving,phase}){
  if(!card.dataset.r59Instrument)return;
  const kind=card.dataset.r59Instrument,active=moving&&!reduced.matches&&styles[id]===kind;
  const frame=active&&(kind==='drum'?amp>.18:kind==='khomus'?amp>.22:amp>.1&&Math.floor(phase*4)%2===1)?'b':'a';
  if(card.dataset.r59Frame!==frame)card.dataset.r59Frame=frame;
 }
 window.CastleStudioR59={setup,mode:()=>mode,pending:()=>pending,setPending:id=>pending=id,takePending:()=>{const id=pending;pending=null;return id;},render,phase};
})();
