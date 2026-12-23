from pathlib import Path
import sys,hashlib
game=Path(sys.argv[1]);root=Path(__file__).parent
s=game.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
logic=(root/'world-rewards.js').read_text();ui=(root/'world_ui.js').read_text()
version=hashlib.sha256(logic.encode()).hexdigest()[:12]
# Load synchronously ahead of game JS; the logic is tiny and does not fetch any art.
replace('<script>const BUILTIN=', '<script>'+logic+'</script>\n<script>const BUILTIN=')
replace('function dressingOutfit(){return!0===json("heroAfterBath",!1)?bathrobeLook:clothes.find(e=>e.id===json("outfit","rose"))||clothes[0]}',ui+'\nfunction dressingOutfit(){const p=worldPreviewId();return p&&clothes.find(x=>x.id===p)||worldSavedOutfit()}')
# Any locked try-on (including direct calls) remains a wardrobe-only visual.
replace('function wardrobeWear(e,t=!0){if("wardrobe"===room.id&&dressingRoom&&clothes.some(t=>t.id===e)&&(putJSON("outfit",e)', 'function wardrobeWear(e,t=!0){if("wardrobe"===room.id&&dressingRoom&&worldIsOutfit(e)&&!worldUnlocked(e))return void worldTryOn(e,t);if("wardrobe"===room.id&&dressingRoom&&clothes.some(t=>t.id===e)&&(dressingRoom.worldPreview=null,putJSON("outfit",e)')
# Leaving any category, an explicitly changed group, or the wardrobe itself cancels the unsaved preview.
replace('function setCulturePack(e){const t=dressingRoom;!t||e&&!wearAssets(e)?.idle||(', 'function setCulturePack(e){const t=dressingRoom;if(t?.culture!==e)worldClearPreview();!t||e&&!wearAssets(e)?.idle||(')
replace('function dressingTab(e){const t=dressingRoom;if(!t)return;t.tabIndex=e', 'function dressingTab(e){const t=dressingRoom;if(!t)return;if(mirrorTabs[e]?.[0]!=="world")worldClearPreview();t.tabIndex=e')
replace('function travelRoom(e){if(!e||e.id===room.id||roomTransition)return;freeLifeInterrupt();','function travelRoom(e){if(!e||e.id===room.id||roomTransition)return;worldClearPreview();freeLifeInterrupt();')
# Do not broadcast a local try-on as the worn outfit.
replace('const visitSkin=()=>{const id=girl?.dataset.outfit||dressingOutfit().id;', 'const visitSkin=()=>{const id=worldPreviewId()?worldSavedOutfit().id:(girl?.dataset.outfit||dressingOutfit().id);')
# Lock icons, labelled actions and chest are all regular existing touch-friendly scrollable tiles.
replace('o.push(wardrobeTile("Примерить: "+a.short,t,"outfit",mirrorThumb(wearAssets(t).idle),n))','o.push(worldDecorateTile(wardrobeTile("Примерить: "+a.short,t,"outfit",mirrorThumb(wearAssets(t).idle),worldIsOutfit(t)?(worldUnlocked(t)?"Надеть":"Примерить"):n),t))')
replace('t.track.replaceChildren(...o),t.track.scrollLeft=0,t.hint.textContent=', 'if(t.tab==="world"){const p=worldPreviewId(),st=worldRewardState();if(p&&window.CastleWorldRewards.canChoose(st,p,worldOutfitIds()))o.unshift(worldFirstTile(p));o.unshift(worldChestTile())}t.track.replaceChildren(...o),t.track.scrollLeft=0,t.hint.textContent=')
replace(':"complete"===t.tab?"В каждом образе своя причёска и одежда.":"",syncDressingPicker()}function mountDressingRoom', ':"complete"===t.tab?"В каждом образе своя причёска и одежда.":"",t.tab==="world"&&(t.hint.textContent=worldHint()),syncDressingPicker()}function mountDressingRoom')
replace('const o=el("small","mirrorHint"),a=el("div","mirrorRow")','const o=el("small","mirrorHint");o.setAttribute("aria-live","polite");const a=el("div","mirrorRow")')
# Style existing wardrobe, without growing the panel or requiring another image.
css="""<style id="world-rewards-style">
.mirrorTile.worldRewardTile{background:linear-gradient(145deg,#fff1ce,#f3d9ef);border:1px solid #d6aa73;box-shadow:inset 0 0 7px #fff3cc;min-width:90px;flex-basis:90px}
.mirrorTile.worldRewardTile:disabled{opacity:.64;cursor:default}
.mirrorTile.worldFirstTile{border-color:#b88bc4;background:linear-gradient(145deg,#f9e3ff,#ffeeca)}
.worldFirstTile>span{font-size:26px;color:#aa76b9}
.mirrorTile.worldLocked,.mirrorTile.worldOwned{position:relative}
.mirrorTile>.worldOutfitBadge{position:absolute;right:4px;top:3px;padding:1px 5px;border-radius:12px;background:#fff2cf;color:#79543c;font-size:12px;line-height:1.3;z-index:2;pointer-events:none}
.worldOwned .worldOutfitBadge{background:#e2f7dd;color:#326c40}
.worldChestReveal{display:grid;justify-items:center;gap:6px;text-align:center;padding:8px;max-width:100%}
.worldChestReveal .worldChestPrize{width:min(36vw,170px);height:min(42vh,205px);max-width:100%;object-fit:contain;filter:drop-shadow(0 6px 12px #dfb48488);animation:worldPrizeAppear .45s ease-out}
.worldChestReveal strong{color:#744b6e}
@keyframes worldPrizeAppear{from{transform:scale(.75);opacity:.2}to{transform:scale(1);opacity:1}}
@media(prefers-reduced-motion:reduce){.worldChestReveal .worldChestPrize{animation:none}}
</style>"""
replace('</head>',css+'</head>')
game.write_text(s)
print('World-only unlocks patch installed',version)
