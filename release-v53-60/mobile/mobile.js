/* Camera pans the existing scene; does not change saves, positions or click handlers. */
(()=>{
 const root=document.documentElement,stage=document.getElementById('stage');
 const phone=matchMedia('(max-width:600px) and (orientation:portrait)');
 const nav=document.createElement('nav');nav.id='phoneCamera';nav.setAttribute('aria-label','Масштаб и обзор комнаты');
 nav.innerHTML='<button class="phonePan" id="phoneLeft" title="Посмотреть влево" aria-label="Посмотреть влево">←</button><button id="phoneZoom" aria-label="Показать всю комнату">Вся комната</button><button class="phonePan" id="phoneRight" title="Посмотреть вправо" aria-label="Посмотреть вправо">→</button>';
 document.body.append(nav);
 const dock=document.querySelector('.toolbar.dock'),more=document.createElement('button');
 more.id='phoneMore';more.className='icon';more.type='button';more.textContent='Ещё';more.setAttribute('aria-label','Ещё действия');
 dock.append(more);more.onclick=()=>{const v=!root.hasAttribute('data-phone-more');root.toggleAttribute('data-phone-more',v);more.textContent=v?'Назад':'Ещё';more.setAttribute('aria-label',v?'Основные действия':'Ещё действия')};

 const label=document.createElement('p');label.id='phoneRoomName';document.body.append(label);
 const tags={courtyard:'Двор',living:'Гостиная',kitchen:'Кухня',bathroom:'Ванная',bedroom:'Спальня',wardrobe:'Гардеробная',pillows:'Игровая',home:'Бальный зал',nursery:'Детская'};
 let pan=.5,lastRoom=null,lastClue=null,zoom=true;
 function layout(center=false){
  if(!phone.matches){root.style.removeProperty('--phone-shift');return;}
  const id=stage.dataset.room;
  label.textContent=tags[id]||'Замок';
  const clue=stage.querySelector('.petStoryTrack'),clueID=clue?.dataset.petDiscovery||null;
  const span=Math.max(0,stage.offsetWidth-window.innerWidth+12);
  if(center||lastRoom!==id||(clueID&&clueID!==lastClue)){
   lastRoom=id;
   const g=stage.querySelector('.girl'),r=stage.getBoundingClientRect();
   const localCenter=e=>{const a=e?.getBoundingClientRect();return a&&r.width>0?a.left+a.width/2-r.left:r.width/2};
   let target=localCenter(g);
   if(clue){const c=localCenter(clue);target=Math.abs(c-target)<window.innerWidth-100?(target+c)/2:c;}
   pan=span>0?Math.max(0,Math.min(1,.5+(target-r.width/2)/span)):.5;
  }
  lastClue=clueID;
  root.style.setProperty('--phone-shift',((.5-pan)*span)+'px');
  nav.querySelector('#phoneLeft').disabled=!zoom||span<4||pan<=.01;
  nav.querySelector('#phoneRight').disabled=!zoom||span<4||pan>=.99;
  nav.querySelector('#phoneZoom').textContent=zoom?'Вся комната':'Приблизить';
  nav.querySelector('#phoneZoom').setAttribute('aria-label',zoom?'Показать всю комнату':'Приблизить комнату');
 }
 nav.querySelector('#phoneLeft').onclick=()=>{pan=Math.max(0,pan-.5);layout()};
 nav.querySelector('#phoneRight').onclick=()=>{pan=Math.min(1,pan+.5);layout()};
 nav.querySelector('#phoneZoom').onclick=()=>{zoom=!zoom;root.toggleAttribute('data-phone-overview',!zoom);layout()};
 new MutationObserver(()=>{const clue=stage.querySelector('.petStoryTrack')?.dataset.petDiscovery||null;if(lastRoom!==stage.dataset.room||(clue&&clue!==lastClue))requestAnimationFrame(()=>layout(true));else if(!clue)lastClue=null}).observe(stage,{attributes:true,attributeFilter:['data-room'],childList:true});
 addEventListener('resize',()=>requestAnimationFrame(()=>layout()));
 requestAnimationFrame(()=>layout(true));
})();
