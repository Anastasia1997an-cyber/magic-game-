#!/usr/bin/env python3
"""Install original generated scenery by theme and room; adapt masks and lights without resetting play state."""
from pathlib import Path
import sys,json
p=Path(sys.argv[1]); config=Path(sys.argv[2]) if len(sys.argv)>2 else Path(__file__).with_name('scenery.json')
data=json.loads(config.read_text())
# All assets packaged in _site/assets, no data URLs or dynamic user-controlled addresses.
assert isinstance(data,dict)
for room, themes in data.items():
 assert isinstance(themes,dict)
 for theme,v in themes.items():
  assert theme in {'celestial','floral'},theme
  assert v['url'].startswith('./assets/') and '..' not in v['url'],v
s=p.read_text()
def replace(a,b):
 global s
 n=s.count(a)
 assert n==1,(a[:100],n)
 s=s.replace(a,b,1)
helpers='''
const GENERATED_SCENERY=Object.freeze(%s);
function generatedScenery(roomId,theme=displayCastleTheme()){
 return GENERATED_SCENERY[roomId]?.[theme]||null;
}
function refreshGeneratedScenery(art,theme){
 if(!art||art.querySelector('img.custom'))return false;
 const backdrop=art.querySelector('.paintBackdrop'),roomId=stage?.dataset?.room;
 if(!backdrop||!roomId)return false;
 const scene=generatedScenery(roomId,theme),before=backdrop.dataset.generatedScenery||'';
 const after=scene?roomId+':'+theme:'';
 if(before!==after){
  const url=scene?.url||BUILTIN.paint?.rooms[roomId]?.url;
  if(url){backdrop.src=url;backdrop.dataset.generatedScenery=after;}
  // In-place visual change retains characters, drag coordinates, seated poses, needs and furniture choices.
  const hasSky=!!art.querySelector('.skyWrap'),hasLights=!!stage.querySelector('.lampsWrap');
  art.querySelector('.skyWrap')?.remove();stage.querySelector('.lampsWrap')?.remove();
  if(hasSky||hasLights)refreshGlobalSky();
  if(roomId==='nursery'&&typeof updateNurseryThemeAnchors==='function')updateNurseryThemeAnchors();
  if(roomId==='wardrobe')window.CastleVanity?.syncBackdrop?.();
 }
 return !!scene;
}
'''%json.dumps(data,ensure_ascii=False,separators=(',',':'))
replace('function applyCastleTheme(){',helpers+'\nfunction applyCastleTheme(){')
replace(" if(!art)return;\n const existing=art.querySelector('.castleThemeDecoration');", " if(!art)return;\n if(refreshGeneratedScenery(art,theme)){art.querySelector('.castleThemeDecoration')?.remove();return;}\n const existing=art.querySelector('.castleThemeDecoration');")
# Preview the actual new courtyard art whenever available rather than tinting the old image.
replace("const thumb=el('span','castleThemeThumb'),img=directImg(BUILTIN.paint.rooms.courtyard.url);img.alt='';thumb.append(img);", "const thumb=el('span','castleThemeThumb'),preview=generatedScenery('courtyard',id),img=directImg(preview?.url||BUILTIN.paint.rooms.courtyard.url);img.alt='';if(preview)img.classList.add('actualThemePreview');thumb.append(img);")
replace("if(id!=='rose'){const decor=el('span','castleThemeDecoration');", "if(id!=='rose'&&!preview){const decor=el('span','castleThemeDecoration');")
# Sky holes must use generated-scene aperture geometry, not an old room's fixed image mask.
replace('function skyArt(e,t){if("pillows"===t)return playroomClouds(e);const o=skies[e]', 'function skyArt(e,t){const generated=generatedScenery(t);if("pillows"===t&&!generated)return playroomClouds(e);const o=skies[e]')
replace('n=apertures[t]||apertures.living,', 'n=generated?(generated.apertures||[]):apertures[t]||apertures.living,')
replace('m=(glassHoles[t]||[]).map', 'm=(generated?generated.glassHoles||[]:glassHoles[t]||[]).map')
replace('f="courtyard"===t&&r?', 'f="courtyard"===t&&r&&!generated?')
replace('g="pillows"===t||"kitchen"===t,', 'g=!generated&&("pillows"===t||"kitchen"===t),')
# Existing SVG lamp overlay and event path retain all interactivity. New images choose appropriate center/scale/style.
replace('function refreshWallLights(){const e=stage.querySelector(".art");if(!e?.querySelector(".paintBackdrop")||!paintedLanterns[room.id])return;', 'function refreshWallLights(){const generated=generatedScenery(room.id),lamps=generated?(generated.lanterns||[]):paintedLanterns[room.id];const e=stage.querySelector(".art");if(!e?.querySelector(".paintBackdrop")||!lamps?.length)return;')
replace('o=paintedLanterns[room.id].map(([e,t,o,a],r)=>{const[n,i,s]=lampOffsets[room.id][r],l="bathroom"===room.id?', 'o=lamps.map(([e,t,o,a,scale,style],r)=>{const[n,i,s]=generated?[0,0,scale||1]:lampOffsets[room.id][r],l=generated?style||"panes":"bathroom"===room.id?')
# Preserve original theme CSS in not-yet-redesigned rooms, omit hue shifts only for real newly generated raster scenes.
css='''<style id="generatedSceneryStyles">
body:is([data-castle-theme="celestial"],[data-castle-theme="floral"]) #stage .art>.paintBackdrop[data-generated-scenery]:not([data-generated-scenery=""]){filter:none!important}
body:is([data-castle-theme="celestial"],[data-castle-theme="floral"]) #stage[data-room=courtyard][data-phase=night] .art>.paintBackdrop[data-generated-scenery]:not([data-generated-scenery=""]){filter:saturate(.67) brightness(.66) contrast(.96)!important}
body:is([data-castle-theme="celestial"],[data-castle-theme="floral"]) #stage[data-room=courtyard][data-phase=sunset] .art>.paintBackdrop[data-generated-scenery]:not([data-generated-scenery=""]){filter:saturate(.91) sepia(.12)!important}
body:is([data-castle-theme="celestial"],[data-castle-theme="floral"]) #stage.hasEvening .art>.paintBackdrop[data-generated-scenery]:not([data-generated-scenery=""]){filter:brightness(.77) saturate(.86) sepia(.06)!important}
.castleThemeCard img.actualThemePreview{filter:none!important}
#stage .art:has(>.paintBackdrop[data-generated-scenery]:not([data-generated-scenery=""])) .nurseryCradleLowered{display:none!important}
</style>'''
replace('</head>',css+'\n</head>')
p.write_text(s)
