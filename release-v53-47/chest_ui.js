/* WORLD_CHEST_V547 — free daily surprise; grant before reveal, no paid random rewards. */
let worldChestBusy=false;
function worldChestRandom(){
 try{return crypto.getRandomValues(new Uint32Array(1))[0]/4294967296}catch{return Math.random()}
}
function worldChestPrize(id,animateIt=false){
 const info=detailsFor(id),art=wearAssets(id)?.idle;if(!info||!art)return;
 openPanel('worldChest','Волшебный сундук!');
 const box=el('div','worldChestReveal worldChestMagic'),stageBox=el('div','worldChestStage');
 const chest=el('div','worldChestTreasure');chest.innerHTML='<span class="worldChestAura"></span><span class="worldChestLid"></span><span class="worldChestBase"></span><span class="worldChestLock">✦</span>';
 const light=el('div','worldChestLight');for(let i=0;i<12;i++){const star=el('i');star.textContent=i%3?'✦':'✧';star.style.cssText='--a:'+i*30+'deg;--d:'+(.04*(i%4))+'s';light.append(star)}
 const img=paintedImage(art.url,'worldChestPrize');img.alt='Новый наряд: '+info.short;
 const title=el('strong');title.textContent=info.label+' · '+info.short;
 const text=el('div','worldChestSubtitle');text.textContent='Какой сюрприз!';
 const reward=el('div','worldChestReward');reward.append(img,title,note('Наряд уже в твоей коллекции.'));
 stageBox.append(chest,light,reward);box.append(text,stageBox);panel.append(box);
 const controls=choices();controls.classList.add('worldChestChoices');controls.hidden=true;
 const outfit=plain('Надеть 💗',()=>{closePanel();wardrobeWear(id);if(dressingRoom)dressingTab(dressingRoom.tabIndex)});
 const collect=plain('В коллекцию ✨',()=>{closePanel();worldCollectionPanel()});controls.append(outfit,collect);
 let timer=0,finishTimer=0,finished=false;
 function reveal(){if(finished||currentPanel!=='worldChest'||!box.isConnected)return;finished=true;clearTimeout(timer);box.classList.add('chestOpened');text.textContent='Вау! Новый наряд!';controls.hidden=false;controls.removeAttribute('inert');}
 if(animateIt&&!reduced.matches){box.classList.add('chestWaiting');controls.setAttribute('inert','');text.textContent='Что же там спрятано?';timer=setTimeout(()=>{if(!box.isConnected)return;box.classList.add('chestGlowing');finishTimer=setTimeout(reveal,720)},780)}
 else reveal();
 const skip=plain('Показать наряд',()=>{reveal();skip.remove()});skip.classList.add('worldChestSkip');if(animateIt&&!reduced.matches){box.append(skip);setTimeout(()=>skip.remove(),1590)}
 onPanelClose=()=>{clearTimeout(timer);clearTimeout(finishTimer);};
}
async function worldChestOpen(){
 if(room?.id!=='wardrobe'||!dressingRoom||dressingRoom.tab!=='world'||worldChestBusy)return;
 worldChestBusy=true;
 try{
  const open=()=>{const ids=worldOutfitIds(),s=worldRewardState(),m=window.CastleWorldRewards.chest(s,ids,window.CastleWorldRewards.localDay(),worldChestRandom);if(m.id){putJSON(worldRewardKey,{...m.state,lastPrize:m.id});return {id:m.id,new:true}}return {id:s.lastPrize&&s.acquired.includes(s.lastPrize)&&ids.includes(s.lastPrize)?s.lastPrize:null,new:false}};
  const result=await (navigator.locks?.request('castle-free-world-chest-v547',open)??open());
  if(room?.id!=='wardrobe'||!dressingRoom)return;
  dressingTab(dressingRoom.tabIndex);
  if(result.id)worldChestPrize(result.id,result.new);else worldCollectionPanel();
 }finally{worldChestBusy=false}
}
function worldCollectionPanel(){
 const ids=worldOutfitIds(),s=worldRewardState();
 openPanel('worldCollection','Моя коллекция нарядов');
 panel.append(note('Собрано '+ids.filter(id=>s.acquired.includes(id)).length+' из '+ids.length+' · все твои наряды остаются навсегда.'));
 const cards=el('div','worldCollectionCards');panel.append(cards);
 for(const id of s.acquired.filter(id=>ids.includes(id))){
  const info=detailsFor(id),art=wearAssets(id)?.idle;if(!info||!art)continue;
  const btn=makeButton('worldCollectionCard','Надеть: '+info.short,'',()=>{closePanel();wardrobeWear(id);if(dressingRoom)dressingTab(dressingRoom.tabIndex)});
  const img=paintedImage(art.url,'');img.alt='';img.loading='lazy';const label=el('span');label.textContent=info.short;btn.append(img,label);cards.append(btn);
 }
 if(!cards.children.length)panel.append(note('Здесь будут твои костюмы. Первый можно выбрать бесплатно.'));
 panel.append(plain('К шкафу',closePanel));
}
/* Fixed-price clothing, never sold as random prizes. Preserve previously owned and worn looks. */
const dressCoinPrices=Object.freeze({lilac:8,pearl:12,mint:12,eveningWaves:16,honeyBraid:18,copperTail:20,porcelainIce:28,porcelainGarden:32,porcelainMoon:36,porcelainGold:40});
function dressOwned(id){
 return !dressCoinPrices[id]||ownedOutfits.some(x=>x.id===id&&x.owned)||json('dressLegacyOwned.v1',[]).includes(id);
}
function dressAllowed(id){return worldUnlocked(id)&&dressOwned(id)}
function dressMigrate(){
 if(json('dressLegacyOwned.v1',null)!==null)return;
 const ids=[json('outfit','rose'),json('partyDress','rose'),json('porcelainPackReturn.v1',null)?.outfit,json('porcelainPackLook.v1',null)].map(x=>x==='mintball'?'mint':x);
 putJSON('dressLegacyOwned.v1',[...new Set(ids.filter(id=>dressCoinPrices[id]))]);
}
function dressDecorate(btn,id){
 const cost=dressCoinPrices[id];if(!cost)return btn;
 if(!dressOwned(id)){btn.classList.add('dressCoinLocked');const badge=el('span','dressCoinBadge');badge.textContent='🪙 '+cost;btn.append(badge);btn.setAttribute('aria-label','Посмотреть наряд: '+(clothes.find(x=>x.id===id)?.title||id)+', '+cost+' монет')}
 return btn;
}
let dressBuyBusy=false;
function dressBuyPanel(id){
 const look=clothes.find(x=>x.id===id);if(!look||!dressCoinPrices[id])return;
 openPanel('dressPurchase',look.title);
 const box=el('div','worldChestReveal'),img=paintedImage(dressingArt(look).url,'worldChestPrize');
 box.append(img);panel.append(box);
 const status=note('🪙 '+coins()+' · Цена: '+dressCoinPrices[id]+' игровых монет');panel.append(status);
 const wear=plain(dressOwned(id)?'Надеть':'Получить за '+dressCoinPrices[id]+' 🪙',async()=>{
  if(dressBuyBusy)return;
  dressBuyBusy=true;wear.disabled=true;
  try{
   if(!dressOwned(id)){
    await purchase('outfits',{...look,cost:dressCoinPrices[id]});
    const row=await db('outfits','get',id);if(!row?.owned)throw Error('Не удалось получить наряд');
    ownedOutfits=ownedOutfits.filter(x=>x.id!==id).concat(row);
   }
   if(currentPanel!=='dressPurchase')return;
   closePanel();if(room.id==='wardrobe'){wardrobeWear(id);dressingTab(dressingRoom.tabIndex)}else if(room.id==='home'){partyMenu()}
  }catch(e){if(status.isConnected)status.textContent=coins()<dressCoinPrices[id]?'Пока не хватает монет. Их можно заработать в мини-играх.':String(e.message||'Попробуй ещё раз.')}
  finally{dressBuyBusy=false;wear.disabled=false}
 });
 panel.append(wear,plain('Назад',closePanel));
}
