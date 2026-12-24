from pathlib import Path
import sys
f=Path(sys.argv[1])/'game.html';s=f.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
replace('function dressingTab(e){const t=dressingRoom;if(!t)return;if(![\'world\',\'culture\'].includes(mirrorTabs[e]?.[0]))worldClearPreview();',r'''/* WARDROBE_NATION_SCROLL_V554 — scroll positions and exact visible tile anchors are private/local. */
let wardrobeBrowseMemory=null;
function wardrobeBrowseState(){
 if(!wardrobeBrowseMemory){const raw=json('wardrobeBrowse.v1',{});wardrobeBrowseMemory={active:typeof raw?.active==='string'?raw.active:null,tabs:raw?.tabs&&typeof raw.tabs==='object'?raw.tabs:{},scroll:raw?.scroll&&typeof raw.scroll==='object'?raw.scroll:{}};}
 return wardrobeBrowseMemory;
}
function wardrobeSaveBrowse(){putJSON('wardrobeBrowse.v1',wardrobeBrowseState())}
function wardrobeScope(tab,group){return ['culture','world'].includes(tab)?tab+':'+(group||'all'):null}
function wardrobeTileKey(node){if(!node)return null;if(node.dataset.collection)return 'group:'+node.dataset.collection;if(node.dataset.slot==='outfit'&&node.dataset.value)return 'outfit:'+node.dataset.value;return null}
function wardrobeFindTile(track,key){return key?[...track.children].find(n=>wardrobeTileKey(n)===key):null}
function wardrobeRememberScroll(t,preferred=t?.galleryUserAnchor){
 if(!t?.galleryScope||!t.track.isConnected||!t.track.clientWidth)return;
 const track=t.track,a=track.getBoundingClientRect(),state=wardrobeBrowseState(),left=Math.max(0,track.scrollLeft),tiles=[...track.children];
 const visible=n=>{const b=n.getBoundingClientRect();return b.right>a.left+.5&&b.left<a.right-.5;};
 let anchor=wardrobeFindTile(track,preferred);if(!anchor||!visible(anchor))anchor=tiles.find(n=>wardrobeTileKey(n)&&visible(n));
 // At the start of the full list keep the two reward cards visible. Else use a stable costume/group id, not a row number.
 const key=left<1&&!preferred?null:wardrobeTileKey(anchor);const offset=key?anchor.getBoundingClientRect().left-a.left:0;
 const snap={left,key,offset};const prev=state.scroll[t.galleryScope];
 if(!prev||prev.key!==snap.key||Math.abs((prev.left||0)-left)>.5||Math.abs((prev.offset||0)-offset)>.5){state.scroll[t.galleryScope]=snap;wardrobeSaveBrowse();}
}
function wardrobeRestoreScroll(t){
 const track=t?.track,scope=t?.galleryScope;if(!track?.isConnected||!scope||!track.clientWidth)return false;
 const snap=wardrobeBrowseState().scroll[scope];if(!snap)return false;
 const a=track.getBoundingClientRect(),target=wardrobeFindTile(track,snap.key);let left=Number.isFinite(snap.left)?snap.left:0;
 if(target&&Number.isFinite(snap.offset))left=track.scrollLeft+(target.getBoundingClientRect().left-a.left)-snap.offset;
 track.scrollTo({left:Math.max(0,Math.min(track.scrollWidth-track.clientWidth,left)),behavior:'auto'});return true;
}
function wardrobeRememberTab(t){const state=wardrobeBrowseState();state.active=t.galleryScope?t.tab:null;if(t.galleryScope)state.tabs[t.tab]={group:t.culture||null,focus:t.cultureFocus||null};wardrobeSaveBrowse();}
function wardrobeResumeGroup(t,tab){
 const saved=wardrobeBrowseState().tabs[tab],g=saved?.group;
 const valid=!!g&&!!cultureCards[g]&&((window.CastleNational?.worldGroups?.includes(g)===true)===(tab==='world'))&&!!wearAssets(g)?.idle;
 t.culture=valid?g:null;t.cultureFocus=valid&&cultureWardrobeIds(g).includes(saved.focus)?saved.focus:t.culture;trimCultureAssets(t.culture);
}
function wardrobeGalleryWire(t){
 t.track.addEventListener('click',ev=>{const tile=ev.target.closest('.mirrorTile'),key=wardrobeTileKey(tile);if(t.galleryScope&&key){t.galleryUserAnchor=key;wardrobeRememberScroll(t,key)}},{capture:true});
 let timer=0;t.track.addEventListener('scroll',()=>{clearTimeout(timer);const scope=t.galleryScope;timer=setTimeout(()=>{if(scope!==t.galleryScope||dressingRoom!==t)return;if(t.galleryUserAnchor){const n=wardrobeFindTile(t.track,t.galleryUserAnchor),a=t.track.getBoundingClientRect(),b=n?.getBoundingClientRect();if(!b||b.right<=a.left||b.left>=a.right)t.galleryUserAnchor=null;}wardrobeRememberScroll(t);},100);},{passive:true});
}
function dressingTab(e){const t=dressingRoom;if(!t)return;const next=mirrorTabs[e]?.[0];if(!next)return;if(!t.gallerySkipCapture)wardrobeRememberScroll(t);t.gallerySkipCapture=false;t.galleryUserAnchor=null;
 if(t.tab!==next&&['culture','world'].includes(next))wardrobeResumeGroup(t,next);
 if(!['world','culture'].includes(next))worldClearPreview();''')
# Switching national lists should clear temporary locked try-on just like leaving a pack, rather than carrying it into the other tab.
replace('if(t.tab!==next&&[\'culture\',\'world\'].includes(next))wardrobeResumeGroup(t,next);','if(t.tab!==next&&[\'culture\',\'world\'].includes(next)){worldClearPreview();wardrobeResumeGroup(t,next);}')
replace('t.track.replaceChildren(...o),t.track.scrollLeft=0,t.hint.textContent=',"t.galleryScope=wardrobeScope(t.tab,t.culture),t.track.replaceChildren(...o),t.track.scrollLeft=0,wardrobeRestoreScroll(t),wardrobeRememberTab(t),t.hint.textContent=")
replace('dressingRoom={host:e,tabs:t,track:r,hint:o,spray:!1,tabIndex:0,culture:null},dressingTab(0),updateMirrorLook(),window.CastleVanity?.mount()',"dressingRoom={host:e,tabs:t,track:r,hint:o,spray:!1,tabIndex:0,culture:null},wardrobeGalleryWire(dressingRoom),dressingTab(Math.max(0,mirrorTabs.findIndex(x=>x[0]===wardrobeBrowseState().active))),updateMirrorLook(),window.CastleVanity?.mount()")
# Selection focus is saved on unlocked outfit wear too; locked try-on rebuild is already captured.
replace('dressingRoom.cultureFocus=e;const t=dressingRoom.track.querySelector(".cultureMore");','dressingRoom.cultureFocus=e;wardrobeRememberTab(dressingRoom);const t=dressingRoom.track.querySelector(".cultureMore");')
# Before hiding/replacing the track, remember the exact visible gallery (display:none reports scrollLeft==0 on WebKit).
replace('if(!active())return;view.clothes=false;worldClearPreview();stage.classList.remove(\'clothesFocus\');','if(!active())return;wardrobeRememberScroll(dressingRoom);view.clothes=false;worldClearPreview();stage.classList.remove(\'clothesFocus\');')
# When reopening national galleries, rebuild the reward state after the temporary preview was cleared, then restore saved anchor.
replace('const track=v.host.querySelector(\'.mirrorTrack\'),picked=track?.querySelector(\'.mirrorTile[aria-pressed=true]\');\n if(track&&picked)',"const track=v.host.querySelector('.mirrorTrack'),picked=track?.querySelector('.mirrorTile[aria-pressed=true]');\n if(dressingRoom?.galleryScope){dressingRoom.gallerySkipCapture=true;dressingTab(dressingRoom.tabIndex);wardrobeRestoreScroll(dressingRoom);return;}\n if(track&&picked)")
# Persist synchronously on actual room return/navigation, even if a scroll inertia event has not yet fired.
replace('function travelRoom(e){if(!e||e.id===room.id||roomTransition)return;worldClearPreview();','function travelRoom(e){if(!e||e.id===room.id||roomTransition)return;if(room.id===\'wardrobe\')wardrobeRememberScroll(dressingRoom);worldClearPreview();')
# Room repaint (theme/loadWorld etc.) may remount the wardrobe with a closed track. Capture before the old elements are detached.
replace('function paint(){freeLifeInterrupt();rendered++,resetHeroPoseWatch()',"function paint(){if(room.id==='wardrobe')wardrobeRememberScroll(dressingRoom);freeLifeInterrupt();rendered++,resetHeroPoseWatch()")
f.write_text(s)
