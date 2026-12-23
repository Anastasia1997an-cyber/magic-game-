/* CASTLE_NPC_FRIENDS_V53: local illustrated ballroom friends only. */
let npcNextTurn=0,npcWalk=null;
function npcGuestQuiet(t){return !!(t&&t===toyRoom&&room.id==='pillows'&&!document.hidden&&!visiting()&&shade.hidden&&!roomTransition&&!prefs.speech&&!t.circle&&!t.reading&&!t.rider&&!t.drag&&!pillowRoom?.flight&&!heroWalk&&!move&&!foodDrag&&!careGesture&&!voiceScene&&!castMic&&!partyData&&performance.now()>(t.npcBusyUntil||0));}
function npcGuestStanding(n){return n?.isConnected&&!n.matches('.toyGuestSeated,.toyRidingHide,.guestHeld,.springGuest,.circleStep,.toyGuestWave,.npcGuestJoy,.npcGuestCurious');}
function npcGuestPointClear(t,n,x,y){
 const rect=stage.getBoundingClientRect();if(!rect.width||!rect.height)return false;
 const px=rect.left+rect.width*x/100,py=rect.top+rect.height*y/100;
 const w=n.getBoundingClientRect().width,h=n.getBoundingClientRect().height;
 if(px-w*.47<rect.left+5||px+w*.47>rect.right-5||y<63||y>90)return false;
 const near=[girl,...t.friends.values(),...stage.querySelectorAll('.looseToy,.belongsToyCorner,.trampoline,.ellaTravel,.nurseryBaby,.pet,.playControlDock')];
 for(const a of near){if(!a||a===n||!a.isConnected||!a.getClientRects().length||getComputedStyle(a).visibility==='hidden')continue;const r=a.getBoundingClientRect();
  // Feet/seat clearance, and protect the bottom controls.
  const prop=a.matches('.looseToy,.belongsToyCorner,.trampoline,.playControlDock');
  if(px+w*(prop ? .25 : .35)>r.left&&px-w*(prop ? .25 : .35)<r.right&&py>r.top+(prop?0:r.height*.52)-5&&py-h*.22<r.bottom+7)return false;
 }
 return true;
}
function npcGuestFinishWalk(job=npcWalk){if(!job)return;cancelAnimationFrame(job.raf);job.node.classList.remove('npcGuestWalking');if(npcWalk===job)npcWalk=null;}
function npcGuestWalk(t,n){
 if(reduced.matches||!npcGuestQuiet(t)||!npcGuestStanding(n))return false;
 const [sx,sy]=guestSpot(n);if(!Number.isFinite(sx)||!Number.isFinite(sy))return false;
 const candidates=Array.from({length:8},(_,i)=>[sx+(i%2?1:-1)*(5+Math.random()*5),limit(sy+(Math.random()-.5)*8,65,89)]);
 const dest=candidates.find(([x,y])=>[.33,.66,1].every(f=>npcGuestPointClear(t,n,sx+(x-sx)*f,sy+(y-sy)*f)));
 if(!dest)return false;
 const job={node:n,raf:0,start:performance.now(),room:t,zone:t.zone};npcWalk=job;n.classList.add('npcGuestWalking');
 const duration=1100+Math.random()*450;
 const tick=now=>{if(npcWalk!==job||!npcGuestQuiet(t)||t.zone!==job.zone||!npcGuestStanding(n)){npcGuestFinishWalk(job);return;}
  const r=limit((now-job.start)/duration,0,1),p=r*r*(3-2*r),x=sx+(dest[0]-sx)*p,y=sy+(dest[1]-sy)*p;
  if(!npcGuestPointClear(t,n,x,y)){npcGuestFinishWalk(job);return;}setGuestSpot(n,x,y);t.spots[t.zone][n.dataset.id]=[x,y];
  if(r<1)job.raf=requestAnimationFrame(tick);else npcGuestFinishWalk(job);
 };job.raf=requestAnimationFrame(tick);return true;
}
function npcGuestReaction(n,kind='joy'){if(!n?.isConnected)return;animate(n,kind==='curious'?'npcGuestCurious':kind==='wave'?'toyGuestWave':'npcGuestJoy',850);if(kind!=='curious')fromNode(n,kind==='wave'?'heart':'star');}
function npcGuestTick(){const t=toyRoom;if(!npcGuestQuiet(t)||npcWalk||!t.friends.size||performance.now()<npcNextTurn)return;npcNextTurn=performance.now()+3500+Math.random()*4200;
 const cast=[...t.friends.values()].filter(npcGuestStanding);if(!cast.length)return;const n=cast[Math.floor(Math.random()*cast.length)];
 if(Math.random()<.66&&npcGuestWalk(t,n))return;if(!reduced.matches)npcGuestReaction(n,Math.random()<.6?'curious':'wave');
}
function npcGuestFreePad(t,n){const pads=pillowRoom?.pads||[];return pads.find(p=>p!==pillowRoom.stand&&p!==pillowRoom.flight?.pad&&![...t.friends.values()].some(o=>o!==n&&o.classList.contains('toyGuestSeated')&&o.dataset.seatPad===p.dataset.key)&&stage.querySelector('.ellaTravel')?.ellaPillowStand!==p&&stage.querySelector('.ellaTravel')?.ellaPillowFlight?.pad!==p);}
function npcGuestSeat(t,n){const p=npcGuestFreePad(t,n);if(!p){stat('Подушки пока заняты');return;}const id=n.dataset.id;t.spots[t.zone][id]=guestSpot(n);setGuestSpot(n,...padAnchor(p));n.dataset.seatPad=p.dataset.key;n.classList.add('toyGuestSeated');tone('hello');}
function npcGuestMenu(n){const t=toyRoom;if(!t||!n?.isConnected||!t.friends.has(n.dataset.id)||t.circle||pillowRoom?.flight||n.classList.contains('springGuest')||!shade.hidden||visiting())return;if(t.reading){fromNode(n,'heart');return;}
 npcGuestFinishWalk();const id=n.dataset.id;openPanel('localFriend',toyGuestName(id)||'Друг с бала');ignoreOpeningRelease=true;
 const portrait=el('div','npcGuestIntro');portrait.append(seatedGuestArt(id,true),note('Чем займёмся вместе?'));panel.append(portrait);
 const grid=choices();grid.classList.add('npcGuestChoices');const action=(label,fn)=>{const b=choice(grid,label,'',()=>{closePanel();if(toyRoom!==t||!n.isConnected)return;t.npcBusyUntil=performance.now()+2300;fn();});b.textContent=label;};
 action('💗 Поздороваться',()=>{npcGuestReaction(n,'wave');tone('hello');});
 if(n.classList.contains('toyGuestSeated'))action('Встать',()=>{n.classList.remove('toyGuestSeated');delete n.dataset.seatPad;setGuestSpot(n,...t.spots[t.zone][id]||guestSpot(n));tone('tap');});
 if(t.zone==='toys'){
  if(t.artId==='horse')action('🐴 Качаться на пони',()=>startRocker(id));
  else if(t.toy)action('🧸 Играть вместе',()=>{toyReact(t.toy,t.artId);npcGuestReaction(n,'joy');});
  action('🧸 Выбрать игрушку',openToyChest);
  action('🪶 К подушкам',()=>setToyZone('cushions'));
 }else{
  if(!n.classList.contains('toyGuestSeated'))action('☁️ Сесть на подушку',()=>npcGuestSeat(t,n));
  action('🪶 Прыгнуть',()=>{if(n.classList.contains('toyGuestSeated')){n.classList.remove('toyGuestSeated');delete n.dataset.seatPad;setGuestSpot(n,...t.spots[t.zone][id]||guestSpot(n));}joinToyJump(null,n);});
  action('📖 Послушать сказку',openToyBooks);
  action('🧸 К игрушкам',()=>setToyZone('toys'));
 }
 action('👋 Попрощаться',()=>{npcGuestReaction(n,'wave');tone('hello');putJSON('playroomGuests',toyGroup().filter(key=>key!==id));delete t.spots.toys[id];delete t.spots.cushions[id];setTimeout(()=>{if(toyRoom===t&&n.isConnected&&t.friends.get(id)===n&&!toyGroup().includes(id)){if(t.rider===id)stopRocker();n.remove();t.friends.delete(id);t.invite?.setAttribute('aria-pressed',String(!!t.friends.size));}},850);});
}
setInterval(npcGuestTick,1150);
