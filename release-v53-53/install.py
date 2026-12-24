from pathlib import Path
import sys, re, json
root=Path(sys.argv[1]); f=root/'game.html'; s=f.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:140],s.count(a));s=s.replace(a,b,1)
# Existing natural idle pet eye registrations, only the current authored assets.
start=s.index('const map={"pony":{"url":"porcelain-pet-pony-idle.webp"')+len('const map=')
m=json.JSONDecoder().raw_decode(s[start:])[0]; idle={k:v['eyes'] for k,v in m.items() if k in ['cat','dog','rabbit','pony','sheep','horse','unicorn','dragon']};idle['cloud-kitten']=m['_cloudKitten']['eyes']
# Avoid a second blink on top of active gaze.
replace("function porcelainSeatedBlink(n){return n.matches(","function porcelainSeatedBlink(n){return !n.classList.contains('careWatching')&&n.matches(")
# Pause naturally moving pets without changing sleeping or weather state.
replace('function updateAnimal(e,t){if("bathroom"===room.id&&actionState?.inBath)return;', 'function updateAnimal(e,t){if("bathroom"===room.id&&actionState?.inBath)return;if(window.CastleCareGaze?.hold(e,t))return;')
# Existing actual pet drag: look before and after placement, preserve old bounce and position saving.
replace('"pet"===r&&pauseAnimal(t.dataset.pet);try{stage.setPointerCapture', '"pet"===r&&(pauseAnimal(t.dataset.pet),window.CastleCareGaze?.wait(t,e.clientX,e.clientY));try{stage.setPointerCapture')
replace('at(t.node,t.newX,t.newY),"living"===room.id&&"furniture"===t.kind&&layoutStoryRoom(t.node))', 'at(t.node,t.newX,t.newY),"pet"===t.kind&&window.CastleCareGaze?.wait(t.node,e.clientX,e.clientY),"living"===room.id&&"furniture"===t.kind&&layoutStoryRoom(t.node))')
replace('o.active){if("bathroom"===room.id&&"pet"===o.kind&&careDrop(o,e))', 'o.active){if("pet"===o.kind)window.CastleCareGaze?.drop(o.node,e.clientX,e.clientY);if("bathroom"===room.id&&"pet"===o.kind&&careDrop(o,e))')
# Feeding targets remain stationary until a portion is delivered; keep all old validation/reactions.
replace('t.target!==o&&(t.target?.classList.remove("foodOver"),o?.classList.add("foodOver"),t.target=o)}function foodRelease', 'o?.dataset.pet&&window.CastleCareGaze?.wait(o,e.clientX,e.clientY),t.target!==o&&(t.target?.classList.remove("foodOver"),o?.classList.add("foodOver"),t.target=o)}function foodRelease')
replace('foodDrag=null,e.ghost?.remove(),e.target?.classList.remove("foodOver")','foodDrag=null,window.CastleCareGaze?.end(e.target),e.ghost?.remove(),e.target?.classList.remove("foodOver")')
# Hero and pet follow actual bath tool movement, before contact and not only at completion.
replace('t.moved=!0;const[r,n]=normalized(o,a);t.cursor.style.cssText=', 't.moved=!0;window.CastleCareGaze?.look(careActor(t.kind),o,a);const[r,n]=normalized(o,a);t.cursor.style.cssText=')
replace('if(careGesture=null,e){careSuppress=dragClickAt=', 'if(careGesture=null,e){window.CastleCareGaze?.end(careActor(e.kind));careSuppress=dragClickAt=')
# Existing brush animation for pet, occasional happy signal only on valid brush contact.
replace('"brush"===e.tool&&n-e.glint>440&&(e.glint=n,animate(r,"careBrushed",430))', '"brush"===e.tool&&n-e.glint>440&&(e.glint=n,animate(r,"careBrushed",430),e.kind==="pet"&&!e.gazeBrushed&&!actors.get(r.dataset.pet)?.p.tummySad&&(e.gazeBrushed=true,castlePetCelebrate(actors.get(r.dataset.pet)?.p,r,"brush")))')
# Bath reaction including mask/cucumber. Pointer tap is handled by spaGesture (not doubled in strokes).
replace('if(e.spaApplied){if(e.kind==="pet")helpWithStroke(x,y);if(!reduced.matches)careSpeck(x,y,e.tool)}', 'if(e.spaApplied){if(e.kind==="pet")helpWithStroke(x,y);else window.CastleReactions?.princessCare(e.tool);if(!reduced.matches)careSpeck(x,y,e.tool)}')
# More specific expression for care, using only existing giggle recording.
replace("text=k==='brush'?'♡ Как приятно!':k==='food'?'♡':k==='rinse'?'✨ Чистенькая!':'♡ Щекотно!';", "text=({brush:'♡ Как приятно!',comb:'♡ Как приятно!',mascara:'♡ Какие реснички!',powder:'✧ Как нежно!',perfume:'♡ Как вкусно пахнет!',lipstick:'♡ Как красиво!',clip:'✧ Мне нравится!',mask:'♡ Так приятно!',cucumber:'♡ Как прохладно!',shampoo:'✧ Много пены!',sponge:'♡ Щекотно!',rinse:'✨ Чистенькая!',food:'♡'})[k]||'♡ Щекотно!';")
replace("princessCare(e.tool==='brush'?'brush':e.tool==='rinse'?'rinse':'bath');", "princessCare(e.tool);")
# Cosmetic feedback on each actual treatment, not merely selected item. Existing throttling still applies.
replace('function fx(kind,e){if(kind==="comb"||kind==="brush")window.CastleReactions?.princessCare("brush");\n const v=view;', 'function fx(kind,e){\n const v=view;')
replace('v.lastFx=now;\n const [x,y]=localPoint(e);', "v.lastFx=now;\n if(!v.drag?.reacted){if(v.drag)v.drag.reacted=true;window.CastleCareGaze?.react(kind)}\n const [x,y]=localPoint(e);")
replace("d.hand.style.left=x+'px';d.hand.style.top=y+'px';\n if(contacts", "d.hand.style.left=x+'px';d.hand.style.top=y+'px';window.CastleCareGaze?.look(girl,e.clientX,e.clientY);\n if(contacts")
replace('d.hand.remove();\n}\nfunction clearFx', 'd.hand.remove();window.CastleCareGaze?.end(girl);\n}\nfunction clearFx')
js=(Path(__file__).parent/'care-gaze.js').read_text().replace('__PET_IDLE_MAP__',json.dumps(idle,separators=(',',':')))
style='''<style id="careGazeV551">#stage .careGazeEye{position:absolute!important;pointer-events:none!important;display:block!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;transform:none!important;animation:none!important;opacity:1!important;filter:none!important;z-index:3;object-fit:fill!important}#stage .careWatching .lifeBlinkPatch{display:none!important}#stage[data-room=bathroom] .care-cursor{width:clamp(28px,5.6vmin,48px);height:clamp(28px,5.6vmin,48px);transform:translate(-32%,-66%) rotate(-12deg);opacity:.94}#stage[data-room=bathroom] .care-cursor .careGlyph{font-size:clamp(20px,4.2vmin,28px)}@media(max-width:480px){#stage[data-room=wardrobe] .vanityHandTool{width:34px;height:34px}}</style>'''
replace('</body></html>',style+'\n<script id="careGazeV551JS">'+js+'</script>\n</body></html>');f.write_text(s)
