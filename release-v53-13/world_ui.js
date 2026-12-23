/* World-only unlock/preview adapter. Never save a locked try-on to the normal outfit key. */
const worldRewardKey='worldWardrobeRewards-v1';
function worldOutfitIds(){
 const c=window.CastleNational;
 return [...new Set((c?.worldGroups||[]).flatMap(g=>[g,...Object.keys(c.variants?.[g]||{})]).filter(id=>c.records?.[id]?.art?.idle?.url))];
}
function worldIsOutfit(id){return worldOutfitIds().includes(id)}
function worldRewardState(){
 const ids=worldOutfitIds(),raw=json(worldRewardKey,null),worn=json('outfit','rose');
 const s=window.CastleWorldRewards.normalize(raw,ids,worn);
 if(raw==null&&s.acquired.length)putJSON(worldRewardKey,s);
 return s;
}
function worldUnlocked(id){return !worldIsOutfit(id)||worldRewardState().acquired.includes(id)}
function worldSavedOutfit(){
 if(json('heroAfterBath',false)===true)return bathrobeLook;
 const saved=json('outfit','rose');
 const id=worldUnlocked(saved)?saved:'rose';
 return clothes.find(x=>x.id===id)||clothes[0];
}
function worldPreviewId(){return room?.id==='wardrobe'&&dressingRoom?.worldPreview||null}
function worldClearPreview(){
 if(!dressingRoom?.worldPreview)return;
 dressingRoom.worldPreview=null;
 if(room?.id==='wardrobe'&&girl?.isConnected)replaceHeroArt();
}
function worldTryOn(id,animateIt=true){
 if(room?.id!=='wardrobe'||!dressingRoom||!worldIsOutfit(id)||worldUnlocked(id))return false;
 dressingRoom.worldPreview=id;
 dressingRoom.cultureFocus=id;
 if(!replaceHeroArt()){dressingRoom.worldPreview=null;return false}
 if(animateIt)fromNode(girl,'star');
 tone('fabric');
 dressingTab(dressingRoom.tabIndex);
 return true;
}
function worldChooseFirst(id){
 if(room?.id!=='wardrobe'||!dressingRoom||worldPreviewId()!==id)return;
 const ids=worldOutfitIds(),m=window.CastleWorldRewards.choose(worldRewardState(),id,ids);
 if(!m.id){dressingTab(dressingRoom.tabIndex);return}
 // Commit access before committing the ordinary outfit. A reload cannot strand a locked saved look.
 putJSON(worldRewardKey,m.state);
 worldClearPreview();wardrobeWear(id);
 dressingTab(dressingRoom.tabIndex);
}
function worldChestOpen(){
 if(room?.id!=='wardrobe'||!dressingRoom||dressingRoom.tab!=='world')return;
 const ids=worldOutfitIds(),m=window.CastleWorldRewards.chest(worldRewardState(),ids,window.CastleWorldRewards.localDay());
 if(!m.id){dressingTab(dressingRoom.tabIndex);return}
 putJSON(worldRewardKey,m.state);
 const info=detailsFor(m.id),art=wearAssets(m.id)?.idle;
 dressingTab(dressingRoom.tabIndex);
 openPanel('worldChest','Волшебный сундук!');
 const box=el('div','worldChestReveal'),img=art?.url?paintedImage(art.url,'worldChestPrize'):null;
 if(img){img.alt='Новый наряд: '+info.short;box.append(img)}
 const title=el('strong');title.textContent=info.label+' · '+info.short;box.append(title);
 box.append(note('Этот наряд теперь твой. Его можно носить во всём замке!'));
 panel.append(box);
 const c=choices();
 choice(c,'Надеть наряд','',()=>{closePanel();wardrobeWear(m.id);if(dressingRoom)dressingTab(dressingRoom.tabIndex)});
 choice(c,'Оставить в гардеробе','',()=>closePanel());
 tone('hello');
}
function worldChestTile(){
 const ids=worldOutfitIds(),state=worldRewardState(),status=window.CastleWorldRewards.chestStatus(state,ids,window.CastleWorldRewards.localDay());
 const label=status==='ready'?'Открыть сундук':status==='complete'?'Все наряды собраны':status==='today'?'Сундук уже открыт':'Сундук';
 const description=status==='ready'?'Волшебный сундук: получить новый случайный наряд':status==='complete'?'Все наряды народов мира уже собраны':status==='today'?'Сегодня сундук уже открыт. Новый будет завтра':'Сундук временно недоступен';
 const b=makeButton('mirrorTile worldRewardTile collectionAction',description,mirrorThumb(BUILTIN.paint.props?.chest),worldChestOpen);
 const x=el('small');x.textContent=label;b.append(x);
 b.disabled=status!=='ready';b.title=description;b.dataset.rewardDay=window.CastleWorldRewards.localDay()||'';
 return b;
}
function worldFirstTile(id){
 const b=makeButton('mirrorTile worldRewardTile worldFirstTile collectionAction','Выбрать первый наряд: '+detailsFor(id).short,'<span aria-hidden="true">✦</span>',()=>worldChooseFirst(id));
 const x=el('small');x.textContent='Выбрать первый';b.append(x);return b;
}
function worldDecorateTile(tile,id){
 if(!worldIsOutfit(id))return tile;
 const unlocked=worldUnlocked(id);
 tile.classList.add(unlocked?'worldOwned':'worldLocked');
 const badge=el('span','worldOutfitBadge');badge.textContent=unlocked?'✓':'🔒';badge.setAttribute('aria-hidden','true');tile.prepend(badge);
 tile.setAttribute('aria-label',(unlocked?'Надеть: ':'Примерить пока в гардеробе: ')+detailsFor(id).short);
 return tile;
}
function worldHint(){
 const ids=worldOutfitIds(),s=worldRewardState(),preview=worldPreviewId(),n=ids.filter(id=>s.acquired.includes(id)).length;
 if(preview&&!worldUnlocked(preview))return 'Только примерка · '+(s.firstChosen?'Открой сундук, чтобы получить новые наряды.':'Выбери этот наряд бесплатно, если он нравится.');
 return n+' из '+ids.length+' нарядов · '+(!s.firstChosen?'Выбери один бесплатно.':'Все полученные наряды остаются твоими.');
}

function worldRefreshChest(){
 if(room?.id!=='wardrobe'||dressingRoom?.tab!=='world')return;
 const tile=dressingRoom.track?.querySelector('.worldRewardTile[data-reward-day]');
 if(tile&&tile.dataset.rewardDay!==(window.CastleWorldRewards.localDay()||''))dressingTab(dressingRoom.tabIndex);
}
// No countdown, streak or pressure: refresh on return to an open wardrobe and on
// calendar midnight even if the player leaves the same tab open.
document.addEventListener('visibilitychange',()=>{if(!document.hidden)worldRefreshChest()});
window.addEventListener('focus',worldRefreshChest);
setInterval(worldRefreshChest,60000);
window.addEventListener('storage',e=>{if(e.key===key+worldRewardKey&&room?.id==='wardrobe'&&dressingRoom?.tab==='world')dressingTab(dressingRoom.tabIndex)});
